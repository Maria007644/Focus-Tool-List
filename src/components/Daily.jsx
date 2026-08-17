import React from "react";
import { levels } from "../data";
export default function Daily({ done, minutes, sessions, points, lang }) {
  const ru = lang === "ru";
  const efficiency = Math.round(
    Math.min(done / 5, 1) * 60 + Math.min(minutes / 100, 1) * 40,
  );
  const idx = Math.max(
    0,
    levels.findIndex((x) => points < x.max),
  );
  const level = idx < 0 ? levels.at(-1) : levels[idx],
    progress = Math.min(
      100,
      ((points - level.min) / (level.max - level.min)) * 100,
    );
  return (
    <>
      <section className="card daily">
        <div>
          <small>{ru ? "ЭФФЕКТИВНОСТЬ СЕГОДНЯ" : "TODAY'S EFFICIENCY"}</small>
          <div className="eff-ring" style={{ "--p": `${efficiency * 3.6}deg` }}>
            <strong>{efficiency}%</strong>
            <span>
              {efficiency > 65
                ? ru
                  ? "Отлично!"
                  : "Great job!"
                : efficiency > 30
                  ? ru
                    ? "Хороший ритм"
                    : "Good rhythm"
                  : ru
                    ? "Начало дня"
                    : "A fresh start"}
            </span>
          </div>
        </div>
        <div className="stats">
          <div>
            <span>{ru ? "Задач готово" : "Tasks done"}</span>
            <strong>{done}</strong>
          </div>
          <div>
            <span>{ru ? "Минут фокуса" : "Focus minutes"}</span>
            <strong>{minutes} min</strong>
          </div>
          <div>
            <span>{ru ? "Сессии" : "Sessions"}</span>
            <strong>{sessions}</strong>
          </div>
        </div>
        <img src="./Assets/decor_leaf_branch_right_01.png" alt="" />
      </section>
      <section className="card level">
        <div>
          <h3>
            {ru ? "Уровень" : "Level"} {idx + 1} · {level.name}
          </h3>
          <span>
            {points} / {level.max} pts
          </span>
        </div>
        <div className="level-track">
          <i style={{ width: `${progress}%` }} />
        </div>
        <img src="./Assets/plant_potted_succulent_01.png" alt="" />
      </section>
    </>
  );
}
