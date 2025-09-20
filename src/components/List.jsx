function List(){
    const arry=["apple","banana","chery"];
    const users = [
        { id: 101, name: "Swalih" },
        { id: 102, name: "Rahul" },
        { id: 103, name: "Aswin" },
    ];

    return (
        <ul>
            {arry.map((fruits,index)=>(
                <li key={index}>{fruits}</li>
            ))}
            {users.map((user)=>(
                <li key={user.id}>
                    ID: {user.id}--Name: {user.name}
                </li>

            ))}
        </ul>
    )
}

export default List