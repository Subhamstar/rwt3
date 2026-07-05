import { useState } from "react"

export default function Count1(){
    const[count,setCount]=useState<number>(0);
    return(
        <>
        <h1>Count : {count}</h1>
        <button type="button"
        onClick={()=>setCount((prevcount)=>prevcount+1)}>Increment</button>
        </>
    )
}