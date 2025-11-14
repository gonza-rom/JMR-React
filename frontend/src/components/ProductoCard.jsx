import React from "react";

export default function ProductoCard({ producto }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: 12,
      padding: 15,
      width: 220,
      backgroundColor: "#fff",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "pointer"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-5px)";
      e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
    }}>
      <img 
        src={producto.imagen || 'https://via.placeholder.com/200x200?text=Sin+Imagen'} 
        alt={producto.nombre} 
        style={{ 
          width: "100%", 
          height: 180,
          objectFit: "cover",
          borderRadius: 8,
          marginBottom: 10
        }} 
      />
      <h3 style={{ 
        fontSize: 16, 
        margin: "10px 0 5px 0",
        color: "#333",
        fontWeight: 600
      }}>
        {producto.nombre}
      </h3>
      
      {producto.categoria_nombre && (
        <p style={{ 
          fontSize: 12, 
          color: "#666",
          margin: "5px 0"
        }}>
          {producto.categoria_nombre}
        </p>
      )}
      
      <p style={{ 
        fontSize: 20, 
        fontWeight: "bold",
        color: "#2563eb",
        margin: "10px 0"
      }}>
        ${parseFloat(producto.precio_venta).toFixed(2)}
      </p>
      
      <p style={{ 
        fontSize: 12, 
        color: producto.stock > producto.stock_minimo ? "#059669" : "#dc2626",
        margin: "5px 0"
      }}>
        Stock: {producto.stock} unidades
      </p>
      
      <button style={{
        width: "100%",
        padding: "8px 16px",
        backgroundColor: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: 6,
        cursor: "pointer",
        fontSize: 14,
        fontWeight: 600,
        marginTop: 10,
        transition: "background-color 0.2s"
      }}
      onMouseEnter={(e) => e.target.style.backgroundColor = "#1d4ed8"}
      onMouseLeave={(e) => e.target.style.backgroundColor = "#2563eb"}>
        Agregar al carrito
      </button>
    </div>
  );
}