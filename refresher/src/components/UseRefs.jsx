import React, { useEffect,useState ,useRef } from 'react'


const UseRefs = () => {

const [value, setValue] = useState(0);
const count=useRef(0);

const inputElem=useRef();

const btnClicked = () =>{
  console.log(inputElem.current);
}

useEffect(()=>{
  count.current=count.current+1;
});




  return (
    <div className='hook'>
      <button onClick={()=>{setValue(prev=>prev-1)}}>-1</button>
      <h2>{value}</h2>
      <button onClick={()=>{setValue(prev=>prev+1)}}>+1</button>
      <h1>Render Count:{count.current}</h1>

      <input type='text' ref={inputElem}/>
      <button onClick={btnClicked}>Click Here</button>
    </div>
  )
}

export default UseRefs
