import React from 'react';
import './Components.css';

function Dashboard({ onNavigate }) {
  return (
    <div className="dashboard">
      <div className="dash-header">
        <h1>📡 News Portal</h1>
        <p>Department of CSE, CS&IT, AI&DS</p>
        <p className="course-tag">SKILL-11 — React API Integration</p>
      </div>

      <div className="dash-subtitle">
        <h2>Choose a Data Source</h2>
        <p>Explore how React fetches data from local JSON, public APIs, and fake APIs</p>
      </div>

      <div className="dash-cards">

        <div className="dash-card card-local">
          <div className="dash-icon">📁</div>
          <h3>Local Users</h3>
          <p>Fetch data from a <strong>local JSON file</strong> using the native <code>fetch()</code> API.</p>
          <div className="tech-badge">fetch() + users.json</div>
          <button className="dash-btn" onClick={() => onNavigate('local')}>
            View Local Users →
          </button>
        </div>

        <div className="dash-card card-api">
          <div className="dash-icon">🌐</div>
          <h3>Users API</h3>
          <p>Fetch data from <strong>JSONPlaceholder</strong> public REST API using <code>fetch()</code>.</p>
          <div className="tech-badge">fetch() + JSONPlaceholder</div>
          <button className="dash-btn" onClick={() => onNavigate('users')}>
            View API Users →
          </button>
        </div>

        <div className="dash-card card-fake">
          <div className="dash-icon">📰</div>
          <h3>Fake API Posts</h3>
          <p>Fetch posts from <strong>DummyJSON</strong> using <code>axios</code> with a Refresh button.</p>
          <div className="tech-badge">axios + dummyjson.com</div>
          <button className="dash-btn" onClick={() => onNavigate('posts')}>
            View Fake Posts →
          </button>
        </div>

      </div>

      <div className="dash-footer">
        <p>Course Code: 24SDCS02 | Full Stack Application Development</p>
      </div>
    </div>
  );
}

export default Dashboard;
