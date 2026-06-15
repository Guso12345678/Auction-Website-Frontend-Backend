'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import './../../styles/PerfilPage.css'; // tu archivo CSS

export default function PerfilPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('access');
    if (!token) {
      router.push('/inicio'); // Redirigir si no hay token
      return;
    }

    fetch('http://127.0.0.1:8000/api/users/profile/', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar el perfil');
        return res.json();
      })
      .then(data => {
        setUser(data);
        localStorage.setItem('username', data.username); // para que Header lo recoja
      })
      .catch(err => {
        console.error(err);
        setError('No se pudo cargar la información del perfil');
      });
  }, [router]);

  const goToMyAuctions = () => router.push('/misSubastas');
  const goToMyBids = () => router.push('/misPujas');

  if (error) return <p>{error}</p>;
  if (!user) return <p>Cargando...</p>;

  return (
    <main className="perfil-container">
      <h1>Perfil de Usuario</h1>
      <p><strong>Usuario:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Nombre:</strong> {user.first_name}</p>
      <p><strong>Apellido:</strong> {user.last_name}</p>

      <div className="perfil-buttons">
        <button onClick={goToMyAuctions}>Mis Subastas</button>
        <button onClick={goToMyBids}>Mis Pujas</button>
      </div>
    </main>
  );
}
