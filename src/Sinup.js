import React, { useState } from "react";
import { useNavigate } from "react-router-dom";   
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();                

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    const userData = {
      name,
      email,
      password,
    };

  
    localStorage.setItem("isLogin", "true");
    localStorage.setItem("user", JSON.stringify(userData));

    console.log("Signup Data:", userData);
    alert("Signup Successful!");

  localStorage.setItem("isLogin", "true");
window.location.href = "/dashboard";  

  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
