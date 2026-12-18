import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  let[counter,setCounter]=useState(15)
  //setCounter ka name hmm change kar skata ha jasa umair,js,react kuch bi
  // let counter= 15;
  const addvalue=()=>{
    if(counter < 20){
      setCounter(counter+1);
    }
    // counter = counter + 1;
    // setCounter(counter+1);
     console.log("clicked",counter);
    // console.log("value added",Math.random());
  }// math.random ka matkab her bar aik value generate ho rahi

  const removevalue=()=>{
    if(counter>0){
      setCounter(counter-1);
    }
    // setCounter(counter-1);
  }

  return (
    <>
    <h1>javaScript and react</h1>
    <h2>counter value:{counter}</h2>

    <button
    onClick={addvalue}>add value{counter}</button>
    <br />
    <button
    onClick={removevalue}>remove value{counter}</button>
    <p>footer:{counter}</p>
    </>
  )
}

export default App
