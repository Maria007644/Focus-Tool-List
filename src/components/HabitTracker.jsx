import React, { useState } from "react";
import { Activity, Check, Pencil, Plus, X } from "lucide-react";
import { dateKey } from "../storage";

const weekDays = () => {
  const d = new Date();
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  return Array.from({ length: 7 }, (_, i) => {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    return x;
  });
};

export default function HabitTracker({ habits, daily, toggle, add, edit, lang }) {
  const ru = lang === "ru";
  const days = weekDays();
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const total = days.reduce(
    (sum, d) =>
      sum + habits.filter((habit) => daily[dateKey(d)]?.habits?.[habit.id]).length,
    0,
  );

  const submitNew = (event) => {
    event.preventDefault();
    if (!newName.trim()) return;
    add(newName);
    setNewName("");
  };

  const startEdit = (habit) => {
    setEditingId(habit.id);
    setEditingName(habit.name);
  };

  const submitEdit = (event) => {
    event.preventDefault();
    if (!editingName.trim()) return;
    edit(editingId, editingName);
    setEditingId(null);
  };

  return (
    <section className="card habits">
      <div className="habit-head">
        <div>
          <small>{ru ? "МЯГКИЙ РИТМ" : "GENTLE RHYTHM"}</small>
          <h3>{ru ? "Трекер привычек" : "Habit Tracker"}</h3>
        </div>
        <img src="./Assets/plant_potted_succulent_01.png" alt="" />
      </div>
      <div className="habit-week">
        <span />
        {days.map((d) => (
          <span key={dateKey(d)}>
            {d.toLocaleDateString(lang, { weekday: "narrow" })}
          </span>
        ))}
      </div>
      {habits.map((habit) => (
        <div className="habit-row" key={habit.id}>
          <span className="habit-name">
            <Activity />
            <span>{habit.name}</span>
            <button
              className="habit-edit"
              onClick={() => startEdit(habit)}
              aria-label={ru ? `Изменить ${habit.name}` : `Edit ${habit.name}`}
              title={ru ? "Изменить" : "Edit"}
            >
              <Pencil />
            </button>
          </span>
          {days.map((d) => {
            const key = dateKey(d);
            const done = daily[key]?.habits?.[habit.id];
            return (
              <button
                key={key}
                className={done ? "done" : ""}
                onClick={() => toggle(key, habit.id)}
                aria-label={`${done ? "Undo" : "Complete"} ${habit.name}`}
                title={d.toLocaleDateString(lang)}
              >
                {done ? <Check /> : null}
              </button>
            );
          })}
        </div>
      ))}
      {editingId && (
        <form className="habit-form" onSubmit={submitEdit}>
          <input
            autoFocus
            value={editingName}
            onChange={(event) => setEditingName(event.target.value)}
            aria-label={ru ? "Новое название привычки" : "New habit name"}
            maxLength="40"
          />
          <button type="submit">{ru ? "Сохранить" : "Save"}</button>
          <button
            type="button"
            className="habit-cancel"
            onClick={() => setEditingId(null)}
            aria-label={ru ? "Отмена" : "Cancel"}
          >
            <X />
          </button>
        </form>
      )}
      <form className="habit-form habit-add" onSubmit={submitNew}>
        <input
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          placeholder={ru ? "Новая привычка" : "New habit"}
          aria-label={ru ? "Название новой привычки" : "New habit name"}
          maxLength="40"
        />
        <button type="submit" disabled={!newName.trim()}>
          <Plus /> {ru ? "Добавить" : "Add"}
        </button>
      </form>
      <div className="habit-streak">
        🔥 {total} {ru ? "выполнений на этой неделе" : "wins this week"}
      </div>
    </section>
  );
}
