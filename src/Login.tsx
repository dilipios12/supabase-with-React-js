import React, { useState } from "react";
import "./index.css";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "./createClient";

function Login() {

  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  function handelChnage(event) {
    setLogin((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: login.email,
        password: login.password,
      });
console.log(data);
      if (error) throw error;

      console.log(data);

      navigate("/home"); // redirect after login
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Welcome Back</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="input-box"
          onChange={handelChnage}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="input-box"
          onChange={handelChnage}
        />

        <button className="login-btn" onClick={handleSubmit}>
          Login
        </button>

        <p className="signup-text">
          Don't have an account?{" "}
          <Link to="/register">
            <span>Sign Up</span>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
