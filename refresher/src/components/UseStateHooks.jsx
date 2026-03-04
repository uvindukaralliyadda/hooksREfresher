import React from 'react'
import { useState} from 'react';

const UseStateHooks = () => {

    const [car,setCar]=
    useState({
          brand:"Ferrari",
          color:"Red",
          model:"Roma",
          year:"2023",
        });

  const changeColor = () =>{
    setCar((prev)=> {
      return{...prev, color:"blue" }
    });
  }

  return (
    <div>
       <h1>My {car.brand}</h1>
      <h2 >It is a {car.color} {car.model} from {car.year}</h2>
      <button onClick={changeColor}>Color</button>
    </div>
  )
}

export default UseStateHooks
