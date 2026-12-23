import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
   
 let [counter, setCounter] = useState(15)
  const addValue = () => {
    console.log("clicked ",counter)
    //counter = counter + 1  
    setCounter(counter + 1)
  }

  const removeValue = () => {
     
    //counter = counter - 1  
    setCounter(counter - 1)
     
  }

  return (
    <>
      <h1>Counter App</h1>
      <h2>Counter value: {counter}</h2>

      <button
      onClick = {addValue}>Add value</button>
      <br />
      <button
      onClick = {() => setCounter(counter - 1)}>Remove value</button>
      <p>footer : {counter} </p>



    </>
  )
}

export default App
