import React from 'react';
import './Box.css'

function Box({backgroundColor, width, height}){


    return (
        <div className='Box'
        style = {{
            
            backgroundColor: backgroundColor, 
            width: width, 
            height: height,
        }}>
            <p>Box</p>
        </div>
    )

}


export default Box;