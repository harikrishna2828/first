import React from 'react';
import {Routes, Route, Link} from 'react-router-dom';
import { useState } from 'react';
import { useTodo } from './todoprovider';

function Home() {
  const [text, setText]= useState('');
  const { todos , addTodo,toggleTodo,deleteTodo } = useTodo();
  const submitHandler= (e) =>{
    e.preventDefault();
    if(!text.trim()) return;
    addTodo(text);
    setText('');
  };

  return (
    <div style={{padding:"20px"}}> 
    <h2>Todo App</h2> 
      
      <form onsubmit={submitHandler}>
        <label>enter the task :</label>
        <input type="text" placeholder="add todo " value={text} onChange={(e)=> setText(e.target.value)} required /><br/>
        <button type="submit">Add</button><br/>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} >
              <span onClick={() => toggleTodo(todo.id)}
              style={{textDecoration: todo.completed ? 'line-through' : 'none', cursor: 'pointer'}}>
                {todo.text}
              </span>
              <button onClick={() => deleteTodo(todo.id)} style={{marginLeft: '10px'}}>Delete</button>
              
            </li>
          ))}
        </ul>
      </form>
    </div>
  );
}

function About() {
  return <h3 style={{padding: '20px'}}>simple todo application</h3>;

}
 
export default function App() {
  return (
    <nav style = {{padding: '10px',background:"white"}}>
      <Link to = "/" style={{color: "green", marginRight: '10px'}}>Home</Link>
      <Link to = "/about" style={{color: "green"}}>About</Link>

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
      </Routes>
    </nav>
  );
}
