import React from 'react'
import { useSelector } from 'react-redux'
import TodoItem from './TodoItem'

function TodoList() {
  const todos = useSelector(state => state.todos || [])

  if (!todos.length) {
    return (
      <div className="max-w-xl mx-auto mt-8 text-center text-stone-500">
        <p className="text-lg">No tasks yet — add something to get started ✨</p>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto mt-6">
      <ul className="flex flex-col gap-3">
        {todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  )
}

export default TodoList