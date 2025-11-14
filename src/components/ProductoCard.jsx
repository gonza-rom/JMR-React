import React from "react";

export default function ProductoCard({ producto }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: 10,
      padding: 10,
      width: 200
    }}>
      <img 
        src={producto.imagen} 
        alt={producto.nombre} 
        style={{ width: "100%", borderRadius: 10 }} 
      />
      <h3>{producto.nombre}</h3>
      <p><b>${producto.precio}</b></p>
    </div>
  );
}
