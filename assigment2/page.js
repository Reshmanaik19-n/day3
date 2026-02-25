"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [role, setRole] = useState("Medic");
  const [power, setPower] = useState(80);
  const [countdown, setCountdown] = useState(null);
  const [destroyed, setDestroyed] = useState(false);

  // Countdown Logic
  useEffect(() => {
    if (countdown === null) return;

    if (countdown === 0) {
      setDestroyed(true);
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  const themes = {
    Medic: { color: "#22c55e", icon: "💊" },
    Warrior: { color: "#dc2626", icon: "⚔️" },
    Artist: { color: "#7c3aed", icon: "🎨" },
  };

  const RobotDisplay = ({ role, power }) => {
    const theme = themes[role];
    const isCritical = power < 20;

    return (
      <div style={styles.card}>
        <div
          style={{
            ...styles.iconBox,
            backgroundColor: theme.color,
          }}
        >
          {isCritical ? "⚠️" : theme.icon}
        </div>

        <h2 style={styles.roleTitle}>{role} Unit</h2>

        <p style={styles.powerText}>
          Power: <strong>{power}%</strong>
        </p>

        <div style={styles.progressBar}>
          <div
            style={{
              ...styles.progressFill,
              width: `${power}%`,
              backgroundColor: isCritical ? "#ef4444" : theme.color,
            }}
          />
        </div>

        {isCritical && (
          <p style={styles.criticalText}>⚠ Critical Battery Level</p>
        )}
      </div>
    );
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>AI Identity Dashboard</h1>

      <div style={styles.controls}>
        {["Medic", "Warrior", "Artist"].map((r) => (
          <button key={r} onClick={() => setRole(r)} style={styles.button}>
            {r}
          </button>
        ))}

        <button
          onClick={() => setPower((p) => Math.min(p + 10, 100))}
          style={styles.secondaryButton}
        >
          Charge
        </button>

        <button
          onClick={() => setPower((p) => Math.max(p - 10, 0))}
          style={styles.secondaryButton}
        >
          Drain
        </button>

        <button
          onClick={() => {
            if (!destroyed) setCountdown(5);
          }}
          style={styles.dangerButton}
        >
          Self-Destruct
        </button>
      </div>

      {countdown !== null && countdown > 0 && (
        <p style={styles.countdown}>
          System termination in {countdown}s
        </p>
      )}

      <div style={{ marginTop: "40px" }}>
        {destroyed ? (
          <div style={styles.explosion}>💥</div>
        ) : (
          <RobotDisplay role={role} power={power} />
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "60px 20px",
    fontFamily: "system-ui, sans-serif",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "30px",
    color: "#111827",
  },
  controls: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  button: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
    cursor: "pointer",
    fontWeight: "500",
  },
  secondaryButton: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    cursor: "pointer",
  },
  dangerButton: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#b91c1c",
    color: "white",
    cursor: "pointer",
  },
  card: {
    width: "340px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    textAlign: "center",
  },
  iconBox: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "32px",
    color: "white",
    margin: "0 auto 15px auto",
  },
  roleTitle: {
    fontSize: "20px",
    marginBottom: "10px",
  },
  powerText: {
    marginBottom: "10px",
    color: "#374151",
  },
  progressBar: {
    height: "8px",
    backgroundColor: "#e5e7eb",
    borderRadius: "6px",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    transition: "0.4s ease",
  },
  criticalText: {
    marginTop: "10px",
    color: "#dc2626",
    fontWeight: "500",
  },
  countdown: {
    marginTop: "20px",
    color: "#b91c1c",
    fontWeight: "500",
  },
  explosion: {
    fontSize: "80px",
  },
};
