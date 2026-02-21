import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>Admin</h2>
       
      </div>

      <div className="main-content">
        <div className="header">
          <h2>Dashboard</h2>
        </div>

        <div className="cards">
          <div className="card">
            <h3>Total Products</h3>
            <p>120</p>
          </div>

          <div className="card">
            <h3>Total Orders</h3>
            <p>75</p>
          </div>

          <div className="card">
            <h3>Total Users</h3>
            <p>45</p>
          </div>

          <div className="card">
            <h3>Total Revenue</h3>
            <p>₹50,000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
