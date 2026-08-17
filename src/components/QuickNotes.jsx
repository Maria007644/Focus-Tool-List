import React, { useState } from "react";
import { Plus, Trash2, StickyNote } from "lucide-react";
export default function QuickNotes({ notes, add, update, remove, lang }) {
  const ru = lang === "ru",
    [text, setText] = useState("");
  const submit = () => {
    if (text.trim()) {
      add(text.trim());
      setText("");
    }
  };
  return (
    <section className="card quick-notes">
      <div className="quick-head">
        <div>
          <small>{ru ? "МЫСЛИ ПОД РУКОЙ" : "KEEP IT HANDY"}</small>
          <h3>
            <StickyNote />
            {ru ? "Быстрые заметки" : "Quick Notes"}
          </h3>
        </div>
        <img src="./Assets/decor_leaf_sprig_01.png" alt="" />
      </div>
      <div className="quick-add">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          maxLength="180"
          placeholder={ru ? "Написать заметку..." : "Write a quick note..."}
        />
        <button className="primary" onClick={submit} aria-label="Add note">
          <Plus />
        </button>
      </div>
      <div className="notes-list">
        {notes.map((note, i) => (
          <article key={note.id} className={`note note-${i % 3}`}>
            <textarea
              value={note.text}
              maxLength="300"
              onChange={(e) => update(note.id, e.target.value)}
            />
            <button
              className="icon"
              onClick={() => remove(note.id)}
              aria-label="Delete note"
            >
              <Trash2 />
            </button>
          </article>
        ))}
        {!notes.length && (
          <p>
            {ru
              ? "Здесь появятся ваши короткие заметки."
              : "Your small notes will live here."}
          </p>
        )}
      </div>
    </section>
  );
}
