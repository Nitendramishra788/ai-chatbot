import { useEffect, useState } from "react";
import './App.css'

function App() {
 
  const [message , setMessage] = useState("");

  useEffect( ()=>{
    fetch("http://localhost:3000/api/health")
    .then((response)=> response.json())
    .then((data)=>{
      setMessage(data.message);
    });
  },[]);

  return (
    <>
    <h1>AI chatBot </h1>
    <p>{message}</p>
    </>
    
  )
}

export default App
