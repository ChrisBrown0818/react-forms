import React, {useState} from "react";
import { v4 as uuid } from 'uuid';
import './NewTodoForm.css'





function NewTodoForm({addTodo}) {
    const [task, setTask] = useState('');

    const handleChange = e => {
        setTask(e.target.value);
    };

    const collectTask = e => {
        e.preventDefault();
        addTodo({task,  id: uuid()});
        setTask('');
    };


    return (
        <div className='new-todo-form'>
            <form onSubmit = {collectTask}>
                <label htmlFor = 'task'>
                    Task
                </label>
                <input type = 'text' placeholder='task' name='task' id='task'
                onChange = {handleChange} value = {task}/>
                <button className="button">Add Todo!</button>
            </form>
        </div>
    )

}

export default NewTodoForm;