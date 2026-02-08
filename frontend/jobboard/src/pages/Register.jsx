import React, { useState } from 'react'
import { register } from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('candidate')
  const nav = useNavigate()

  const onSubmit = async (e)=>{
    e.preventDefault()
    try{
      const res = await register({ name, email, password, role })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      nav('/')
    }catch(err){ alert('Register failed') }
  }

  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={onSubmit} className="form">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="candidate">Candidate</option>
          <option value="employer">Employer</option>
        </select>
        <button>Register</button>
      </form>
    </div>
  )
}