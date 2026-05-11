import React from 'react';

function App() {
  const API_URL = import.meta.env.VITE_API_URL;

  const handleAction = async (endpoint) => {
    try {
      const response = await fetch(`${API_URL}/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();
      console.log('Success:', data);
      alert(`Entry added to ${endpoint === 'action1' ? 'Collection One' : 'Collection Two'}`);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Database Entry Test</h1>
      <button onClick={() => handleAction('action1')}>
        Add to Collection One
      </button>
      <button onClick={() => handleAction('action2')} style={{ marginLeft: '10px' }}>
        Add to Collection Two
      </button>
    </div>
  );
}

export default App;