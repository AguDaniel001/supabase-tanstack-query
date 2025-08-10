import { BubbleChat } from 'flowise-embed-react'
import { supabase } from '../components/SupabaseClient'
import { v4 as uuidv4 } from 'uuid'

const getOrCreateSessionId = () => {
  const stored = localStorage.getItem('flowise_chat_session')
  if (stored) return stored
  const newId = uuidv4()
  localStorage.setItem('flowise_chat_session', newId)
  return newId
}

const sessionId = getOrCreateSessionId()

async function appendMessage(role, text) {
  if (!text || !role) return

  const { data: existing } = await supabase
    .from('chat_sessions_v2')
    .select('messages')
    .eq('session_id', sessionId)
    .single()

  const newMessage = {
    role,
    text,
    timestamp: new Date().toISOString()
  }

  if (existing) {
    const updatedMessages = [...existing.messages, newMessage]
    await supabase
      .from('chat_sessions_v2')
      .update({ messages: updatedMessages, updated_at: new Date().toISOString() })
      .eq('session_id', sessionId)
  } else {
    await supabase
      .from('chat_sessions_v2')
      .insert([
        {
          session_id: sessionId,
          messages: [newMessage],
        },
      ])
  }
}

function ChatBotV2() {
  return (
    <BubbleChat
      chatflowid="d5b96781-01e6-4907-ac41-658ceb4f0285"
      apiHost="https://flowise.chatzena.online"
      observersConfig={{
        onUserInput: async (userMessage) => {
          await appendMessage('user', userMessage)
        },
        onBotResponse: async (botMessage) => {
          await appendMessage('assistant', botMessage?.text || '')
        },
      }}
      theme={{
        // ... your existing theme settings
      }}
    />
  )
}

export default ChatBotV2
