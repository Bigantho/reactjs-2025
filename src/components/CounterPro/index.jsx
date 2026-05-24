import { useReducer } from "react"

const reducer = (state, action) => {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 }
            break;
        case "decrement":
            return { count: state.count - 1 }

            break;


        default:
            return state
            break;
    }
}

const CounterPro = () => {
    const [state, dispatch] = useReducer(reducer, {count: 0})

    return (
        <>
            <p> Contador: {state.count}</p>
            <button onClick={() => dispatch({ type: "increment"})}>Increment</button>
            <button onClick={() => dispatch({ type: "decrement"})}>Decrement</button>
        </>
    )

}

export default CounterPro