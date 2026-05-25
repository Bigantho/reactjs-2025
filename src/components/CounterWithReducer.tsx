import { useReducer } from "react"

type State = { count: number }
type Action = { type: "increment" | "decrement"}


const reducer = (state: State, action: Action): State => {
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

const CounterWithReducer = () => {
    const [state, dispatch] = useReducer(reducer, {count: 0})

    return (
        <>
            <p> Contador: {state.count}</p>
            <button onClick={() => dispatch({ type: "increment"})}>Increment</button>
            <button onClick={() => dispatch({ type: "decrement"})}>Decrement</button>
        </>
    )

}

export default CounterWithReducer