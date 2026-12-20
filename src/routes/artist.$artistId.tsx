import { createFileRoute, notFound } from "@tanstack/react-router";
import { CollectionSharePage } from "@/components/share/CollectionSharePage";
import { MissingPage, UnavailablePage } from "@/components/share/ShareLayout";
import { fetchSharedArtist, shareHead } from "@/lib/shared-content";

/** Page partagée d'un artiste : asrapa.com/artist/ID. */
export const Route = createFileRoute("/artist/$artistId")({
  loader: async ({ params }) => {
    const result = await fetchSharedArtist(params.artistId);
    if (result.status === "missing") throw notFound();
    return result.status === "ok" ? result.data : null;
  },
  head: ({ loaderData: artist, params }) =>
    shareHead(
      artist
        ? {
            title: artist.title,
            description: `Écoutez ${artist.title} sur AsraPa, la musique 100 % tchadienne.`,
            type: "profile",
            path: `/artist/${params.artistId}`,
            image: artist.coverUrl,
          }
        : null,
    ),
  component: function SharedArtistRoute() {
    const artist = Route.useLoaderData();
    return artist ? <CollectionSharePage kind="artist" collection={artist} /> : <UnavailablePage />;
  },
  notFoundComponent: () => <MissingPage kind="artist" />,
});
