import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import { useUserStore } from './Store';
import './App.css'

const Login = () => {
    const [inputName, setInputName] = useState('');
    const setUsername = useUserStore((state) => state.setUsername);
    const navigate = useNavigate();

    const handleLogin = () => {
    if (inputName.trim() !== '') {
      setUsername(inputName);
      navigate('/dashboard');
    } else {
      alert('Please enter your username');
    }
   };

   return (
    <div className="container">
      <h2>Login Page</h2>
      <input
        type="text"
        placeholder="Enter username"
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
        className="input"
      />
      <button onClick={handleLogin} className="button">
        Login
      </button>
    </div>
  );

};

export default Login ;