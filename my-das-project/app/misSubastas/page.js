'use client';
import { useEffect, useState } from 'react';
import AuctionCard from '@/components/AuctionCard/AuctionCard';
import { useRouter } from 'next/navigation';

export default function MisSubastasPage() {
  const [auctions, setAuctions] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('access');
    if (!token) {
      router.push('/inicio');
      return;
    }

    fetch('http://127.0.0.1:8000/api/users/misSubastas/', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => setAuctions(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className="auctions-container" style={{ padding: '2rem', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
    <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>Mis Subastas</h2>
    {auctions.length > 0 ? (
      auctions.map((auction) => (
        <AuctionCard
          key={auction.id}
          auction={auction}
          router={router}
          onEdit={() => router.push(`/editar_subasta/page.js?id=${auction.id}`)}
          onDelete={() => alert('Implementar lógica para eliminar')}
        />
      ))
    ) : (
      <p style={{ textAlign: 'center', color: '#777' }}>No tienes subastas creadas.</p>
    )}
  </main>
  );
}
