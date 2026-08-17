import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Leaf,
  CalendarDays,
  Star,
  UserRound,
  X,
  Volume2,
  VolumeX,
  ListTodo,
  CalendarClock,
  Snowflake,
  Sun,
  Flower2,
} from "lucide-react";
import {
  loadAppState,
  saveAppState,
  resetAppState,
  dateKey,
  uid,
} from "./storage";
import { encouragements } from "./data";
import Calendar from "./components/Calendar";
import Profile from "./components/Profile";
import Tasks from "./components/Tasks";
import Timer from "./components/Timer";
import Daily from "./components/Daily";
import Schedule from "./components/Schedule";
import HabitTracker from "./components/HabitTracker";
import QuickNotes from "./components/QuickNotes";
import PlantGrowth from "./components/PlantGrowth";
const moods = [
  ["great", "Great", "😄"],
  ["good", "Good", "🙂"],
  ["okay", "Okay", "😐"],
  ["tired", "Tired", "😴"],
  ["stressed", "Stressed", "😟"],
];
export default function App() {
  const [state, setState] = useState(loadAppState),
    [now, setNow] = useState(new Date()),
    [selected, setSelected] = useState(dateKey()),
    [month, setMonth] = useState(new Date()),
    [profile, setProfile] = useState(false),
    [toast, setToast] = useState(null),
    [resetOpen, setResetOpen] = useState(false),
    [view, setView] = useState("tasks"),
    [remaining, setRemaining] = useState(state.timer.remainingSeconds);
  const today = dateKey(now);
  const lang = state.settings.language || "en";
  const ru = lang === "ru";
  const theme = state.settings.theme || "summer";
  const seasonOrder = ["summer", "autumn", "winter", "spring"];
  const nextTheme = seasonOrder[(seasonOrder.indexOf(theme) + 1) % seasonOrder.length];
  const SeasonIcon =
    theme === "winter" ? Snowflake : theme === "spring" ? Flower2 : theme === "summer" ? Sun : Leaf;
  useEffect(() => saveAppState(state), [state]);
  useEffect(() => {
    const clickSound = (event) => {
      if (!state.settings.soundEnabled || !event.target.closest("button"))
        return;
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const context = new AudioContext();
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(520, context.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(
          680,
          context.currentTime + 0.045,
        );
        gain.gain.setValueAtTime(0.025, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          context.currentTime + 0.06,
        );
        oscillator.connect(gain).connect(context.destination);
        oscillator.start();
        oscillator.stop(context.currentTime + 0.065);
        oscillator.onended = () => context.close();
      } catch {
        /* Sound is an optional enhancement. */
      }
    };
    document.addEventListener("click", clickSound);
    return () => document.removeEventListener("click", clickSound);
  }, [state.settings.soundEnabled]);
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const prev = dateKey(now);
    const vis = () => {
      const n = dateKey();
      if (n !== prev) {
        setNow(new Date());
        setSelected(n);
      }
    };
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, [now]);
  const notify = useCallback((message, celebrate = false) => {
    setToast({ message, celebrate });
    setTimeout(() => setToast(null), 5000);
  }, []);
  const finishTimer = useCallback(
    () =>
      setState((s) => {
        if (!s.timer.cycleId) return s;
        const cycle = s.timer.cycleId;
        if (s.focusSessions.some((x) => x.id === cycle))
          return {
            ...s,
            timer: {
              ...s.timer,
              isRunning: false,
              remainingSeconds: 0,
              endAt: null,
            },
          };
        const mins = Math.round(s.timer.durationSeconds / 60),
          session = {
            id: cycle,
            date: today,
            startedAt: new Date(s.timer.startedAt).toISOString(),
            completedAt: new Date().toISOString(),
            durationMinutes: mins,
            taskId: s.timer.taskId,
          };
        const rewards =
          s.timer.mode === "focus"
            ? [
                ...s.rewards,
                {
                  id: uid(),
                  type: "focus_complete",
                  sourceId: cycle,
                  points: Math.max(3, Math.floor(mins / 5)),
                  createdAt: new Date().toISOString(),
                },
              ]
            : s.rewards;
        notify(
          s.timer.mode === "focus"
            ? `Focus session complete · +${Math.max(3, Math.floor(mins / 5))} pts`
            : "Break complete",
        );
        return {
          ...s,
          focusSessions:
            s.timer.mode === "focus"
              ? [...s.focusSessions, session]
              : s.focusSessions,
          rewards,
          timer: {
            ...s.timer,
            isRunning: false,
            remainingSeconds: 0,
            endAt: null,
          },
        };
      }),
    [notify, today],
  );
  useEffect(() => {
    const tick = () => {
      if (state.timer.isRunning && state.timer.endAt) {
        const r = Math.max(
          0,
          Math.ceil((state.timer.endAt - Date.now()) / 1000),
        );
        setRemaining(r);
        document.title = `${String(Math.floor(r / 60)).padStart(2, "0")}:${String(r % 60).padStart(2, "0")} · Focus Tool`;
        if (r === 0) finishTimer();
      } else {
        setRemaining(state.timer.remainingSeconds);
        document.title = "Focus Tool";
      }
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [state.timer, finishTimer]);
  const points = state.rewards.reduce((a, r) => a + r.points, 0),
    todayTasks = state.tasks.filter((t) => t.date === today),
    done = todayTasks.filter((t) => t.completed).length,
    todaySessions = state.focusSessions.filter((x) => x.date === today),
    minutes = todaySessions.reduce((a, x) => a + x.durationMinutes, 0),
    selectedTasks = state.tasks.filter((t) => t.date === selected);
  const daily = state.daily[today] || {};
  const add = (title, priority, category) =>
    setState((s) => ({
      ...s,
      tasks: [
        ...s.tasks,
        {
          id: uid(),
          title,
          completed: false,
          createdAt: new Date().toISOString(),
          completedAt: null,
          date: selected,
          priority,
          category,
          focusMinutes: 0,
        },
      ],
    }));
  const addSchedule = (item) =>
    setState((s) => ({
      ...s,
      schedule: [
        ...s.schedule,
        { ...item, id: uid(), createdAt: new Date().toISOString() },
      ],
    }));
  const scheduleTask = (task, date, time, endTime) => {
    setState((s) => ({
      ...s,
      tasks: s.tasks.map((entry) =>
        entry.id === task.id ? { ...entry, date } : entry,
      ),
      schedule: [
        ...s.schedule,
        {
          id: uid(),
          title: task.title,
          date,
          time,
          endTime,
          category:
            task.category === "work" || task.category === "study"
              ? "student"
              : "personal",
          taskId: task.id,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
    notify(ru ? "Задача добавлена в расписание" : "Task added to schedule");
  };
  const removeSchedule = (id) => {
    setState((s) => ({
      ...s,
      schedule: s.schedule.filter((item) => item.id !== id),
    }));
    notify("Schedule item deleted");
  };
  const toggle = (t) =>
    setState((s) => {
      const was = s.tasks.filter((x) => x.date === today && x.completed).length;
      const completed = !t.completed,
        reward = s.rewards.find(
          (r) => r.type === "task_complete" && r.sourceId === t.id,
        );
      let rewards = s.rewards;
      if (completed && !reward)
        rewards = [
          ...rewards,
          {
            id: uid(),
            type: "task_complete",
            sourceId: t.id,
            points: 10 + (t.priority === "high" ? 5 : 0),
            createdAt: new Date().toISOString(),
          },
        ];
      if (!completed && reward)
        rewards = rewards.filter((r) => r.id !== reward.id);
      const tasks = s.tasks.map((x) =>
        x.id === t.id
          ? {
              ...x,
              completed,
              completedAt: completed ? new Date().toISOString() : null,
            }
          : x,
      );
      const after = tasks.filter((x) => x.date === today && x.completed).length;
      let day = s.daily[today] || {};
      if (was < 3 && after >= 3 && !day.threeTasksShown) {
        let phrase =
          encouragements[Math.floor(Math.random() * encouragements.length)];
        day = { ...day, threeTasksShown: true, lastEncouragement: phrase };
        notify(phrase, true);
      } else
        notify(
          completed
            ? `Task completed · +${10 + (t.priority === "high" ? 5 : 0)} pts`
            : "Task returned to active",
        );
      return { ...s, tasks, rewards, daily: { ...s.daily, [today]: day } };
    });
  const edit = (id, title) =>
    title.trim() &&
    setState((s) => ({
      ...s,
      tasks: s.tasks.map((t) =>
        t.id === id ? { ...t, title: title.trim() } : t,
      ),
    }));
  const remove = (id) => {
    setState((s) => ({
      ...s,
      tasks: s.tasks.filter((t) => t.id !== id),
      rewards: s.rewards.filter((r) => r.sourceId !== id),
      timer: s.timer.taskId === id ? { ...s.timer, taskId: null } : s.timer,
    }));
    notify("Task deleted");
  };
  const preset = (n, mode = "focus") =>
    setState((s) => ({
      ...s,
      timer: {
        ...s.timer,
        mode,
        durationSeconds: n * 60,
        remainingSeconds: n * 60,
        isRunning: false,
        startedAt: null,
        endAt: null,
        cycleId: null,
      },
    }));
  const start = () =>
    setState((s) => {
      const seconds = s.timer.remainingSeconds || s.timer.durationSeconds;
      return {
        ...s,
        timer: {
          ...s.timer,
          isRunning: true,
          remainingSeconds: seconds,
          startedAt: s.timer.startedAt || Date.now(),
          endAt: Date.now() + seconds * 1000,
          cycleId: s.timer.cycleId || uid(),
        },
      };
    });
  const pause = () =>
    setState((s) => ({
      ...s,
      timer: {
        ...s.timer,
        isRunning: false,
        remainingSeconds: Math.max(
          0,
          Math.ceil((s.timer.endAt - Date.now()) / 1000),
        ),
        endAt: null,
      },
    }));
  const resetTimer = () =>
    setState((s) => ({
      ...s,
      timer: {
        ...s.timer,
        isRunning: false,
        remainingSeconds: s.timer.durationSeconds,
        startedAt: null,
        endAt: null,
        cycleId: null,
      },
    }));
  const focusTask = (id) => {
    setState((s) => {
      const seconds =
        s.timer.mode === "focus"
          ? s.timer.remainingSeconds || s.timer.durationSeconds
          : s.settings.focusMinutes * 60;
      return {
        ...s,
        timer: {
          ...s.timer,
          mode: "focus",
          taskId: id,
          durationSeconds: s.timer.mode === "focus" ? s.timer.durationSeconds : seconds,
          remainingSeconds: seconds,
          isRunning: true,
          startedAt: Date.now(),
          endAt: Date.now() + seconds * 1000,
          cycleId: uid(),
        },
      };
    });
    setView("tasks");
    document.querySelector(".timer")?.scrollIntoView({ behavior: "smooth" });
  };
  const focusScheduleItem = (item) => {
    let targetTaskId = item.taskId;
    setState((s) => {
      let tasks = s.tasks;
      let schedule = s.schedule;
      if (!targetTaskId || !tasks.some((task) => task.id === targetTaskId)) {
        targetTaskId = uid();
        tasks = [
          ...tasks,
          {
            id: targetTaskId,
            title: item.title,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null,
            date: item.date,
            priority: "medium",
            category: item.category === "student" ? "study" : item.category,
            focusMinutes: 0,
          },
        ];
        schedule = schedule.map((entry) =>
          entry.id === item.id ? { ...entry, taskId: targetTaskId } : entry,
        );
      }
      const seconds = s.settings.focusMinutes * 60;
      return {
        ...s,
        tasks,
        schedule,
        timer: {
          ...s.timer,
          mode: "focus",
          taskId: targetTaskId,
          durationSeconds: seconds,
          remainingSeconds: seconds,
          isRunning: true,
          startedAt: Date.now(),
          endAt: Date.now() + seconds * 1000,
          cycleId: uid(),
        },
      };
    });
    setSelected(item.date);
    setView("tasks");
    setTimeout(() => document.querySelector(".timer")?.scrollIntoView({ behavior: "smooth" }));
  };
  const setDaily = (patch) =>
    setState((s) => ({
      ...s,
      daily: { ...s.daily, [today]: { ...(s.daily[today] || {}), ...patch } },
    }));
  const toggleHabit = (key, id) =>
    setState((s) => ({
      ...s,
      daily: {
        ...s.daily,
        [key]: {
          ...(s.daily[key] || {}),
          habits: {
            ...(s.daily[key]?.habits || {}),
            [id]: !s.daily[key]?.habits?.[id],
          },
        },
      },
    }));
  const addHabit = (name) =>
    setState((s) => ({
      ...s,
      habits: [...s.habits, { id: uid(), name: name.trim() }],
    }));
  const editHabit = (id, name) =>
    setState((s) => ({
      ...s,
      habits: s.habits.map((habit) =>
        habit.id === id ? { ...habit, name: name.trim() } : habit,
      ),
    }));
  const addNote = (text) =>
    setState((s) => ({
      ...s,
      notes: [
        ...s.notes,
        { id: uid(), text, createdAt: new Date().toISOString() },
      ],
    }));
  const updateNote = (id, text) =>
    setState((s) => ({
      ...s,
      notes: s.notes.map((n) => (n.id === id ? { ...n, text } : n)),
    }));
  const removeNote = (id) =>
    setState((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) }));
  return (
    <div
      className={`app theme-${theme} ${state.timer.isRunning && state.timer.mode === "focus" ? "focus-mode" : ""}`}
    >
      <img
        className="edge edge-left"
        src="./Assets/decor_large_leaves_left_01.png"
        alt=""
      />
      <img
        className="edge winter-branch winter-branch-left"
        src="./Assets/decor_winter_branch_01.png"
        alt=""
      />
      <img
        className="edge winter-branch winter-branch-right"
        src="./Assets/decor_winter_branch_01.png"
        alt=""
      />
      <img
        className="edge flower-left"
        src="./Assets/decor_daisy_cluster_01.png"
        alt=""
      />
      <img
        className="edge flower-right"
        src="./Assets/decor_summer_flowers_01.png"
        alt=""
      />
      <img
        className="edge vine-right"
        src="./Assets/plant_hanging_vine_01.png"
        alt=""
      />
      <header className="card header">
        <a className="brand" href="#top">
          <SeasonIcon />
          <span>Focus Tool</span>
        </a>
        <div className="date-time">
          <CalendarDays />
          <span>
            {now.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </span>
          <strong>{now.toLocaleTimeString("en-US", { hour12: false })}</strong>
        </div>
        <div className="head-actions">
          <button
            className="lang-switch"
            onClick={() =>
              setState((s) => ({
                ...s,
                settings: {
                  ...s.settings,
                  language: lang === "ru" ? "en" : "ru",
                },
              }))
            }
          >
            {lang === "ru" ? "EN" : "RU"}
          </button>
          <button
            className="theme-switch icon"
            onClick={() =>
              setState((s) => ({
                ...s,
                settings: {
                  ...s.settings,
                  theme: nextTheme,
                },
              }))
            }
            aria-label={`Switch to ${nextTheme} theme`}
            title={ru ? `Следующая тема: ${nextTheme}` : `Next theme: ${nextTheme}`}
          >
            <SeasonIcon />
          </button>
          <div className="points">
            <Star /> <strong>{points.toLocaleString()}</strong> pts
          </div>
          <button
            className="icon bell"
            aria-label={
              state.settings.soundEnabled ? "Turn sounds off" : "Turn sounds on"
            }
            title={state.settings.soundEnabled ? "Sounds on" : "Sounds off"}
            onClick={() =>
              setState((s) => ({
                ...s,
                settings: {
                  ...s.settings,
                  soundEnabled: !s.settings.soundEnabled,
                },
              }))
            }
          >
            {state.settings.soundEnabled ? <Volume2 /> : <VolumeX />}
          </button>
          <button
            className="avatar"
            onClick={() => setProfile(true)}
            aria-label="Open profile"
          >
            <UserRound />
          </button>
        </div>
      </header>
      <main>
        <aside className="left">
          <Calendar
            {...{
              month,
              setMonth,
              selected,
              setSelected,
              tasks: state.tasks,
              lang,
            }}
          />
          <section className="card hello">
            <img src="./Assets/character_girl_success_01.png" alt="" />
            <div>
              <h3>
                {ru ? "Привет" : "Hi"},{" "}
                {state.profile.name || (ru ? "друг" : "friend")}!
              </h3>
              <p>
                {ru ? "Готовы к хорошему дню?" : "Ready for a meaningful day?"}
              </p>
              <button onClick={() => setProfile(true)}>
                {ru ? "Изменить профиль" : "Edit profile"}
              </button>
            </div>
          </section>
          <section className="card mood">
            <h3>
              {ru
                ? "Как вы себя чувствуете сегодня?"
                : "How are you feeling today?"}
            </h3>
            <div>
              {moods.map(([id, label, emoji]) => (
                <button
                  key={id}
                  className={daily.mood === id ? "active" : ""}
                  onClick={() => setDaily({ mood: id })}
                  aria-label={label}
                >
                  <span>{emoji}</span>
                  {label}
                </button>
              ))}
            </div>
          </section>
          <HabitTracker
            habits={state.habits}
            daily={state.daily}
            toggle={toggleHabit}
            add={addHabit}
            edit={editHabit}
            lang={lang}
          />
          <QuickNotes
            notes={state.notes}
            add={addNote}
            update={updateNote}
            remove={removeNote}
            lang={lang}
          />
        </aside>
        <div className="center">
          <nav className="view-tabs card" aria-label="Main sections">
            <button
              className={view === "tasks" ? "active" : ""}
              onClick={() => setView("tasks")}
            >
              <ListTodo /> {ru ? "Задачи" : "Tasks"}
            </button>
            <button
              className={view === "schedule" ? "active" : ""}
              onClick={() => setView("schedule")}
            >
              <CalendarClock /> {ru ? "Расписание" : "Schedule"}
            </button>
          </nav>
          {view === "tasks" ? (
            <Tasks
              date={selected}
              tasks={selectedTasks}
              {...{ add, toggle, remove, edit, lang }}
              focus={focusTask}
              scheduleTask={scheduleTask}
              focusedTaskId={state.timer.taskId}
              focusRunning={state.timer.isRunning && state.timer.mode === "focus"}
            />
          ) : (
            <Schedule
              items={state.schedule}
              add={addSchedule}
              remove={removeSchedule}
              focus={focusScheduleItem}
              lang={lang}
            />
          )}
        </div>
        <aside className="right">
          <Timer
            {...{ state, remaining, start, pause, preset }}
            lang={lang}
            reset={resetTimer}
            selectTask={(id) =>
              setState((s) => ({ ...s, timer: { ...s.timer, taskId: id } }))
            }
            tasks={state.tasks}
          />
          <Daily
            {...{ done, minutes, points }}
            sessions={todaySessions.length}
            lang={lang}
          />
          <PlantGrowth
            tasks={state.tasks}
            sessions={state.focusSessions}
            lang={lang}
            theme={state.settings.theme || "summer"}
          />
        </aside>
      </main>
      {toast && (
        <div className={`toast ${toast.celebrate ? "celebrate" : ""}`}>
          {toast.celebrate && (
            <img src="./Assets/achievement_trophy_01.png" alt="" />
          )}
          <div>
            <strong>
              {toast.celebrate ? "Three tasks done!" : "Focus Tool"}
            </strong>
            <span>{toast.message}</span>
          </div>
          <button
            className="icon"
            onClick={() => setToast(null)}
            aria-label="Dismiss"
          >
            <X />
          </button>
        </div>
      )}
      <Profile
        open={profile}
        onClose={() => setProfile(false)}
        {...{ state, setState }}
        onReset={() => setResetOpen(true)}
      />
      {resetOpen && (
        <div className="modal-back">
          <div className="modal card" role="alertdialog" aria-modal="true">
            <h2>Reset all demo data?</h2>
            <p>
              This will remove tasks, points, focus history and profile data.
            </p>
            <div className="modal-actions">
              <button className="secondary" onClick={() => setResetOpen(false)}>
                Cancel
              </button>
              <button
                className="danger-button"
                onClick={() => {
                  setState(resetAppState());
                  setResetOpen(false);
                  setProfile(false);
                  notify("Demo data reset");
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
