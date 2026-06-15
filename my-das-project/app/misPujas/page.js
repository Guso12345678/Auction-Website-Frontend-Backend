'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../../styles/MisPujasPage.module.css';

export default function MisPujasPage() {
  const [bids, setBids] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('access');
    if (!token) {
      router.push('/inicio');
      return;
    }

    fetch('http://127.0.0.1:8000/api/users/misPujas/', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Datos recibidos:", data);
        setBids(data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className={styles.container}>
      <h2 className={styles.title}>Mis Pujas</h2>
      <div className={styles.grid}>
        {bids.length > 0 ? (
          bids.map((bid) => (
            <div key={bid.id} className={styles.card}>
              <p><strong>Subasta:</strong> {bid.subasta?.title ?? 'Desconocido'}</p>
              <p><strong>Cantidad:</strong> {bid.cantidad} €</p>
              <p><strong>Fecha:</strong> {new Date(bid.fecha).toLocaleString()}</p>
              {bid.subasta?.image && (
                <img src={bid.subasta.image} alt="Imagen de subasta" className={styles.image} />
              )}
            </div>
          ))
        ) : (
          <p className={styles.empty}>No has realizado pujas todavía.</p>
        )}
      </div>
    </main>
  );
}
