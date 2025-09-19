import { createSlice, nanoid } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: 'todos',
    initialState: [],
    reducers: {
        // Add Todo
       addTodo: {
      reducer(state, action) {
        state.push(action.payload)
      },
      prepare(text) {
        return {
          payload: {
            id: nanoid(),
            text,
            completed: false
                    },
                };
            },
        },
        // remove todo
        removeTodo: (state, action) => {
            return state.filter((item) => item.id !== action.payload)
        },
        // toggle completed
        toggleTodo: (state, action) => {
            const todo = state.find((item) => item.id === action.payload)
            if (todo) {
                todo.completed = !todo.completed
            }
        },
        // update todo
        updateTodo: (state, action) => {
            const { id, newText } = action.payload
            const todo = state.find((item) => item.id === id)
            if (todo) {
                todo.text = newText
            }
        },
        // clear todo
        deleteTodo: (state, action) => {
            return []
        }

    }
})

export const { addTodo, removeTodo, toggleTodo, updateTodo, deleteTodo } = todoSlice.actions
export default todoSlice.reducer