import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResetCode() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleConfirm(e) {
    e.preventDefault();
    setError("");
    if (!code.trim()) {
      setError("Enter the code first.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/submit-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (!res.ok) throw new Error("Request failed");
      navigate("/success");
    } catch (err) {
      setError("Could not reach the server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h1>Enter your reset code</h1>
      <p className="muted">
        In a real product this code would come from an email or SMS. Here, for the demo,
        type any digits — it will be saved to MongoDB and shown on the Admin dashboard.
      </p>
      <form onSubmit={handleConfirm}>
        <label>
          Reset code
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. 482913"
            maxLength={10}
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Submitting…" : "Confirm"}
        </button>
      </form>
    </div>
  );
}
