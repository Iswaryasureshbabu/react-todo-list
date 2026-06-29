import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;

    if (editingId) {
      setTasks(
        tasks.map((t) =>
          t.id === editingId
            ? { ...t, text: task, dueDate }
            : t
        )
      );
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: task,
        dueDate,
        completed: false,
      };

      setTasks([...tasks, newTask]);
    }

    setTask("");
    setDueDate("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  };

  const editTask = (taskObj) => {
    setTask(taskObj.text);
    setDueDate(taskObj.dueDate);
    setEditingId(taskObj.id);
  };

  const filteredTasks = tasks.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#121212" : "#f4f4f4",
        color: darkMode ? "#fff" : "#000",
        padding: "30px",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: darkMode ? "#1e1e1e" : "#fff",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
        }}
      >
        <h1 style={{ textAlign: "center" }}>
          📝 Smart To-Do List
        </h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            marginBottom: "15px",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <input
          type="text"
          placeholder="🔍 Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={{
              flex: 1,
              padding: "10px",
            }}
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button
            onClick={addTask}
            style={{
              padding: "10px 15px",
              cursor: "pointer",
            }}
          >
            {editingId ? "Update" : "Add"}
          </button>
        </div>

        <p>
          Total Tasks: <strong>{tasks.length}</strong> | Completed:{" "}
          <strong>
            {tasks.filter((t) => t.completed).length}
          </strong>
        </p>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
          }}
        >
          {filteredTasks.map((t) => (
            <li
              key={t.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px",
                marginBottom: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
              }}
            >
              <div>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTask(t.id)}
                />

                <span
                  style={{
                    marginLeft: "10px",
                    textDecoration: t.completed
                      ? "line-through"
                      : "none",
                  }}
                >
                  {t.text}
                </span>

                <div>
                  <small>
                    📅 {t.dueDate || "No Due Date"}
                  </small>
                </div>
              </div>

              <div>
                <button
                  onClick={() => editTask(t)}
                  style={{
                    marginRight: "8px",
                  }}
                >
                  ✏️
                </button>

                <button
                  onClick={() => deleteTask(t.id)}
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>

        {filteredTasks.length === 0 && (
          <p style={{ textAlign: "center" }}>
            No tasks found.
          </p>
        )}
      </div>
    </div>
  );
}

export default App;