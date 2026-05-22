import { useEffect, useState } from "react"

const UserListWithLoading = () => {
    const [users, setUsers] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {

        const fetchUsers = async () => {

            try {
               const response =  await fetch("https://jsonplaceholder.typicode.com/users")
                    
               if(!response.ok){
                throw new Error("Error al obtener la informacion")
               }
               
               const data = await response.json()
               setUsers(data)
            } catch (error) {
                // setIsLoading(false)
                setError(error)
            } finally{
                setIsLoading(false)
            }
        }

        fetchUsers()
   
    }, [])

    if (isLoading) {
        return <p>Loading...</p>
    }
    if (error) {
        return <p>Erorr: {error.message}</p>
    }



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

export default UserListWithLoading