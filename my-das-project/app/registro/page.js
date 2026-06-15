'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from './../../components/Header/Header'; // Importa el componente Header
import Footer from './../../components/Footer/Footer'; // Importa el componente Footer
import './../../styles/RegisterPage.css'; // Solo el CSS del formulario

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    birth_date: '',
    locality: '',
    municipality: '',
  });
  

  const router = useRouter();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleRegister(e) {
    e.preventDefault();
    console.log(form);
    const response = await fetch('http://127.0.0.1:8000/api/users/register/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (response.ok) {
      router.push('/inicio');
    } else {
      alert('Error en el registro.');
    }
  }

  return (
    <main className="register-container">
      <form onSubmit={handleRegister} className="register-form">
        <div className="form-group">
          <label htmlFor="username">Usuario</label>
          <input
            type="text"
            name="username"
            placeholder="Usuario"
            value={form.username}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="first_name">Nombre</label>
          <input
            type="text"
            name="first_name"
            placeholder="Nombre"
            value={form.first_name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="last_name">Apellido</label>
          <input
            type="text"
            name="last_name"
            placeholder="Apellido"
            value={form.last_name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="birth_date">Fecha de nacimiento</label>
          <input
            type="date"
            name="birth_date"
            value={form.birth_date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="locality">Localidad</label>
          <input
            type="text"
            name="locality"
            placeholder="Localidad"
            value={form.locality}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="municipality">Municipio</label>
          <input
            type="text"
            name="municipality"
            placeholder="Municipio"
            value={form.municipality}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="register-button">
          Registrarse
        </button>
      </form>
    </main>
  );
}