"use client";

import { useState } from "react";

const moods = ["Feel good", "Deep & moody", "Romantic", "Full power", "Chill"];
const occasions = ["Just vibing", "Party", "Workout", "Late night", "Road trip"];
const languages = ["Hindi + Punjabi", "English", "Hindi", "Punjabi", "Mixed"];
const energies = ["Smooth", "Balanced", "High energy"];

export default function DJPage() {
  const [mood, setMood] = useState("Feel good");
  const [occasion, setOccasion] = useState("Just vibing");
  const [language, setLanguage] = useState("Mixed");
  const [energy, setEnergy] = useState("Balanced");
  const [started, setStarted] = useState(false);

  function makeSet() {
    setStarted(true);
  }

  return (
    <main className="min-h-screen bg-[#09070f] text-white px-5 py-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-4xl">
        <a href="/echo-music-/" className="text-sm tracking-[0.25em] text-violet-300 hover:text-white">← ECHØ</a>

        <div className="mt-12 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.35em] text-violet-300">YOUR PERSONAL AI DJ</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight md:text-7xl">Set the <span className="text-violet-300">vibe.</span></h1>
          <p className="mt-5 text-base leading-7 text-white/60 md:text-lg">Tell ECHØ what you feel like listening to. We’ll shape your answers into a music set.</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Question title="01 / What's your mood?" options={moods} value={mood} onChange={setMood} />
          <Question title="02 / What's the occasion?" options={occasions} value={occasion} onChange={setOccasion} />
          <Question title="03 / Choose your languages" options={languages} value={language} onChange={setLanguage} />
          <Question title="04 / Set the energy" options={energies} value={energy} onChange={setEnergy} />
        </div>

        <button onClick={makeSet} className="mt-8 w-full rounded-2xl bg-violet-300 px-6 py-4 text-base font-bold text-[#130d20] transition hover:bg-white md:w-auto">
          Create my set <span className="ml-2">↗</span>
        </button>

        {started && (
          <section className="mt-8 rounded-3xl border border-violet-300/25 bg-violet-300/10 p-6 md:p-8">
            <p className="text-xs font-semibold tracking-[0.25em] text-violet-200">YOUR SET PROFILE</p>
            <h2 className="mt-3 text-3xl font-bold">{mood} · {occasion}</h2>
            <p className="mt-3 text-white/65">{language} / {energy} energy</p>
            <p className="mt-5 text-sm leading-6 text-white/50">Your vibe is ready. The next build step is connecting a music source and an automatic track-selection / DJ mixing engine.</p>
          </section>
        )}

        <p className="mt-14 text-xs tracking-wide text-white/30">ECHØ · MUSIC THAT MOVES WITH YOU</p>
      </div>
    </main>
  );
}

type QuestionProps = {
  title: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

function Question({ title, options, value, onChange }: QuestionProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
      <h2 className="text-sm font-semibold text-white/80">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`rounded-full border px-4 py-2 text-sm transition ${value === option ? "border-violet-300 bg-violet-300 text-[#130d20]" : "border-white/10 bg-white/5 text-white/65 hover:border-violet-300/50 hover:text-white"}`}
          >
            {option}
          </button>
        ))}
      </div>
    </section>
  );
}
