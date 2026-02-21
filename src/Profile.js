import React, { useState, useEffect } from "react";
import "./Profile.css";

const Profile = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [user, setUser] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const saveProfile = () => {
    localStorage.setItem("user", JSON.stringify(user));
    setIsEdit(false);
    alert("Profile updated successfully");
  };

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      <div className="profile-card">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={user.name}
          disabled={!isEdit}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={user.email}
          disabled={!isEdit}
          onChange={handleChange}
        />

        {!isEdit ? (
          <button onClick={() => setIsEdit(true)}>Edit Profile</button>
        ) : (
          <button onClick={saveProfile}>Save Changes</button>
        )}
      </div>
    </div>
  );
};

export default Profile;
