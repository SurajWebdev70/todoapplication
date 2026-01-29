import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import "./App.css";
import AddTask from "./pages/AddTask";
import TasksList from "./pages/TasksList";
import EditTask from "./pages/EditTask";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Router>
      <div className={darkMode ? "dark-mode" : ""}>
        <Routes>
          <Route path="/" element={<AddTask darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
          <Route path="/tasks" element={<TasksList darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
          <Route path="/edit/:index" element={<EditTask darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
