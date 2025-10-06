"use client";

import { useRef, useCallback } from "react";

interface UseAudioOptions {
  volume?: number;
  playbackRate?: number;
}

export function useAudio(src: string, options: UseAudioOptions = {}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio element
  if (typeof window !== "undefined" && !audioRef.current) {
    const audio = new Audio(src);
    audio.volume = options.volume ?? 1;
    audio.playbackRate = options.playbackRate ?? 1;
    audioRef.current = audio;
  }

  const play = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((error) => {
        // Handle autoplay restrictions gracefully
        console.warn("Audio playback failed:", error);
      });
    }
  }, []);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  const setVolume = useCallback((volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, volume));
    }
  }, []);

  const setPlaybackRate = useCallback((rate: number) => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, []);

  return {
    play,
    pause,
    stop,
    setVolume,
    setPlaybackRate,
  };
}
