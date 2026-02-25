'use client';

import { useState } from 'react';

export default function Page() {

  // Level 1
  const [name, setName] = useState("");
  const [clicks, setClicks] = useState(0);
  const [showMsg, setShowMsg] = useState(false);
  const [bgColor, setBgColor] = useState("red");
  const [likes, setLikes] = useState(0);

  // Level 2
  const [text, setText] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [status, setStatus] = useState(false);
  const [count, setCount] = useState(0);

  // Level 3
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [cartQty, setCartQty] = useState(0);
  const [dark, setDark] = useState(false);
  const [quizResult, setQuizResult] = useState("");
  const [c1, setC1] = useState(0);
  const [c2, setC2] = useState(0);
  const [c3, setC3] = useState(0);

  const containerStyle = {
    padding: "30px",
    fontFamily: "'Poppins', sans-serif",
    background: dark
      ? "linear-gradient(135deg, #1e1e2f, #111)"
      : "linear-gradient(135deg, #f6d365, #fda085)",
    minHeight: "100vh",
    color: dark ? "#fff" : "#333",
    transition: "0.4s"
  };

  const sectionStyle = {
    background: dark ? "rgba(255,255,255,0.05)" : "#ffffff",
    padding: "20px",
    marginBottom: "25px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    backdropFilter: "blur(10px)"
  };

  const btn = {
    padding: "8px 15px",
    margin: "5px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    background: "linear-gradient(90deg, #667eea, #764ba2)",
    color: "#fff",
    transition: "0.3s"
  };

  const inputStyle = {
    padding: "6px 10px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    margin: "5px 0"
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        🚀 React Practice – Stylish Version
      </h1>

      {/* LEVEL 1 */}
      <div style={sectionStyle}>
        <h2>🟢 Level 1</h2>

        <h4>Name Display</h4>
        <input style={inputStyle} value={name}
          onChange={(e)=>setName(e.target.value)} />
        <p>Hello, <b>{name}</b></p>

        <h4>Click Counter</h4>
        <button style={btn} onClick={()=>setClicks(clicks+1)}>Click</button>
        <p>{clicks}</p>

        <h4>Show / Hide</h4>
        <button style={btn} onClick={()=>setShowMsg(!showMsg)}>Toggle</button>
        {showMsg && <p>Welcome Participants!</p>}

        <h4>Change Background</h4>
        <div style={{background:bgColor,padding:"10px",borderRadius:"10px"}}>
          <button style={btn}
            onClick={()=>setBgColor(bgColor==="red"?"yellow":"red")}>
            Change
          </button>
        </div>

        <h4>Like Button</h4>
        <button style={btn} onClick={()=>setLikes(likes+1)}>❤️ Like</button>
        <p>{likes} Likes</p>
      </div>

      {/* LEVEL 2 */}
      <div style={sectionStyle}>
        <h2>🟡 Level 2</h2>

        <h4>Character Counter</h4>
        <textarea style={inputStyle}
          value={text}
          onChange={(e)=>setText(e.target.value)} />
        <p>{text.length} characters</p>

        <h4>Age Checker</h4>
        <input type="number" style={inputStyle}
          value={age}
          onChange={(e)=>setAge(e.target.value)} />
        <p>{age >= 18 ? "Adult" : age ? "Minor" : ""}</p>

        <h4>Password Toggle</h4>
        <input type={showPass?"text":"password"}
          style={inputStyle}
          value={password}
          onChange={(e)=>setPassword(e.target.value)} />
        <button style={btn}
          onClick={()=>setShowPass(!showPass)}>Toggle</button>

        <h4>ON / OFF Switch</h4>
        <button style={btn}
          onClick={()=>setStatus(!status)}>Switch</button>
        <p>{status ? "ON" : "OFF"}</p>

        <h4>Reset Counter</h4>
        <button style={btn} onClick={()=>setCount(count+1)}>+</button>
        <button style={btn} onClick={()=>setCount(count-1)}>-</button>
        <button style={btn} onClick={()=>setCount(0)}>Reset</button>
        <p>{count}</p>
      </div>

      {/* LEVEL 3 */}
      <div style={sectionStyle}>
        <h2>🟠 Level 3</h2>

        <h4>To-Do List</h4>
        <input style={inputStyle}
          value={task}
          onChange={(e)=>setTask(e.target.value)} />
        <button style={btn} onClick={()=>{
          if(task){
            setTasks([...tasks, task]);
            setTask("");
          }
        }}>Add</button>
        <ul>
          {tasks.map((t,i)=><li key={i}>{t}</li>)}
        </ul>

        <h4>Add to Cart</h4>
        <p>Laptop</p>
        <button style={btn}
          onClick={()=>setCartQty(cartQty+1)}>+</button>
        <p>Qty: {cartQty}</p>

        <h4>Theme Toggle</h4>
        <button style={btn}
          onClick={()=>setDark(!dark)}>Toggle Theme</button>

        <h4>Simple Quiz</h4>
        <p>React is a ___ ?</p>
        <button style={btn}
          onClick={()=>setQuizResult("Correct")}>Library</button>
        <button style={btn}
          onClick={()=>setQuizResult("Wrong")}>Database</button>
        <p>{quizResult}</p>

        <h4>Multiple Counters</h4>
        <button style={btn} onClick={()=>setC1(c1+1)}>C1</button> {c1}
        <button style={btn} onClick={()=>setC2(c2+1)}>C2</button> {c2}
        <button style={btn} onClick={()=>setC3(c3+1)}>C3</button> {c3}
      </div>

    </div>
  );
}