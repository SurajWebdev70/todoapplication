import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function AddTask({ darkMode = false, toggleDarkMode = () => {} }) {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [recurring, setRecurring] = useState("none");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const handleAddTask = () => {
    // Task empty check karo
    if (task.trim() === "") {
      alert("Koi task likho na!");
      return;
    }

    // localStorage se todos nikal lo
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    
    // Naya task add karo priority, due date aur recurring ke saath
    const newTask = {
      text: task, 
      done: false, 
      priority: priority,
      dueDate: dueDate,
      recurring: recurring,
      createdDate: new Date().toISOString()
    };
    
    savedTodos.push(newTask);
    
    // Todos ko save karo
    localStorage.setItem("todos", JSON.stringify(savedTodos));
    
    // Success message dikhao
    setSuccessMessage(`✅ Task add ho gaya: "${task}"`);
    
    // Input fields ko reset karo
    setTask("");
    setPriority("medium");
    setDueDate("");
    setRecurring("none");
    
    // Message ko 2 seconds baad hatao
    setTimeout(() => {
      setSuccessMessage("");
    }, 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  };

  const handleAddMore = () => {
    handleAddTask();
  };

  const handleViewTasks = () => {
    navigate("/tasks");
  };
// add new task
  return (
    <div className="app-container">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <div className="app">
        <div className="page-title">Add New Task</div> 
        
        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}
        
        <div className="input-box">
          <input
            type="text"
            placeholder="Enter your task here..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={handleKeyPress}
            autoFocus
          />
         
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="due-date-input"
            title="Due date set karo"
            // due date input filed
          />
          <select 
            value={recurring} 
            onChange={(e) => setRecurring(e.target.value)}
            className="recurring-select"
            title="Repeat pattern set karo"
          >
            <option value="none">⏹️ Once</option> 
            <option value="daily">📅 Daily</option>
            <option value="weekly">🔄 Weekly</option>
            <option value="monthly">📆 Monthly</option>
          </select>
          <button className="add-btn" onClick={handleAddMore}>
            ➕ Add more Task
          </button>
        </div>

        <button className="view-btn" onClick={handleViewTasks}>
          📋 View All Tasks
        </button>
      </div>
    </div>
  );
}
