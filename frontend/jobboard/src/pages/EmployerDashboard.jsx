import React, { useEffect, useState } from 'react'
import { getProfile } from '../services/api'
import { Link } from 'react-router-dom'

export default function EmployerDashboard(){
  const [profile, setProfile] = useState(null)
  useEffect(()=>{ getProfile().then(r=>setProfile(r.data)).catch(()=>{}) },[])

  return (
    <div>
      <h1>Employer Dashboard</h1>
      {profile && <div>
        <p><strong>{profile.name}</strong> ({profile.company})</p>
      </div>}
      <Link to="/employer/post">Post a new job</Link>
    </div>
  )
}