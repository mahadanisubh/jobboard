import React from 'react'
import { Link } from 'react-router-dom'

export default function JobCard({ job }){
  return (
    <div className="card">
      <h3>{job.title}</h3>
      {job.featured === true && (
          <span className="featured-badge">Featured</span>
        )}
      <p>{job.company}</p>
      <p className="muted">{job.location} • {new Date(job.createdAt).toLocaleDateString()}</p>
      <Link to={`/jobs/${job._id}`}>View</Link>
    </div>
  )
}