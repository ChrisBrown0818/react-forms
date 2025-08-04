import React from 'react';
import {deleteTodo} from'./TodoList.js'
import './Todo.css'



function Todo({id = '1', task = 'default todo', deleteTodo}){

    const handleDelete = () => deleteTodo(id);
       

    return (
        <div className='todo-div'>
            
             <li>{task}</li>
            <button onClick={handleDelete}>X</ button>
            
        </div>
       
        
        
    )

}
export default Todo;