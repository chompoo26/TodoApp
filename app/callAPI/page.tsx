"use client"

import { useEffect, useState } from "react"

interface TodoItem {
  id: number
  title: string
  completed: boolean
}

export default function Page() {

  const [todos, setTodos] = useState<TodoItem[]>([])
  const [newTodo, setNewTodo] = useState("")

  const url = "https://jsonplaceholder.typicode.com/todos"

  // Call API
  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setTodos(data))
  }, [])

  const addTodo = () => {

    if(newTodo === "") return

    const todo: TodoItem = {
      id: Date.now(),
      title: newTodo,
      completed: false
    }

    // เพิ่มไว้ข้างบน
    setTodos([todo, ...todos])

    setNewTodo("")
  }

  return (
    <div>

      <input
        type="text"
        value={newTodo}
        onChange={(e)=>setNewTodo(e.target.value)}
      />

      <button onClick={addTodo}>
        Add Todo
      </button>

      <ul>
        {todos.map((todo)=>(
          <li key={todo.id}>
            {todo.title}
          </li>
        ))}
      </ul>

    </div>
  )
}