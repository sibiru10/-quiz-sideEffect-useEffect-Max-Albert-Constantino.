import React, { useState } from 'react';
import ActivityTracker from './components/ActivityTracker';

function App() {
  const [showTracker, setShowTracker] = useState(true);
  const [isHovered, setIsHovered] = useState(false); 

  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
      <button 
        onClick={() => setShowTracker(!showTracker)}
        onMouseEnter={() => setIsHovered(true)} 
        onMouseLeave={() => setIsHovered(false)} 
        style={{ 
          padding: '12px 24px',
          fontSize: '16px',
          fontWeight: 'bold',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
          transition: 'background-color 0.3s ease', 
          
          marginBottom: '20px', 
          color: isHovered ? 'white' : 'black',
        
          backgroundColor: isHovered ? '#ffc600' : '#ffd600' 
        }}
      >
        {showTracker ? "Unmount Tracker" : "Mount Tracker"}
      </button>

      {showTracker ? <ActivityTracker /> : <p style={{ fontFamily: 'sans-serif', color: 'white' }}>Tracker has been unmounted.</p>}
    </div>
  );
}

export default App;