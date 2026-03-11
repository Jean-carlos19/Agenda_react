import Day from "./Day"

function Days({mes}) {

    const dias = Array.from({length:30},(_,i)=>i+1)

    return(

        <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(7,1fr)",
            gap:"5px",
            marginTop:"10px"
        }}>

            {dias.map((dia)=>(
                <Day
                    key={dia}
                    dia={dia}
                    mes={mes}
                />
            ))}

        </div>

    )
}

export default Days