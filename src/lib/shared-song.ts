const API_BASE = "https://api.asrapa.com";
const TIMEOUT_MS = 8000;

export type SharedSong = {
  id: string;
  title: string;
  artist: string;
  coverUrl?: string | undefined;
  audioUrl?: string | undefined;
  genre?: string | undefined;
  duration: number;
  year?: number | undefined;
};

export type SharedSongResult =
  | { status: "ok"; song: SharedSong }
  | { status: "missing" }
  /** Serveur injoignable : le lien peut être bon, on n'affiche pas une erreur 404. */
  | { status: "unavailable" };

type RawSong = {
  _id: string;
  title?: string;
  duration?: number;
  coverPhotoUrl?: string | null;
  songUrl?: string | null;
  releaseDate?: string | null;
  artist?: { stageName?: string; fullName?: string } | null;
  album?: { coverPhotoUrl?: string | null } | null;
  genre?: { name?: string } | null;
};

const httpsOnly = (url?: string | null) => (url?.startsWith("https://") ? url : undefined);

export function toSharedSong(raw: RawSong): SharedSong {
  const year = raw.releaseDate ? new Date(raw.releaseDate).getFullYear() : NaN;
  return {
    id: raw._id,
    title: raw.title?.trim() || "AsraPa",
    artist: (raw.artist?.stageName || raw.artist?.fullName || "").trim(),
    coverUrl: httpsOnly(raw.coverPhotoUrl) ?? httpsOnly(raw.album?.coverPhotoUrl),
    audioUrl: httpsOnly(raw.songUrl),
    genre: raw.genre?.name?.trim() || undefined,
    duration: Number(raw.duration) || 0,
    year: Number.isFinite(year) ? year : undefined,
  };
}

export async function fetchSharedSong(songId: string): Promise<SharedSongResult> {
  if (!/^[a-f0-9]{24}$/i.test(songId)) return { status: "missing" };
  try {
    const res = await fetch(`${API_BASE}/api/v1/songs/${songId}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.status === 400 || res.status === 404) return { status: "missing" };
    const json = (await res.json().catch(() => null)) as { data?: { song?: RawSong } } | null;
    const raw = json?.data?.song;
    if (!res.ok || !raw?._id) return { status: "unavailable" };
    return { status: "ok", song: toSharedSong(raw) };
  } catch {
    return { status: "unavailable" };
  }
}
