import React, { useState } from 'react';

function App() {
  const [glasses, setGlasses] = useState(0);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>💧 Water Tracker</h1>
      <p>Glasses drunk: {glasses}</p>
      <div style={{ marginTop: '10px' }}>
        <button onClick={() => setGlasses(glasses + 1)} style={{ marginRight: '10px' }}>
          Add Glass
        </button>
        <button onClick={() => setGlasses(0)}>Reset</button>
      </div>
    </div>
  );
}

export default App;
