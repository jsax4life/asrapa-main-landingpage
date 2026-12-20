const API_BASE = "https://api.asrapa.com";
const TIMEOUT_MS = 8000;

export type SharedTrack = {
  id: string;
  title: string;
  artist: string;
  coverUrl?: string | undefined;
  audioUrl?: string | undefined;
  duration: number;
};

export type SharedSong = SharedTrack & {
  genre?: string | undefined;
  year?: number | undefined;
};

/** Artiste, album ou playlist : une image, un nom et une liste de titres. */
export type SharedCollection = {
  id: string;
  title: string;
  subtitle?: string | undefined;
  details: string[];
  coverUrl?: string | undefined;
  tracks: SharedTrack[];
};

export type SharedResult<T> =
  | { status: "ok"; data: T }
  | { status: "missing" }
  /** Serveur injoignable : le lien peut être bon, on n'affiche pas une erreur 404. */
  | { status: "unavailable" };

type RawArtist = { stageName?: string | null; fullName?: string | null } | null;

type RawSong = {
  _id?: string;
  id?: string;
  title?: string;
  duration?: number;
  coverPhotoUrl?: string | null;
  songUrl?: string | null;
  releaseDate?: string | null;
  artist?: RawArtist;
  album?: { coverPhotoUrl?: string | null } | null;
  genre?: { name?: string } | null;
};

const clean = (text?: string | null) => text?.trim() || undefined;
const httpsOnly = (url?: string | null) => (url?.startsWith("https://") ? url : undefined);
const artistName = (artist?: RawArtist) =>
  clean(artist?.stageName) ?? clean(artist?.fullName) ?? "";

function yearOf(date?: string | null) {
  const year = date ? new Date(date).getUTCFullYear() : NaN;
  return Number.isFinite(year) ? year : undefined;
}

function toTrack(raw: RawSong, fallback: { artist?: string; coverUrl?: string | undefined } = {}) {
  return {
    id: raw._id ?? raw.id ?? "",
    title: clean(raw.title) ?? "AsraPa",
    artist: artistName(raw.artist) || fallback.artist || "",
    coverUrl:
      httpsOnly(raw.coverPhotoUrl) ?? httpsOnly(raw.album?.coverPhotoUrl) ?? fallback.coverUrl,
    audioUrl: httpsOnly(raw.songUrl),
    duration: Number(raw.duration) || 0,
  } satisfies SharedTrack;
}

async function fetchShared<Raw, T>(
  id: string,
  path: string,
  convert: (data: Raw) => T | null,
): Promise<SharedResult<T>> {
  if (!/^[a-f0-9]{24}$/i.test(id)) return { status: "missing" };
  try {
    const res = await fetch(`${API_BASE}/api/v1/${path}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.status === 400 || res.status === 404) return { status: "missing" };
    const json = (await res.json().catch(() => null)) as { data?: Raw } | null;
    const data = res.ok && json?.data ? convert(json.data) : null;
    return data ? { status: "ok", data } : { status: "unavailable" };
  } catch {
    return { status: "unavailable" };
  }
}

export const fetchSharedSong = (id: string) =>
  fetchShared<{ song?: RawSong }, SharedSong>(id, `songs/${id}`, ({ song }) =>
    song
      ? { ...toTrack(song), genre: clean(song.genre?.name), year: yearOf(song.releaseDate) }
      : null,
  );

type RawProfile = {
  basicInfo?: RawArtist & {
    id?: string;
    city?: string | null;
    genre?: string | { name?: string } | null;
    profilePicture?: string | null;
  };
  topSongs?: RawSong[];
};

export const fetchSharedArtist = (id: string) =>
  fetchShared<RawProfile, SharedCollection>(
    id,
    `artist/${id}/profile`,
    ({ basicInfo, topSongs }) => {
      if (!basicInfo) return null;
      const title = artistName(basicInfo) || "AsraPa";
      const genre = typeof basicInfo.genre === "string" ? basicInfo.genre : basicInfo.genre?.name;
      return {
        id,
        title,
        details: [clean(genre), clean(basicInfo.city)].filter((d) => d !== undefined),
        coverUrl: httpsOnly(basicInfo.profilePicture),
        tracks: (topSongs ?? []).map((song) => toTrack(song, { artist: title })),
      };
    },
  );

type RawAlbum = {
  album?: {
    title?: string;
    coverPhotoUrl?: string | null;
    releaseDate?: string | null;
    artist?: RawArtist;
    genre?: { name?: string } | null;
  };
  songs?: RawSong[];
};

export const fetchSharedAlbum = (id: string) =>
  fetchShared<RawAlbum, SharedCollection>(id, `albums/${id}`, ({ album, songs }) => {
    if (!album) return null;
    const artist = artistName(album.artist);
    const coverUrl = httpsOnly(album.coverPhotoUrl);
    const year = yearOf(album.releaseDate);
    return {
      id,
      title: clean(album.title) ?? "AsraPa",
      subtitle: artist || undefined,
      details: [clean(album.genre?.name), year ? String(year) : undefined].filter(
        (d) => d !== undefined,
      ),
      coverUrl,
      tracks: (songs ?? []).map((song) => toTrack(song, { artist, coverUrl })),
    };
  });

type RawPlaylist = {
  playlist?: {
    name?: string;
    description?: string | null;
    coverPhotoUrl?: string | null;
    songs?: RawSong[];
  };
};

/** Playlists publiées par AsraPa ; celles des utilisateurs restent privées. */
export const fetchSharedPlaylist = (id: string) =>
  fetchShared<RawPlaylist, SharedCollection>(id, `playlists/${id}/public`, ({ playlist }) => {
    if (!playlist) return null;
    const tracks = (playlist.songs ?? []).map((song) => toTrack(song));
    return {
      id,
      title: clean(playlist.name) ?? "AsraPa",
      subtitle: clean(playlist.description),
      details: [],
      coverUrl: httpsOnly(playlist.coverPhotoUrl) ?? tracks.find((t) => t.coverUrl)?.coverUrl,
      tracks,
    };
  });

/** Balises lues par WhatsApp, Facebook et Google pour l'aperçu du lien. */
export function shareHead(
  page: {
    title: string;
    description: string;
    type: string;
    path: string;
    image?: string | undefined;
  } | null,
) {
  if (!page) return { meta: [{ title: "AsraPa" }, { name: "robots", content: "noindex" }] };
  const url = `https://asrapa.com${page.path}`;
  return {
    meta: [
      { title: `${page.title} | AsraPa` },
      { name: "description", content: page.description },
      { property: "og:type", content: page.type },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:url", content: url },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      ...(page.image
        ? [
            { property: "og:image", content: page.image },
            { name: "twitter:image", content: page.image },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
