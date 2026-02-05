import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h3>Add User</h3>

      <form onSubmit={submit}>
        <input className="form-control mb-2" name="name" placeholder="Name" onChange={handleChange} />
        <input className="form-control mb-2" name="phone" placeholder="Phone" onChange={handleChange} />
        <input className="form-control mb-2" name="email" placeholder="Email" onChange={handleChange} />
        <input className="form-control mb-2" name="location" placeholder="Location" onChange={handleChange} />
        <button className="btn btn-primary">Add User</button>
      </form>
    </div>
  );
}

export default AddUser;
