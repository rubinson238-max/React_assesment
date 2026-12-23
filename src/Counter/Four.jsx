import React from 'react';
import {useState} from "react";

function Four() {
    const [count,setCount] = useState(0)
  return (
    <div>
      <button onClick={()=>setCount(count +1)}>Increment</button>
      <button onClick={()=>setCount(count -1)}>Decrement</button>
      
    </div>
  )
}

export default Four
