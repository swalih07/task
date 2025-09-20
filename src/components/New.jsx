import { useState } from "react";

function New(){
    const[text,setText]=useState("")
    const[newText,setNewText]=useState([])

    const addButton=()=>{
        if(text.trim()==="")return;
        setNewText([...newText,text])
        setText("")
    }

    const deleteButton=(index)=>{
        const newtodo=newText.filter((_,i)=>i !==index)
        setNewText(newtodo)
    }
    return(
        <div>
            <input 
            type="text"
            placeholder="Enter value...."
            value={text}
            onChange={(e)=>setText(e.target.value)} 
            />
            <button onClick={addButton}>Add</button>
            <br />
            <ol>
               {newText.map((todo,i)=>(
                <li key={i}>
                    {todo}
                    <button onClick={()=>deleteButton(i)}>Delete todo</button>
                    </li>
            
               ))}
            </ol>
        </div>
    )
}


export default New