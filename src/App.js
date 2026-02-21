import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Signup from "./Sinup";
import Login from "./Login";
import Dashboard from "./Dashboard";
import AddProduct from "./AddProduct";
import Products from "./Products";
import Profile from "./Profile";


const App = () => {
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    const status = localStorage.getItem("isLogin");
    if (status === "true") {
      setIsLogin(true);
    } else {
      setIsLogin(false);
    }
  }, []);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      

        <Route
          path="/dashboard"
          element={isLogin ? <Dashboard /> : <Login />}
        />

        <Route
          path="/add-product"
          element={isLogin ? <AddProduct /> : <Login />}
        />
        <Route
  path="/profile"
  element={isLogin ? <Profile /> : <Login />}
/>

      </Routes>
    </BrowserRouter>
  );
};

export default App;
