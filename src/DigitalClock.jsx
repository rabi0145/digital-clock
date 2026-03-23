import { useEffect, useMemo, useState } from "react";
import "./Clock1.css";

const TIMEZONES = [
  { label: "Local Time", value: "local" },
  { label: "UTC", value: "UTC" },
  { label: "America/New_York", value: "America/New_York" },
  { label: "America/Chicago", value: "America/Chicago" },
  { label: "America/Denver", value: "America/Denver" },
  { label: "America/Los_Angeles", value: "America/Los_Angeles" },
  { label: "Europe/London", value: "Europe/London" },
  { label: "Europe/Berlin", value: "Europe/Berlin" },
  { label: "Asia/Kolkata", value: "Asia/Kolkata" },
  { label: "Asia/Tokyo", value: "Asia/Tokyo" },
  { label: "Australia/Sydney", value: "Australia/Sydney" },
];

function Clock() {
  const [now, setNow] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false); // false => 12h, true => 24h
  const [timeZone, setTimeZone] = useState("local");

  // Lifecycle behavior: start interval on mount, clear on unmount
  useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date());
    }, 500);

    return () => clearInterval(id);
  }, []);

  const resolvedTimeZone = useMemo(
    () => (timeZone === "local" ? Intl.DateTimeFormat().resolvedOptions().timeZone : timeZone),
    [timeZone]
  );

  const timeText = useMemo(() => {
    const options = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: !is24Hour,
      ...(timeZone !== "local" ? { timeZone } : {}),
    };
    return new Intl.DateTimeFormat([], options).format(now);
  }, [now, is24Hour, timeZone]);

  const dateText = useMemo(() => {
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      ...(timeZone !== "local" ? { timeZone } : {}),
    };
    return new Intl.DateTimeFormat([], options).format(now);
  }, [now, timeZone]);

  const greeting = useMemo(() => {
    const hourText = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      hour12: false,
      ...(timeZone !== "local" ? { timeZone } : {}),
    }).format(now);

    const hour = Number(hourText);
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  }, [now, timeZone]);

  return (
    <div className="app">
      <h1>Digital Clock</h1>

      <div className="controls">
        <label>
          Time format:
          <button
            className="btn"
            onClick={() => setIs24Hour((prev) => !prev)}
          >
            {is24Hour ? "24-hour" : "12-hour"}
          </button>
        </label>

        <label>
          Timezone:
          <select
            value={timeZone}
            onChange={(e) => setTimeZone(e.target.value)}
          >
            {TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="clock">
        <p className="greeting">{greeting}</p>
        <p className="time">{timeText}</p>
        <p className="date">{dateText}</p>
        <p className="zone">Timezone: {resolvedTimeZone}</p>
      </div>
    </div>
  );
}

export default Clock;