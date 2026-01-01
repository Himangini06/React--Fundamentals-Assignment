import React, { useState } from 'react'

function Eventhandling() {
    const [text, setText] = useState("Not Clicked");
    const [name, setName] = useState("")
    const handlechange = () => {
        setText("Clicked")
    }

    return (
        <div>
            <h2>Event Handling Tasks</h2>
            
            {/* task1  */}
            <p>{text}</p>
            <button onClick={handlechange}>Change</button>
            <br />

            {/* task2  */}
            <form>
                <label htmlFor="dynamicInput">Type Your name: </label>
                <input type="text" style={{ padding: "5px", margin: "10px" }}
                    value={name}
                    placeholder='Your name'
                    onChange={(e) => { setName(e.target.value) }}></input>
            </form>
            <p>
                <strong>Name is:</strong> {name}
            </p>
        </div>
    )
}

export default Eventhandling
