import React, {useState} from 'react';
import Todo from'./Todo';
import NewTodoForm from './NewTodoForm.js';


function TodoList() {
    //state
    const [todos, setTodos] = useState([]);
    //functions

    const addTodo = newTodo => {
        setTodos(todos => [...todos, newTodo]);
    }

    const deleteTodo = (id) =>  {
        //code here
     
    setTodos(todos => todos.filter(todo => todo.id !== id))
    

    } 
   

    return (
        <div>
            <h3>Todo List!</h3>
            <ul>
            {todos.map((todo) => (
                    <Todo task={todo.task} id = {todo.id} key={todo.id} deleteTodo={deleteTodo}/>
                  ))}

            
            </ul>
            <NewTodoForm addTodo={addTodo}/>
            
        </div>
    )

}
export default TodoList;