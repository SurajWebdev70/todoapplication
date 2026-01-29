import { useNavigate, useLocation } from "react-router-dom";

export default function Header({ darkMode = false, toggleDarkMode = () => {} }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="header-section">
      <div className="header-left">
        <div className="app-title">
          <span className="icon">📋</span>
          <h1>Todo application</h1>
        </div>
      </div>
      <div className="nav-buttons">
        {location.pathname === "/tasks" && (
          <button className="nav-btn add-task-btn" onClick={() => navigate("/")}>
            ➕ Add Task
          </button>
        )}
        {location.pathname === "/" && (
          <button className="nav-btn tasks-list-btn" onClick={() => navigate("/tasks")}>
            📋 View Tasks
          </button>
        )}
        <button className="nav-btn theme-toggle-btn" onClick={toggleDarkMode} title="Toggle dark mode">
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
      <div className="contact-info">
        <div className="contact-item">
          <span className="contact-icon">📞</span>
          <span className="contact-label">Contact:</span>
          <span className="contact-value">+91-708170---7</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon">📧</span>
          <span className="contact-label">Email:</span>
          <span className="contact-value">jbmgroup@gmail.com</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon">📍</span>
          <span className="contact-label">Address:</span>
          <span className="contact-value">sector 45 gurugram</span>
        </div>
      </div>
    </div>
  );
}
