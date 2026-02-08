import React, { useEffect, useState } from 'react'
import { getCandidateApps } from '../services/api'

export default function CandidateDashboard(){
  const [apps, setApps] = useState([])
  useEffect(()=>{ getCandidateApps().then(r=>setApps(r.data)).catch(()=>{}) },[])

  return (
    <div>
      <h1>Candidate Dashboard</h1>
      <h2>Your Applications</h2>
      <ul>
        {apps.map(a=> <li key={a._id}>{a.job?.title || '—'} - {a.status}</li>)}
      </ul>
    </div>
  )
}