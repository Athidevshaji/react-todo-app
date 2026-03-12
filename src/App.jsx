import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [todos,setTodos]=useState([])
  const[todotext,setTodoText]=useState('');
  const handeInputChange=(event)=>{
    console.log('value',event.target.value)
    setTodoText(event.target.value)
  }
  const addTodo=()=>{
    const todoItem={
      todo_text : todotext,
      completed:false
    }
    setTodos([...todos,todoItem]);
    setTodoText('');
  }

  const completeTodo = (index) => {
  const todosCopy = [...todos];

  const item = todosCopy[index];
  item.completed = true;

  setTodos(todosCopy);
} 
const deleteTodo=(index)=>{
  const todosCopy = [...todos];

  todosCopy.splice(index,1)
  setTodos(todosCopy)
}

  return (
    <div className='Container'>
      <h1>Todo App</h1>
      <div className='todo-input'>
        <input type="text" className='todo-input-text' placeholder='Enter todo' value={todotext} onChange={handeInputChange} />
        <button onClick={addTodo}>Add</button>
       

      </div>
       <ul>
        {
          todos.map((todo,index)=>(
          <li className={todo.completed ? "completed":""} key={index.toString()} >
            <span>{todo.todo_text}</span>
            <button className='complete-button' onClick={()=>completeTodo(index)}> complete</button>
            <button className='delete-button' onClick={()=>deleteTodo(index)}>Delete  </button>
          </li>))
        }
          
        </ul>

    </div>
  );
}

export default App
