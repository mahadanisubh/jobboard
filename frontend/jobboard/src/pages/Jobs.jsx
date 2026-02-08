import React, { useEffect, useState } from 'react'
import { fetchJobs } from '../services/api'
import JobCard from '../components/JobCard'

export default function Jobs(){
  const [jobs, setJobs] = useState([])
  const [q, setQ] = useState('')

  useEffect(()=>{ load() },[])
  const load = (params)=> fetchJobs(params).then(r=>setJobs(r.data)).catch(()=>{})

  const onSearch = (e)=>{ e.preventDefault(); load({ q }) }

  return (
    <div>
      <h1>All Jobs</h1>
      <form onSubmit={onSearch} className="search">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search jobs..." />
        <button>Search</button>
      </form>
      <div className="grid">
        {jobs.map(j=> <JobCard key={j._id} job={j}/>) }
      </div>
    </div>
  )
}