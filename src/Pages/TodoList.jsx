import React, { useState } from 'react'

const TodoList = () => {
    const [input , setinput] = useState('');
    const [todo , setTodo] = useState([]);

    const addTodo = () => {
        if(input.trim() === '') {
            return;
        }

        const newTodo = {
            id: Date.now(),
            text : input,
            completed : false
        }

        setTodo([...todo , newTodo]);
        setinput('');
    };

    const toggleChecked = (id) => {
        setTodo(
            todo.map((todo) => {
                if(todo.id === id){
                    return{
                        ...todo,
                        completed : !todo.completed
                    }
                }
                else{
                    return todo;
                }
            })
        )
    }

    const deleteTodo = (id) => {
        setTodo(todo.filter((todo) => todo.id !== id));
    };
  return (
    <div className='main-container'>
        <h1>Todo List</h1>
        <div className='todo-container'>
            <input 
                type="text" 
                placeholder='Enter Todo' 
                value={input}
                onChange={(e) => setinput(e.target.value)}
            />

            <button onClick={() => addTodo()} className='addBtn'>Add Todo</button>
        </div>
        <div className='todoList'>
                {
                    todo.map((todo) => {
                        return (
                            <div className='todo' key={todo.id}>
                                <input type="checkbox" checked={todo.completed} onChange={() => toggleChecked(todo.id)} />
                                <span className={todo.completed ? 'strikethrough' : ''}>{todo.text}</span>
                                <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                            </div>
                        )
                    })
                }
            </div>
    </div>
  )
}

export default TodoList
