import { useState } from "react"

const CounterTS = () => {
    const [count, setCount] = useState<number>(0)

    const increment = () => setCount(prev => prev + 1 )
    return(
        <>
            <h1>Increment: {count}</h1>
            <button onClick={increment}>Increment</button>
        
        </>
    )
}

export default CounterTS