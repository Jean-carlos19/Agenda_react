/*import { useState } from "react"

function Day({dia, mes}) {

    const [eventos, setEventos] = useState([])
    const [texto, setTexto] = useState("")

    const agregarEvento = () => {

        if(texto.trim() === "") return

        const nuevoEvento = {
            id: Date.now(),
            texto: texto
        }

        setEventos([...eventos,nuevoEvento])
        setTexto("")
    }

    const eliminarEvento = (id) => {

        const nuevos = eventos.filter(e => e.id !== id)
        setEventos(nuevos)

    }

    return(

        <div style={{
           /* border:"1px solid #ddd",
            minWidth: "100%",
            padding:"8px",
            fontSize:"13px",
            background:"#fafafa",
            display:"flex",
            flexDirection:"column",
            gap:"12px",
            justifyContent:"space-between",
            borderRadius:"6px",*/

       /* }}>

            <strong>{dia}</strong>

            <div>
                {eventos.map((evento)=>(
                    <div key={evento.id} style={{
                        background:"#e3f2fd",
                        marginTop:"3px",
                        padding:"2px",
                        borderRadius:"3px",
                        display:"flex",
                        justifyContent:"space-between"
                    }}>

                        {evento.texto}

                        <button
                        onClick={()=>eliminarEvento(evento.id)}
                        style={{
                            border:"none",
                            background:"red",
                            color:"white",
                            cursor:"pointer"
                        }}>
                        </button>

                    </div>
                ))}

            </div>

            <input
                value={texto}
                onChange={(e)=>setTexto(e.target.value)}
                placeholder="Nuevo Evento"
            style={{
                width:"100%",
                marginTop:"6px",
                fontSize:"13px",
                padding:"6px",
                height:"35px",
                borderRadius:"6px",
                border:"1px solid #ccc",
                boxSizing:"border-box"
            }}
/>

            <button
            onClick={agregarEvento}
            style={{
                width:"100%",
                marginTop:"2px",
                fontSize:"11px"
            }}
            >
                +
            </button>

        </div>

    )
}

export default Day

*/


import { useState } from "react";

function Day({ dia, mes }) {
  const [eventos, setEventos] = useState([]);
  const [texto, setTexto] = useState("");

  const agregarEvento = () => {
    if (texto.trim() === "") return;

    const nuevoEvento = {
      id: Date.now(),
      texto: texto,
    };

    setEventos([...eventos, nuevoEvento]);
    setTexto("");
  };

  const eliminarEvento = (id) => {
    const nuevos = eventos.filter((e) => e.id !== id);
    setEventos(nuevos);
  };

  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        minWidth: "150px", // Aumentamos el ancho mínimo
        minHeight: "180px", // Damos una altura base para que no salte al agregar
        padding: "12px",
        fontSize: "14px",
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        borderRadius: "12px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        transition: "transform 0.2s",
      }}
    >
      <strong style={{ color: "#333", fontSize: "16px" }}>{dia}</strong>

      <div style={{ flexGrow: 1, overflowY: "auto", maxHeight: "100px" }}>
        {eventos.map((evento) => (
          <div
            key={evento.id}
            style={{
              background: "#f0f7ff",
              marginBottom: "6px",
              padding: "6px 10px",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderLeft: "4px solid #2196f3",
              fontSize: "12px",
              color: "#444"
            }}
          >
            <span style={{ overflowWrap: "anywhere" }}>{evento.texto}</span>
            <button
              onClick={() => eliminarEvento(evento.id)}
              style={{
                border: "none",
                background: "#ff5252",
                color: "white",
                cursor: "pointer",
                borderRadius: "50%",
                width: "18px",
                height: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                marginLeft: "5px",
                flexShrink: 0
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "auto" }}>
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && agregarEvento()} // Agregar con Enter
          placeholder="Escribir nota..."
          style={{
            width: "100%",
            fontSize: "14px",
            padding: "10px",
            height: "40px", // Más alto para mejor usabilidad
            borderRadius: "8px",
            border: "2px solid #eee",
            boxSizing: "border-box",
            outline: "none",
            transition: "border-color 0.3s"
          }}
          onFocus={(e) => e.target.style.borderColor = "#2196f3"}
          onBlur={(e) => e.target.style.borderColor = "#eee"}
        />

        <button
          onClick={agregarEvento}
          style={{
            width: "100%",
            marginTop: "8px",
            padding: "8px",
            fontSize: "14px",
            fontWeight: "bold",
            backgroundColor: "#2196f3",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "background 0.3s"
          }}
          onMouseOver={(e) => e.target.style.background = "#1976d2"}
          onMouseOut={(e) => e.target.style.background = "#2196f3"}
        >
          Agregar
        </button>
      </div>
    </div>
  );
}

export default Day;
