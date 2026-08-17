import React from "react";
import { Sprout, Snowflake, Flower2, Leaf, CheckCircle2, Timer } from "lucide-react";
const stages = [
  {
    at: 0,
    nameEn: "New seed",
    nameRu: "Новое семечко",
    asset: "./Assets/plant_potted_succulent_01.png",
  },
  {
    at: 3,
    nameEn: "Little sprout",
    nameRu: "Маленький росток",
    asset: "./Assets/plant_potted_pothos_01.png",
  },
  {
    at: 8,
    nameEn: "Growing plant",
    nameRu: "Растущее растение",
    asset: "./Assets/plant_potted_fern_01.png",
  },
  {
    at: 15,
    nameEn: "Thriving plant",
    nameRu: "Пышное растение",
    asset: "./Assets/plant_potted_monstera_01.png",
  },
  {
    at: 25,
    nameEn: "Focus garden",
    nameRu: "Сад фокуса",
    asset: "./Assets/plant_potted_tall_leafy_01.png",
  },
];
export default function PlantGrowth({ tasks, sessions, lang, theme }) {
  const ru = lang === "ru",
    winter = theme === "winter",
    spring = theme === "spring",
    autumn = theme === "autumn",
    growth = tasks.filter((t) => t.completed).length + sessions.length * 2;
  let index = stages.findLastIndex((s) => growth >= s.at);
  index = Math.max(0, index);
  const stage = stages[index],
    next = stages[index + 1],
    progress = next
      ? Math.min(100, ((growth - stage.at) / (next.at - stage.at)) * 100)
      : 100;
  const winterStages = ru
    ? ["Первая снежинка", "Ледяная искра", "Растущий кристалл", "Сияющий кристалл", "Зимнее созвездие"]
    : ["First snowflake", "Ice sparkle", "Growing crystal", "Radiant crystal", "Winter constellation"];
  const springStages = ru
    ? ["Первый бутон", "Нежный росток", "Первые цветы", "Пышное цветение", "Весенний сад"]
    : ["First bud", "Tender sprout", "First blossoms", "Full bloom", "Spring garden"];
  const autumnStages = ru
    ? ["Первый лист", "Золотая ветвь", "Яркая крона", "Осеннее сияние", "Кленовый сад"]
    : ["First leaf", "Golden branch", "Colorful crown", "Autumn glow", "Maple garden"];
  const themedStages = winter ? winterStages : spring ? springStages : autumn ? autumnStages : null;
  const themedAsset = winter
    ? "./Assets/winter_focus_crystal_01.png"
    : spring
      ? "./Assets/spring_focus_tree_01.png"
      : autumn
        ? "./Assets/autumn_focus_tree_01.png"
        : stage.asset;
  return (
    <section className="card plant-growth">
      <div className="plant-copy">
        <small>{ru ? "ВАШ ПРОГРЕСС" : "YOUR PROGRESS"}</small>
        <h3>
          {winter ? <Snowflake /> : spring ? <Flower2 /> : autumn ? <Leaf /> : <Sprout />}
          {winter
            ? ru ? "Кристалл фокуса" : "Focus Crystal"
            : spring
              ? ru ? "Цветение фокуса" : "Focus Bloom"
              : autumn
                ? ru ? "Дерево фокуса" : "Focus Tree"
                : ru ? "Растение фокуса" : "Focus Plant"}
        </h3>
        <strong>{themedStages ? themedStages[index] : ru ? stage.nameRu : stage.nameEn}</strong>
        <p>
          {next
            ? ru
              ? `Ещё ${next.at - growth} хороших действий до нового роста`
              : `${next.at - growth} mindful actions until the next growth`
            : ru
              ? "Ваш сад расцвёл!"
              : "Your focus garden is thriving!"}
        </p>
        <div className="growth-stats">
          <span>
            <CheckCircle2 />
            {tasks.filter((t) => t.completed).length}
          </span>
          <span>
            <Timer />
            {sessions.length}
          </span>
        </div>
        <div className="level-track">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="plant-stage">
        <span>{growth}</span>
        <img
          key={themedAsset}
          src={themedAsset}
          alt={themedStages ? themedStages[index] : ru ? stage.nameRu : stage.nameEn}
        />
      </div>
    </section>
  );
}
