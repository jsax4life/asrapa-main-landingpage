import { createFileRoute } from "@tanstack/react-router";
import { DeleteAccountPage } from "@/components/legal/DeleteAccountPage";

const description =
  "Supprimer définitivement votre compte AsraPa et vos données, avec un code reçu par e-mail.";

export const Route = createFileRoute("/supprimer-mon-compte")({
  head: () => ({
    meta: [
      { title: "Supprimer mon compte · AsraPa" },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Supprimer mon compte · AsraPa" },
      { property: "og:description", content: description },
    ],
    links: [
      { rel: "canonical", href: "https://asrapa.com/supprimer-mon-compte" },
      { rel: "alternate", hrefLang: "en", href: "https://asrapa.com/delete-account" },
      { rel: "alternate", hrefLang: "fr", href: "https://asrapa.com/supprimer-mon-compte" },
    ],
  }),
  component: () => <DeleteAccountPage lang="fr" />,
});
