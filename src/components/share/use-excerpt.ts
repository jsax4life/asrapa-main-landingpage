import { useCallback, useEffect, useRef, useState } from "react";

const EXCERPT_SECONDS = 30;

/** Lecteur d'extraits de 30 secondes : un seul titre joue à la fois. */
export function useExcerpt() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none";
    const stop = () => {
      audio.pause();
      audio.currentTime = 0;
      setProgress(0);
    };
    audio.onplay = () => setPlaying(true);
    audio.onpause = () => setPlaying(false);
    audio.onended = stop;
    audio.ontimeupdate = () => {
      if (audio.currentTime >= EXCERPT_SECONDS) stop();
      else setProgress(audio.currentTime / EXCERPT_SECONDS);
    };
    audioRef.current = audio;
    return () => {
      audio.onplay = audio.onpause = audio.onended = audio.ontimeupdate = null;
      audio.pause();
      audio.removeAttribute("src");
      audioRef.current = null;
    };
  }, []);

  const toggle = useCallback(async (track: { id: string; audioUrl?: string | undefined }) => {
    const audio = audioRef.current;
    if (!audio || !track.audioUrl) return;
    if (audio.src !== track.audioUrl) {
      audio.src = track.audioUrl;
      setProgress(0);
    } else if (!audio.paused) {
      audio.pause();
      return;
    }
    setCurrent(track.id);
    setFailed(false);
    try {
      await audio.play();
    } catch (error) {
      // Un autre titre a été choisi avant la fin du chargement : pas une panne.
      if ((error as DOMException).name !== "AbortError") setFailed(true);
    }
  }, []);

  return { current, playing, progress, failed, toggle };
}
