// ✅ LoginPage.js
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from './../../components/Header/Header';
import Footer from './../../components/Footer/Footer';
import './../../styles/UserProfilePage.css';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  async function handleLogin(e) {
    e.preventDefault();
    const response = await fetch('http://127.0.0.1:8000/api/users/login/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('access', data.access);
      localStorage.setItem('refresh', data.refresh);

      // fetch profile for username
      const profileRes = await fetch('http://127.0.0.1:8000/api/users/profile/', {
        headers: { Authorization: `Bearer ${data.access}` }
      });
      const profile = await profileRes.json();
      localStorage.setItem('username', profile.username);

      router.push('/');
    } else {
      alert('Error en el inicio de sesión');
    }
  }

  return (
    <main className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <div className="form-group">
          <label htmlFor="username">Usuario</label>
          <input
            type="text"
            name="username"
            placeholder="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="login-button">
          Iniciar Sesión
        </button>
      </form>
    </main>
  );
}
