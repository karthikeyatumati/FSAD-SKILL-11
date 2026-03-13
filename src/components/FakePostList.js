import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './Components.css';

function FakePostList({ onBack }) {
  const [posts, setPosts]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const fetchPosts = useCallback(() => {
    setLoading(true);
    setError(null);
    axios.get('https://dummyjson.com/posts?limit=10')
      .then((res) => { setPosts(res.data.posts); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  return (
    <div className="page">
      <div className="page-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <h2>📰 Fake API Posts  <span className="tag">axios + dummyjson</span></h2>
        <p>Data from <code>https://dummyjson.com/posts</code></p>
        <button className="btn-refresh" onClick={fetchPosts}>🔄 Refresh</button>
      </div>

      {loading && <div className="spinner">⏳ Loading posts via axios...</div>}
      {error   && <div className="error-box">❌ Error: {error}</div>}

      {!loading && !error && (
        <div className="card-grid">
          {posts.map((post) => (
            <div className="post-card" key={post.id}>
              <div className="post-id">#{post.id}</div>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <div className="post-tags">
                {post.tags && post.tags.map((tag, i) => (
                  <span key={i} className="tag-pill">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FakePostList;
