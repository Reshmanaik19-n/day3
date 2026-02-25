'use client';

import { useEffect, useState } from 'react';

export default function Page() {
  const [count, setCount] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Activity 1 – Run Once
  useEffect(() => {
    console.log("Page Loaded Successfully ✅");
  }, []);

  // 🔹 Activity 2 – Update Title
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // 🔹 Activity 3 – Fetch Data
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  // 🔹 Activity 4 – Timer with Cleanup
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const container = {
    minHeight: "100vh",
    padding: "40px",
    fontFamily: "'Poppins', sans-serif",
    background: "linear-gradient(135deg, #4e73df, #1cc88a)",
    color: "#fff"
  };

  const card = {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    padding: "25px",
    borderRadius: "18px",
    marginBottom: "25px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    transition: "0.3s"
  };

  const button = {
    padding: "10px 20px",
    borderRadius: "30px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    background: "linear-gradient(90deg, #ff6a00, #ee0979)",
    color: "#fff",
    marginTop: "10px"
  };

  return (
    <div style={container}>
      <h1 style={{
        fontSize: "34px",
        fontWeight: "700",
        marginBottom: "30px"
      }}>
        🎯 useEffect Separate Activities
      </h1>

      {/* 🔥 Activity 1: Counter */}
      <div style={card}>
        <h2>Activity 1 – Counter</h2>
        <p style={{ fontSize: "22px", fontWeight: "600" }}>
          Count: {count}
        </p>
        <button style={button} onClick={() => setCount(count + 1)}>
          Increase
        </button>
      </div>

      {/* ⏳ Activity 2: Timer */}
      <div style={card}>
        <h2>Activity 2 – Timer</h2>
        <p style={{ fontSize: "22px", fontWeight: "600" }}>
          {seconds} seconds running
        </p>
      </div>

      {/* 👥 Activity 3: Fetch Users */}
      <div style={card}>
        <h2>Activity 3 – Fetch Users</h2>
        {loading ? (
          <p>Loading Users...</p>
        ) : (
          <ul style={{ lineHeight: "1.8" }}>
            {users.slice(0, 5).map(user => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </div>

      {/* 🖥 Activity 4: Title Change Info */}
      <div style={card}>
        <h2>Activity 4 – Title Update</h2>
        <p>
          Open browser tab 👆  
          The title changes when you increase counter.
        </p>
      </div>

    </div>
  );
}