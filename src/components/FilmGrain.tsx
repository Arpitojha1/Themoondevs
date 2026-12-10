export function FilmGrain() {
  return (
    <svg
      className="film-grain"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="lunar-film-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="3"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#lunar-film-grain)" />
    </svg>
  );
}
