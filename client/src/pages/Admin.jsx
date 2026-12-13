import React, { useEffect, useState } from "react";

export default function Admin() {
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState("");

  function load() {
    fetch("https://instagram-6g36.onrender.com/api/admin/submissions")
      .then((r) => r.json())
      .then(setSubmissions)
      .catch(() => setError("Could not reach the server. Is the backend running?"));
  }

  useEffect(load, []);

  return (
    <div className="card wide">
      <h1>Admin dashboard (demo)</h1>
      <p className="muted">
        This page is intentionally visible and linked from the navbar — it's here to show how
        the MongoDB-backed submissions look, not to hide anything.
      </p>
      {error && <p className="error">{error}</p>}
      <button onClick={load}>Refresh</button>
      <table>
        <thead>
          <tr>
            <th>Username</th>
            <th>Code</th>
            <th>Submitted at</th>
          </tr>
        </thead>
        <tbody>
          {submissions.length === 0 && (
            <tr>
              <td colSpan={3} className="muted">
                No submissions yet.
              </td>
            </tr>
          )}
          {submissions.map((s) => (
            <tr key={s._id}>
              <td>{s.username}</td>
              <td>{s.code}</td>
              <td>{new Date(s.submittedAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
