import React, { useEffect, useState } from 'react'
import Create from './Create'
import axios from 'axios'
import { BsCheckCircleFill } from 'react-icons/bs'

function Home() {
  const [todos, setTodos] = useState([])
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  // Fetch todos from backend on component mount
  useEffect(() => {
    axios.get('http://localhost:3001/get')
      .then(result => setTodos(result.data))
      .catch(err => console.error(err))
  }, [])

  // Handle updating the task text of a todo
  const handleEdit = (id) => {
    axios.put('http://localhost:3001/update/' + id, { task: editText })
      .then(() => {
        // Update local state with edited task text
        setTodos(todos.map(todo => (todo._id === id ? { ...todo, task: editText } : todo)))
        setEditId(null)
        setEditText('')
      })
      .catch(err => console.error(err))
  }

  // Handle deleting a todo by id
  const handleDelete = (id) => {
    axios.delete('http://localhost:3001/delete/' + id)
      .then(() => {
        setTodos(todos.filter(todo => todo._id !== id))
      })
      .catch(err => console.error(err))
  }

  // Open edit input for a specific todo
  const openEditPopup = (id, task) => {
    setEditId(id)
    setEditText(task)
  }

  return (
    <div className='home'>
      <h2>Todo List</h2>
      <Create />
      {todos.length === 0 ? (
        <div><h2>No Record</h2></div>
      ) : (
        todos.map(todo => (
          <div className='read' key={todo._id}>
            {editId === todo._id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleEdit(todo._id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {todo.task}
                <div className='button'>
                  <button type="button" onClick={() => handleDelete(todo._id)}>
                    <img src='delete.png' width="20" height="20" alt="Delete" />
                  </button>
                  <button onClick={() => openEditPopup(todo._id, todo.task)}>
                    <img src='images.png' width="20" height="20" alt='Edit' />
                  </button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default Home
