import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">Hotel De Manna</div>

      <div className={`nav-links ${open ? "active" : ""}`}>
        <a href="#testimonials">Testimonials</a>
        <a href="#feedback">Feedback</a>
      </div>

      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </nav>
  );
}