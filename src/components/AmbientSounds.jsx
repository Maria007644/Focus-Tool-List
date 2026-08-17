import React, { useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play, Volume2 } from "lucide-react";

const tracks = [
  {
    id: "sunlit",
    title: "Sunny",
    src: "./audio/Sunlit Desk.mp3",
    ru: "Тёплое утро за рабочим столом",
    en: "A warm morning at your desk",
  },
  {
    id: "map",
    title: "Calm",
    src: "./audio/Sunken Map.mp3",
    ru: "Спокойное путешествие вглубь",
    en: "A calm journey into deep focus",
  },
  {
    id: "botanical",
    title: "Green",
    src: "./audio/Botanical Focus Loop.mp3",
    ru: "Зелёный ритм для концентрации",
    en: "A green rhythm for concentration",
  },
];

export default function AmbientSounds({ lang }) {
  const ru = lang === "ru";
  const audio = useRef(null);
  const [active, setActive] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);

  const choose = async (track) => {
    if (active === track.id) {
      if (playing) audio.current.pause();
      else await audio.current.play();
      setPlaying(!playing);
      return;
    }
    audio.current.src = track.src;
    audio.current.volume = volume;
    audio.current.load();
    try {
      await audio.current.play();
      setActive(track.id);
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);
  useEffect(() => () => audio.current?.pause(), []);

  return (
    <div className="ambient music-player">
      <audio
        ref={audio}
        loop
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="ambient-title">
        <span>
          <Headphones />
          {ru ? "Музыка настроения" : "Focus Soundscapes"}
        </span>
        {active && (
          <small>
            {playing
              ? ru
                ? "Играет"
                : "Now playing"
              : ru
                ? "Пауза"
                : "Paused"}
          </small>
        )}
      </div>
      <div className="track-list">
        {tracks.map((track) => (
          <button
            className={active === track.id ? "active" : ""}
            onClick={() => choose(track)}
            key={track.id}
          >
            <span className="track-control">
              {active === track.id && playing ? <Pause /> : <Play />}
            </span>
            <span>
              <strong>{track.title}</strong>
              <small>{ru ? track.ru : track.en}</small>
            </span>
          </button>
        ))}
      </div>
      <label className="music-volume">
        <Volume2 />
        <input
          aria-label="Music volume"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      </label>
    </div>
  );
}
