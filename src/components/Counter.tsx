import { useEffect, useState } from "react"

const Counter =()=>{
    const [counter, setCounter] = useState(0)
    // let counter=5
    useEffect(()=>{
        if (counter===10) {
            console.log("you reached");
            
        }
    }, [counter])

    const handleIncrement= ()=>{
        setCounter(counter + 1)
    }
    const handleDecrement = ()=>{
        setCounter(counter - 1)
    }
    return(
        <div>
        <span className="count">{counter}</span>
        <div>
            <button onClick={handleDecrement}disabled={!counter}>Decrement</button>
            <button onClick={handleIncrement}>Increment</button>
        </div>
        </div>
    )
}

export default Counter