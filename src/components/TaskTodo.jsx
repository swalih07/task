import { useState } from "react"
function TaskTodo(){
    const [text,setText]=useState("")
    const [newText,setNewText]=useState([])
     
    /*Add*/
    const addtodo=()=>{
        if(text.trim()==="")return;
        setNewText([...newText,text])
        setText("")
    }
    /*Delete*/
    const deletetodo=(index)=>{
        const newtodo=newText.filter((_,i)=>i !==index)
        setNewText(newtodo);
    }
    
    return (
        <div>
        <input 
        type="text" 
        placeholder="Enter your List..."
        value={text}
        onChange={(e)=>setText(e.target.value)}
        />
        <button onClick={addtodo}>Add to do</button>
        <ol>
            {newText.map((todo,i)=>(
                <li key={i}>
                    {todo}
            
                <button onClick={()=>deletetodo(i)}>Delete ToDO</button>
                </li>
            ))}
        </ol>
        </div>
    )
}

export default TaskTodo