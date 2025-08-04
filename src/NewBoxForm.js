import React, {useState} from 'react';
import { addBox } from './BoxList';



const NewBoxForm = ({ addBox }) => {
    const initialState = {
        backgroundColor : '',
        width: '',
        height: '',

    }

    const [formData, setFormData] = useState(initialState)
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(box => ({
            ...box, 
            [name]: value,
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        addBox(formData.backgroundColor, formData.width, formData.height);
        alert(`data of background color to ${formData.backgroundColor} and ${formData.width} and ${formData.height} updated!`)
        
    }
   

    return (
        <form onSubmit = {handleSubmit}>
            <label htmlFor = 'backgroundColor'>backgroundColor</label>
            <input
                
                id = 'backgroundColor'
                type = 'text'
                name = 'backgroundColor' 
                value = {formData.name}
                onChange = {handleChange}/>
            <label htmlFor = 'width'>width</label>
            <input
                id = 'width'
                type = 'text'
                name = 'width' 
                value = {formData.name}
                onChange={handleChange}/>
            <label htmlFor = 'height'>height</label>
            <input
                id = 'height'
                type = 'text'
                name = 'height'
                value = {formData.name}
                onChange={handleChange} />
            <button>Submit</button>
        </form>
    )

}


export default NewBoxForm;
