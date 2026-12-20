import { createFileRoute, notFound } from "@tanstack/react-router";
import { SongMissingPage, SongSharePage } from "@/components/share/SongSharePage";
import { fetchSharedSong } from "@/lib/shared-song";

/** Page ouverte par les liens partagés depuis l'application : asrapa.com/song/ID. */
export const Route = createFileRoute("/song/$songId")({
  loader: async ({ params }) => {
    const result = await fetchSharedSong(params.songId);
    if (result.status === "missing") throw notFound();
    return { song: result.status === "ok" ? result.song : null };
  },
  head: ({ loaderData, params }) => {
    const song = loaderData?.song;
    if (!song) {
      return { meta: [{ title: "AsraPa" }, { name: "robots", content: "noindex" }] };
    }
    const title = song.artist ? `${song.title} · ${song.artist}` : song.title;
    const description = song.artist
      ? `Écoutez « ${song.title} » de ${song.artist} sur AsraPa, la musique 100 % tchadienne.`
      : `Écoutez « ${song.title} » sur AsraPa, la musique 100 % tchadienne.`;
    const url = `https://asrapa.com/song/${params.songId}`;
    return {
      meta: [
        { title: `${title} | AsraPa` },
        { name: "description", content: description },
        { property: "og:type", content: "music.song" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:locale", content: "fr_FR" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        ...(song.coverUrl
          ? [
              { property: "og:image", content: song.coverUrl },
              { name: "twitter:image", content: song.coverUrl },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: SharedSongRoute,
  notFoundComponent: SongMissingPage,
});

function SharedSongRoute() {
  return <SongSharePage song={Route.useLoaderData().song} />;
}
