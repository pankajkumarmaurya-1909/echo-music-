
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Track = {
  title: string;
  artist: string;
  language: string;
  moods: string[];
  occasions: string[];
  energy: "Smooth" | "Balanced" | "High energy";
  audioSrc: string;
};

const moods = [
  "Feel good",
  "Deep & moody",
  "Romantic",
  "Full power",
  "Chill",
];

const occasions = [
  "Just vibing",
  "Party",
  "Workout",
  "Late night",
  "Road trip",
];

const languages = [
  "Hindi + Punjabi",
  "English",
  "Hindi",
  "Punjabi",
  "Mixed",
];

const energies = ["Smooth", "Balanced", "High energy"] as const;

const tracks: Track[] = [
  {
    title: "Ilahi",
    artist: "Arijit Singh",
    language: "Hindi",
    moods: ["Feel good", "Chill"],
    occasions: ["Road trip", "Just vibing"],
    energy: "Balanced",
    audioSrc: "/music/ilahi.mp3",
  },
  {
    title: "Ghungroo",
    artist: "Arijit Singh, Shilpa Rao",
    language: "Hindi",
    moods: ["Feel good", "Full power"],
    occasions: ["Party", "Road trip"],
    energy: "High energy",
    audioSrc: "/music/ghungroo.mp3",
  },
  {
    title: "Kesariya",
    artist: "Arijit Singh",
    language: "Hindi",
    moods: ["Romantic", "Chill"],
    occasions: ["Late night", "Just vibing"],
    energy: "Smooth",
    audioSrc: "/music/kesariya.mp3",
  },
  {
    title: "Apna Bana Le",
    artist: "Arijit Singh",
    language: "Hindi",
    moods: ["Romantic", "Feel good"],
    occasions: ["Late night", "Just vibing"],
    energy: "Smooth",
    audioSrc: "/music/apna-bana-le.mp3",
  },
  {
    title: "Kala Chashma",
    artist: "Amar Arshi, Badshah, Neha Kakkar",
    language: "Hindi",
    moods: ["Full power", "Feel good"],
    occasions: ["Party", "Workout"],
    energy: "High energy",
    audioSrc: "/music/kala-chashma.mp3",
  },
  {
    title: "Brown Munde",
    artist: "AP Dhillon, Gurinder Gill",
    language: "Punjabi",
    moods: ["Full power", "Chill"],
    occasions: ["Party", "Road trip"],
    energy: "High energy",
    audioSrc: "/music/brown-munde.mp3",
  },
  {
    title: "Excuses",
    artist: "AP Dhillon",
    language: "Punjabi",
    moods: ["Deep & moody", "Chill"],
    occasions: ["Late night", "Just vibing"],
    energy: "Balanced",
    audioSrc: "/music/excuses.mp3",
  },
  {
    title: "Lover",
    artist: "Diljit Dosanjh",
    language: "Punjabi",
    moods: ["Romantic", "Feel good"],
    occasions: ["Late night", "Road trip"],
    energy: "Smooth",
    audioSrc: "/music/lover.mp3",
  },
  {
    title: "Insane",
    artist: "AP Dhillon",
    language: "Punjabi",
    moods: ["Full power", "Deep & moody"],
    occasions: ["Party", "Workout"],
    energy: "High energy",
    audioSrc: "/music/insane.mp3",
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    language: "English",
    moods: ["Feel good", "Full power"],
    occasions: ["Party", "Workout"],
    energy: "High energy",
    audioSrc: "/music/levitating.mp3",
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    language: "English",
    moods: ["Deep & moody", "Feel good"],
    occasions: ["Road trip", "Party"],
    energy: "High energy",
    audioSrc: "/music/blinding-lights.mp3",
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    language: "English",
    moods: ["Romantic", "Chill"],
    occasions: ["Late night", "Just vibing"],
    energy: "Smooth",
    audioSrc: "/music/perfect.mp3",
  },
  {
    title: "Starboy",
    artist: "The Weeknd",
    language: "English",
    moods: ["Deep & moody", "Full power"],
    occasions: ["Party", "Workout"],
    energy: "High energy",
    audioSrc: "/music/starboy.mp3",
  },
  {
    title: "Heat Waves",
    artist: "Glass Animals",
    language: "English",
    moods: ["Chill", "Deep & moody"],
    occasions: ["Late night", "Road trip"],
    energy: "Balanced",
    audioSrc: "/music/heat-waves.mp3",
  },
];

function matchesLanguage(track: Track, selectedLanguage: string) {
  if (selectedLanguage === "Mixed") return true;

  if (selectedLanguage === "Hindi + Punjabi") {
    return track.language === "Hindi" || track.language === "Punjabi";
  }

  return track.language === selectedLanguage;
}

function makeSet(
  mood: string,
  occasion: string,
  language: string,
  energy: string
) {
  return tracks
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
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((item) => item.track);
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export default function DJPage() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [mood, setMood] = useState("Feel good");
  const [occasion, setOccasion] = useState("Just vibing");
  const [language, setLanguage] = useState("Hindi + Punjabi");
  const [energy, setEnergy] = useState("Balanced");

  const [generatedSet, setGeneratedSet] = useState<Track[]>([]);
  const [started, setStarted] = useState(false);

  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [message, setMessage] = useState("");

  const currentIndex = useMemo(() => {
    if (!currentTrack) return -1;
    return generatedSet.findIndex(
      (track) => track.title === currentTrack.title
    );
  }, [currentTrack, generatedSet]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  async function playTrack(track: Track) {
    const audio = audioRef.current;
    if (!audio) return;

    setMessage("");
    setCurrentTrack(track);
    setCurrentTime(0);

    audio.src = track.audioSrc;
    audio.load();

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setMessage(
        `Audio file not found: ${track.audioSrc}. Add the file to your public/music folder.`
      );
    }
  }

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack) {
      if (generatedSet.length > 0) {
        await playTrack(generatedSet[0]);
      } else {
        setMessage("Generate your DJ set first.");
      }
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setMessage("");
      } catch {
        setIsPlaying(false);
        setMessage(
          `Couldn't play this track. Check that ${currentTrack.audioSrc} exists.`
        );
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }

  async function playNext() {
    if (generatedSet.length === 0) return;

    const nextIndex =
      currentIndex < 0 ? 0 : (currentIndex + 1) % generatedSet.length;

    await playTrack(generatedSet[nextIndex]);
  }

  async function playPrevious() {
    if (generatedSet.length === 0) return;

    const previousIndex =
      currentIndex <= 0
        ? generatedSet.length - 1
        : currentIndex - 1;

    await playTrack(generatedSet[previousIndex]);
  }

  function generateSet() {
    const newSet = makeSet(mood, occasion, language, energy);

    setGeneratedSet(newSet);
    setStarted(true);
    setCurrentTrack(null);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setMessage("");

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute("src");
      audioRef.current.load();
    }
  }

  function resetSet() {
    setGeneratedSet([]);
    setStarted(false);
    setCurrentTrack(null);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setMessage("");

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute("src");
      audioRef.current.load();
    }
  }

  const progress =
    duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <main className="min-h-screen bg-[#090611] text-white">
      <audio
        ref={audioRef}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) =>
          setDuration(event.currentTarget.duration)
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={playNext}
      />

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <header className="mb-12 flex items-center justify-between">
          <a href="/" className="text-2xl font-black tracking-[0.2em]">
            ECH<span className="text-purple-400">Ø</span>
          </a>

          <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/60">
            YOUR PERSONAL DJ
          </span>
        </header>

        <section className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Build your sound
          </p>

          <h1 className="text-4xl font-black md:text-6xl">
            What&apos;s your
            <span className="block text-purple-400">vibe today?</span>
          </h1>

          <p className="mt-4 max-w-xl text-white/55">
            Pick your mood. Choose your moment. ECHØ will create a set
            that matches your energy.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="mb-4 text-lg font-bold">01 — Mood</h2>

            <div className="flex flex-wrap gap-2">
              {moods.map((item) => (
                <button
                  key={item}
                  onClick={() => setMood(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    mood === item
                      ? "border-purple-400 bg-purple-500/20 text-purple-200"
                      : "border-white/10 text-white/60 hover:border-white/30"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="mb-4 text-lg font-bold">02 — Occasion</h2>

            <div className="flex flex-wrap gap-2">
              {occasions.map((item) => (
                <button
                  key={item}
                  onClick={() => setOccasion(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    occasion === item
                      ? "border-purple-400 bg-purple-500/20 text-purple-200"
                      : "border-white/10 text-white/60 hover:border-white/30"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="mb-4 text-lg font-bold">03 — Language</h2>

            <div className="flex flex-wrap gap-2">
              {languages.map((item) => (
                <button
                  key={item}
                  onClick={() => setLanguage(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    language === item
                      ? "border-purple-400 bg-purple-500/20 text-purple-200"
                      : "border-white/10 text-white/60 hover:border-white/30"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="mb-4 text-lg font-bold">04 — Energy</h2>

            <div className="flex flex-wrap gap-2">
              {energies.map((item) => (
                <button
                  key={item}
                  onClick={() => setEnergy(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    energy === item
                      ? "border-purple-400 bg-purple-500/20 text-purple-200"
                      : "border-white/10 text-white/60 hover:border-white/30"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={generateSet}
            className="rounded-full bg-purple-500 px-7 py-3 font-bold text-white transition hover:bg-purple-400"
          >
            Generate my set →
          </button>

          <button
            onClick={resetSet}
            className="rounded-full border border-white/15 px-7 py-3 text-white/60 transition hover:border-white/30 hover:text-white"
          >
            Reset
          </button>
        </div>

        {started && (
          <section className="mt-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.25em] text-purple-400">
                  Your selection
                </p>

                <h2 className="text-3xl font-black">Your DJ set</h2>

                <p className="mt-2 text-sm text-white/45">
                  {mood} · {occasion} · {language} · {energy}
                </p>
              </div>

              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/60">
                {generatedSet.length} tracks
              </span>
            </div>

            {generatedSet.length === 0 ? (
              <div className="rounded-2xl border border-white/10 p-6 text-white/60">
                No tracks match this combination yet. Try another language.
              </div>
            ) : (
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                {generatedSet.map((track, index) => {
                  const active = currentTrack?.title === track.title;

                  return (
                    <div
                      key={track.title}
                      className={`flex items-center gap-4 border-b border-white/[0.07] p-4 last:border-b-0 ${
                        active ? "bg-purple-500/10" : ""
                      }`}
                    >
                      <span className="w-6 text-center text-sm text-white/35">
                        {active && isPlaying ? "♫" : index + 1}
                      </span>

                      <button
                        onClick={() => playTrack(track)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/40 to-indigo-500/20 text-lg">
                          {active && isPlaying ? "♫" : "♪"}
                        </div>

                        <div className="min-w-0">
                          <p
                            className={`truncate font-semibold ${
                              active ? "text-purple-300" : "text-white"
                            }`}
                          >
                            {track.title}
                          </p>

                          <p className="truncate text-sm text-white/45">
                            {track.artist}
                          </p>
                        </div>
                      </button>

                      <span className="hidden text-xs text-white/35 sm:block">
                        {track.language}
                      </span>

                      <button
                        onClick={() => playTrack(track)}
                        className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:border-purple-400 hover:text-purple-200"
                      >
                        {active && isPlaying ? "Playing" : "Play"}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {message && (
          <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200">
            {message}
          </div>
        )}

        {currentTrack && (
          <section className="mt-10 rounded-3xl border border-purple-400/20 bg-gradient-to-br from-purple-500/10 to-indigo-500/5 p-6">
            <div className="mb-5 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/20 text-2xl">
                ♪
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-bold">
                  {currentTrack.title}
                </p>
                <p className="truncate text-sm text-white/45">
                  {currentTrack.artist}
                </p>
              </div>

              <span className="text-xs text-purple-300">
                ECHØ PLAYER
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={duration || 0}
              value={Math.min(currentTime, duration || 0)}
              onChange={(event) => {
                const audio = audioRef.current;
                if (audio) {
                  audio.currentTime = Number(event.target.value);
                }
              }}
              className="w-full accent-purple-400"
            />

            <div className="mt-1 flex justify-between text-xs text-white/40">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>

            <div className="mt-5 flex items-center justify-center gap-5">
              <button
                onClick={playPrevious}
                aria-label="Previous track"
                className="text-xl text-white/70 transition hover:text-white"
              >
                ⏮
              </button>

              <button
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-purple-500 text-xl font-bold transition hover:bg-purple-400"
              >
                {isPlaying ? "Ⅱ" : "▶"}
              </button>

              <button
                onClick={playNext}
                aria-label="Next track"
                className="text-xl text-white/70 transition hover:text-white"
              >
                ⏭
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <span className="text-sm text-white/40">Volume</span>

              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                className="w-32 accent-purple-400"
              />
            </div>
          </section>
        )}

        <p className="mt-10 text-center text-xs leading-6 text-white/30">
          ECHØ creates your set from its track library. Add audio files
          to enable playback. Use audio you own or are licensed to use.
        </p>
      </div>
    </main>
  );
}
