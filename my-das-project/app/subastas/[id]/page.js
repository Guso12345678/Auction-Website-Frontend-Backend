// pages/subastas/[id].js
"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import "../../../styles/DetailsPage.css";
import Image from "next/image";

export default function AuctionDetail() {
  const router = useRouter();
  const { id } = useParams();
  const [auction, setAuction] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [bidAmount, setBidAmount] = useState("");
  const [bidError, setBidError] = useState(null);
  const [bidSuccess, setBidSuccess] = useState(null);

  useEffect(() => {
    if (id) {
      const fetchAuction = async () => {
        try {
          const response = await fetch(`http://127.0.0.1:8000/auctions/${id}/`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          });
          if (!response.ok) {
            throw new Error("Error fetching auction details");
          }
          const data = await response.json();
          setAuction(data);
        } catch (error) {
          console.error("Error in fetchAuction:", error);
          setApiError(error.message);
        }
      };

      fetchAuction();
    }
  }, [id]);

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    setBidError(null);
    setBidSuccess(null);

    const amount = parseFloat(bidAmount);
    if (isNaN(amount) || amount <= 0) {
      setBidError("La cantidad debe ser un número positivo.");
      return;
    }

    if (amount <= parseFloat(auction.starting_price)) {
      setBidError(`La puja debe ser mayor que el precio inicial ($${auction.starting_price}).`);
      return;
    }

    try {
      const token = localStorage.getItem("access");
      const headers = {
        "Content-Type": "application/json"};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(`http://127.0.0.1:8000/auctions/${id}/bids/`, {
        method: "POST",
        headers: headers,
        body: JSON.stringify({
          cantidad: amount.toFixed(2),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(JSON.stringify(errorData));
      }

      setBidSuccess("¡Puja realizada con éxito!");
      setBidAmount("");
      router.push("/subastas");
    } catch (error) {
      setBidError(error.message);
    }
  };

  if (apiError) {
    return <p className="error-message">{apiError}</p>;
  }

  if (!auction) {
    return <p>Loading...</p>;
  }

  return (
    <main className="auction-detail-container">
      <h1 className="auction-detail-title">{auction.title}</h1>
      <div className="auction-detail-wrapper">
        <div className="auction-detail-content">
          {auction.image && (
            <Image
              src={auction.image}
              alt={auction.title}
              className="auction-detail-image"
              width={200}
              height={200}
            />
          )}
          <div className="auction-detail-info">
            <p><strong>Descripción:</strong> {auction.description}</p>
            <p><strong>Precio inicial:</strong> ${auction.starting_price}</p>
            <p><strong>Categoría:</strong> {auction.category.name}</p>
            <p><strong>Marca:</strong> {auction.brand}</p>
            <p><strong>Stock:</strong> {auction.stock}</p>
            <p><strong>Rating:</strong> {auction.rating}</p>
            <p><strong>Fecha de fin:</strong> {new Date(auction.end_date).toLocaleString()}</p>
          </div>
        </div>
        <div className="auction-bid-form">
          <h2>Hacer una puja</h2>
          <form onSubmit={handleBidSubmit}>
            <label htmlFor="bid-amount">Cantidad de la puja ($):</label>
            <input
              id="bid-amount"
              type="number"
              step="0.01"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              placeholder={`Mínimo $${parseFloat(auction.starting_price) + 0.01}`}
              required
            />
            <button type="submit" className="bid-button">Pujar</button>
          </form>
          {bidError && <p className="error-message">{bidError}</p>}
          {bidSuccess && <p className="success-message">{bidSuccess}</p>}
        </div>
      </div>
      <button onClick={() => router.back()} className="back-button">
        Volver
      </button>
    </main>
  );
}