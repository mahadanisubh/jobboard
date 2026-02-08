import React, { useEffect, useState } from 'react'
import { fetchFeatured } from '../services/api'
import JobCard from '../components/JobCard'

export default function Home(){
  const [featured, setFeatured] = useState([])
  useEffect(()=>{ fetchFeatured().then(r=>setFeatured(r.data)).catch(()=>{}) },[])

  return (
    <div className="home">
      <h1>Welcome to Job Board</h1>
      <section>
        <h2>Featured Jobs</h2>
        <div className="grid">
          {featured.map(j=> <JobCard key={j._id} job={j}/>) }
        </div>
      </section>
    </div>
  )
}