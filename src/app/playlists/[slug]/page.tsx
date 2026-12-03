
import Link from "next/link";
import { notFound } from "next/navigation";

const playlists = {
  "edm-party": {
    title: "EDM Party",
    description: "The ultimate festival energy",
    emoji: "⚡",
    tracks: [
      "Neon Nights",
      "Electric Dreams",
      "Midnight Rush",
      "After Hours",
      "Feel the Bass",
    ],
  },
  "hindi-dance": {
    title: "Hindi Dance",
    description: "Desi beats, nonstop moves",
    emoji: "🪩",
    tracks: [
      "Dance Floor Dhamaka",
      "Desi Groove",
      "Dil Se Dance",
      "Party Wali Raat",
      "Balle Balle Beats",
    ],
  },
  "punjabi-party": {
    title: "Punjabi Party",
    description: "Turn up the volume",
    emoji: "🔥",
    tracks: [
      "Jatt Vibes",
      "Punjab On Fire",
      "Desi Swag",
      "Nachdi Night",
      "Full Power",
    ],
  },
  "english-pop": {
    title: "English Pop",
    description: "Your favourite pop hits",
    emoji: "🎤",
    tracks: [
      "Golden Hour",
      "City Lights",
      "Summer Again",
      "Runaway Hearts",
      "Into the Blue",
    ],
  },
  "hindi-retro": {
    title: "Hindi Retro",
    description: "Timeless melodies",
    emoji: "📻",
    tracks: [
      "Yaadon Ka Safar",
      "Purani Dhun",
      "Golden Memories",
      "Dil Ki Baat",
      "Woh Shaam",
    ],
  },
  "hindi-hip-hop": {
    title: "Hindi Hip-Hop",
    description: "Bars, beats and culture",
    emoji: "🎧",
    tracks: [
      "Apna Scene",
      "Mic Check",
      "Street Stories",
      "No Limits",
      "The Come Up",
    ],
  },
  "punjabi-wedding": {
    title: "Punjabi Wedding",
    description: "Shaadi season essentials",
    emoji: "💃",
    tracks: [
      "Wedding Dhol",
      "Mehndi Night",
      "Nach Le",
      "Celebration Mode",
      "Sangeet Vibes",
    ],
  },
  "edm-chill": {
    title: "EDM Chill",
    description: "Electronic sounds for focus",
    emoji: "🌌",
    tracks: [
      "Cloud Nine",
      "Soft Frequencies",
      "Night Drive",
      "Floating Away",
      "Dream State",
    ],
  },
};

type PlaylistSlug = keyof typeof playlists;

export function generateStaticParams() {
  return Object.keys(playlists).map((slug) => ({
    slug,
  }));
}

export default async function PlaylistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!(slug in playlists)) {
    notFound();
  }

  const playlist = playlists[slug as PlaylistSlug];

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-8 text-white sm:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          ← Back to ECHØ
        </Link>

        <section className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950/70 to-zinc-900 p-8 sm:p-12">
          <div className="text-6xl">{playlist.emoji}</div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
            ECHØ PLAYLIST
          </p>

          <h1 className="mt-3 text-4xl font-bold sm:text-6xl">
            {playlist.title}
          </h1>

          <p className="mt-4 text-zinc-300">
            {playlist.description}
          </p>

          <p className="mt-6 text-sm text-zinc-500">
            Sample tracklist · Music playback coming soon
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Tracklist</h2>

          <div className="mt-5 space-y-3">
            {playlist.tracks.map((track, index) => (
              <div
                key={track}
                className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition hover:bg-white/[0.07]"
              >
                <span className="w-6 text-sm text-zinc-500">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="flex-1">
                  <p className="font-medium">{track}</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    ECHØ Demo Track
                  </p>
                </div>

                <span className="text-zinc-500">♫</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
