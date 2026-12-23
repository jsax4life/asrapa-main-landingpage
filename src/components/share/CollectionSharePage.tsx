import { Pause, Play } from "lucide-react";
import { useLocale } from "@/i18n/locale";
import { formatDuration } from "@/lib/landing-spotlight";
import { cn } from "@/lib/utils";
import type { SharedCollection, SharedTrack } from "@/lib/shared-content";
import { shareCopy, type ShareKind } from "./share-copy";
import { AppButton, Cover, ShareLayout } from "./ShareLayout";
import { ShareButton } from "./ShareButton";
import { useExcerpt } from "./use-excerpt";

type CollectionKind = Exclude<ShareKind, "song">;

/** Page partagée d'un artiste, d'un album ou d'une playlist. */
export function CollectionSharePage({
  kind,
  collection,
}: {
  kind: CollectionKind;
  collection: SharedCollection;
}) {
  return (
    <ShareLayout>
      <Collection key={collection.id} kind={kind} collection={collection} />
    </ShareLayout>
  );
}

function Collection({ kind, collection }: { kind: CollectionKind; collection: SharedCollection }) {
  const { locale } = useLocale();
  const t = shareCopy[locale];
  const player = useExcerpt();
  const { tracks } = collection;
  const details = [
    ...collection.details,
    // Sur la page d'un artiste, la liste ne montre que ses titres les plus écoutés.
    ...(kind !== "artist" && tracks.length > 0 ? [t.count(tracks.length)] : []),
  ];

  return (
    <article className="grid w-full gap-10 self-start pt-4 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-14 md:pt-10">
      <div className="text-center md:text-left">
        <Cover
          src={collection.coverUrl}
          alt={collection.title}
          priority
          className={cn(
            "mx-auto w-full max-w-[15rem] md:max-w-none",
            kind === "artist" ? "rounded-full" : "rounded-2xl",
          )}
        />
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-balance break-words sm:text-4xl">
          {collection.title}
        </h1>
        {collection.subtitle ? (
          <p className="mt-2 text-lg text-foreground/90">{collection.subtitle}</p>
        ) : null}
        {details.length > 0 ? (
          <p className="mt-2 text-sm text-muted-foreground tabular-nums">{details.join(" · ")}</p>
        ) : null}
        <div className="mx-auto mt-6 grid max-w-sm gap-3 md:mx-0">
          <AppButton />
          <ShareButton title={collection.title} />
        </div>
      </div>

      <section aria-labelledby="titres" className="min-w-0">
        <h2 id="titres" className="font-display text-xl font-bold tracking-tight">
          {t.tracks}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {tracks.length > 0 ? t.excerpt : t.noTracks}
        </p>
        {player.failed ? (
          <p role="alert" className="mt-3 text-sm text-primary">
            {t.error}
          </p>
        ) : null}
        <ul className="mt-4 divide-y divide-border/70">
          {tracks.map((track) => (
            <TrackRow
              key={track.id}
              track={track}
              showArtist={kind === "playlist"}
              active={player.current === track.id}
              playing={player.current === track.id && player.playing}
              progress={player.progress}
              onToggle={() => player.toggle(track)}
            />
          ))}
        </ul>
      </section>
    </article>
  );
}

function TrackRow({
  track,
  showArtist,
  active,
  playing,
  progress,
  onToggle,
}: {
  track: SharedTrack;
  showArtist: boolean;
  active: boolean;
  playing: boolean;
  progress: number;
  onToggle: () => void;
}) {
  const { locale } = useLocale();
  const t = shareCopy[locale];
  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        disabled={!track.audioUrl}
        aria-label={playing ? t.pauseTrack(track.title) : t.playTrack(track.title)}
        className="relative flex w-full items-center gap-4 rounded-lg px-2 py-3 text-left transition-colors hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
      >
        <Cover src={track.coverUrl} alt="" className="size-12 shrink-0 rounded-md" />
        <span className="min-w-0 flex-1">
          <span className={cn("block truncate font-medium", active && "text-primary")}>
            {track.title}
          </span>
          {showArtist && track.artist ? (
            <span className="block truncate text-sm text-muted-foreground">{track.artist}</span>
          ) : null}
        </span>
        {track.duration > 0 ? (
          <span className="text-sm text-muted-foreground tabular-nums">
            {formatDuration(track.duration)}
          </span>
        ) : null}
        {track.audioUrl ? (
          playing ? (
            <Pause className="size-5 shrink-0 text-primary" aria-hidden />
          ) : (
            <Play className="size-5 shrink-0 text-muted-foreground" aria-hidden />
          )
        ) : null}
        {active ? (
          <span
            aria-hidden
            className="absolute inset-x-2 bottom-0 h-0.5 origin-left bg-primary"
            style={{ transform: `scaleX(${progress})` }}
          />
        ) : null}
      </button>
    </li>
  );
}
