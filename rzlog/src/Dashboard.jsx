import React from 'react';
import { useUserStore } from './Store';
import { useNavigate } from 'react-router-dom';
import './App.css'

const Dashboard = () => {
  const username = useUserStore((state) => state.username);
  const navigate = useNavigate();
  return (
    <div className="container">
      <h2>Dashboard</h2>
      <h3>Welcome, {username || 'Guest'}!</h3>
      <button onClick={()=> navigate('/')} className='button'>Back to Login Page</button>
    </div>
  );
};

export default Dashboard;
