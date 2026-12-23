import { createFileRoute, notFound } from "@tanstack/react-router";
import { CollectionSharePage } from "@/components/share/CollectionSharePage";
import { MissingPage, UnavailablePage } from "@/components/share/ShareLayout";
import { fetchSharedAlbum, shareHead } from "@/lib/shared-content";

/** Page partagée d'un album : asrapa.com/album/ID. */
export const Route = createFileRoute("/album/$albumId")({
  loader: async ({ params }) => {
    const result = await fetchSharedAlbum(params.albumId);
    if (result.status === "missing") throw notFound();
    return result.status === "ok" ? result.data : null;
  },
  head: ({ loaderData: album, params }) =>
    shareHead(
      album
        ? {
            title: album.subtitle ? `${album.title} · ${album.subtitle}` : album.title,
            description: `Écoutez l'album « ${album.title} »${album.subtitle ? ` de ${album.subtitle}` : ""} sur AsraPa, la musique 100 % tchadienne.`,
            type: "music.album",
            path: `/album/${params.albumId}`,
            image: album.coverUrl,
          }
        : null,
    ),
  component: function SharedAlbumRoute() {
    const album = Route.useLoaderData();
    return album ? <CollectionSharePage kind="album" collection={album} /> : <UnavailablePage />;
  },
  notFoundComponent: () => <MissingPage kind="album" />,
});
