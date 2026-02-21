import React from "react";
import { Link,useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    const isLogin = localStorage.getItem("isLogin");
    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem("isLogin");
        navigate("/login");
    }
  return (
    <nav className="navbar">
      <h2 className="logo">MyShop</h2>

      <ul className="nav-links">
    
        <li><Link to="/">Products</Link></li>
        {isLogin ? (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/add-product">Add Product</Link></li>
            <li><Link to="/profile">Profile</Link></li>
           <li onClick={logout} style={{ cursor: "pointer" }}>Logout</li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;