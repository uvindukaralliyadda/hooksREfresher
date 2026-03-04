import React from 'react'
import { useState } from 'react';

const Callbacks = () => {

    const [counter,setCounter]=useState(0);

  return (
    <div className='hooks'>
      <h1>{counter}</h1>
      <button onClick={()=>setCounter(prev=>prev+1)}>Click Here</button>
    </div>
  )
}

export default Callbacks
