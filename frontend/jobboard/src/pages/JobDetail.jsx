import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchJob } from '../services/api'
import Apply from './Apply'

export default function JobDetail(){
  const { id } = useParams()
  const [job, setJob] = useState(null)
  useEffect(()=>{ fetchJob(id).then(r=>setJob(r.data)).catch(()=>{}) },[id])

  if(!job) return <div>Loading...</div>
  return (
    <div>
      <h1>{job.title}</h1>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p>{job.description}</p>
      <Link to="/jobs">Back to jobs</Link>
      <hr/>
      <Link to={`/jobs/${job._id}#apply`} className="apply-link">Apply</Link>
      <Apply />
    </div>
  )
}