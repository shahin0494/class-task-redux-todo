import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../redux/todoSlice'

function Addtodo() {
  const [text, setText] = useState("")
  const dispatch = useDispatch()

  const onSubmit = e => {
    e.preventDefault()
    if (text.trim()) {
      dispatch(addTodo(text))
      setText("")
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-xl mx-auto mt-6">
      <div className="flex gap-3 items-center">
        <input
          className="flex-1 bg-white/90 placeholder:text-stone-400 border border-stone-200 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a new task..."
          aria-label="Add todo"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center px-4 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition"
        >
          Add
        </button>
      </div>
    </form>
  )
}

export default Addtodo