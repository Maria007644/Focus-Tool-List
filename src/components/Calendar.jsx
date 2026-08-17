import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { dateKey } from "../storage";
export default function Calendar({
  month,
  setMonth,
  selected,
  setSelected,
  tasks,
  lang,
}) {
  const ru = lang === "ru";
  const y = month.getFullYear(),
    m = month.getMonth(),
    first = (new Date(y, m, 1).getDay() + 6) % 7,
    days = new Date(y, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  const move = (n) => setMonth(new Date(y, m + n, 1));
  return (
    <section className="card calendar">
      <div className="card-head">
        <button
          className="icon"
          onClick={() => move(-1)}
          aria-label="Previous month"
        >
          <ChevronLeft />
        </button>
        <h2>
          {month.toLocaleDateString(lang, {
            month: "long",
            year: "numeric",
          })}
        </h2>
        <button
          className="icon"
          onClick={() => move(1)}
          aria-label="Next month"
        >
          <ChevronRight />
        </button>
      </div>
      <div className="week">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
      <div className="days">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const k = dateKey(new Date(y, m, d));
          return (
            <button
              key={k}
              onClick={() => setSelected(k)}
              className={`${selected === k ? "selected " : ""}${dateKey() === k ? "today" : ""}`}
            >
              {d}
              {tasks.some((t) => t.date === k && t.completed) && <i />}
            </button>
          );
        })}
      </div>
      <button
        className="today-link"
        onClick={() => {
          setSelected(dateKey());
          setMonth(new Date());
        }}
      >
        {ru ? "Вернуться к сегодня" : "Back to today"}
      </button>
      <img
        src="./Assets/scene_calendar_plants_01.png"
        alt=""
        className="calendar-plants"
      />
    </section>
  );
}
