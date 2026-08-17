import React, { useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import AmbientSounds from "./AmbientSounds";
export default function Timer({
  state,
  remaining,
  start,
  pause,
  reset,
  preset,
  selectTask,
  tasks,
  lang,
}) {
  const ru = lang === "ru";
  const [customOpen, setCustomOpen] = useState(false);
  const [custom, setCustom] = useState(30);
  const t = state.timer,
    m = Math.floor(remaining / 60),
    s = remaining % 60;
  const pct = 100 - ((remaining / t.durationSeconds) * 100 || 0);
  const char =
    t.mode !== "focus"
      ? "./Assets/character_girl_break_01.png"
      : t.isRunning
        ? "./Assets/character_girl_focus_01.png"
        : "./Assets/character_girl_laptop_01.png";
  return (
    <section className="card timer">
      <div className="card-head">
        <div>
          <small>{ru ? "ГЛУБОКАЯ РАБОТА" : "DEEP WORK"}</small>
          <h2>{ru ? "Таймер фокуса" : "Focus Timer"}</h2>
        </div>
        <div className="mode-switch">
          {["focus", "shortBreak", "longBreak"].map((x) => (
            <button
              className={t.mode === x ? "active" : ""}
              onClick={() =>
                preset(x === "focus" ? 25 : x === "shortBreak" ? 5 : 15, x)
              }
              key={x}
            >
              {x === "shortBreak"
                ? "Short break"
                : x === "longBreak"
                  ? "Long break"
                  : "Focus"}
            </button>
          ))}
        </div>
      </div>
      <div className="timer-visual">
        <div className="ring" style={{ "--p": `${pct * 3.6}deg` }}>
          <div>
            <strong>
              {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
            </strong>
            <span>{t.isRunning ? "Stay with it" : "Let’s focus!"}</span>
          </div>
        </div>
        <img src={char} alt="Woman working at a laptop" />
      </div>
      <button
        className="primary timer-main"
        onClick={t.isRunning ? pause : start}
      >
        {t.isRunning ? (
          <>
            <Pause /> {ru ? "Пауза" : "Pause"}
          </>
        ) : (
          <>
            <Play /> {ru ? "Старт" : "Start"}
          </>
        )}
      </button>
      <button className="secondary timer-reset" onClick={reset}>
        <RotateCcw /> {ru ? "Сброс" : "Reset"}
      </button>
      <div className="presets">
        {[15, 25, 45, 60].map((n) => (
          <button
            className={t.durationSeconds === n * 60 ? "active" : ""}
            onClick={() => preset(n, "focus")}
            key={n}
          >
            {n} min
          </button>
        ))}
        <button
          className={
            ![15, 25, 45, 60].includes(t.durationSeconds / 60) ? "active" : ""
          }
          onClick={() => setCustomOpen((value) => !value)}
        >
          {ru ? "Своё" : "Custom"}
        </button>
      </div>
      {customOpen && (
        <div className="custom-time">
          <label>
            {ru ? "Своё время" : "Your time"}
            <input
              type="number"
              min="1"
              max="180"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
            />
            <span>{ru ? "мин" : "minutes"}</span>
          </label>
          <button
            className="primary"
            onClick={() => {
              preset(Math.min(180, Math.max(1, Number(custom) || 1)), "focus");
              setCustomOpen(false);
            }}
          >
            {ru ? "Установить" : "Set time"}
          </button>
        </div>
      )}
      <label className="focus-picker">
        {ru ? "Фокус на задаче" : "Focusing on"}
        <select
          value={t.taskId || ""}
          onChange={(e) => selectTask(e.target.value || null)}
        >
          <option value="">
            {ru ? "Задача не выбрана" : "No task selected"}
          </option>
          {tasks
            .filter((x) => !x.completed)
            .map((x) => (
              <option value={x.id} key={x.id}>
                {x.title}
              </option>
            ))}
        </select>
      </label>
      <AmbientSounds lang={lang} />
    </section>
  );
}
