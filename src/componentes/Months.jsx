import Month from "./Month"

function Months({setMesSeleccionado, mesSeleccionado}) {

    const meses = [
        "Enero","Febrero","Marzo","Abril",
        "Mayo","Junio","Julio","Agosto",
        "Septiembre","Octubre","Noviembre","Diciembre"
    ]

    return (

        <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(4,1fr)",
            gap:"10px",
            marginTop:"30px"
        }}>

            {meses.map((mes,index)=>(
                <Month
                    key={index}
                    mes={mes}
                    setMesSeleccionado={setMesSeleccionado}
                    mesSeleccionado={mesSeleccionado}
                />
            ))}

        </div>

    )
}

export default Months