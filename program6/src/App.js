import  { useState } from 'react';

function App() {
  // 1. State declarations
  const [count, setCount] = useState(0);
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([{ text: 'Complete FSD record', done: true }]);

  // 2. Add task function
  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, done: false }]);
    setTask(''); // Clear input
  };

  // Check if any task is pending (done === false)
  const pending = tasks.some(t => !t.done);

  return (
    <div style={{ fontFamily: 'Arial', margin: '30px' }}>
      <h2>Task Manager - React State & Hooks</h2>

      {/* COUNTER */}
      <h3>Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>

      {/* CONTROLLED INPUT */}
      <h3>Add a Task</h3>
      <input 
        value={task} 
        onChange={(e) => setTask(e.target.value)} 
        placeholder="Enter task" 
      />
      <button onClick={addTask}>Add Task</button>
      <p>Live preview: You typed - {task}</p>

      {/* CONDITIONAL RENDERING */}
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <ul>
          {tasks.map((t, i) => (
            <li key={i}>{t.text} {t.done ? '[Done]' : '[Pending]'}</li>
          ))}
        </ul>
      )}

      {/* Using the && operator for conditional rendering */}
      {pending && <p style={{ color: 'red' }}>Pending tasks exist!</p>}
      
    </div>
  );
}

export default App;