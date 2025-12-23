import { useEffect, useState } from "react";
import "./App.css";
import { CounterUI } from "./CounterUI";
import { useCustmWindowResize } from "./custmWindowResize";

function App() {
const [data, setData]=useState("")
  
useEffect(()=>{
    console.log("Gowthami")
  },[data])
  return (
    <>
      <h1>Redux Tool Kit</h1>
      <CounterUI/>
    </>
  );
}

export default App;
