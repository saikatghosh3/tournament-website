"use client";

import { useEffect, useState } from "react";

function calcTimeLeft(target) {
  const diff = target - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function FlipUnit({ value, label }) {
  const str = pad(value);
  return (
    <div className="flip-unit">
      <div className="flip-card">
        <div className="flip-card-top">
          <span>{str}</span>
        </div>
        <div className="flip-card-bottom">
          <span>{str}</span>
        </div>
        <div className="flip-card-flap-top" key={"ft-" + str}>
          <span>{str}</span>
        </div>
        <div className="flip-card-flap-bottom" key={"fb-" + str}>
          <span>{str}</span>
        </div>
      </div>
      <span className="flip-label">{label}</span>
    </div>
  );
}

export function FlipCountdown({ home, away, date, time }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const [month, day] = date.split(" ");
    const months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    const [h, m] = time.split(":").map(Number);
    const target = new Date(2026, months[month], Number(day), h, m, 0).getTime();
    setTimeLeft(calcTimeLeft(target));
    const id = setInterval(() => setTimeLeft(calcTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [date, time]);

  if (!timeLeft) return null;

  return (
    <div className="flip-countdown">
      <div className="flip-match-info">
        <span className="flip-match-eyebrow">Next Match</span>
        <div className="flip-match-teams">
          <strong>{home}</strong>
          <span className="flip-match-vs">vs</span>
          <strong>{away}</strong>
        </div>
        <span className="flip-match-date">{date} &middot; {time}</span>
      </div>
      <div className="flip-units">
        <FlipUnit value={timeLeft.days} label="Days" />
        <span className="flip-sep">:</span>
        <FlipUnit value={timeLeft.hours} label="Hrs" />
        <span className="flip-sep">:</span>
        <FlipUnit value={timeLeft.minutes} label="Min" />
        <span className="flip-sep">:</span>
        <FlipUnit value={timeLeft.seconds} label="Sec" />
      </div>
    </div>
  );
}
