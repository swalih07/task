import { useState,useEffect } from "react";

function Task2(){
    const[api,setApi]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/quotes")
        .then((response)=>response.json())
        .then((data)=>{
            setApi(data.quotes.slice(0,10))
        })
        .catch((error)=>console.log("Error fetching",error))
    },[])
    return(
        <div>
             <h1>Server Data</h1>
             {api.map((item)=>(
                <h1 key={item.id}>{item.quote}</h1>
             ))}

        </div>
    )
}

export default Task2