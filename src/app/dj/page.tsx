
"use client";

import { useState } from "react";

const moods = ["Feel good", "Deep & moody", "Romantic", "Full power", "Chill"];
const occasions = ["Just vibing", "Party", "Workout", "Late night", "Road trip"];
const languages = ["Hindi + Punjabi", "English", "Hindi", "Punjabi", "Mixed"];
const energies = ["Smooth", "Balanced", "High energy"];

type Track = {
  title: string;
  artist: string;
  language: string;
  moods: string[];
  occasions: string[];
  energy: string;
};

const tracks: Track[] = [
  {
    title: "Ilahi",
    artist: "Arijit Singh",
    language: "Hindi",
    moods: ["Feel good", "Chill"],
    occasions: ["Just vibing", "Road trip"],
    energy: "Balanced",
  },
  {
    title: "Ghungroo",
    artist: "Arijit Singh, Shilpa Rao",
    language: "Hindi",
    moods: ["Feel good", "Full power"],
    occasions: ["Party", "Road trip"],
    energy: "High energy",
  },
  {
    title: "Kesariya",
    artist: "Arijit Singh",
    language: "Hindi",
    moods: ["Romantic", "Feel good"],
    occasions: ["Just vibing", "Road trip"],
    energy: "Smooth",
  },
  {
    title: "Apna Bana Le",
    artist: "Arijit Singh",
    language: "Hindi",
    moods: ["Romantic", "Chill"],
    occasions: ["Late night", "Just vibing"],
    energy: "Smooth",
  },
  {
    title: "Kala Chashma",
    artist: "Amar Arshi, Badshah, Neha Kakkar",
    language: "Hindi",
    moods: ["Full power", "Feel good"],
    occasions: ["Party", "Workout"],
    energy: "High energy",
  },
  {
    title: "Brown Munde",
    artist: "AP Dhillon, Gurinder Gill, Shinda Kahlon",
    language: "Punjabi",
    moods: ["Full power", "Deep & moody"],
    occasions: ["Party", "Road trip"],
    energy: "High energy",
  },
  {
    title: "Excuses",
    artist: "AP Dhillon, Gurinder Gill",
    language: "Punjabi",
    moods: ["Deep & moody", "Romantic"],
    occasions: ["Late night", "Just vibing"],
    energy: "Balanced",
  },
  {
    title: "Lover",
    artist: "Diljit Dosanjh",
    language: "Punjabi",
    moods: ["Romantic", "Feel good"],
    occasions: ["Just vibing", "Road trip"],
    energy: "Balanced",
  },
  {
    title: "Insane",
    artist: "AP Dhillon",
    language: "Punjabi",
    moods: ["Full power", "Deep & moody"],
    occasions: ["Party", "Workout"],
    energy: "High energy",
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    language: "English",
    moods: ["Feel good", "Full power"],
    occasions: ["Party", "Workout"],
    energy: "High energy",
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    language: "English",
    moods: ["Deep & moody", "Feel good"],
    occasions: ["Late night", "Road trip"],
    energy: "High energy",
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    language: "English",
    moods: ["Romantic", "Chill"],
    occasions: ["Late night", "Just vibing"],
    energy: "Smooth",
  },
  {
    title: "Starboy",
    artist: "The Weeknd",
    language: "English",
    moods: ["Deep & moody", "Full power"],
    occasions: ["Party", "Late night"],
    energy: "High energy",
  },
  {
    title: "Heat Waves",
    artist: "Glass Animals",
    language: "English",
    moods: ["Deep & moody", "Chill"],
    occasions: ["Late night", "Road trip"],
    energy: "Balanced",
  },
];

function matchesLanguage(track: Track, language: string) {
  if (language === "Mixed") return true;

  if (language === "Hindi + Punjabi") {
    return track.language === "Hindi" || track.language === "Punjabi";
  }

  return track.language === language;
}

export default function DJPage() {
  const [mood, setMood] = useState("Feel good");
  const [occasion, setOccasion] = useState("Just vibing");
  const [language, setLanguage] = useState("Mixed");
  const [energy, setEnergy] = useState("Balanced");

  const [started, setStarted] = useState(false);
  const [generatedSet, setGeneratedSet] = useState<Track[]>([]);

  function makeSet() {
    const rankedTracks = tracks
      .filter((track) => matchesLanguage(track, language))
      .map((track) => {
        let score = 0;

        if (track.moods.includes(mood)) score += 3;
        if (track.occasions.includes(occasion)) score += 3;
        if (track.energy === energy) score += 2;

        if (energy === "Balanced" && track.energy === "Smooth") {
          score += 1;
        }

        return { track, score };
      });

    const selectedTracks = rankedTracks
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((item) => item.track);

    setGeneratedSet(selectedTracks);
    setStarted(true);
  }

  return (
    <main className="min-h-screen bg-[#09070f] text-white px-5 py-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-4xl">
        <a
          href="/echo-music-/"
          className="text-sm tracking-[0.25em] text-violet-300 hover:text-white"
        >
          ← ECHØ
        </a>

        <div className="mt-12 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.35em] text-violet-300">
            YOUR PERSONAL AI DJ
          </p>

          <h1 className="mt-4 text-5xl font-black tracking-tight md:text-7xl">
            Set the <span className="text-violet-300">vibe.</span>
          </h1>

          <p className="mt-5 text-base leading-7 text-white/60 md:text-lg">
            Tell ECHØ what you feel like listening to. We’ll shape your answers
            into a music set.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Question
            title="01 / What's your mood?"
            options={moods}
            value={mood}
            onChange={setMood}
          />

          <Question
            title="02 / What's the occasion?"
            options={occasions}
            value={occasion}
            onChange={setOccasion}
          />

          <Question
            title="03 / Choose your languages"
            options={languages}
            value={language}
            onChange={setLanguage}
          />

          <Question
            title="04 / Set the energy"
            options={energies}
            value={energy}
            onChange={setEnergy}
          />
        </div>

        <button
          onClick={makeSet}
          className="mt-8 w-full rounded-2xl bg-violet-300 px-6 py-4 text-base font-bold text-[#130d20] transition hover:bg-white md:w-auto"
        >
          Create my set <span className="ml-2">↗</span>
        </button>

        {started && (
          <section className="mt-8 rounded-3xl border border-violet-300/25 bg-violet-300/10 p-6 md:p-8">
            <p className="text-xs font-semibold tracking-[0.25em] text-violet-200">
              YOUR ECHØ SET
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              {mood} · {occasion}
            </h2>

            <p className="mt-3 text-white/65">
              {language} / {energy} energy
            </p>

            <div className="mt-6 space-y-3">
              {generatedSet.map((track, index) => (
                <div
                  key={track.title}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-300/15 text-sm font-bold text-violet-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{track.title}</p>
                    <p className="truncate text-sm text-white/50">
                      {track.artist}
                    </p>
                  </div>

                  <span className="hidden rounded-full border border-white/10 px-3 py-1 text-xs text-white/45 sm:inline">
                    {track.language}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-6 text-white/50">
              Your setlist has been generated based on your vibe. This is the
              first demo version of ECHØ’s selection engine.
            </p>
          </section>
        )}

        <p className="mt-14 text-xs tracking-wide text-white/30">
          ECHØ · MUSIC THAT MOVES WITH YOU
        </p>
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

function Question({
  title,
  options,
  value,
  onChange,
}: QuestionProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
      <h2 className="text-sm font-semibold text-white/80">{title}</h2>

      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              value === option
                ? "border-violet-300 bg-violet-300 text-[#130d20]"
                : "border-white/10 bg-white/5 text-white/65 hover:border-violet-300/50 hover:text-white"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </section>
  );
}
