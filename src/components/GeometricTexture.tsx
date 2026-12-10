import { useId } from 'react';

export type GeometricVariant =
  | 'hero-light'
  | 'dark-orbit'
  | 'cover-etch'
  | 'player-deck'
  | 'stack-sound'
  | 'stack-memory'
  | 'stack-static'
  | 'credits-dark'
  | 'credits-light'
  | 'statement-blueprint'
  | 'footer-eclipse';

interface GeometricTextureProps {
  variant: GeometricVariant;
  className?: string;
}

/**
 * Architectural geometric textures built with SVG Boolean-subtracted circles
 * (lunar crescent masks, carved discs, concentric rings, and precision lines).
 */
export function GeometricTexture({ variant, className = '' }: GeometricTextureProps) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'hero-light') {
    const m1 = `hl1-${uid}`;
    const m2 = `hl2-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 760"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={m1}>
            <rect width="1200" height="760" fill="white" />
            <circle cx="152" cy="182" r="96" fill="black" />
          </mask>
          <mask id={m2}>
            <rect width="1200" height="760" fill="white" />
            <circle cx="1055" cy="560" r="118" fill="black" />
          </mask>
        </defs>
        {/* Top-left subtracted crescent disc + hairline square */}
        <circle cx="110" cy="210" r="116" fill="#0d0d0d" fillOpacity="0.045" mask={`url(#${m1})`} />
        <rect x="44" y="96" width="150" height="150" fill="none" stroke="#0d0d0d" strokeOpacity="0.07" strokeWidth="1" />
        <circle cx="110" cy="210" r="154" fill="none" stroke="#0d0d0d" strokeOpacity="0.06" strokeWidth="1" strokeDasharray="4 6" />

        {/* Bottom-right subtracted lunar ring + geometric cross */}
        <circle cx="1100" cy="595" r="144" fill="#b36bff" fillOpacity="0.08" mask={`url(#${m2})`} />
        <circle cx="1100" cy="595" r="184" fill="none" stroke="#0d0d0d" strokeOpacity="0.065" strokeWidth="1" />
        <line x1="940" y1="595" x2="1180" y2="595" stroke="#0d0d0d" strokeOpacity="0.06" strokeWidth="1" />
        <line x1="1100" y1="435" x2="1100" y2="740" stroke="#0d0d0d" strokeOpacity="0.06" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'dark-orbit') {
    const m1 = `do1-${uid}`;
    const m2 = `do2-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 760"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={m1}>
            <rect width="1200" height="760" fill="white" />
            <circle cx="1010" cy="175" r="156" fill="black" />
          </mask>
          <mask id={m2}>
            <rect width="1200" height="760" fill="white" />
            <circle cx="1085" cy="645" r="82" fill="black" />
          </mask>
        </defs>
        {/* Top-right large subtracted lunar disc */}
        <circle cx="955" cy="215" r="188" fill="#f1f0ec" fillOpacity="0.06" mask={`url(#${m1})`} />
        <circle cx="955" cy="215" r="245" fill="none" stroke="#f1f0ec" strokeOpacity="0.08" strokeWidth="1" />
        <circle cx="955" cy="215" r="305" fill="none" stroke="#d6ff3d" strokeOpacity="0.11" strokeWidth="1" strokeDasharray="3 8" />

        {/* Architectural geometric frame + bottom-right subtracted disc */}
        <rect x="690" y="70" width="430" height="620" fill="none" stroke="#f1f0ec" strokeOpacity="0.05" strokeWidth="1" />
        <circle cx="1045" cy="675" r="102" fill="#4dd7ff" fillOpacity="0.08" mask={`url(#${m2})`} />
        <line x1="0" y1="610" x2="1200" y2="610" stroke="#f1f0ec" strokeOpacity="0.05" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'cover-etch') {
    const m1 = `ce1-${uid}`;
    const m2 = `ce2-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={m1}>
            <rect width="400" height="400" fill="white" />
            <circle cx="348" cy="58" r="46" fill="black" />
          </mask>
          <mask id={m2}>
            <rect width="400" height="400" fill="white" />
            <circle cx="62" cy="340" r="34" fill="black" />
          </mask>
        </defs>
        {/* Precision geometric rings and subtracted corner shapes */}
        <circle cx="200" cy="200" r="168" fill="none" stroke="#f1f0ec" strokeOpacity="0.14" strokeWidth="1" />
        <circle cx="200" cy="200" r="184" fill="none" stroke="#f1f0ec" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="2 6" />
        <line x1="200" y1="16" x2="200" y2="56" stroke="#f1f0ec" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="200" y1="344" x2="200" y2="384" stroke="#f1f0ec" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="16" y1="200" x2="56" y2="200" stroke="#f1f0ec" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="344" y1="200" x2="384" y2="200" stroke="#f1f0ec" strokeOpacity="0.18" strokeWidth="1" />

        {/* Subtracted mini crescent stamps */}
        <circle cx="326" cy="72" r="52" fill="#f1f0ec" fillOpacity="0.075" mask={`url(#${m1})`} />
        <circle cx="48" cy="352" r="42" fill="#d6ff3d" fillOpacity="0.09" mask={`url(#${m2})`} />
      </svg>
    );
  }

  if (variant === 'player-deck') {
    const m1 = `pd1-${uid}`;
    const m2 = `pd2-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1120 420"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={m1}>
            <rect width="1120" height="420" fill="white" />
            <circle cx="152" cy="168" r="118" fill="black" />
          </mask>
          <mask id={m2}>
            <rect width="1120" height="420" fill="white" />
            <circle cx="1012" cy="68" r="88" fill="black" />
          </mask>
        </defs>
        {/* Left subtracted arc framing behind the spinning vinyl disc */}
        <circle cx="195" cy="210" r="168" fill="#0d0d0d" fillOpacity="0.05" mask={`url(#${m1})`} />
        <circle cx="195" cy="210" r="196" fill="none" stroke="#0d0d0d" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="4 6" />

        {/* Right Bauhaus subtracted crescent + crisp architectural grid lines */}
        <circle cx="1055" cy="96" r="112" fill="#b36bff" fillOpacity="0.12" mask={`url(#${m2})`} />
        <rect x="860" y="24" width="220" height="220" fill="none" stroke="#0d0d0d" strokeOpacity="0.06" strokeWidth="1" />
        <circle cx="970" cy="380" r="90" fill="none" stroke="#0d0d0d" strokeOpacity="0.07" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'stack-sound') {
    const m1 = `ss-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1000 320"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={m1}>
            <rect width="1000" height="320" fill="white" />
            <circle cx="805" cy="115" r="96" fill="black" />
          </mask>
        </defs>
        <circle cx="755" cy="145" r="126" fill="#7c3aed" fillOpacity="0.12" mask={`url(#${m1})`} />
        <circle cx="755" cy="145" r="166" fill="none" stroke="#7c3aed" strokeOpacity="0.18" strokeWidth="1.2" />
        <rect x="460" y="28" width="120" height="120" fill="none" stroke="#7c3aed" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="460" y1="88" x2="960" y2="88" stroke="#7c3aed" strokeOpacity="0.1" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'stack-memory') {
    const m1 = `sm1-${uid}`;
    const m2 = `sm2-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1000 320"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={m1}>
            <rect width="1000" height="320" fill="white" />
            <circle cx="715" cy="145" r="88" fill="black" />
          </mask>
          <mask id={m2}>
            <rect width="1000" height="320" fill="white" />
            <circle cx="845" cy="145" r="70" fill="black" />
          </mask>
        </defs>
        {/* Overlapping twin subtracted eclipse rings */}
        <circle cx="670" cy="160" r="118" fill="#f1f0ec" fillOpacity="0.09" mask={`url(#${m1})`} />
        <circle cx="805" cy="160" r="98" fill="#d6ff3d" fillOpacity="0.13" mask={`url(#${m2})`} />
        <circle cx="735" cy="160" r="154" fill="none" stroke="#f1f0ec" strokeOpacity="0.11" strokeWidth="1" strokeDasharray="3 6" />
        <line x1="500" y1="0" x2="500" y2="320" stroke="#f1f0ec" strokeOpacity="0.07" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'stack-static') {
    const m1 = `st-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1000 320"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={m1}>
            <rect width="1000" height="320" fill="white" />
            <circle cx="840" cy="195" r="92" fill="black" />
          </mask>
        </defs>
        <circle cx="790" cy="165" r="126" fill="#0ea5a4" fillOpacity="0.14" mask={`url(#${m1})`} />
        <polygon points="560,260 660,70 760,260" fill="none" stroke="#0ea5a4" strokeOpacity="0.16" strokeWidth="1.2" />
        <circle cx="790" cy="165" r="168" fill="none" stroke="#0ea5a4" strokeOpacity="0.15" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'credits-dark') {
    const m1 = `cd-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 560 220"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={m1}>
            <rect width="560" height="220" fill="white" />
            <circle cx="485" cy="72" r="70" fill="black" />
          </mask>
        </defs>
        <circle cx="445" cy="95" r="94" fill="#f1f0ec" fillOpacity="0.09" mask={`url(#${m1})`} />
        <circle cx="445" cy="95" r="122" fill="none" stroke="#d6ff3d" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 6" />
        <rect x="330" y="24" width="76" height="76" fill="none" stroke="#f1f0ec" strokeOpacity="0.08" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'credits-light') {
    const m1 = `cl-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 560 220"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={m1}>
            <rect width="560" height="220" fill="white" />
            <circle cx="496" cy="138" r="68" fill="black" />
          </mask>
        </defs>
        <circle cx="456" cy="112" r="92" fill="#7c3aed" fillOpacity="0.13" mask={`url(#${m1})`} />
        <circle cx="456" cy="112" r="124" fill="none" stroke="#7c3aed" strokeOpacity="0.15" strokeWidth="1" />
        <line x1="360" y1="0" x2="360" y2="220" stroke="#7c3aed" strokeOpacity="0.08" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'statement-blueprint') {
    const sb1 = `sb1-${uid}`;
    const sb2 = `sb2-${uid}`;
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1440 1100"
        preserveAspectRatio="xMidYMid slice"
        className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      >
        <defs>
          <mask id={sb1}>
            <rect width="1440" height="1100" fill="white" />
            <circle cx="1310" cy="140" r="195" fill="black" />
          </mask>
          <mask id={sb2}>
            <rect width="1440" height="1100" fill="white" />
            <circle cx="155" cy="965" r="160" fill="black" />
          </mask>
        </defs>
        {/* Upper-right oversized carved lunar arc + drafting frame */}
        <circle cx="1230" cy="205" r="245" fill="#0d0d0d" fillOpacity="0.045" mask={`url(#${sb1})`} />
        <circle cx="1230" cy="205" r="305" fill="none" stroke="#0d0d0d" strokeOpacity="0.08" strokeWidth="1" />
        <circle cx="1230" cy="205" r="360" fill="none" stroke="#0d0d0d" strokeOpacity="0.06" strokeWidth="1" strokeDasharray="3 8" />
        <line x1="880" y1="205" x2="1440" y2="205" stroke="#0d0d0d" strokeOpacity="0.06" strokeWidth="1" />

        {/* Lower-left subtracted crescent + geometric square */}
        <circle cx="95" cy="920" r="205" fill="#0d0d0d" fillOpacity="0.045" mask={`url(#${sb2})`} />
        <rect x="42" y="750" width="210" height="210" fill="none" stroke="#0d0d0d" strokeOpacity="0.075" strokeWidth="1" />
        <circle cx="95" cy="920" r="260" fill="none" stroke="#0d0d0d" strokeOpacity="0.06" strokeWidth="1" />
      </svg>
    );
  }

  // footer-eclipse
  const mf1 = `fe1-${uid}`;
  const mf2 = `fe2-${uid}`;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 460"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <mask id={mf1}>
          <rect width="1440" height="460" fill="white" />
          <circle cx="1230" cy="120" r="142" fill="black" />
        </mask>
        <mask id={mf2}>
          <rect width="1440" height="460" fill="white" />
          <circle cx="195" cy="240" r="104" fill="black" />
        </mask>
      </defs>
      {/* Monumental subtracted circles & crisp geometric grid across the full-bleed obsidian footer */}
      <circle cx="1165" cy="160" r="176" fill="#f1f0ec" fillOpacity="0.06" mask={`url(#${mf1})`} />
      <circle cx="1165" cy="160" r="226" fill="none" stroke="#f1f0ec" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="150" cy="275" r="132" fill="#d6ff3d" fillOpacity="0.07" mask={`url(#${mf2})`} />
      <rect x="640" y="32" width="160" height="160" fill="none" stroke="#f1f0ec" strokeOpacity="0.06" strokeWidth="1" />
      <circle cx="720" cy="112" r="80" fill="none" stroke="#4dd7ff" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 7" />
    </svg>
  );
}
