import React from 'react'

function Welcometojsx() {
    const framework = "React";
    const explanation = "JSX, which allows it to write HTML code inside Javascript!"
  return (
    <div>
      <h1>Welcome to JSX</h1>
      <p>{framework} use {explanation}</p>
    </div>
  )
}

export default Welcometojsx
