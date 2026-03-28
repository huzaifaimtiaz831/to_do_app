import { useState } from 'react';

function App() {
  // 📍 Updated: Now starts as a completely empty array
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black">
      
      <div className="bg-neutral-900 w-full max-w-md rounded-xl shadow-2xl p-7 border border-neutral-800">
        
        <h1 className="text-3xl font-extrabold text-blue-500 mb-8 text-center tracking-tight">
          Todo List
        </h1>

        <form onSubmit={addTodo} className="flex mb-8 gap-1">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 bg-neutral-800 border border-neutral-700 text-neutral-100 rounded-l-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-800 placeholder-neutral-500"
          />
          <button
            type="submit"
            className="bg-blue-700 text-neutral-100 px-6 py-3 rounded-r-lg hover:bg-blue-600 transition-colors font-bold uppercase text-sm tracking-wider"
          >
            Add
          </button>
        </form>

        <ul className="space-y-4">
          {/* This message will show by default now! */}
          {todos.length === 0 ? (
            <p className="text-center text-neutral-600 italic">All tasks completed!</p>
          ) : (
            todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between bg-neutral-800 p-4 rounded-lg border border-neutral-700 group hover:border-neutral-600 transition-all"
              >
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    className="w-6 h-6 rounded cursor-pointer accent-blue-700"
                  />
                  <span
                    className={`text-lg transition-all ${
                      todo.completed ? 'line-through text-neutral-600' : 'text-neutral-100'
                    }`}
                  >
                    {todo.text}
                  </span>
                </div>
                
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-neutral-600 hover:text-neutral-100 font-bold px-2 py-1 rounded transition-colors text-xl"
                >
                  ✕
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;