import React from 'react'

function Usercard({ name, age, location }) {
    const card = {
        border: "1px solid #ccc",
        background: "rgba(0, 120, 200, 0.4)",
        borderRadius: "4px",
        padding: "16px",
        width: "200px",
        margin : "auto",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    }
    return (
        <div>
            <div style={card}>
                <h3>Name : {name}</h3>
                <p>Age: {age}</p>
                <p>Location: {location}</p>
            </div>
        </div>
    )
}

export default Usercard
