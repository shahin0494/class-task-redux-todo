import './App.css'
import Addtodo from './components/Addtodo'
import TodoList from './components/TodoList'
import { useDispatch } from 'react-redux'
import { deleteTodo } from './redux/todoSlice'

function App() {
  const dispatch = useDispatch()

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-stone-900">My Todos</h1>
          <button
            onClick={() => dispatch(deleteTodo())}
            className="text-sm px-3 py-2 bg-stone-100 rounded-md text-stone-700 hover:bg-stone-200 transition"
          >
            Clear All
          </button>
        </header>

        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
          <Addtodo />
          <TodoList />
        </div>
      </div>
    </div>
  )
}

export default App
