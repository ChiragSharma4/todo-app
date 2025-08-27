import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [quote, setQuote] = useState("");
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Fetch motivational quote
  useEffect(() => {
  fetch("https://zenquotes.io/api/random")
    .then((res) => res.json())
    .then((data) => {
      if (data && data[0] && data[0].q) {
        setQuote(data[0].q + " — " + data[0].a);
      }
    })
    .catch((err) => console.log(err));
}, []);

  const addTask = () => {
  if (!task.trim()) return;
  if (editingIndex !== null) {
    const updatedTasks = [...tasks];
    updatedTasks[editingIndex].text = task;
    setTasks(updatedTasks);
    setEditingIndex(null);
  } else {
    setTasks([...tasks, { text: task, completed: false }]);
  }
  setTask("");

  // Fetch new motivational quote after adding task
  fetch("https://zenquotes.io/api/random")
    .then((res) => res.json())
    .then((data) => {
      if (data && data[0] && data[0].q) {
        setQuote(data[0].q + " — " + data[0].a);
      }
    })
    .catch((err) => console.log(err));
};

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const editTask = (index) => {
    setTask(tasks[index].text);
    setEditingIndex(index);
  };

  return (
    <div className="container">
      <h1 className="title">Todo List</h1>

      {quote && <p className="quote">“{quote}”</p>}

      <div className="input-area">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>
          {editingIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul className="task-list">
        {tasks.map((t, index) => (
          <li key={index} className={t.completed ? "completed" : ""}>
            <span onClick={() => toggleComplete(index)}>{t.text}</span>
            <div>
              <button className="edit" onClick={() => editTask(index)}>
                Edit
              </button>
              <button className="delete" onClick={() => deleteTask(index)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
