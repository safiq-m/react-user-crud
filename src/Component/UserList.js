import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data));
  }, []);

  const deleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-3">CRUD - Table View</h3>

      <Link to="/add" className="btn btn-primary mb-3">
        Create CRUD
      </Link>

      <table className="table table-bordered table-striped">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Location</th>
            <th>View</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.phone}</td>
              <td>{u.email}</td>
              <td>{u.address.city}</td>
              <td>
                <Link to={`/view/${u.id}`} className="btn btn-warning btn-sm">
                  View
                </Link>
              </td>
              <td>
                <Link to={`/edit/${u.id}`} className="btn btn-success btn-sm">
                  Edit
                </Link>
              </td>
              <td>
                <button
                  onClick={() => deleteUser(u.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;
