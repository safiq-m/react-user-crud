import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
  });

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res =>
        setUser({
          name: res.data.name,
          phone: res.data.phone,
          email: res.data.email,
          location: res.data.address.city,
        })
      );
  }, [id]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const update = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h3>Edit User</h3>

      <form onSubmit={update}>
        <input className="form-control mb-2" name="name" value={user.name} onChange={handleChange} />
        <input className="form-control mb-2" name="phone" value={user.phone} onChange={handleChange} />
        <input className="form-control mb-2" name="email" value={user.email} onChange={handleChange} />
        <input className="form-control mb-2" name="location" value={user.location} onChange={handleChange} />
        <button className="btn btn-success">Update User</button>
      </form>
    </div>
  );
}

export default EditUser;
