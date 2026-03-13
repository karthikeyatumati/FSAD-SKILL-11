import React, { useState, useEffect } from 'react';
import './Components.css';

function UserList({ onBack }) {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch from JSONPlaceholder');
        return res.json();
      })
      .then((data) => { setUsers(data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <h2>🌐 Users API  <span className="tag">fetch() + JSONPlaceholder</span></h2>
        <p>Data from <code>https://jsonplaceholder.typicode.com/users</code></p>
      </div>

      {loading && <div className="spinner">⏳ Fetching users from API...</div>}
      {error   && <div className="error-box">❌ Error: {error}</div>}

      {!loading && !error && (
        <table className="data-table">
          <thead>
            <tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserList;
