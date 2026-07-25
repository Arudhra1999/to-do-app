import { useMemo, useState } from 'react'
import { useTodos } from './useTodos'
import { TodoItem } from './TodoItem'
import type { Filter } from './types'
import './App.css'

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } = useTodos()
  const [text, setText] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed)
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos
  }, [todos, filter])

  const activeCount = todos.filter((t) => !t.completed).length

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    addTodo(text)
    setText('')
  }

  return (
    <div className="app">
      <h1>To-Do</h1>

      <form className="new-todo-form" onSubmit={handleSubmit}>
        <input
          className="new-todo-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New todo"
        />
        <button type="submit">Add</button>
      </form>

      {todos.length === 0 ? (
        <p className="empty-state">No todos yet — add one above.</p>
      ) : (
        <ul className="todo-list">
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <div className="footer">
          <span className="count">
            {activeCount} item{activeCount === 1 ? '' : 's'} left
          </span>
          <div className="filters">
            {(['all', 'active', 'completed'] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                className={filter === f ? 'active' : ''}
                onClick={() => setFilter(f)}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <button type="button" className="clear-btn" onClick={clearCompleted}>
            Clear completed
          </button>
        </div>
      )}
    </div>
  )
}

export default App
