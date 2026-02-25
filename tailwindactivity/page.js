"use client";
import { useState, useEffect } from "react";

export default function FocusMoodFinal() {

  /* ===============================
      STATES
  =============================== */

  const [darkMode, setDarkMode] = useState(false);
  const [minutes, setMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [moodBefore, setMoodBefore] = useState("");
  const [moodAfter, setMoodAfter] = useState("");
  const [sessions, setSessions] = useState([]);
  const [streak, setStreak] = useState(0);

  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const progress = 1 - timeLeft / (minutes * 60 || 1);
  const strokeDashoffset = circumference - progress * circumference;

  const moods = ["😃", "🙂", "😐", "😔", "😴"];

  /* ===============================
      LOAD & SAVE LOCAL STORAGE
  =============================== */

  useEffect(() => {
    const stored = localStorage.getItem("focusData");
    if (stored) {
      const data = JSON.parse(stored);
      setSessions(data.sessions || []);
      setStreak(data.streak || 0);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "focusData",
      JSON.stringify({ sessions, streak })
    );
  }, [sessions, streak]);

  /* ===============================
      TIMER LOGIC
  =============================== */

  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);

      if (!isBreak) {
        alert("Focus Completed! Break Time 🎉");
        setIsBreak(true);
        setMinutes(5);
        setTimeLeft(5 * 60);
      } else {
        alert("Break Finished! Back to Work 💪");
        setIsBreak(false);
        setMinutes(25);
        setTimeLeft(25 * 60);
      }
    }

    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  /* ===============================
      FUNCTIONS
  =============================== */

  const startSession = () => {
    if (!moodBefore) {
      alert("Select mood before starting!");
      return;
    }
    setTimeLeft(minutes * 60);
    setIsRunning(true);
  };

  const stopSession = () => {
    if (!moodAfter) {
      alert("Select mood after finishing!");
      return;
    }

    const newSession = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      duration: minutes,
      moodBefore,
      moodAfter,
    };

    setSessions([newSession, ...sessions]);
    setStreak(streak + 1);

    setIsRunning(false);
    setMoodBefore("");
    setMoodAfter("");
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter((s) => s.id !== id));
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const productivityScore =
    sessions.length * 10 + streak * 5;

  /* ===============================
      UI
  =============================== */

  return (
    <div
      className={`min-h-screen p-6 transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
      }`}
    >
      <div
        className={`max-w-4xl mx-auto rounded-3xl p-8 shadow-2xl ${
          darkMode ? "bg-gray-800" : "bg-white text-gray-800"
        }`}
      >
        {/* NAVBAR */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">
            Focus & Mood Companion
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 bg-indigo-500 text-white rounded-xl"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-4 mb-6 text-center">
          <div className="bg-indigo-500 text-white p-4 rounded-xl">
            <p className="text-xl font-bold">{sessions.length}</p>
            <p>Sessions</p>
          </div>

          <div className="bg-green-500 text-white p-4 rounded-xl">
            <p className="text-xl font-bold">{streak}</p>
            <p>Streak</p>
          </div>

          <div className="bg-purple-500 text-white p-4 rounded-xl">
            <p className="text-xl font-bold">
              {productivityScore}
            </p>
            <p>Score</p>
          </div>
        </div>

        {/* TIMER */}
        <div className="flex justify-center mb-6 relative">
          <svg width="220" height="220">
            <circle
              stroke="#e5e7eb"
              fill="transparent"
              strokeWidth="10"
              r={radius}
              cx="110"
              cy="110"
            />
            <circle
              stroke="#6366f1"
              fill="transparent"
              strokeWidth="10"
              r={radius}
              cx="110"
              cy="110"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute text-4xl font-bold">
            {formatTime(timeLeft)}
          </div>
        </div>

        {/* CONTROLS */}
        <div className="flex justify-center gap-4 mb-6">
          {!isRunning ? (
            <button
              onClick={startSession}
              className="bg-green-500 text-white px-6 py-2 rounded-xl"
            >
              Start
            </button>
          ) : (
            <button
              onClick={stopSession}
              className="bg-red-500 text-white px-6 py-2 rounded-xl"
            >
              Stop
            </button>
          )}
        </div>

        {/* MOODS */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h2 className="font-semibold mb-2">
              Mood Before
            </h2>
            <div className="flex gap-4">
              {moods.map((m) => (
                <button
                  key={m}
                  onClick={() => setMoodBefore(m)}
                  className={`text-3xl ${
                    moodBefore === m ? "scale-125" : ""
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-semibold mb-2">
              Mood After
            </h2>
            <div className="flex gap-4">
              {moods.map((m) => (
                <button
                  key={m}
                  onClick={() => setMoodAfter(m)}
                  className={`text-3xl ${
                    moodAfter === m ? "scale-125" : ""
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* SESSION HISTORY */}
        <div>
          <h2 className="text-xl font-bold mb-3">
            Session History
          </h2>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {sessions.map((s) => (
              <div
                key={s.id}
                className="flex justify-between bg-gray-100 p-2 rounded-lg"
              >
                <span>
                  {s.date} ({s.duration}m)
                </span>
                <span>
                  {s.moodBefore} → {s.moodAfter}
                </span>
                <button
                  onClick={() => deleteSession(s.id)}
                  className="text-red-500"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}