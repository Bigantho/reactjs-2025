import { useState } from "react"

const Counter = () => {

    // React Hook to manage, variable states and values
    const [count, setCount] = useState(0)


    return (

        <div>
            <p>The counter is: {count}</p>

            <button onClick={() => setCount(count + 1)}> One More</button>
            <button onClick={() => setCount(count - 1)}> One Less</button>

        </div>
    )
}


export default Counter;