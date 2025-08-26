
// src/pages/Auth.js (combined Login & Register)
import { useState } from 'react';
import { TextField, Button, Typography, Box, Container } from '@mui/material';
import axios from 'axios';

export default function Auth() {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email: loginEmail,
        password: loginPassword,
      });
      localStorage.setItem('token', res.data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      alert('Login failed');
    }
  };

  const handleRegister = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        email: regEmail,
        password: regPassword,
      });
      alert('Registration successful');
    } catch (err) {
      alert('Registration failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4">Login</Typography>
        <TextField fullWidth margin="normal" label="Email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
        <TextField fullWidth margin="normal" label="Password" type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
        <Button variant="contained" fullWidth onClick={handleLogin}>Login</Button>
      </Box>

      <Box sx={{ my: 4 }}>
        <Typography variant="h4">Register</Typography>
        <TextField fullWidth margin="normal" label="Email" value={regEmail} onChange={e => setRegEmail(e.target.value)} />
        <TextField fullWidth margin="normal" label="Password" type="password" value={regPassword} onChange={e => setRegPassword(e.target.value)} />
        <Button variant="contained" fullWidth onClick={handleRegister}>Register</Button>
      </Box>
    </Container>
  );
}





