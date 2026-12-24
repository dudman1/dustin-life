"use client";

import { useRef, useState } from "react";
import styles from "../dustinlife-v2.module.css";

export default function IulIntroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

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
    <div className={styles.videoFrame}>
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
          src="/video/iul-intro-v2.vtt"
          srcLang="en"
          label="English"
          default
        />
      </video>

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
    </div>
  );
}
