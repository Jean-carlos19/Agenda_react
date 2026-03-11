// src/components/DayComponents.jsx
import { useState } from "react";

// Componente para la cuadrícula pequeña
export function DayMinimal({ dia, onSelectDay, isSelected }) {
  return (
    <div
      onClick={onSelectDay}
      style={{
        aspectRatio: "1",
        background: isSelected ? "#e3f2fd" : "#fff",
        border: isSelected ? "2px solid #2196f3" : "1px solid #eee",
        borderRadius: "12px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        transition: "all 0.2s",
      }}
    >
      <strong style={{ fontSize: "20px", color: isSelected ? "#1976d2" : "#333" }}>
        {dia}
      </strong>
    </div>
  );
}

// Componente para el panel lateral detallado
export function DayPanel({ dia, mes }) {
  const [eventos, setEventos] = useState([]);
  const [texto, setTexto] = useState("");

  const agregarEvento = () => {
    if (texto.trim() === "") return;
    setEventos([...eventos, { id: Date.now(), texto }]);
    setTexto("");
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h2>{dia} de {mes}</h2>
      <div style={{ flexGrow: 1, overflowY: "auto" }}>
        {eventos.map(e => (
          <div key={e.id} style={{ background: '#f0f0f0', padding: '10px', marginBottom: '5px', borderRadius: '8px' }}>
            {e.texto}
          </div>
        ))}
      </div>
      <div style={{ marginTop: '20px' }}>
        <input 
          value={texto} 
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Nueva nota..."
          style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', marginBottom: '10px' }}
        />
        <button onClick={agregarEvento} style={{ width: '100%', padding: '12px', background: '#2196f3', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
          Guardar Nota
        </button>
      </div>
    </div>
  );
}