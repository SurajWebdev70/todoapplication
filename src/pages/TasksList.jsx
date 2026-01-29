import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function TasksList({ darkMode = false, toggleDarkMode = () => {} }) {
  const [todos, setTodos] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // localStorage se todos nikal lo
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(savedTodos);
  }, []);

  // Task ko done/undone karo
  const toggleDone = (index) => {
    const newTodos = [...todos];
    newTodos[index].done = !newTodos[index].done;
    setTodos(newTodos);
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };

  // Task ko submit/confirm karo
  const submitTask = (index) => {
    const newTodos = [...todos];
    newTodos[index].submitted = true;
    newTodos[index].submittedDate = new Date().toISOString();
    setTodos(newTodos);
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };

  // Task ko delete karo
  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };

  // Sab tasks clear karo
  const clearAll = () => {
    if (confirm("Sab tasks delete karne ho?")) {
      setTodos([]);
      localStorage.setItem("todos", JSON.stringify([]));
    }
  };

  // Search query ke hisaab se filter karo
  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Statistics nikalo
  const totalTasks = todos.length;
  const completedTasks = todos.filter(todo => todo.done).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="app-container">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <div className="app">
        <div className="page-title">My Tasks</div>
        
        {/* Statistics card - progress aur count dikhao */}
        {todos.length > 0 && (
          <div className="statistics-card">
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">{totalTasks}</div>
                <div className="stat-label">📋 Total</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{completedTasks}</div>
                <div className="stat-label">✅ Done</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{pendingTasks}</div>
                <div className="stat-label">⏳ Pending</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{completionPercentage}%</div>
                <div className="stat-label">🎯 Progress</div>
              </div>
            </div>
            {/* Progress bar dikhao */}
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
        )}
        
        {todos.length > 0 && (
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <span className="search-result-count">
                Found: {filteredTodos.length} task(s)
              </span>
            )}
          </div>
        )}
        
        {todos.length === 0 ? (
          <div className="empty-state">
            <p>No tasks yet! Add one to get started.</p>
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="empty-state">
            <p>No tasks match your search.</p>
          </div>
        ) : (
          <>
            <ul>
              {filteredTodos.map((todo, index) => {
                // Find the original index in the todos array
                const originalIndex = todos.findIndex(t => t === todo);
                return (
                <li key={originalIndex} className={todo.done ? "done" : ""}>
                  <div>
                    <input
                      type="checkbox"
                      checked={todo.done}
                      onChange={() => toggleDone(originalIndex)}
                    />
                    <span className={`priority-${todo.priority || "medium"}`}>
                      {todo.priority === "high" && "🔴"}
                      {todo.priority === "medium" && "🟡"}
                      {todo.priority === "low" && "🔵"}
                    </span>
                    <div className="task-info">
                      <span>{todo.text}</span>
                      <div className="task-meta">
                        {todo.dueDate && (
                          <span className="due-date-badge">
                            📅 {new Date(todo.dueDate).toLocaleDateString("en-IN")}
                          </span>
                        )}
                        {todo.recurring && todo.recurring !== "none" && (
                          <span className="recurring-badge">
                            {todo.recurring === "daily" && "📅 Daily"}
                            {todo.recurring === "weekly" && "🔄 Weekly"}
                            {todo.recurring === "monthly" && "📆 Monthly"}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="task-actions">
                    {todo.done && !todo.submitted ? (
                      <button 
                        className="submit-btn"
                        onClick={() => submitTask(originalIndex)}
                        title="Submit completed task"
                      >
                        ✔️ Submit
                      </button>
                    ) : todo.submitted ? (
                      <span className="submitted-badge">✅ Submitted</span>
                    ) : null}
                    <button 
                      className="edit-btn"
                      onClick={() => navigate(`/edit/${originalIndex}`)}
                      title="Edit task"
                    >
                      ✏️
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => deleteTodo(originalIndex)}
                      title="Delete task"
                    >
                      ❌
                    </button>
                  </div>
                </li>
              );
              })}
            </ul>

            {todos.length > 0 && (
              <button className="clear-btn" onClick={clearAll}>
                Clear All
              </button>
            )}
          </>
        )}

        <button className="add-more-btn" onClick={() => navigate("/")}>
          + Add More Tasks
        </button>
      </div>
    </div>
  );
}
