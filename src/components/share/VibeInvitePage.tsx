import { useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";
import { playStoreLink, type Invitation } from "@/lib/janviose";
import { ShareLayout } from "./ShareLayout";

const copy = {
  fr: {
    slogan: "La Janviose n'arrête pas les Good Vibes",
    invited: (name: string) => `${name} t'invite sur AsraPa`,
    generic: "Une Vibe t'attend sur AsraPa",
    body: "Installe l'application : elle s'ouvre sur cette Vibe.",
    install: "Installer sur Google Play",
    android: "Disponible sur Android pour le moment.",
    alt: (name: string) => `Vibe de ${name}`,
    gift: "Nouveau sur AsraPa ? Vérifie ton numéro, aime cette Vibe et gagne une semaine d'écoute, dans la limite de 10 000 semaines.",
    rules: "Voir le règlement",
    rulesPath: "/janviose",
  },
  en: {
    slogan: "La Janviose doesn't stop the Good Vibes",
    invited: (name: string) => `${name} invited you to AsraPa`,
    generic: "A Vibe is waiting for you on AsraPa",
    body: "Install the app: it opens on this Vibe.",
    install: "Get it on Google Play",
    android: "Available on Android for now.",
    alt: (name: string) => `Vibe by ${name}`,
    gift: "New to AsraPa? Verify your number, like this Vibe and win a week of listening, up to 10,000 weeks in total.",
    rules: "Read the rules",
    rulesPath: "/janviose-rules",
  },
} as const;

export function VibeInvitePage(props: {
  vibeId: string;
  code: string | undefined;
  invitation: Invitation | null;
}) {
  return (
    <ShareLayout>
      <Invite {...props} />
    </ShareLayout>
  );
}

function Invite({
  vibeId,
  code,
  invitation,
}: {
  vibeId: string;
  code: string | undefined;
  invitation: Invitation | null;
}) {
  const { locale } = useLocale();
  const t = copy[locale];
  const [failed, setFailed] = useState(false);
  const image = failed ? undefined : invitation?.vibe?.thumbnailUrl;
  const store = playStoreLink(code, vibeId);

  return (
    <article className="grid w-full items-center gap-8 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-14">
      <a
        href={store}
        aria-label={t.install}
        className="relative mx-auto block aspect-[9/16] w-full max-w-[10.5rem] overflow-hidden rounded-3xl bg-gradient-to-br from-[#ff0000] to-[#ff7a00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:max-w-none"
      >
        {image && invitation ? (
          <img
            src={image}
            alt={t.alt(invitation.sponsor)}
            width={540}
            height={960}
            fetchPriority="high"
            onError={() => setFailed(true)}
            className="size-full object-cover"
          />
        ) : null}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-black/60">
            <Play className="size-8 fill-white text-white" aria-hidden />
          </span>
        </span>
      </a>
      <div className="text-center md:text-left">
        <h1 className="font-display text-3xl font-bold tracking-tight text-balance break-words sm:text-5xl">
          {invitation ? t.invited(invitation.sponsor) : t.generic}
        </h1>
        {invitation?.vibe?.caption ? (
          <p className="mt-3 text-lg break-words">{invitation.vibe.caption}</p>
        ) : null}
        <p className="mt-3 text-base text-muted-foreground">{t.body}</p>
        <Button asChild size="lg" className="mt-6 w-full max-w-sm rounded-full">
          <a href={store}>{t.install}</a>
        </Button>
        <p className="mt-2 text-sm text-muted-foreground">{t.android}</p>
        {invitation?.running ? (
          <div className="mt-8 border-t border-border/70 pt-6">
            <p className="font-display text-lg font-bold">{t.slogan}</p>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
              {t.gift}{" "}
              <a href={t.rulesPath} className="text-foreground underline hover:text-primary">
                {t.rules}
              </a>
            </p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
