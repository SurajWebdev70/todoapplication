import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";

export default function EditTask({ darkMode = false, toggleDarkMode = () => {} }) {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [recurring, setRecurring] = useState("none");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const { index } = useParams();

  useEffect(() => {
    // localStorage se task nikal lo
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    if (index !== undefined && savedTodos[index]) {
      setTask(savedTodos[index].text);
      setPriority(savedTodos[index].priority || "medium");
      setDueDate(savedTodos[index].dueDate || "");
      setRecurring(savedTodos[index].recurring || "none");
    }
  }, [index]);

  const handleUpdateTask = () => {
    // Task empty check karo
    if (task.trim() === "") {
      alert("Koi task likho na!");
      return;
    }

    // localStorage se todos nikal lo
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    
    // Task ko update karo priority, due date aur recurring ke saath
    if (index !== undefined && savedTodos[index]) {
      savedTodos[index].text = task;
      savedTodos[index].priority = priority;
      savedTodos[index].dueDate = dueDate;
      savedTodos[index].recurring = recurring;
    }
    
    // Todos ko save karo
    localStorage.setItem("todos", JSON.stringify(savedTodos));
    
    // Success message dikhao
    setSuccessMessage("✅ Task update ho gaya!");
    
    // 1 second baad task list par chale jao
    setTimeout(() => {
      navigate("/tasks");
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleUpdateTask();
    }
  };

  // Task list par wapas chale jao
  const handleCancel = () => {
    navigate("/tasks");
  };

  return (
    <div className="app-container">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <div className="app">
        <div className="page-title">✏️ Edit Task</div>
        
        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}
        
        <div className="input-box">
          <input
            type="text"
            placeholder="Enter your updated task here..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={handleKeyPress}
            autoFocus
          />
          <select 
            value={priority} 
            onChange={(e) => setPriority(e.target.value)}
            className="priority-select"
          >
            <option value="low">🔵 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="due-date-input"
            title="Due date set karo"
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
          <button className="add-btn" onClick={handleUpdateTask}>
            💾 Update
          </button>
        </div>

        <button className="cancel-btn" onClick={handleCancel}>
          ❌ Cancel
        </button>
      </div>
    </div>
  );
}
