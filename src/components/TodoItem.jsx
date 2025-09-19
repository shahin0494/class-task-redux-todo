import React from 'react'
import { useDispatch } from 'react-redux'
import { toggleTodo, removeTodo } from "../redux/todoSlice";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch()

  return (
    <li className="flex items-center justify-between gap-4 bg-white/90 rounded-lg p-3 shadow-sm hover:shadow-md transition">
      <div
        className="flex-1 select-none cursor-pointer"
        onClick={() => dispatch(toggleTodo(todo.id))}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter') dispatch(toggleTodo(todo.id)) }}
      >
        <p className={`${todo.completed ? 'line-through text-stone-400' : 'text-stone-800'} text-sm`}>
          {todo.text}
        </p>
      </div>

      <button
        onClick={() => dispatch(removeTodo(todo.id))}
        aria-label={`Delete ${todo.text}`}
        className="px-3 py-1 rounded-md bg-red-100 text-red-600 text-sm hover:bg-red-200 transition"
      >
        Delete
      </button>
    </li>
  )
}