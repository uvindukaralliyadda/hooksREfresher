import React from 'react'
import {useEffect,useState} from 'react'


const UseEffects = () => {

    //useEffect(callbackfunc,dependency)
    const [count, setCount] = useState(0);

   /* useEffect(()=>
    {setTimeout(()=>
        {setCount(count=>count+1);},2000)},
    [count]) */

  return (
    <div className='hooks'>
      <h1>I've rendered {count} times</h1>
    </div>
  )
}

export default UseEffects
