const Reducer = (state, action) => {

  switch (action.type) {

    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            todoName: action.payload.name,
            todoDesc: action.payload.desc,
            status: "Not Completed"
   }
        ]  }

    case "UPDATE_STATUS":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.todoId
            ? { ...todo, status: action.payload.todoStatus }
            : todo
        )
      
      
      }

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter(
          (todo) => todo.id !== action.payload
        )
      }
    case "EDIT_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.todoId
            ? {
                ...todo,
                todoName: action.payload.newName,
                todoDesc: action.payload.newDesc
              }
            : todo
        )
      }
    case "SET_FILTER":
      return {
        ...state,
        filter: action.payload
      }
    default:
      return state
  }
}

export default Reducer