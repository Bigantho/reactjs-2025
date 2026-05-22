import { useEffect, useState } from "react"

const UserList = () => {
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => setUsers(data))
            .catch((error) => console.error("Error fetching data: ", error))
    }, [])


    return (
        <>
        <h1>User List</h1>
        <ul>
            {
                users.map((e, index) => (
                    <li key={e.id}>{e.name} -  living on {e.address.city}</li>
                ))
            }
        </ul>
        </>
    )
}

export default UserList