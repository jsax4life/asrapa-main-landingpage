import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";
import { formatDuration } from "@/lib/landing-spotlight";
import type { SharedSong } from "@/lib/shared-content";
import { shareCopy } from "./share-copy";
import { AppButton, Cover, ShareLayout } from "./ShareLayout";
import { ShareButton } from "./ShareButton";
import { useExcerpt } from "./use-excerpt";

export function SongSharePage({ song }: { song: SharedSong }) {
  return (
    <ShareLayout>
      <Song key={song.id} song={song} />
    </ShareLayout>
  );
}

function Song({ song }: { song: SharedSong }) {
  const { locale } = useLocale();
  const t = shareCopy[locale];
  const { playing, progress, failed, toggle } = useExcerpt();
  const details = [
    song.genre,
    song.year,
    song.duration > 0 ? formatDuration(song.duration) : undefined,
  ].filter(Boolean);

  return (
    <article className="grid w-full items-center gap-8 md:grid-cols-2 md:gap-14">
      <Cover
        src={song.coverUrl}
        alt={`${song.title}, ${song.artist}`}
        priority
        className="mx-auto w-full max-w-xs rounded-2xl sm:max-w-sm md:max-w-none"
      />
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
              <Button
                size="lg"
                variant="outline"
                className="w-full rounded-full"
                onClick={() => toggle(song)}
              >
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
          <AppButton />
          <ShareButton title={song.artist ? `${song.title} · ${song.artist}` : song.title} />
        </div>
      </div>
    </article>
  );
}
