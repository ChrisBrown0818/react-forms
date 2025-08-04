import React, { useState } from 'react'
import Box from './Box.js'
import NewBoxForm from './NewBoxForm.js'


function BoxList(){
//state here
const [boxes, setBoxes] = useState([]);
//function here, pass downn to form component
const addBox = (backgroundColor, width, height) => {
    setBoxes(boxes => [...boxes, {backgroundColor, width, height}])
} 






return (
    <div>
        <h3>Box List!</h3>
        <NewBoxForm addBox={addBox} />
        

      {boxes.map((box, i) => (
        <Box backgroundColor={box.backgroundColor} width = {box.width} height = {box.height} key={box.i} />
      ))}
    </div>
    
)
}




 


export default BoxList;