import React, { useReducer } from 'react'
import Header from './component/Reducer/Header'
import Main from './component/Reducer/Main'
import Reducer from './component/Reducer/Reducer'
import './App.css'

const App = () => {

  const initialState = {
    todos: [],
    filter: "all"
  }

  const [state, dispatch] = useReducer(Reducer, initialState)

  const filteredTodos = state.todos.filter((todo) => {
    if (state.filter === "all") return true
    return todo.status === state.filter
  })

  return (
    <div className='container'>
      <h1>My Todo App</h1>

      <Header dispatch={dispatch} />

      <Main
        todos={filteredTodos}
        filter={state.filter}
        dispatch={dispatch}
      />
    </div>
  )
}

export default App