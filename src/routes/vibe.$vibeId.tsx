import { createFileRoute } from "@tanstack/react-router";
import { VibeInvitePage } from "@/components/share/VibeInvitePage";
import { fetchInvitation, inviteCode } from "@/lib/janviose";
import { shareHead } from "@/lib/shared-content";

/** Lien d'un parrain de « La Janviose » : asrapa.com/vibe/ID?p=CODE. */
export const Route = createFileRoute("/vibe/$vibeId")({
  validateSearch: (search: Record<string, unknown>): { p?: string } => {
    const p = inviteCode(search["p"]);
    return p ? { p } : {};
  },
  loaderDeps: ({ search }) => ({ code: search.p }),
  // Sans réponse du serveur, la page s'affiche quand même : l'ami doit pouvoir installer.
  loader: ({ params, deps }) => fetchInvitation(deps.code, params.vibeId),
  head: ({ loaderData: invitation, params }) => ({
    ...shareHead({
      title: invitation
        ? `${invitation.sponsor} t'invite sur AsraPa`
        : "Une Vibe t'attend sur AsraPa",
      description:
        "La Janviose n'arrête pas les Good Vibes. Regarde cette Vibe sur AsraPa, la musique 100 % tchadienne.",
      type: "website",
      path: `/vibe/${params.vibeId}`,
      image: invitation?.vibe?.thumbnailUrl ?? "https://asrapa.com/janviose.jpg",
    }),
  }),
  component: function VibeRoute() {
    const { vibeId } = Route.useParams();
    const { p } = Route.useSearch();
    return <VibeInvitePage vibeId={vibeId} code={p} invitation={Route.useLoaderData()} />;
  },
});
