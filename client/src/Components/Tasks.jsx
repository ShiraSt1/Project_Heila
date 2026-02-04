import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Tasks=(onLogout)=>{//({ token, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [error, setError] = useState("");
  const apiUrl = process.env.REACT_APP_API_URL;
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  useEffect(() => {
    loadTasks();
    // eslint-disable-next-line
  }, []);

  async function loadTasks() {
    try {
      const res = await axios.get(`${apiUrl}/api/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch {
      setError("Failed to load tasks");
    }
  }

  async function addTask(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const res = await axios.post(
        `${apiUrl}/api/tasks`,
        { title: newTitle },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks([res.data, ...tasks]);
      setNewTitle("");
    } catch {
      setError("Failed to add task");
    }
  }

  async function deleteTask(id) {
    try {
      await axios.delete(`${apiUrl}/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(tasks.filter(t => t._id !== id));
    } catch {
      setError("Failed to delete task");
    }
  }

  async function updateTask(id) {
    try {
      const res = await axios.put(
        `${apiUrl}/api/tasks/${id}`,
        { title: editTitle },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTasks(tasks.map(t => (t._id === id ? res.data : t)));
      setEditId(null);
      setEditTitle("");
    } catch {
      setError("Failed to update task");
    }
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>My Tasks</h2>
        <button onClick={()=>{localStorage.removeItem("token");
            navigate("/login")}}>Logout</button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={addTask}>
        <input
          placeholder="New task..."
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
        />
        <button>Add</button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map(task => (
          <li key={task._id} style={{ marginTop: 8 }}>
            {editId === task._id ? (
              <>
                <input
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                />
                <button onClick={() => updateTask(task._id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span>{task.title}</span>
                <button onClick={() => {
                  setEditId(task._id);
                  setEditTitle(task.title);
                }}>
                  Edit
                </button>
                <button onClick={() => deleteTask(task._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tasks;
