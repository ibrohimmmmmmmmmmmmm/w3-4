import React, {useState,useEffect} from 'react'
import axios from "axios";

const url = "http://37.27.29.18:8001/api/to-dos" 

export default function PractingCrud() {
    const [todo,setTodo] = useState([])
    async function getTodo() {
        try {
            const {data} = await axios.get(url) ;
            setTodo(data.data)
            console.log(data.data)
        } catch (error) {
            console.error(error);
            
        }
    }
    useEffect(() => {
        getTodo()
    },[])
  return (
    <>
     {todo.map((el) => (
        <h1 key={el.id}>{el.name}</h1>
     ))}
    </>
  )
}
