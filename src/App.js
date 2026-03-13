import React, { useState } from 'react';
import Dashboard    from './components/Dashboard';
import LocalUserList from './components/LocalUserList';
import UserList     from './components/UserList';
import FakePostList from './components/FakePostList';

function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <div>
      {page === 'dashboard' && <Dashboard   onNavigate={setPage} />}
      {page === 'local'     && <LocalUserList onBack={() => setPage('dashboard')} />}
      {page === 'users'     && <UserList      onBack={() => setPage('dashboard')} />}
      {page === 'posts'     && <FakePostList  onBack={() => setPage('dashboard')} />}
    </div>
  );
}

export default App;
