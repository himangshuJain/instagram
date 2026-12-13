import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import ResetCode from "./pages/ResetCode";
import Success from "./pages/Success";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        {/* <header className="topbar"> */}
          {/* <span className="brand">SecureReset Demo</span> */}
          {/* <nav>
            <Link to="/admin">Admin dashboard</Link>
          </nav> */}
        {/* </header> */}
        <main>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/reset-code" element={<ResetCode />} />
            <Route path="/success" element={<Success />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        
      </div>
    </BrowserRouter>
  );
}
