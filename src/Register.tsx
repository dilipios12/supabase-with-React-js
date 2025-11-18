import React, { useState } from "react";
import "./index.css";
import { Link } from "react-router-dom";
import { supabase } from "./createClient";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: ""
  });

  function handleChange(event) {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: { full_name: formData.fullName },
        },
      });

      if (error) throw error;

      setFormData({
        fullName: "",
        email: "",
        password: "",
      });

      alert("Check your email for verification link!");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="login-container">
      <div className="row w-100 m-0 d-flex justify-content-center">

        <div className="col-lg-8 col-md-10 col-sm-12 main-box">

          <div className="row">

            {/* Left Image Box */}
            <div className="col-md-6 justify-content-center align-items-center">
              {/* <div className="immages-box"> */}
                <div className="immages-box">
  <h2 className="hero-title">Welcome Back!</h2>
  <p className="hero-sub">Create your account and explore unlimited music.</p>
 
 <Link to="/">
                   <button style={{backgroundColor:"#2117dc", color:"white", padding:"7px 30px",borderRadius:"10px",border:"1px solid white"}}>login</button>

                  </Link>
</div>

            </div>

            {/* Right Register Box */}
            <div className="col-md-6 justify-content-center align-items-center">
              <div className="login-box">
<h3 style={{textAlign:"center",color:"blue",fontFamily:"bold",}}>Create Acount</h3>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  className="input-box"
                  value={formData.fullName}
                  onChange={handleChange}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="input-box"
                  value={formData.email}
                  onChange={handleChange}
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="input-box"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button className="login-btn" onClick={handleSubmit}>
                  Register
                </button>

               

              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Register;

