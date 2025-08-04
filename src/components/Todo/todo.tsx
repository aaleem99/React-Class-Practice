import { useState, type ChangeEvent, type FormEvent } from 'react'
import './todo.css'
const Todo = ()=>{
    const [newTask, setNewTask]=useState('')
    const [todos, setTodos]=useState([
        'Go to Gym',
        'to finish react assignment',
        'purchase grocerries'
    ])
        const handleNewTask=(e:ChangeEvent<HTMLInputElement>)=>{
            setNewTask(e.target.value)
        }
        const handleSubmit =(e:FormEvent<HTMLFormElement>)=>{
            e.preventDefault()
            if(!newTask.trim()){
                alert("input can not be empty")
                return
            }
            setTodos([newTask,...todos])
            setNewTask('')
        }
        const handleDeleteTodo = (text:string)=>{
            const delTodo = todos.filter((todo)=>todo!==text)
                setTodos(delTodo)
        }
    
    return<div>
        <form action="" className="todo-form" onSubmit={handleSubmit}>
            <label htmlFor="todo">What you Want to do?</label>
            <input type="text"
            id="todo"
            value={newTask} 
            onChange={handleNewTask}
            placeholder="type your todo" />
            <button type="submit">Submit</button>
        </form>
        <ul className='todo-list'>
            {todos.map((todo, index)=>(
                <li key={index}>{todo}<button>Edit</button><button onClick={()=>handleDeleteTodo(todo)}>Delete</button></li>
            )
            )}
        </ul>
    </div>
}

export default Todo