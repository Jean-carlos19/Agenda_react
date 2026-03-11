import React, { useState } from "react";

// --- 1. DATOS DE LOS MESES ---
const MESES = [
  { nombre: "Enero", dias: 31 },
  { nombre: "Febrero", dias: 28 }, // Podrías ajustar para bisiestos luego
  { nombre: "Marzo", dias: 31 },
  { nombre: "Abril", dias: 30 },
  { nombre: "Mayo", dias: 31 },
  { nombre: "Junio", dias: 30 },
  { nombre: "Julio", dias: 31 },
  { nombre: "Agosto", dias: 31 },
  { nombre: "Septiembre", dias: 30 },
  { nombre: "Octubre", dias: 31 },
  { nombre: "Noviembre", dias: 30 },
  { nombre: "Diciembre", dias: 31 },
];

// --- 2. COMPONENTE PARA EL DÍA (CUADRÍCULA) ---
function DayMinimal({ dia, isSelected, onSelectDay }) {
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
        transition: "all 0.2s ease",
        boxShadow: isSelected ? "0 4px 10px rgba(33, 150, 243, 0.2)" : "none",
      }}
    >
      <strong style={{ fontSize: "1.2rem", color: isSelected ? "#1976d2" : "#444" }}>
        {dia}
      </strong>
    </div>
  );
}

// --- 3. COMPONENTE PARA EL PANEL DETALLADO ---
function DayPanel({ dia, mes, onClose }) {
  const [eventos, setEventos] = useState([]);
  const [texto, setTexto] = useState("");

  const agregarEvento = () => {
    if (texto.trim() === "") return;
    setEventos([...eventos, { id: Date.now(), texto }]);
    setTexto("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: "25px", fontFamily: "sans-serif" }}>
      <button onClick={onClose} style={{ alignSelf: "flex-end", border: "none", background: "none", fontSize: "28px", cursor: "pointer", color: "#ccc" }}>×</button>
      
      <div style={{ marginBottom: "30px" }}>
        <p style={{ color: "#2196f3", fontWeight: "bold", margin: 0, fontSize: "0.9rem" }}>{mes.toUpperCase()}</p>
        <h2 style={{ margin: 0, fontSize: "2.5rem", color: "#333" }}>Día {dia}</h2>
      </div>

      <div style={{ flexGrow: 1, overflowY: "auto" }}>
        {eventos.length === 0 ? (
          <p style={{ color: "#aaa", textAlign: "center", marginTop: "50px" }}>No hay eventos guardados.</p>
        ) : (
          eventos.map(e => (
            <div key={e.id} style={{ background: "#f8f9fa", padding: "15px", marginBottom: "10px", borderRadius: "12px", border: "1px solid #eee", color: "#555" }}>
              {e.texto}
            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: "20px" }}>
        <input 
          value={texto} 
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && agregarEvento()}
          placeholder="¿Qué tienes planeado?" 
          style={{ width: "100%", height: "50px", padding: "0 15px", borderRadius: "12px", border: "2px solid #eee", fontSize: "1rem", outline: "none", boxSizing: "border-box" }}
        />
        <button onClick={agregarEvento} style={{ width: "100%", height: "50px", background: "#2196f3", color: "white", border: "none", borderRadius: "12px", marginTop: "10px", fontSize: "1rem", fontWeight: "bold", cursor: "pointer" }}>
          Guardar Nota
        </button>
      </div>
    </div>
  );
}

// --- 4. APP PRINCIPAL ---
export default function App() {
  const [mesActualIdx, setMesActualIdx] = useState(0); // 0 = Enero
  const [selectedDay, setSelectedDay] = useState(null);

  const irMesAnterior = () => {
    setMesActualIdx(prev => (prev === 0 ? 11 : prev - 1));
    setSelectedDay(null);
  };

  const irMesSiguiente = () => {
    setMesActualIdx(prev => (prev === 11 ? 0 : prev + 1));
    setSelectedDay(null);
  };

  const mesActual = MESES[mesActualIdx];
  const diasArr = Array.from({ length: mesActual.dias }, (_, i) => i + 1);

  return (
    <div style={{ minHeight: "100vh", background: "#f0f2f5", padding: "40px 20px", fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        
        {/* ENCABEZADO DE NAVEGACIÓN */}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          marginBottom: "30px",
          background: "white",
          padding: "20px 30px",
          borderRadius: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
        }}>
          <button onClick={irMesAnterior} style={navButtonStyle}>{"<"}</button>
          <h1 style={{ margin: 0, fontSize: "1.8rem", color: "#333", minWidth: "200px", textAlign: "center" }}>
            {mesActual.nombre} 2026
          </h1>
          <button onClick={irMesSiguiente} style={navButtonStyle}>{">"}</button>
        </div>

        {/* CUADRÍCULA DEL CALENDARIO */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(7, 1fr)", 
          gap: "15px",
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
        }}>
          {/* Etiquetas de los días de la semana (Opcional pero ayuda mucho) */}
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(d => (
            <div key={d} style={{ textAlign: "center", color: "#bbb", fontWeight: "bold", fontSize: "0.8rem", marginBottom: "10px" }}>{d}</div>
          ))}
          
          {diasArr.map(d => (
            <DayMinimal 
              key={`${mesActual.nombre}-${d}`} 
              dia={d} 
              isSelected={selectedDay === d}
              onSelectDay={() => setSelectedDay(d)}
            />
          ))}
        </div>
      </div>

      {/* PANEL LATERAL (MODAL) */}
      {selectedDay && (
        <div 
          style={{ position: "fixed", top: 0, right: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "flex-end", zIndex: 1000 }}
          onClick={() => setSelectedDay(null)}
        >
          <div 
            style={{ width: "450px", background: "white", height: "100%", boxShadow: "-10px 0 30px rgba(0,0,0,0.1)", animation: "slideIn 0.3s ease-out" }}
            onClick={(e) => e.stopPropagation()}
          >
            <DayPanel 
              dia={selectedDay} 
              mes={mesActual.nombre} 
              onClose={() => setSelectedDay(null)} 
            />
          </div>
        </div>
      )}

      {/* Estilo para la animación simple */}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

const navButtonStyle = {
  background: "#f0f2f5",
  border: "none",
  width: "45px",
  height: "45px",
  borderRadius: "50%",
  fontSize: "1.2rem",
  cursor: "pointer",
  color: "#2196f3",
  fontWeight: "bold",
  transition: "all 0.2s"
};