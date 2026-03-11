import Days from "./Days"
<link rel="stylesheet" href="html.css" />
function Month({mes, setMesSeleccionado, mesSeleccionado}) {

    const seleccionado = mesSeleccionado === mes

    return (

        <div>

            <div
                onClick={()=>setMesSeleccionado(mes)}
                style={{
                    background: seleccionado ? "#2c7be5" : "#f1f1f1",
                    color: seleccionado ? "white" : "black",
                    padding:"10px",
                    borderRadius:"6px",
                    textAlign:"center",
                    cursor:"pointer",
                    fontWeight:"bold"
                }}
            >
                {mes}
            </div>

            {seleccionado && <Days mes={mes}/>}

        </div>

    )
}

export default Month