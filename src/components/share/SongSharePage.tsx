import { useEffect, useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/Logo";
import { LanguageSwitcher } from "@/components/landing/LanguageSwitcher";
import { LocaleProvider, useLocale } from "@/i18n/locale";
import { formatDuration } from "@/lib/landing-spotlight";
import type { SharedSong } from "@/lib/shared-song";

/** L'extrait donne envie d'ouvrir l'application ; le bouton mène à la précommande tant qu'elle n'est pas publiée. */
const EXCERPT_SECONDS = 30;

const copy = {
  fr: {
    home: "Accueil AsraPa",
    play: "Écouter un extrait",
    pause: "Mettre en pause",
    error: "L'extrait ne démarre pas. Vérifiez votre connexion, puis réessayez.",
    app: "Précommander l'application",
    missingTitle: "Ce titre n'est plus disponible.",
    missingBody: "Il a peut-être été retiré par l'artiste, ou le lien est incomplet.",
    unavailableTitle: "Le titre ne s'affiche pas pour le moment.",
    unavailableBody: "Vérifiez votre connexion, puis réessayez dans un instant.",
    retry: "Réessayer",
    discover: "Découvrir AsraPa",
  },
  en: {
    home: "AsraPa home",
    play: "Play a preview",
    pause: "Pause",
    error: "The preview won't start. Check your connection and try again.",
    app: "Pre-order the app",
    missingTitle: "This song is no longer available.",
    missingBody: "The artist may have removed it, or the link is incomplete.",
    unavailableTitle: "This song can't be shown right now.",
    unavailableBody: "Check your connection and try again in a moment.",
    retry: "Try again",
    discover: "Discover AsraPa",
  },
} as const;

function Shell({ children }: { children: React.ReactNode }) {
  const { locale } = useLocale();
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 container-pad py-5">
        <a
          href="/"
          aria-label={copy[locale].home}
          className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </a>
        <LanguageSwitcher />
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center container-pad pb-12">
        {children}
      </main>
    </div>
  );
}

function Song({ song }: { song: SharedSong }) {
  const { locale } = useLocale();
  const t = copy[locale];
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setFailed(false);
    try {
      await audio.play();
    } catch {
      setFailed(true);
    }
  };

  const onTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.currentTime >= EXCERPT_SECONDS) {
      audio.pause();
      audio.currentTime = 0;
      setProgress(0);
      return;
    }
    setProgress(audio.currentTime / EXCERPT_SECONDS);
  };

  const details = [
    song.genre,
    song.year,
    song.duration > 0 ? formatDuration(song.duration) : undefined,
  ].filter(Boolean);

  return (
    <article className="grid w-full items-center gap-8 md:grid-cols-2 md:gap-14">
      <div className="mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-2xl bg-secondary sm:max-w-sm md:max-w-none">
        {song.coverUrl && !coverFailed ? (
          <img
            src={song.coverUrl}
            alt={`${song.title}, ${song.artist}`}
            width={600}
            height={600}
            fetchPriority="high"
            onError={() => setCoverFailed(true)}
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <Music2 className="size-16" aria-hidden />
          </div>
        )}
      </div>

      <div className="text-center md:text-left">
        <h1 className="font-display text-4xl font-bold tracking-tight text-balance break-words sm:text-5xl">
          {song.title}
        </h1>
        {song.artist ? <p className="mt-3 text-xl text-foreground/90">{song.artist}</p> : null}
        {details.length > 0 ? (
          <p className="mt-2 text-sm text-muted-foreground tabular-nums">{details.join(" · ")}</p>
        ) : null}

        <div className="mt-8 grid gap-3 sm:mx-auto sm:max-w-sm md:mx-0">
          {song.audioUrl ? (
            <>
              <audio
                ref={audioRef}
                src={song.audioUrl}
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setProgress(0)}
                onTimeUpdate={onTimeUpdate}
              />
              <Button size="lg" variant="outline" className="w-full rounded-full" onClick={toggle}>
                {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
                {playing ? t.pause : t.play}
              </Button>
              <div className="h-1 overflow-hidden rounded-full bg-secondary" aria-hidden>
                <div
                  className="h-full origin-left bg-primary"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
              {failed ? (
                <p role="alert" className="text-sm text-muted-foreground">
                  {t.error}
                </p>
              ) : null}
            </>
          ) : null}
          <Button asChild size="lg" className="w-full rounded-full">
            <a href="/#precommande">{t.app}</a>
          </Button>
        </div>
      </div>
    </article>
  );
}

function Message({ kind }: { kind: "missing" | "unavailable" }) {
  const { locale } = useLocale();
  const t = copy[locale];
  const missing = kind === "missing";
  return (
    <div className="max-w-lg">
      <h1 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {missing ? t.missingTitle : t.unavailableTitle}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        {missing ? t.missingBody : t.unavailableBody}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {missing ? null : (
          <Button size="lg" className="rounded-full" onClick={() => window.location.reload()}>
            {t.retry}
          </Button>
        )}
        <Button
          asChild
          size="lg"
          variant={missing ? "default" : "outline"}
          className="rounded-full"
        >
          <a href="/">{t.discover}</a>
        </Button>
      </div>
    </div>
  );
}

export function SongSharePage({ song }: { song: SharedSong | null }) {
  return (
    <LocaleProvider>
      <Shell>{song ? <Song key={song.id} song={song} /> : <Message kind="unavailable" />}</Shell>
    </LocaleProvider>
  );
}

export function SongMissingPage() {
  return (
    <LocaleProvider>
      <Shell>
        <Message kind="missing" />
      </Shell>
    </LocaleProvider>
  );
}
