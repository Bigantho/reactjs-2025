import { useEffect, useState } from "react"

  const SearchPost = () => {
    const [query, setQuery] = useState("")
    const [posts, setPosts] = useState([])

    useEffect(()=>{
         if (query) {
             fetch(`https://jsonplaceholder.typicode.com/posts?title_like=${query}`)
          .then(response => response.json())
          .then(data => setPosts(data));
         }
    },[query]) // Everytime query change it will fire the API

    return(
         <>
            <h1>Post</h1>
            <input type="text"  placeholder="Search by title" value={query} onChange={(event) => setQuery(event.target.value)}/>
            <ul>
                {
                    posts.map((e, index) => (
                        <li key={e.id}>{e.title}</li>
                    ))
                }
            </ul>
        </>
    )
  }

  export default SearchPost