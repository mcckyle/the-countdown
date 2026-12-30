//Filename: Header.jsx
//Author: Kyle McColgan
//Date: 30 December 2026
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
      <p className="header-eyebrow" dateTime="2027-01-01">January 1, 2027</p>
      <h1 id="countdown-title" className="header-title">New Year</h1>
      <p id="countdown-description" className="header-subtitle">
        A fresh beginning.
      </p>
    </header>
  );
}

export default Header;
