import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">A Navro'z</div>
      <nav className="nav">
        <a href="#menu">Menu</a>
        <a href="#gallery">Galereya</a>
        <a href="#reservation">Band Qilish</a>
      </nav>
    </header>
  );
}

export default Header;
