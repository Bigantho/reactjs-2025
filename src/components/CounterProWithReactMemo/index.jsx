import React, { useState , useCallback, useMemo} from "react"

const Child = React.memo(({counter}) => {
    return <p>Counter: {counter}</p>
})

function ExpensiveCalc ({num}){
    const result = useMemo(() => {
        console.log("Calculando");
        return num * 2;

    }, [num])

    return <p>Resultado: {result}</p>
}

function CounterProWithReactMemo(){
    const [counter, setCounter]  = useState(0)

    const increment = useCallback(() => {
        setCounter(prev => prev + 1)

    })
    
    
    return (
        <>
            <button onClick={increment}>
                Increment
            </button>

            <Child counter={counter} />

            <ExpensiveCalc num={counter}/>
        </>
    )
}

export default CounterProWithReactMemo