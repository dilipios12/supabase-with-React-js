import { useEffect, useState } from "react";
import "./index.css";
import { supabase } from "./createClient";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const { data } = await supabase.from("users").select("*");
    setUsers(data);
  }

  async function deleteUser(id) {
    await supabase.from("users").delete().eq("id", id);
    fetchUsers();
  }

  return (
    <div className="home-container">
      <button className="add-btn" onClick={() => navigate("/add-user")}>
        ➕ Add New User
      </button>
      <h2>User List</h2>

      <table className="styled-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Number</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.age}</td>
              <td>{u.numbers}</td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => navigate(`/add-user?id=${u.id}`)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteUser(u.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
