import React, { useEffect, useState } from "react";
import { API_URL } from "./api.js";
import ProductoCard from "./components/ProductoCard";

export default function App() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/productos.php`)
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Mi Ecommerce Familiar</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        {productos.map(prod => (
          <ProductoCard key={prod.id} producto={prod} />
        ))}
      </div>
    </div>
  );
}
