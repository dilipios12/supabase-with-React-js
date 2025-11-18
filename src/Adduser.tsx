import { useEffect, useState } from "react";
import { supabase } from "./createClient";
import "./index.css";
import { useNavigate, useSearchParams } from "react-router-dom";

function AddUser() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const editId = params.get("id");

  const [user, setUser] = useState({
    name: "",
    age: "",
    numbers: "",
  });

  useEffect(() => {
    if (editId) loadUser();
  }, []);

  async function loadUser() {
    const { data } = await supabase.from("users").select("*").eq("id", editId);
    setUser(data[0]);
  }

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (editId) {
      await supabase.from("users").update(user).eq("id", editId);
      alert("User Updated");
    } else {
      await supabase.from("users").insert(user);
      alert("User Added");
    }

    navigate("/home");
  }

  return (
    <div className="add-container">
      <div className="add-card">
        <h2>{editId ? "Update User" : "Add New User"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={user.name}
            onChange={handleChange}
          />

          <input
            type="number"
            name="age"
            placeholder="Enter Age"
            value={user.age}
            onChange={handleChange}
          />

          <input
            type="number"
            name="numbers"
            placeholder="Enter Mobile Number"
            value={user.numbers}
            onChange={handleChange}
          />

          <button className="submit-btn">
            {editId ? "Update" : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddUser;
