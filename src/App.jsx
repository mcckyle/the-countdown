//Filename: App.jsx
//Author: Kyle McColgan
//Date: 30 December 2026
//Description: This file contains the entry component for the Countdown React project.

import { useState } from "react";
import Header from "./components/Header/Header.jsx";
import Countdown from "./components/Countdown/Countdown.jsx";
import DatePicker from "./components/DatePicker/DatePicker.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { getLocalDateString } from "./utils/timeUtils";
import "./App.css";

const INITIAL_TARGET_DATE = "2027-01-01T00:00:00";

function App()
{
  //Target date: New Year's Day 2027 (January 1, 2027).
  const [targetDate, setTargetDate] = useState(INITIAL_TARGET_DATE);

  const handleDateChange = (event) =>
  {
    const value = event.target.value;
    if (!value)
    {
      return;
    }

    setTargetDate(`${value}T00:00:00`);
  };

    return (
      <div className="app-shell">
        <Header />

        <main className="main">
          <Countdown targetDate={targetDate} />
          <DatePicker
            value={targetDate.split("T")[0]}
            minDate={getLocalDateString()}
            onChange={handleDateChange}
          />
        </main>
        <Footer />
      </div>
    );
}

export default App;
