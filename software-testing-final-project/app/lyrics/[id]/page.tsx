import Image from "next/image";
import { notFound } from "next/navigation";
import { NavigationBar } from "@/components/NavigationBar";
import { getSongById } from "@/lib/mockSearch";
import { LyricsSuggestions } from "@/components/lyrics/LyricsSuggestions";
import { type Card } from "@/components/FlipCard";

type LyricsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function LyricsPage({ params }: LyricsPageProps) {
  const { id } = await params;
  const song = getSongById(id);

  if (!song) {
    return notFound();
  }

  return (
    <div className="flex min-h-screen bg-[#f5f5f7] text-slate-900">
      <NavigationBar />

      <main className="flex-1 bg-[#fdfdfd] px-8 py-10 sm:px-12 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
          <div className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.35em] text-red-600/80">
              Lyrics
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-slate-900">
              {song.song}
            </h1>
            <p className="mt-1 text-lg text-slate-600">{song.artist}</p>

            <div className="mt-6 flex items-center gap-5">
              <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-slate-200">
                <Image
                  src={song.albumImageUrl}
                  alt={`${song.song} album cover`}
                  fill
                  sizes="96px"
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                Last searched {new Date(song.lastSearchedAt).toLocaleDateString()}
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_44px_rgba(0,0,0,0.08)]">
              <pre className="whitespace-pre-wrap text-base leading-relaxed text-slate-800">
                {song.lyrics}
              </pre>
            </div>
          </div>

          <LyricsSuggestions suggestions={suggestionCards} />
        </div>
      </main>
    </div>
  );
}

const suggestionCards: Card[] = [
  {
    id: 1,
    term: "桜",
    reading: "さくら",
    part: "Noun",
    meaning: "cherry blossom",
    usage: "桜の花がきれいに咲いている。",
    translation: "The cherry blossoms are blooming beautifully.",
    difficulty: "N4~N5",
  },
  {
    id: 2,
    term: "挑戦",
    reading: "ちょうせん",
    part: "Noun/する-verb",
    meaning: "challenge; attempt",
    usage: "新しい仕事に挑戦したい。",
    translation: "I want to take on a new job.",
    difficulty: "N3",
  },
  {
    id: 3,
    term: "曖昧",
    reading: "あいまい",
    part: "Na-adjective",
    meaning: "vague; ambiguous",
    usage: "彼の説明は曖昧だった。",
    translation: "His explanation was ambiguous.",
    difficulty: "N1~N2",
  },
  {
    id: 4,
    term: "躊躇う",
    reading: "ためらう",
    part: "Verb (u-verb)",
    meaning: "to hesitate",
    usage: "彼女に本当のことを言うのを躊躇った。",
    translation: "I hesitated to tell her the truth.",
    difficulty: "N1~N2",
  },
  {
    id: 5,
    term: "助かる",
    reading: "たすかる",
    part: "Verb (u-verb)",
    meaning: "to be saved; to be helped",
    usage: "手伝ってくれて本当に助かるよ。",
    translation: "I'm really grateful for your help.",
    difficulty: "N4~N5",
  },
];
