"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../dustinlife-v2.module.css";

const CAPTIONS_SRC = "/video/iul-intro-v2.vtt";

// Runs before React loads, so a tap on a slow connection still starts the video.
const EARLY_TAP_SCRIPT = `(function(){var f=document.currentScript.parentElement,b=f.querySelector("button"),v=f.querySelector("video");if(!b||!v)return;b.addEventListener("click",function(){v.muted=false;v.controls=true;b.style.visibility="hidden";var p=v.play();if(p&&p.catch)p.catch(function(){})})})()`;

type Cue = { start: number; end: number; text: string };

function toSeconds(stamp: string) {
  return stamp.split(":").reduce((total, part) => total * 60 + Number(part), 0);
}

function parseVtt(vtt: string): Cue[] {
  return vtt.replace(/\r/g, "").split(/\n{2,}/).flatMap((block) => {
    const lines = block.trim().split("\n");
    const timing = lines.findIndex((line) => line.includes("-->"));
    if (timing === -1) return [];
    const [start, end] = lines[timing].split("-->").map((stamp) => toSeconds(stamp.trim().split(" ")[0]));
    return [{ start, end, text: lines.slice(timing + 1).join(" ") }];
  });
}

export default function IulIntroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [cues, setCues] = useState<Cue[]>([]);
  const [caption, setCaption] = useState("");

  useEffect(() => {
    let active = true;
    fetch(CAPTIONS_SRC)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error(String(res.status)))))
      .then((vtt) => {
        if (active) setCues(parseVtt(vtt));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Pick up a video that an early tap already started.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setPlaying(true);
    video.addEventListener("play", onPlay);
    if (!video.paused) onPlay();
    return () => video.removeEventListener("play", onPlay);
  }, []);

  // iPhone caption settings can hide native captions, so the page draws its own.
  // Native captions take over only in fullscreen, where page text can't show.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || cues.length === 0) return;

    const setNative = (on: boolean) => {
      for (const track of Array.from(video.textTracks)) track.mode = on ? "showing" : "hidden";
    };
    const update = () => {
      const t = video.currentTime;
      setCaption(cues.find((cue) => t >= cue.start && t < cue.end)?.text ?? "");
    };
    const onFullscreen = () => setNative(document.fullscreenElement === video);
    const onIosEnter = () => setNative(true);
    const onIosExit = () => setNative(false);

    setNative(false);
    update();
    video.addEventListener("timeupdate", update);
    video.addEventListener("seeked", update);
    video.addEventListener("webkitbeginfullscreen", onIosEnter);
    video.addEventListener("webkitendfullscreen", onIosExit);
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => {
      video.removeEventListener("timeupdate", update);
      video.removeEventListener("seeked", update);
      video.removeEventListener("webkitbeginfullscreen", onIosEnter);
      video.removeEventListener("webkitendfullscreen", onIosExit);
      document.removeEventListener("fullscreenchange", onFullscreen);
    };
  }, [cues]);

  // Nudge the page so the caption strip clears the sticky phone bar.
  const showCaption = playing && cues.length > 0;
  useEffect(() => {
    if (showCaption) frameRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [showCaption]);

  const handlePlay = () => {
    setPlaying(true);
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  };

  return (
    <div className={styles.videoFrame} ref={frameRef}>
      <video
        ref={videoRef}
        controls={playing}
        playsInline
        preload="none"
        poster="/video/iul-intro-v2-poster.jpg"
        className={styles.iulIntroVideo}
      >
        <source src="/video/iul-intro-v2.mp4" type="video/mp4" />
        <track
          kind="captions"
          src={CAPTIONS_SRC}
          srcLang="en"
          label="English"
          default
        />
      </video>

      {showCaption ? (
        <p className={styles.videoCaption} data-video-caption>
          {caption}
        </p>
      ) : null}

      {!playing ? (
        <button
          type="button"
          className={styles.videoPosterBtn}
          aria-label="Play 90-second Indexed Universal Life intro video"
          onClick={handlePlay}
        >
          <img
            src="/video/iul-intro-v2-poster.jpg"
            alt="Diagram showing Indexed Universal Life combines a death benefit and potential cash value"
            className={styles.videoPosterImg}
          />
          <span className={styles.videoPlayBadge} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <polygon points="7,5 20,12 7,19" />
            </svg>
          </span>
        </button>
      ) : null}
      <script dangerouslySetInnerHTML={{ __html: EARLY_TAP_SCRIPT }} />
    </div>
  );
}
