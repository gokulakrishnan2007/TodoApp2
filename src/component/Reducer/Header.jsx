import React, { useState } from 'react'
const Header = ({ dispatch }) => {

  const [todoName, setTodoName] = useState("")
  const [todoDesc, setTodoDesc] = useState("")
  const handleSubmit = () => {
    dispatch({
      type: "ADD_TODO",
      payload: {
        name: todoName,
        desc: todoDesc
      }
    })

    setTodoName("")
    setTodoDesc("")
  }

  return (
    <div className='header'>

      <input
        type="text"
        placeholder='Todo Name'
        value={todoName}
        onChange={(e) => setTodoName(e.target.value)}
      />

      <input
        type="text"
        placeholder='Todo Description'
        value={todoDesc}
        onChange={(e) => setTodoDesc(e.target.value)}
      />
      <button onClick={handleSubmit}>Add Todo</button>
    </div>
  )
}

export default Header