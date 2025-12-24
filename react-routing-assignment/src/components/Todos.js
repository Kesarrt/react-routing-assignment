import React, { useState, useEffect } from 'react';

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((response) => response.json())
      .then((data) => {
        // Requirements: Display only first 10 todos
        setTodos(data.slice(0, 10));
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="page-container">Loading...</div>;

  return (
    <div className="page-container">
      <h1>Todo List</h1>
      <div className="todos-grid">
        {todos.map((todo) => (
          <div 
            key={todo.id} 
            className={`todo-card ${todo.completed ? 'completed' : 'pending'}`}
          >
            <h3>{todo.title}</h3>
            <p className="status">
              Status: {todo.completed ? 'Completed ✅' : 'Not Completed ❌'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todos;