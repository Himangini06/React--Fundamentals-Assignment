import React, { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(1)
  return (
    <div>
     <button onClick={()=>{setCount(i => i-1)}}>-</button>
      <div> <h2>{count}</h2>
       <button onClick={()=>{setCount(i => i+1)}}>+</button></div>
    </div>
  )
}

export default Counter
