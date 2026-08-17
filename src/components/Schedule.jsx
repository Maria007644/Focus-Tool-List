import React, { useMemo, useState } from "react";
import { CalendarPlus, ChevronLeft, ChevronRight, Play, Trash2 } from "lucide-react";
import { dateKey } from "../storage";
const addDays = (key, n) => {
  const d = new Date(key + "T12:00");
  d.setDate(d.getDate() + n);
  return dateKey(d);
};
const mins = (v) => {
  const [h, m] = (v || "00:00").split(":").map(Number);
  return h * 60 + m;
};
export default function Schedule({ items, add, remove, focus, lang }) {
  const ru = lang === "ru",
    today = dateKey();
  const [selected, setSelected] = useState(today),
    [title, setTitle] = useState(""),
    [time, setTime] = useState("10:00"),
    [endTime, setEndTime] = useState("11:00"),
    [category, setCategory] = useState("student");
  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(selected, i - 3)),
    [selected],
  );
  const dayItems = useMemo(
    () =>
      items
        .filter((x) => x.date === selected)
        .sort((a, b) => a.time.localeCompare(b.time)),
    [items, selected],
  );
  const names = ru
    ? { student: "Ученики", personal: "Личное", kids: "Дети" }
    : { student: "Student", personal: "Personal", kids: "Kids' activity" };
  const submit = () => {
    if (!title.trim()) return;
    add({ title: title.trim(), date: selected, time, endTime, category });
    setTitle("");
  };
  return (
    <section className="card schedule">
      <div className="schedule-hero">
        <div>
          <small>{ru ? "ВАША НЕДЕЛЯ" : "YOUR WEEK"}</small>
          <h1>{ru ? "Расписание" : "Schedule"}</h1>
          <p>
            {ru
              ? "Занятия, семейные планы и время для себя."
              : "Lessons, family activities and time for yourself."}
          </p>
        </div>
        <CalendarPlus />
      </div>
      <div className="day-nav">
        <button
          className="icon"
          onClick={() => setSelected(addDays(selected, -1))}
          aria-label="Previous day"
        >
          <ChevronLeft />
        </button>
        <div className="day-tabs">
          {days.map((key) => {
            const d = new Date(key + "T12:00");
            return (
              <button
                key={key}
                className={key === selected ? "active" : ""}
                onClick={() => setSelected(key)}
              >
                <span>{d.toLocaleDateString(lang, { weekday: "short" })}</span>
                <strong>{d.getDate()}</strong>
                {items.some((x) => x.date === key) && <i />}
              </button>
            );
          })}
        </div>
        <button
          className="icon"
          onClick={() => setSelected(addDays(selected, 1))}
          aria-label="Next day"
        >
          <ChevronRight />
        </button>
        <button className="today-small" onClick={() => setSelected(today)}>
          {ru ? "Сегодня" : "Today"}
        </button>
      </div>
      <div className="schedule-form">
        <label>
          {ru ? "Событие" : "Activity"}
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder={
              ru ? "Урок английского с Анной" : "English lesson with Anna"
            }
          />
        </label>
        <label>
          {ru ? "Начало" : "Starts"}
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </label>
        <label>
          {ru ? "Конец" : "Ends"}
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </label>
        <label>
          {ru ? "Тип" : "Type"}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="student">{names.student}</option>
            <option value="personal">{names.personal}</option>
            <option value="kids">{names.kids}</option>
          </select>
        </label>
        <button className="primary schedule-add" onClick={submit}>
          {ru ? "Добавить" : "Add to schedule"}
        </button>
      </div>
      <div className="timeline">
        <div className="timeline-hours">
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i}>{String(i + 7).padStart(2, "0")}:00</span>
          ))}
        </div>
        <div className="timeline-grid">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} />
          ))}
          {dayItems.map((item) => {
            const start = Math.max(420, mins(item.time)),
              end = Math.max(start + 30, mins(item.endTime) || start + 60);
            return (
              <article
                key={item.id}
                className={`time-event ${item.category}`}
                style={{
                  top: `${(start - 420) * 1.15}px`,
                  height: `${Math.max(42, (end - start) * 1.15 - 4)}px`,
                }}
              >
                <div>
                  <span>
                    {item.time} – {item.endTime || ""}
                  </span>
                  <strong>{item.title}</strong>
                  <small>{names[item.category]}</small>
                </div>
                <div className="event-actions">
                  <button
                    className="icon event-focus"
                    onClick={() => focus(item)}
                    aria-label={`Focus on ${item.title}`}
                    title={ru ? "Запустить фокус" : "Start Focus"}
                  >
                    <Play />
                  </button>
                  <button
                    className="icon"
                    onClick={() => remove(item.id)}
                    aria-label="Delete"
                  >
                    <Trash2 />
                  </button>
                </div>
              </article>
            );
          })}
          {!dayItems.length && (
            <div className="timeline-empty">
              {ru
                ? "На этот день пока ничего не запланировано"
                : "Nothing planned for this day yet"}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
