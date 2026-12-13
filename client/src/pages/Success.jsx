import React from "react";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="card">
      <h1>Code received ✅</h1>
      <p className="muted">
        This is the end of the demo flow — on a real product you'd typically land on a
        "password changed" screen. There's no redirect to any outside site here.
      </p>
      <p>
        <Link to="/admin">View it on the Admin dashboard →</Link>
      </p>
    </div>
  );
}
