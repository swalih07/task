import { useState } from "react"

function Form(){
    const[email,setEmail]=useState("")
    const[error,setError]=useState("")
    const handleSubmit = (e) => {
  e.preventDefault(); 
    
    if(!email.includes("@")){
        setError("❌ Please enter a valid email address")
    }else{
        setError("")
        alert("✅ Form submitted successfully!")
    }

}
    return(
        <div>
            <h2>Form Validation</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" 
                placeholder="Enter Your Email..."  
                value={email} 
                 
                onChange={(e)=>setEmail(e.target.value)}
                />
                {error && <p style={{color :"red"}}>{error}</p>}
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}


export default Form;