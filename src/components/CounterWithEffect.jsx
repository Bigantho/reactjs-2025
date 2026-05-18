import { useEffect, useState } from "react"

const CounterWithEffect = () => {


    const [count, setCount] = useState(0)


    // This Hook will be fire once it detects that the "count" field change, it wont be fire on the render.
    useEffect(() => {
        console.log(`The counter changed to: ${count} `);

    }, [count])

    return (

        <div>
            <p>The counter is: {count}</p>

            <button onClick={() => setCount(count + 1)}> One More</button>

        </div>
    )
}

export default CounterWithEffect