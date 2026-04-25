import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { register } from '../redux/authSlice';
import { useDispatch } from 'react-redux';

import { useNavigate } from 'react-router-dom';

function Register() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    dispatch(register(form));
    navigate('/');
  };
  return (
    <div>
      <form onSubmit={handleRegister}>
        <h2>Register</h2>
        <input
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          type="text"
          placeholder="Username"
        />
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
        <button>Register</button> <br />
        <Link to="/">Already have an account? Login</Link>
      </form>
    </div>
  );
}

export default Register;
