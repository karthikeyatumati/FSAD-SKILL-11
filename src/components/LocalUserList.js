import React, { useState, useEffect } from 'react';
import './Components.css';

function LocalUserList({ onBack }) {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    fetch('/users.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load local JSON');
        return res.json();
      })
      .then((data) => { setUsers(data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <h2>📁 Local Users  <span className="tag">fetch() + users.json</span></h2>
        <p>Data loaded from <code>public/users.json</code></p>
      </div>

      {loading && <div className="spinner">⏳ Loading local data...</div>}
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

export default LocalUserList;
