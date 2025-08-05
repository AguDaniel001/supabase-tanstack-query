// components/Leads.js
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchLeads } from '../api/fetchLeads'

function Leads() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['leads'],
    queryFn: fetchLeads,
  })

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <ul>
      {data.map((lead) => (
        <li key={lead.id}>
          {lead.first_name} {lead.last_name} — {lead.email} - {lead.budget} {lead.submitted_at}
        </li>
      ))}
    </ul>
  )
}

export default Leads
