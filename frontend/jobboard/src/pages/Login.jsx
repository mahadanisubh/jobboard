import React, { useState } from 'react'
import { login } from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()

  const onSubmit = async (e)=>{
    e.preventDefault()
    try{
      const res = await login({ email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      nav('/')
    }catch(err){ alert('Login failed') }
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={onSubmit} className="form">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        <button>Login</button>
      </form>
    </div>
  )
}