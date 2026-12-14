import React, { useState } from 'react'

const TodoCard = ({ todo, dispatch }) => {
  const [isEdit, setIsEdit] = useState(false)
  const [todoName, setTodoName] = useState(todo.todoName)
  const [todoDesc, setTodoDesc] = useState(todo.todoDesc)
  const handleUpdate = () => {
    dispatch({
      type: "EDIT_TODO",
      payload: {
        newName: todoName,
        newDesc: todoDesc,
        todoId: todo.id
      }
    })
    setIsEdit(false)
  }
  return (
    <div className='todo-card'>
      {
        isEdit ? (
          <>
            <h3>Name:</h3>

            <input
              type="text"
              value={todoName}
              onChange={(e) => setTodoName(e.target.value)}
            />
            <h3>Description:</h3>

            <input
              type="text"
              value={todoDesc}
              onChange={(e) => setTodoDesc(e.target.value)}
            />
            <button onClick={handleUpdate}>Update</button>
          </>
        ) : (
          <>
            <h3>Name: {todo.todoName}</h3>
            <p>Description: {todo.todoDesc}</p>
          </>
        )
      }
      <div>
        <label>Status:</label>

        <select
          value={todo.status}
          onChange={(e) => {
            dispatch({
              type: "UPDATE_STATUS",
              payload: {
                todoStatus: e.target.value,
                todoId: todo.id
              }
            })
          }}
        >
          <option value="Not Completed">Not Completed</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      <button onClick={() => setIsEdit(true)}>Edit</button>
      <button
        onClick={() => {
          dispatch({
            type: "DELETE_TODO",
            payload: todo.id
          })
        }}
      >
        Delete
      </button>

    </div>
  )
}

export default TodoCard