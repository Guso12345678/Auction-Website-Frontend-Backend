"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "../../styles/CrearSubastaPage.css";

export default function CreateAuctionPage() {
  const router = useRouter();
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
  const [apiError, setApiError] = useState(null);
  const[categories, setCategories] = useState([])

  useEffect(() => {
    fetchCategories();
  }, []);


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
      !form.marca ||
      !form.fecha_fin ||
      !image
    ) {
      setApiError("Por favor, completa todos los campos.");
      return;
    }

    const formData = new FormData();
    formData.append("title", form.titulo);
    formData.append("description", form.descripcion);
    formData.append("starting_price", form.precio_inicial);
    formData.append("category", form.categoria);
    formData.append("stock", form.stock);
    formData.append("rating", form.rating);
    formData.append("brand", form.marca);
    formData.append("end_date", form.fecha_fin);

    if (image) {
        formData.append("image", image); // debe coincidir con el nombre del campo en el backend
    };

    try {
      const token = localStorage.getItem("access");
      if (!token) {
        throw new Error("No authentication token found. Please log in.");
      }
      const response = await fetch("http://127.0.0.1:8000/auctions/", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}` , // Add the token
          //"Content-Type": "application/json"
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Error al crear la subasta:", data);
      }

      router.push("/subastas");
    } catch (error) {
      setApiError(error.message);
    }
  };

  const handleCancel = () => {
    router.push("/subastas");
  };

  return (
    <main className="auctions-container">
      <section className="content_menu">
        <article className="auction-form">
          <h2 className="auctions-title">Crear Subasta</h2>
          <form onSubmit={handleSubmit} className="auction-form-inputs" encType="multipart/form-data">
            <input name="titulo" value={form.titulo} onChange={handleChange} placeholder="Título *" required />
            <textarea name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Descripción *" required />
            <input name="precio_inicial" type="number" value={form.precio_inicial} onChange={handleChange} placeholder="Precio Inicial *" required />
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
            <input name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="Stock *" required />
            <input name="rating" type="number" step="0.01" value={form.rating} onChange={handleChange} placeholder="Valoración *" required />
            <input name="marca" value={form.marca} onChange={handleChange} placeholder="Marca *" required />
            <input name="fecha_fin" type="datetime-local" value={form.fecha_fin} onChange={handleChange} placeholder="Fecha fin *" required />
            <input type="file" accept="image/*" onChange={handleImageChange} required />

            <div className="form-buttons">
              <button type="submit" onSubmit={handleSubmit} className="auction-button">Crear Subasta</button>
              <button type="button" onClick={handleCancel} className="cancel-button">Cancelar</button>
            </div>
          </form>
          {apiError && <p className="error-message">{apiError}</p>}
        </article>
      </section>
    </main>
  );
}
