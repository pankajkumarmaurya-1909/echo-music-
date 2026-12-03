
"use client";

import Link from "next/link";
import { useState } from "react";

const categories = [
  "All Music",
  "EDM",
  "Hindi Dance",
  "Hindi Retro",
  "Hindi Romantic",
  "Hindi Hip-Hop",
  "Punjabi Party",
  "Punjabi Wedding",
  "English Pop",
  "English EDM",
];

const playlists = [
  {
    title: "EDM Party",
    slug: "edm-party",
    subtitle: "The ultimate festival energy",
    category: "EDM",
    emoji: "⚡",
    gradient: "from-violet-600 to-indigo-950",
    tracks: "32 tracks",
  },
  {
    title: "Hindi Dance",
    slug: "hindi-dance",
    subtitle: "Desi beats, nonstop moves",
    category: "Hindi Dance",
    emoji: "🪩",
    gradient: "from-orange-500 to-pink-900",
    tracks: "28 tracks",
  },
  {
    title: "Punjabi Party",
    slug: "punjabi-party",
    subtitle: "Turn up the volume",
    category: "Punjabi Party",
    emoji: "🔥",
    gradient: "from-red-600 to-orange-950",
    tracks: "35 tracks",
  },
  {
    title: "English Pop",
    slug: "english-pop",
    subtitle: "Your favourite pop hits",
    category: "English Pop",
    emoji: "🎤",
    gradient: "from-blue-500 to-purple-950",
    tracks: "30 tracks",
  },
  {
    title: "Hindi Retro",
    slug: "hindi-retro",
    subtitle: "Timeless melodies",
    category: "Hindi Retro",
    emoji: "📻",
    gradient: "from-yellow-600 to-amber-950",
    tracks: "25 tracks",
  },
  {
    title: "Hindi Hip-Hop",
    slug: "hindi-hip-hop",
    subtitle: "Bars, beats and culture",
    category: "Hindi Hip-Hop",
    emoji: "🎧",
    gradient: "from-zinc-600 to-zinc-950",
    tracks: "26 tracks",
  },
  {
    title: "Punjabi Wedding",
    slug: "punjabi-wedding",
    subtitle: "Shaadi season essentials",
    category: "Punjabi Wedding",
    emoji: "💃",
    gradient: "from-pink-600 to-rose-950",
    tracks: "40 tracks",
  },
  {
    title: "EDM Chill",
    slug: "edm-chill",
    subtitle: "Electronic sounds for focus",
    category: "EDM",
    emoji: "🌌",
    gradient: "from-cyan-600 to-blue-950",
    tracks: "22 tracks",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Music");
  const [playing, setPlaying] = useState<string | null>(null);

  const filteredPlaylists = playlists.filter((playlist) => {
    const matchesCategory =
      activeCategory === "All Music" ||
      playlist.category === activeCategory;

    const matchesSearch =
      playlist.title.toLowerCase().includes(search.toLowerCase()) ||
      playlist.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      playlist.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-black/20 p-6 md:flex md:flex-col">
          <a href="#" className="mb-12 flex items-center gap-2">
            <span className="text-3xl font-black tracking-tight">
              ECH<span className="text-violet-500">Ø</span>
            </span>
          </a>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
            Discover
          </p>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveCategory("All Music")}
              className="flex w-full items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-left text-sm font-medium"
            >
              <span>⌂</span> Home
            </button>

            <button
              onClick={() => setActiveCategory("All Music")}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <span>◉</span> Explore
            </button>

            <button
              onClick={() => setActiveCategory("All Music")}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <span>♫</span> Playlists
            </button>
          </nav>

          <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-sm font-semibold">Your sound. Your world.</p>
            <p className="mt-2 text-xs leading-5 text-zinc-500">
              Discover music that matches your mood.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <section className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#09090b]/90 px-5 py-4 backdrop-blur-xl md:px-10">
            <div className="flex items-center gap-2 md:hidden">
              <span className="text-2xl font-black">
                ECH<span className="text-violet-500">Ø</span>
              </span>
            </div>

            <div className="relative w-full max-w-md">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
                ⌕
              </span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search playlists, moods..."
                className="w-full rounded-full border border-white/10 bg-white/[0.04] py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-zinc-600 focus:border-violet-500/60"
              />
            </div>

            <div className="hidden text-xs font-semibold tracking-widest text-zinc-500 sm:block">
              YOUR SOUND. YOUR WORLD.
            </div>
          </header>

          <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-12">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950 via-[#171126] to-[#09090b] p-7 md:p-12">
              <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
              <div className="absolute bottom-0 right-20 h-40 w-40 rounded-full bg-fuchsia-500/10 blur-3xl" />

              <div className="relative max-w-2xl">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-violet-300">
                  Find your frequency
                </p>

                <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
                  Music for
                  <br />
                  <span className="text-violet-400">every version</span>
                  <br />
                  of you.
                </h1>

                <p className="mt-5 max-w-md text-sm leading-6 text-zinc-400 md:text-base">
                  Discover new sounds, explore your favourite genres,
                  and find the playlist that feels like you.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/dj"
                    className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-500"
                  >
                    Start your set <span aria-hidden="true">↗</span>
                  </Link>

                  <button
                    onClick={() => {
                      setActiveCategory("All Music");
                      document
                        .getElementById("playlists")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                  >
                    Explore playlists
                  </button>
                </div>
              </div>
            </section>

            {/* Categories */}
            <section className="mt-10">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold md:text-2xl">
                  Explore genres
                </h2>
                <span className="text-xs text-zinc-500">
                  Pick your vibe
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                      activeCategory === category
                        ? "border-violet-500 bg-violet-500 text-white"
                        : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </section>

            {/* Playlists */}
            <section id="playlists" className="mt-10 scroll-mt-24">
              <div className="mb-6 flex items-end justify-between">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
                    Curated for you
                  </p>
                  <h2 className="text-2xl font-bold md:text-3xl">
                    {activeCategory === "All Music"
                      ? "Featured playlists"
                      : activeCategory}
                  </h2>
                </div>

                <span className="text-xs text-zinc-500">
                  {filteredPlaylists.length} playlists
                </span>
              </div>

              {filteredPlaylists.length === 0 ? (
                <div className="rounded-2xl border border-white/10 p-10 text-center">
                  <p className="text-lg font-semibold">No playlists found</p>
                  <p className="mt-2 text-sm text-zinc-500">
                    Try another search or genre.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredPlaylists.map((playlist) => (
                    <article
                      key={playlist.title}
                      className="group rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]"
                    >
                      <div
                        className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${playlist.gradient}`}
                      >
                        <Link
                          href={`/playlists/${playlist.slug}`}
                          aria-label={`Open ${playlist.title} playlist`}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <span className="text-7xl transition duration-500 group-hover:scale-110">
                            {playlist.emoji}
                          </span>
                        </Link>

                        <button
                          onClick={() => setPlaying(playlist.title)}
                          aria-label={`Play ${playlist.title}`}
                          className="absolute bottom-3 right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg text-black shadow-xl transition hover:scale-105"
                        >
                          ▶
                        </button>
                      </div>

                      <div className="px-1 pb-1 pt-4">
                        <h3 className="truncate font-bold">
                          <Link
                            href={`/playlists/${playlist.slug}`}
                            className="transition hover:text-violet-300"
                          >
                            {playlist.title}
                          </Link>
                        </h3>
                        <p className="mt-1 truncate text-xs text-zinc-500">
                          {playlist.subtitle}
                        </p>
                        <p className="mt-3 text-[11px] text-zinc-600">
                          {playlist.tracks}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* Footer */}
            <footer className="mt-16 border-t border-white/10 py-8 text-center">
              <p className="text-sm font-black tracking-widest">
                ECH<span className="text-violet-500">Ø</span>
              </p>
              <p className="mt-2 text-xs text-zinc-600">
                YOUR SOUND. YOUR WORLD.
              </p>
            </footer>
          </div>
        </section>
      </div>

      {/* Demo player bar */}
      {playing && (
        <div className="fixed bottom-4 left-4 right-4 z-20 flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-900/95 p-4 shadow-2xl backdrop-blur-xl md:left-72">
          <div>
            <p className="text-xs text-violet-400">Selected playlist</p>
            <p className="mt-1 text-sm font-bold">{playing}</p>
            <p className="mt-1 text-xs text-zinc-500">
              Music playback will be added next.
            </p>
          </div>

          <button
            onClick={() => setPlaying(null)}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:bg-white/10"
          >
            Close
          </button>
        </div>
      )}
    </main>
  );
}
