// pages/subastas/edit.js
"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import "../../styles/CrearSubastaPage.css";

export default function EditAuctionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const auctionId = searchParams.get("id");
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    precio_inicial: "",
    categoria: "",
    stock: "",
    rating: "",
    marca: "",
    fecha_fin: "",
  });
  const [image, setImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (auctionId) {
      const fetchAuction = async () => {
        try {
          const response = await fetch(`http://127.0.0.1:8000/auctions/${auctionId}/`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          });
          if (!response.ok) {
            throw new Error("Error al obtener la subasta");
          }
          const data = await response.json();
          setForm({
            titulo: data.title || "",
            descripcion: data.description || "",
            precio_inicial: data.starting_price || "",
            categoria: data.category || "",
            stock: data.stock || "",
            rating: data.rating || "",
            marca: data.brand || "",
            fecha_fin: data.end_date,
          });
          setLoading(false);
        } catch (error) {
          setApiError(error.message);
          setLoading(false);
        }
      };

      fetchAuction();
      fetchCategories();

    } else {
      setApiError("No se proporcionó un ID de subasta.");
      setLoading(false);
    }
  }, [auctionId]);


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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.titulo ||
      !form.descripcion ||
      !form.precio_inicial ||
      !form.categoria ||
      !form.stock ||
      !form.rating ||
      !form.marca
      ) {
      setApiError("Por favor, completa todos los campos.");
      return;
    }

    const precioInicial = parseFloat(form.precio_inicial);
    if (isNaN(precioInicial) || precioInicial <= 0) {
      setApiError("El precio inicial debe ser un número positivo.");
      return;
    }

    const stockValue = parseInt(form.stock, 10);
    if (isNaN(stockValue) || stockValue <= 0) {
      setApiError("El stock debe ser un número entero positivo.");
      return;
    }

    const ratingValue = parseFloat(form.rating);
    if (isNaN(ratingValue) || ratingValue < 0 || ratingValue > 10) {
      setApiError("La valoración debe ser un número entre 0 y 10.");
      return;
    }

    const fechaFin = new Date(form.fecha_fin).toISOString();

    const formData = new FormData();
    formData.append("title", form.titulo);
    formData.append("description", form.descripcion);
    formData.append("starting_price", form.precio_inicial);
    formData.append("category", form.categoria);
    formData.append("stock", form.stock);
    formData.append("rating", form.rating);
    formData.append("brand", form.marca);
    formData.append("end_date", fechaFin);
    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await fetch(`http://127.0.0.1:8000/auctions/${auctionId}/`, {
        method: "PUT",
        body: formData,
      });

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
        } catch (jsonError) {
          errorData = { message: `Error ${response.status}: ${response.statusText}` };
        }
        console.error("Error data:", errorData);
        setApiError(errorData.message || `Error ${response.status}: ${response.statusText}`);
        return;
      }

      router.push("/subastas");
    } catch (error) {
      setApiError(error.message || "Error al conectar con el servidor");
      console.error("Error en handleSubmit:", error);
    }
  };

  const handleCancel = () => {
    router.push("/subastas");
  };

  if (loading) return <p>Cargando...</p>;
  if (apiError && !form.titulo) return <p className="error-message">{apiError}</p>;

  return (
    <main className="auctions-container">
      <section className="content_menu">
        <article className="auction-form">
          <h2 className="auctions-title">Editar Subasta</h2>
          <form onSubmit={handleSubmit} className="auction-form-inputs" encType="multipart/form-data">
            <input
              name="titulo"
              value={form.titulo}
              onChange={handleChange}
              placeholder="Título *"
              required
            />
            <textarea
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Descripción *"
              required
            />
            <input
              name="precio_inicial"
              type="number"
              value={form.precio_inicial}
              onChange={handleChange}
              placeholder="Precio Inicial *"
              required
            />
            <select
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona una categoría</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <input
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              placeholder="Stock *"
              required
            />
            <input
              name="rating"
              type="number"
              step="0.01"
              value={form.rating}
              onChange={handleChange}
              placeholder="Valoración *"
              required
            />
            <input
              name="marca"
              value={form.marca}
              onChange={handleChange}
              placeholder="Marca *"
              required
            />
            <input
              name="fecha_fin"
              type="datetime-local"
              value={form.fecha_fin}
              onChange={handleChange}
              placeholder="Fecha fin *"
              required
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
            <div className="form-buttons">
              <button type="submit" className="auction-button">
                Actualizar Subasta
              </button>
              <button type="button" onClick={handleCancel} className="cancel-button">
                Cancelar
              </button>
            </div>
          </form>
          {apiError && <p className="error-message">{apiError}</p>}
        </article>
      </section>
    </main>
  );
}