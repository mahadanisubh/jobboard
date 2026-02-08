import React, { useState } from 'react'
import { createJob } from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function PostJob(){
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const nav = useNavigate()

  const onSubmit = async (e)=>{
    e.preventDefault()
    try{
      await createJob({ title, company, description, location })
      alert('Job posted')
      nav('/employer')
    }catch(err){ alert('Failed') }
  }

  return (
    <div>
      <h1>Post Job</h1>
      <form onSubmit={onSubmit} className="form">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
        <input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company" />
        <input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Location" />
        <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" />
        <button>Post</button>
      </form>
    </div>
  )
}