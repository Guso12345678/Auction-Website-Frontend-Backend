"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import AuctionCard from "../../components/AuctionCard/AuctionCard";
import Filters from "../../components/Filters/Filters";
import "../../styles/SubastasPage.css";


export default function AuctionsPage() {
  const router = useRouter();

  const [auctions, setAuctions] = useState([]);
  const [apiError, setApiError] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    handleGetAuctions();
    fetchCategories();
  }, []);

  const handleFilter = (price, category) => {
    let queryParams = new URLSearchParams();
    if (price) queryParams.set("precioMax", price);
    if (category) queryParams.set("categoria", category);
    let queryString = queryParams.toString() ? `?${queryParams.toString()}` : "";
    router.push(`/subastas${queryString}`);

    fetchFilteredAuctions(queryString);
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/auctions/categories/", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        throw new Error("Error fetching categories");
      }
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      setApiError(error.message);
    }
  };

  const fetchFilteredAuctions = async(queryString) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/auctions/${queryString}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        throw new Error("Error fetching filtered auctions");
      }
      const data = await response.json();
      setAuctions(data || []);
    } catch (error) {
      console.error("Error in fetchFilteredAuctions:", error);
      setApiError(error.message);
    }
  };

  const handleEdit = (auction) => {
    router.push(`/editar_subasta?id=${auction.id}`);
    handleGetAuctions();
  };

  const handleGetAuctions = async () => {
    const response = await fetch("http://127.0.0.1:8000/auctions/", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    if (!response.ok) {
      setApiError("Error fetching auctions");
      return;
    }
    const data = await response.json();
    setAuctions(data);
  }

  const handleCreate = () => {
    router.push("/crear_subasta");
  };

  const handleDelete = async (auction) => {
    const response = await fetch(`http://127.0.0.1:8000/auctions/${auction.id}/`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    if (!response.ok) {
      setApiError("Error deleting auction");
      return;
    }
    else{
      handleGetAuctions();
    }
  };

  return (
    <main className="auctions-container">
      <section className="content_menu">
        <article className="auction-header">
          <h2 className="auctions-title">Subastas</h2>
          <button onClick={handleCreate} className="auction-button">
            Crear Nueva Subasta
          </button>
        </article>
      </section>
      <Suspense fallback={<p>Loading...</p>}>
        <div className="filter-container">
          <Filters onFilter={handleFilter} categories={categories}/>
        </div>
      </Suspense>
      {apiError && <p className="error-message">{apiError}</p>}
      <div className="auctions-list">
        {auctions.length > 0 ? (
          auctions.map((auction) => (
            <AuctionCard
              key={auction.id}
              auction={auction}
              onEdit={() => handleEdit(auction)}
              onDelete={() => handleDelete(auction)}
              router={router}
            />
          ))
        ) : (
          <p className="no-auctions-message">No hay subastas disponibles.</p>
        )}
      </div>
    </main>
  );
}