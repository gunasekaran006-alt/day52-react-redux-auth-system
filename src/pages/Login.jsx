import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { login } from '../redux/authSlice';
import { useDispatch } from 'react-redux';

import { useNavigate } from 'react-router-dom';

function Login() {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    dispatch(login(form));
    navigate('/home');
  };
  return (
    <div>
      <form onSubmit={handleRegister}>
        <h2>Login</h2>
        <input
          type="email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
        />
        <input
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Password"
        />
        <button>Login</button> <br />
        <Link to="/register">Don't have an account? Register</Link>
      </form>
    </div>
  );
}

export default Login;
