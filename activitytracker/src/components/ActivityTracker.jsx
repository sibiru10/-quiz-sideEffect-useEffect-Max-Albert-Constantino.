import React, { useState, useEffect, useRef } from 'react';

const ActivityTracker = () => {
  const [count, setCount] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isTracking, setIsTracking] = useState(false);
  const isInitialMount = useRef(true);

  useEffect(() => { console.log("Page loaded"); }, []);

  useEffect(() => {
    if (isInitialMount.current) isInitialMount.current = false;
    else console.log("Count updated");
    document.title = `Count: ${count}`;
  }, [count]);

  useEffect(() => {
    const timerInterval = setInterval(() => setSeconds((p) => p + 1), 1000);
    return () => { clearInterval(timerInterval); console.log("Timer cleaned up!"); };
  }, []);

  useEffect(() => { if (isTracking) console.log("Tracking active"); }, [isTracking]);

  const containerStyle = {
    backgroundColor: '#000000',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
  };

  const cardStyle = {
    backgroundColor: '#ffffff',
    color: '#333',
    padding: '40px',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ marginBottom: '10px', color: '#000' }}>Activity Dashboard</h2>
        <p style={{ color: '#666', marginBottom: '30px' }}>Real-time Effect Monitoring</p>
        
        <hr style={{ border: '0.5px solid #eee', marginBottom: '25px' }} />

        <div style={{ marginBottom: '30px' }}>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '10px 0' }}>
            {count} <span style={{ fontSize: '14px', fontWeight: 'normal' }}>Clicks</span>
          </p>

          <HoverButton 
            onClick={() => setCount(count + 1)}
            bgColor="#007bff"
            hoverColor="#0056b3"
          >
            Increase Count
          </HoverButton>
        </div>

        <div style={{ marginBottom: '30px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontSize: '14px', color: '#555' }}>Session Duration</p>
          <p style={{ fontSize: '20px', fontWeight: '600', margin: '5px 0' }}>{seconds}s</p>
        </div>

        <div>
          <HoverButton 
            onClick={() => setIsTracking(!isTracking)}
            bgColor={isTracking ? '#ff4757' : '#2ed573'}
            hoverColor={isTracking ? '#c41d2b' : '#219150'}
          >
            {isTracking ? "Stop Tracking" : "Start Tracking"}
          </HoverButton>

          <p style={{ fontSize: '12px', marginTop: '10px', color: isTracking ? '#2ed573' : '#ff4757' }}>
            System Status: <strong>{isTracking ? "ONLINE" : "OFFLINE"}</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

const HoverButton = ({ onClick, children, bgColor, hoverColor }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '12px 24px',
        fontSize: '16px',
        fontWeight: 'bold',
        borderRadius: '8px',
        border: 'none',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
        width: '100%',
        marginBottom: '10px',
        color: 'white',
        backgroundColor: isHovered ? hoverColor : bgColor
      }}
    >
      {children}
    </button>
  );
};

export default ActivityTracker;