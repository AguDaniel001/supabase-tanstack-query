import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from './SupabaseClient'
import { v4 as uuidv4 } from 'uuid'

// Get or create a persistent session ID
const getOrCreateSessionId = () => {
  const stored = localStorage.getItem('chat_session_id')
  if (stored) return stored
  const newId = uuidv4()
  localStorage.setItem('chat_session_id', newId)
  return newId
}

const sessionId = getOrCreateSessionId()

export default function ChatComponent() {
  const [message, setMessage] = useState('')
  const queryClient = useQueryClient()


  const { data: messages, refetch } = useQuery({
    queryKey: ['chat', sessionId],
    queryFn: async () => {
      const { data } = await supabase
        .from('chat_sessions')
        .select('*')
        .eq('session_id', sessionId)
        .order('timestamp', { ascending: true })
      return data
    },
  })


  const sendMessage = useMutation({
    mutationFn: async () => {
      // 1. Store user message
      await supabase.from('chat_sessions').insert({
        session_id: sessionId,
        message_role: 'user',
        message_text: message,
      })

      // 2. Send to Flowise
      const res = await fetch('https://flowise.chatzena.online/api/v1/prediction/d5b96781-01e6-4907-ac41-658ceb4f0285', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: message }),
      })

      const data = await res.json()

      // 3. Store assistant response
      await supabase.from('chat_sessions').insert({
        session_id: sessionId,
        message_role: 'assistant',
        message_text: data.text,
      })
    },
    onSuccess: () => {
      setMessage('')
      refetch()
    },
  })

  return (
    <div className="p-4 max-w-xl mx-auto">
      <div className="border p-4 h-64 overflow-y-scroll bg-white shadow rounded">
        {messages?.map((msg) => (
          <div key={msg.id} className="mb-2">
            <strong>{msg.message_role}:</strong> {msg.message_text}
          </div>
        ))}
      </div>

      <form
        className="mt-4 flex"
        onSubmit={(e) => {
          e.preventDefault()
          if (!message.trim()) return
          sendMessage.mutate()
        }}
      >
        <input
          className="border flex-1 p-2 rounded"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 ml-2 rounded"
          disabled={sendMessage.isLoading}
        >
          Send
        </button>
      </form>
    </div>
  )
}
