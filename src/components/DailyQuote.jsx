import React from "react";
import { Quote } from "lucide-react";
const quotes = [
  ["One thing at a time.", "Всё по одному шагу."],
  ["Done is better than perfect.", "Сделанное лучше идеального."],
  ["A calm pace is still progress.", "Спокойный темп — тоже прогресс."],
  ["Small steps make quiet momentum.", "Маленькие шаги создают тихий импульс."],
  ["Leave some room in the day.", "Оставьте немного воздуха в своём дне."],
  ["Focus on what matters now.", "Сосредоточьтесь на том, что важно сейчас."],
  [
    "Enough for today can be enough.",
    "Достаточно на сегодня — это действительно достаточно.",
  ],
  ["Begin gently, continue steadily.", "Начните мягко, продолжайте уверенно."],
  ["Clarity grows through action.", "Ясность приходит в действии."],
  ["Protect your attention.", "Берегите своё внимание."],
];
export default function DailyQuote({ date, lang }) {
  const seed = [...date].reduce((a, c) => a + c.charCodeAt(0), 0),
    quote = quotes[seed % quotes.length];
  return (
    <section className="card daily-quote">
      <Quote />
      <div>
        <small>{lang === "ru" ? "ФРАЗА ДНЯ" : "A NOTE FOR TODAY"}</small>
        <p>{lang === "ru" ? quote[1] : quote[0]}</p>
      </div>
      <img src="/Assets/decor_butterfly_01.png" alt="" />
    </section>
  );
}
