//Filename: Header.jsx
//Author: Kyle McColgan
//Date: 1 December 2026
//Description: This file contains the Header component for the Countdown React project.

import "./Header.css";

function Header()
{
  return (
    <header
      className="header"
      aria-labelledby="countdown-title"
      aria-describedby="countdown-description"
    >
      <p className="header-eyebrow">December 25, 2026</p>
      <h1 id="countdown-title" className="header-title">Christmas</h1>
      <p id="countdown-description" className="header-subtitle">
        Celebrating the tradition of Christmas.
      </p>
    </header>
  );
}

export default Header;
