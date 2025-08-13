import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Card from './Component/card'
 
import './App.css'

function App() {
  const [counter, setCount] = useState(15);

  //let counter = 15

  const addValue= () =>{
    //counter = counter+1
    setCount(counter+1)
    setCount(counter+1)
    setCount(counter+1)
    setCount(counter+1)
  }

  return (
    <>
       
    </>
  )
}

export default App
