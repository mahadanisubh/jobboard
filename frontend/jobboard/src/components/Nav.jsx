import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Nav() {
  const nav = useNavigate();

  const getUser = () => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser || storedUser === "undefined") {
      return null;
    }
    try {
      return JSON.parse(storedUser);
    } catch (error) {
      console.error("Error parsing user data:", error);
      return null;
    }
  };

  const user = getUser();

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    nav('/');
  
    window.location.reload(); 
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/">JobBoard</Link>
        <Link to="/jobs">Jobs</Link>
      </div>
      <div className="nav-right">
        {user ? (
          <>
            {user.role === 'employer' ? (
              <Link to="/employer">Employer Dashboard</Link>
            ) : (
              <Link to="/candidate">My Profile</Link>
            )}
            <button onClick={logout} className="linkish">
              Logout ({user.username || 'User'})
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}