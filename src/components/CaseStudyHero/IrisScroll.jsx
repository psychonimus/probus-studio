
import { useEffect, useRef, useState } from "react";
import "./IrisScroll.css";

const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

const smooth = (t) => t * t * (3 - 2 * t);

const IrisScroll = ({
  text = "Every big picture starts as one small point.",
  at,
  image,
  children,
  length = 2,
  ground = "#f1efe9",
  ink = "#151515",
  weight = 600,
  scrollHint = "Scroll",
  className = "",
}) => {
  const hostRef = useRef(null);
  const frameRef = useRef(null);
  const dotRef = useRef(null);
  const layerRef = useRef(null);
  const photoRef = useRef(null);
  const linesRef = useRef([]);
  const hintRef = useRef(null);

  const [arrived, setArrived] = useState(false);

  const words = text.trim().split(/\s+/);
  const slot = clamp(
    Math.trunc(at ?? words.length - 1),
    0,
    words.length
  );

  useEffect(() => {
    const host = hostRef.current;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let progress = 0;
    let animationFrame = 0;
    let landed = false;
    let previousTime = performance.now();

    let onScreen = false;
    let running = false;

    const wake = () => {
      if (running || !onScreen) return;

      running = true;
      previousTime = performance.now();

      animationFrame = requestAnimationFrame(tick);
    };

    function tick() {
      if (!onScreen) {
        running = false;
        return;
      }

      const now = performance.now();

      const deltaTime = Math.min(
        0.05,
        (now - previousTime) / 1000
      );

      previousTime = now;

      const bounds = host.getBoundingClientRect();
      const frame = frameRef.current.getBoundingClientRect();
      const dot = dotRef.current.getBoundingClientRect();

      const width = frame.width;
      const height = frame.height;

      // Calculate scroll progress.
      const target = clamp(
        -bounds.top / Math.max(1, bounds.height - height),
        0,
        1
      );

      const difference = Math.abs(target - progress);

      progress =
        reducedMotion ||
        difference > 0.5 ||
        difference < 0.0001
          ? target
          : progress +
            (target - progress) *
              (1 - Math.exp(-deltaTime * 7));

      const k = clamp(progress / 0.88, 0, 1);
      const movement = smooth(k);

      // Initial position of the circular image.
      const initialRadius = Math.max(1, dot.width / 2);

      const initialX =
        dot.left - frame.left + initialRadius;

      const initialY =
        dot.top - frame.top + dot.height / 2;

      // Move the circle towards the centre.
      const x =
        initialX + (width / 2 - initialX) * movement;

      const y =
        initialY + (height / 2 - initialY) * movement;

      // Calculate the radius required to cover the screen.
      const finalRadius =
        Math.hypot(width / 2, height / 2) + 2;

      const radius =
        initialRadius *
        Math.pow(
          finalRadius / initialRadius,
          k * 0.75 + k * k * 0.25
        );

      // Expand the circular clipping mask.
      layerRef.current.style.clipPath = `
        circle(
          ${radius.toFixed(2)}px at
          ${x.toFixed(2)}px
          ${y.toFixed(2)}px
        )
      `;

      // Counter-zoom effect.
      const scale =
        1.28 - 0.28 * (k * 0.6 + movement * 0.4);

      photoRef.current.style.transformOrigin =
        `${x}px ${y}px`;

      photoRef.current.style.transform =
        `scale(${scale.toFixed(4)})`;

      // Fade the original text.
      linesRef.current[0].style.opacity =
        1 - clamp((k - 0.3) / 0.4, 0, 1);

      // Fade the white text inside the circle.
      linesRef.current[1].style.opacity =
        1 - clamp((k - 0.2) / 0.35, 0, 1);

      // Hide the scroll hint.
      hintRef.current.style.opacity =
        0.75 * (1 - clamp(progress / 0.05, 0, 1));

      // Reveal the overlay content.
      if (!landed && progress > 0.93) {
        landed = true;
        setArrived(true);
      } else if (landed && progress < 0.88) {
        landed = false;
        setArrived(false);
      }

      // Stop the animation loop when no update is required.
      if (progress === target) {
        running = false;
        return;
      }

      animationFrame = requestAnimationFrame(tick);
    }

    window.addEventListener("scroll", wake, {
      passive: true,
    });

    window.addEventListener("resize", wake);

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        wake();
      }
    );

    observer.observe(host);

    // Clean up when the component unmounts.
    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [text, slot, length, weight]);

  const renderDot = (copy) => (
    <span
      ref={copy === 0 ? dotRef : undefined}
      className="iris-scroll__dot"
      aria-hidden="true"
    />
  );

  const renderLine = (copy) => (
    <p
      ref={(element) => {
        linesRef.current[copy] = element;
      }}
      aria-hidden={copy === 1 ? true : undefined}
      className={`iris-scroll__line ${
        copy === 1 ? "iris-scroll__line--white" : ""
      }`}
    >
      <span className="iris-scroll__text">
        {words.map((word, index) => (
          <span key={index}>
            {index === slot && (
              <>
                {renderDot(copy)}
                {" "}
              </>
            )}

            <span className="iris-scroll__word-mask">
              <span
                className="iris-scroll__word"
                style={{
                  animationDelay: `${0.15 + index * 0.06}s`,
                }}
              >
                {word}
              </span>
            </span>

            {index < words.length - 1 ? " " : null}
          </span>
        ))}

        {slot >= words.length && (
          <>
            {" "}
            {renderDot(copy)}
          </>
        )}
      </span>
    </p>
  );

  return (
    <section
      ref={hostRef}
      className={`iris-scroll ${className}`}
      style={{
        "--iris-length": `${(length + 1) * 100}svh`,
        "--iris-ground": ground,
        "--iris-ink": ink,
        "--iris-weight": weight,
      }}
    >
      <div
        ref={frameRef}
        className="iris-scroll__frame"
      >
        {/* Original text */}
        {renderLine(0)}

        {/* Expanding image */}
        <div
          ref={layerRef}
          className="iris-scroll__layer"
        >
          <img
            ref={photoRef}
            src={image.src}
            alt={image.alt || ""}
            className="iris-scroll__image"
          />

          {/* White text inside the image */}
          {renderLine(1)}
        </div>

        {/* Scroll indicator */}
        <p
          ref={hintRef}
          className="iris-scroll__hint"
          aria-hidden="true"
        >
          {scrollHint}
        </p>

        {/* Final overlay content */}
        <div
          className="iris-scroll__outro"
          data-arrived={arrived}
          aria-hidden={!arrived}
          inert={!arrived ? true : undefined}
        >
          {children}
        </div>
      </div>
    </section>
  );
};

export default IrisScroll;
