import { useState } from "react";

// useState , count = 2, setCount
// setCount count ki value ko update kar sakte ho, and App function ko re-render kar sakte

function App(){

  const [count,setCount] = useState(0); // let [count,setCount]= useState(0);
 
  
  // let count = 0;
  // function increaseNumber(){
  //   count++;
  //   //console.log(count);
  //   const para = document.querySelector('p');
  //   para.textContent  = `Counter : ${count}`;
  //   const button = document.querySelector('button');
  //   button.textContent = `Increment : ${count}`;
  // }

  function increaseNumber (){
    // count++;

    setCount(count+1);


    // //this is use for let
    // setCount(count);
  }

  return(
    <>
      <p>Counter:{count}</p>
      <button onClick={increaseNumber}>Increase : {count}</button>
    </>
  )
}
export default App