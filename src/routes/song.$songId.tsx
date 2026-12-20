import { createFileRoute, notFound } from "@tanstack/react-router";
import { MissingPage, UnavailablePage } from "@/components/share/ShareLayout";
import { SongSharePage } from "@/components/share/SongSharePage";
import { fetchSharedSong, shareHead } from "@/lib/shared-content";

/** Page ouverte par les liens partagés depuis l'application : asrapa.com/song/ID. */
export const Route = createFileRoute("/song/$songId")({
  loader: async ({ params }) => {
    const result = await fetchSharedSong(params.songId);
    if (result.status === "missing") throw notFound();
    return result.status === "ok" ? result.data : null;
  },
  head: ({ loaderData: song, params }) =>
    shareHead(
      song
        ? {
            title: song.artist ? `${song.title} · ${song.artist}` : song.title,
            description: `Écoutez « ${song.title} »${song.artist ? ` de ${song.artist}` : ""} sur AsraPa, la musique 100 % tchadienne.`,
            type: "music.song",
            path: `/song/${params.songId}`,
            image: song.coverUrl,
          }
        : null,
    ),
  component: function SharedSongRoute() {
    const song = Route.useLoaderData();
    return song ? <SongSharePage song={song} /> : <UnavailablePage />;
  },
  notFoundComponent: () => <MissingPage kind="song" />,
});
