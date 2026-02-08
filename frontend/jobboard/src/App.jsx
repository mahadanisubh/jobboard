import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import EmployerDashboard from './pages/EmployerDashboard'
import CandidateDashboard from './pages/CandidateDashboard'
import PostJob from './pages/PostJob'
import Nav from './components/Nav'

export default function App(){
  return (
    <BrowserRouter>
      <Nav />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/jobs" element={<Jobs/>} />
          <Route path="/jobs/:id" element={<JobDetail/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/employer" element={<EmployerDashboard/>} />
          <Route path="/employer/post" element={<PostJob/>} />
          <Route path="/candidate" element={<CandidateDashboard/>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}