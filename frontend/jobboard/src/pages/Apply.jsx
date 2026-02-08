import React, { useState } from 'react'
import { applyToJob } from '../services/api'
import { useParams } from 'react-router-dom'

export default function Apply(){
  const { id } = useParams()
  const [cover, setCover] = useState('')
  const [resume, setResume] = useState(null)

  const onSubmit = async (e)=>{
    e.preventDefault()
    try{
      const fd = new FormData()
      fd.append('coverLetter', cover)
      if(resume) fd.append('resume', resume)
      await applyToJob(id, fd)
      alert('Applied')
    }catch(err){ alert('Failed to apply') }
  }

  return (
    <div id="apply">
      <h2>Apply</h2>
      <form onSubmit={onSubmit} className="form">
        <textarea value={cover} onChange={e=>setCover(e.target.value)} placeholder="Cover letter" />
        <input type="file" accept=".pdf,.doc,.docx" onChange={e=>setResume(e.target.files[0])} />
        <button>Submit Application</button>
      </form>
    </div>
  )
}