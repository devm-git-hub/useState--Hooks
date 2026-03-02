// import React, { useEffect, useState } from 'react'

// const App = () => {

//   const [num, setNum] = useState(0)
//   const [num2, setNum2] = useState(0)

//   useEffect(function () {
//     console.log("UseEffect is Loading!")
//   },[])
//   return (
//     <div>
//       <h1>Num 1 Value is this {num}</h1>
//       <h1>Num 2 Value is this {num2}</h1>
//       <button onClick={ () => {
//         setNum(num+1)
        
//       }}>Click Here!</button>
//       <button onClick={ () => {
        
//         setNum2(num2+1)
//       }}>Click Here!</button>
//     </div>
//   )
// }

// export default App


import React, { useEffect, useState } from 'react'

const App = () => {

const [A, setA]= useState(0)
const [B, setB]= useState(0)

  function countA () {
    console.log('Count A is Running!')
  }

  function countB () {
    console.log('Count B is Running!');
  }


  useEffect(function () {
    countA()
  },[])

  useEffect(function () {
    countB()
  },[])

  return (
    <div>
      <h1>Count A: {A}</h1>
      <h1>Count B: {B}</h1>
      <button onClick={() => setA(A + 1)}>Increment A</button>
      <button onClick={() => setB(B + 1)}>Increment B</button>
    </div>
  )
}

export default App
