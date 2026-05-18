import { useState } from "react"

const NameForm = () => {
    const [name, setName] = useState("")

    return (
        <>
            <input type="text"
                placeholder="Type your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
            />

            <p>Hellouuu, {name || "my G"}</p>
        </>
    )   
}

export default NameForm