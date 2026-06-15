"use client";
import Link from 'next/link';
import styles from './Header.module.css';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const updateUser = () => {
      const username = localStorage.getItem('username');
      setUser(username);
    };
  
    updateUser(); // primera vez
    window.addEventListener('storage', updateUser); // escucha cambios
  
    return () => {
      window.removeEventListener('storage', updateUser);
    };
  }, []);
  
  function handleLogout() {
    localStorage.removeItem('username');
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    setUser(null);
    router.push('/');
  }

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Image src="/icono.png" alt="Logo" width={50} height={50} />
      </div>
      <nav className={styles.navLinks}>
        <Link className={styles.navLink} href="/">Inicio</Link>
        <Link className={styles.navLink} href="/subastas">Subastas</Link>
        {user ? (
          <>
            <span className={styles.texto}>Bienvenido, {user}</span>
            <Link className={styles.navLink} href="/usuario">Perfil</Link>
            <button className={styles.logoutButton} onClick={handleLogout}>Cerrar Sesión</button>
          </>
        ) : (
          <>
            <Link className={styles.navLink} href="/inicio">Iniciar Sesión</Link>
            <Link className={styles.navLink} href="/registro">Registro</Link>
            <Link className={styles.navLink} href="/contacto">Contacto</Link>
          </>
        )}
      </nav>
    </header>
  );
}
