import {useState} from 'react';
import CounterButton from './CounterButton';
import './Counter.css';

export default function Counter(){

    // useState is a hook which allows us to have state variables in functional components. It returns an array with two elements. The first element is the current state and the second element is a function which allows us to update the state. We can use array destructuring to get these two elements in separate variables. We can have multiple state variables in a component by calling useState multiple times
    const [count, setCount] = useState(0)

    function incrementCounterParentFunction(by){
        setCount(count+by);
    }

    function decrementCounterParentFunction(by){
        setCount(count-by);
    }

    function resetCounter(){
        setCount(0);
    }

    return (
        <>
            <span className="totalcount">{count}</span>
            <CounterButton by= {1} 
                incrementParent={incrementCounterParentFunction} 
                decrementParent={decrementCounterParentFunction}/>

            <CounterButton by= {2} 
                incrementParent={incrementCounterParentFunction} 
                decrementParent={decrementCounterParentFunction}/>

            <CounterButton by= {5} 
                incrementParent={incrementCounterParentFunction}
                decrementParent={decrementCounterParentFunction}/>
            <button className="resetButton" onClick={resetCounter}>
                Reset Counter
            </button>
            
        </>
    );
}