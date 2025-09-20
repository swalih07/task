import { useState,useEffect } from "react";
function Effect(){
        const[count,setCount]=useState(0)
        const[counter,setCounter]=useState(0)
        useEffect(()=>{
            {console.log("Side Effect")}
        },[counter,count])
        return(
            <div>
                <h1>Counter :{count}</h1>
                <button onClick={()=>setCount(count+1)}>+</button>
                <br />
                <br />
                <h1>Counter :{counter}</h1>
                <button onClick={()=>setCounter(counter-1)}>-</button>
                {/* {console.log("Side Effect")} */}
                
            </div>
        )
    
}

export default Effect