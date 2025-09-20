
function ToLoggin(){
    const loggin=false;
    const fruits = ["Apple", "Banana", "Mango"];
    return(
        <>
            {loggin ? (<h1>Welcome to this web Page</h1> ): 
            (<h1>Loggin this Web Page</h1>)}
            
    

    
        <ul>
            {fruits.map((fruit, index) => (
                <li key= {index}>{fruit}</li>
            ))}
        </ul>
    


        </>
    )
}

export default ToLoggin;