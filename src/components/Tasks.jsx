import React, { useState } from "react";
import { Plus, Play, Pencil, Trash2, Check, CalendarClock } from "lucide-react";
export default function Tasks({
  date,
  tasks,
  add,
  toggle,
  remove,
  edit,
  focus,
  scheduleTask,
  focusedTaskId,
  focusRunning,
  lang,
}) {
  const [text, setText] = useState(""),
    [priority, setPriority] = useState("medium"),
    [category, setCategory] = useState("work"),
    [filter, setFilter] = useState("all"),
    [categoryFilter, setCategoryFilter] = useState("all"),
    [editing, setEditing] = useState(null),
    [confirm, setConfirm] = useState(null),
    [scheduling, setScheduling] = useState(null),
    [scheduleDate, setScheduleDate] = useState(date),
    [scheduleTime, setScheduleTime] = useState("10:00"),
    [scheduleEnd, setScheduleEnd] = useState("11:00");
  const submit = () => {
    if (text.trim()) {
      add(text.trim(), priority, category);
      setText("");
    }
  };
  const ru = lang === "ru";
  const shown = tasks.filter(
    (t) =>
      (filter === "all" || (filter === "completed") === t.completed) &&
      (categoryFilter === "all" ||
        (t.category || "personal") === categoryFilter),
  );
  const label =
    date === new Date().toLocaleDateString("en-CA")
      ? ru
        ? "Сегодня"
        : "Today"
      : new Date(date + "T12:00").toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        });
  return (
    <section className="card tasks">
      <div className="today-banner">
        <div>
          <small>{ru ? "ВАШ ДЕНЬ" : "YOUR DAY"}</small>
          <h1>{label}</h1>
          <p>
            {ru ? "Прогресс важнее совершенства." : "Progress over perfection."}
          </p>
        </div>
      </div>
      <div className="task-tools">
        <div className="tabs">
          {["all", "active", "completed"].map((f) => (
            <button
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
              key={f}
            >
              {ru
                ? { all: "Все", active: "Активные", completed: "Готово" }[f]
                : f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="category-tabs">
          {["all", "work", "study", "personal", "health"].map((c) => (
            <button
              key={c}
              className={categoryFilter === c ? "active" : ""}
              onClick={() => setCategoryFilter(c)}
            >
              {ru
                ? {
                    all: "Все",
                    work: "Работа",
                    study: "Учёба",
                    personal: "Личное",
                    health: "Здоровье",
                  }[c]
                : c[0].toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="add-row">
        <input
          aria-label="Task title"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder={ru ? "Добавить задачу..." : "Add a task..."}
        />
        <select
          aria-label="Priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>low</option>
          <option>medium</option>
          <option>high</option>
        </select>
        <select
          aria-label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="work">{ru ? "Работа" : "Work"}</option>
          <option value="study">{ru ? "Учёба" : "Study"}</option>
          <option value="personal">{ru ? "Личное" : "Personal"}</option>
          <option value="health">{ru ? "Здоровье" : "Health"}</option>
        </select>
        <button className="primary add" onClick={submit}>
          <Plus /> <span>{ru ? "Добавить" : "Add task"}</span>
        </button>
      </div>
      <div className="task-list">
        {shown.map((t) => (
          <div
            className={`task ${t.completed ? "done" : ""} ${confirm === t.id || scheduling === t.id ? "confirm-open" : ""} ${focusRunning && focusedTaskId === t.id ? "focus-active-task" : ""}`}
            key={t.id}
          >
            <button
              className="check"
              onClick={() => toggle(t)}
              aria-label={t.completed ? "Mark active" : "Complete task"}
            >
              {t.completed && <Check />}
            </button>
            {editing === t.id ? (
              <input
                className="edit-input"
                autoFocus
                defaultValue={t.title}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    edit(t.id, e.currentTarget.value);
                    setEditing(null);
                  }
                  if (e.key === "Escape") setEditing(null);
                }}
                onBlur={(e) => {
                  edit(t.id, e.target.value);
                  setEditing(null);
                }}
              />
            ) : (
              <span className="task-title">{t.title}</span>
            )}
            <span className={`priority ${t.priority}`}>{t.priority}</span>
            <span className={`category ${t.category || "personal"}`}>
              {t.category || "personal"}
            </span>
            {!t.completed && (
              <button
                className="icon action"
                onClick={() => focus(t.id)}
                aria-label={`Focus on ${t.title}`}
                title="Start focus"
              >
                <Play />
              </button>
            )}
            <button
              className="icon action schedule-action"
              onClick={() => {
                setScheduling(t.id);
                setScheduleDate(t.date || date);
              }}
              aria-label={`Schedule ${t.title}`}
              title={ru ? "Добавить в расписание" : "Schedule"}
            >
              <CalendarClock /> <span>{ru ? "В расписание" : "Schedule"}</span>
            </button>
            <button
              className="icon action"
              onClick={() => setEditing(t.id)}
              aria-label={`Edit ${t.title}`}
            >
              <Pencil />
            </button>
            <button
              className="icon action"
              onClick={() => setConfirm(t.id)}
              aria-label={`Delete ${t.title}`}
            >
              <Trash2 />
            </button>
            {confirm === t.id && (
              <div className="confirm">
                <span>Delete this task?</span>
                <button onClick={() => setConfirm(null)}>Cancel</button>
                <button
                  className="danger"
                  onClick={() => {
                    remove(t.id);
                    setConfirm(null);
                  }}
                >
                  Delete
                </button>
              </div>
            )}
            {scheduling === t.id && (
              <div className="task-schedule-popover">
                <strong>{ru ? "Запланировать задачу" : "Schedule task"}</strong>
                <input
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  aria-label="Schedule date"
                />
                <input
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  aria-label="Start time"
                />
                <input
                  type="time"
                  value={scheduleEnd}
                  onChange={(e) => setScheduleEnd(e.target.value)}
                  aria-label="End time"
                />
                <button onClick={() => setScheduling(null)}>
                  {ru ? "Отмена" : "Cancel"}
                </button>
                <button
                  className="primary"
                  onClick={() => {
                    scheduleTask(t, scheduleDate, scheduleTime, scheduleEnd);
                    setScheduling(null);
                  }}
                >
                  {ru ? "Готово" : "Schedule"}
                </button>
              </div>
            )}
          </div>
        ))}
        {!shown.length && (
          <div className="empty">
            <img src="./Assets/plant_potted_succulent_01.png" alt="" />
            <h3>Nothing here yet.</h3>
            <p>Add one small task to get started.</p>
          </div>
        )}
      </div>
      <div className="task-foot">
        <span>
          Completed {tasks.filter((t) => t.completed).length} of {tasks.length}
        </span>
        <div className="mini-progress">
          <i
            style={{
              width: `${tasks.length ? (tasks.filter((t) => t.completed).length / tasks.length) * 100 : 0}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
