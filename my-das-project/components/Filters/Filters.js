// components/Filters/Filters.js
import { useState } from "react";
import styles from "./Filters.module.css"; // Usar CSS modular

export default function Filters({ onFilter, categories = [] }) {
  const [price, setPrice] = useState(""); // Estado inicial como string
  const [category, setCategory] = useState(""); // Estado inicial como string

  const handlePriceChange = (e) => {
    setPrice(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(price, category);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.filtersForm}>
      <div className={styles.filterGroup}>
        <label htmlFor="price" className={styles.label}>
          Precio Máximo:
        </label>
        <input
          type="number"
          id="price"
          value={price}
          onChange={handlePriceChange}
          placeholder="Ingresa el precio máximo"
          className={styles.input}
        />
      </div>
      <div className={styles.filterGroup}>
        <label htmlFor="category" className={styles.label}>
          Categoría:
        </label>
        <select
          id="category"
          value={category}
          onChange={handleCategoryChange}
          className={styles.select}
          disabled={!categories || categories.length === 0}
        >
          <option value="">Todas las categorías</option>
          {categories && categories.length > 0 ? (
            categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))
          ) : (
            <option value="" disabled>
              Cargando categorías...
            </option>
          )}
        </select>
      </div>
      <button type="submit" className={styles.filterButton}>
        Filtrar
      </button>
    </form>
  );
}