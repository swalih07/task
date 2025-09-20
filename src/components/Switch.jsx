import { useState } from "react";

function Switch(){
    const [color,setColor]=useState("light")

    const changeColor=()=>{
        if(color==="light"){
            setColor("dark")
        }else{
            setColor("light")
        }
    }
    return(
        <div
        style={{
            backgroundColor:color==="light"?"white":"black",
            color:color==="light"?"black":"white",
            height:"100vh",
            textAlign:"center",
            padding:0,
            margin:0

        }}
        >
            <h1>{color==="light"?"🌞 Light Theme":"🌙 Dark Theme"}</h1>
            <button onClick={changeColor}>
                Switch To {color==="light"?"dark":"light"}
            </button>


        </div>
    )
}

export default Switch