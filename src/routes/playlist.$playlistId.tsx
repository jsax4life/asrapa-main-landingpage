import { createFileRoute, notFound } from "@tanstack/react-router";
import { CollectionSharePage } from "@/components/share/CollectionSharePage";
import { MissingPage, UnavailablePage } from "@/components/share/ShareLayout";
import { fetchSharedPlaylist, shareHead } from "@/lib/shared-content";

/** Page partagée d'une playlist AsraPa : asrapa.com/playlist/ID. */
export const Route = createFileRoute("/playlist/$playlistId")({
  loader: async ({ params }) => {
    const result = await fetchSharedPlaylist(params.playlistId);
    if (result.status === "missing") throw notFound();
    return result.status === "ok" ? result.data : null;
  },
  head: ({ loaderData: playlist, params }) =>
    shareHead(
      playlist
        ? {
            title: playlist.title,
            description: `Écoutez la playlist « ${playlist.title} » sur AsraPa, la musique 100 % tchadienne.`,
            type: "music.playlist",
            path: `/playlist/${params.playlistId}`,
            image: playlist.coverUrl,
          }
        : null,
    ),
  component: function SharedPlaylistRoute() {
    const playlist = Route.useLoaderData();
    return playlist ? (
      <CollectionSharePage kind="playlist" collection={playlist} />
    ) : (
      <UnavailablePage />
    );
  },
  notFoundComponent: () => <MissingPage kind="playlist" />,
});
