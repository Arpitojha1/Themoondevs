interface PlatformLink {
  name: string;
  action: string;
  href: string;
  hoverAccentClass: string;
  pillClass: string;
}

// Replace these placeholder URLs with live release links.
const STREAMING_LINKS: readonly PlatformLink[] = [
  {
    name: 'Spotify',
    action: 'Stream',
    href: 'https://open.spotify.com/track/lunar-drift-placeholder',
    hoverAccentClass: 'hover:text-[#0f9d58] focus-visible:text-[#0f9d58]',
    pillClass: 'group-hover:bg-[#dcfce7] group-hover:text-[#0f7a45] group-focus-visible:bg-[#dcfce7] group-focus-visible:text-[#0f7a45]',
  },
  {
    name: 'Apple Music',
    action: 'Stream',
    href: 'https://music.apple.com/album/lunar-drift-placeholder',
    hoverAccentClass: 'hover:text-[#e11d74] focus-visible:text-[#e11d74]',
    pillClass: 'group-hover:bg-[#ffe4f0] group-hover:text-[#be185d] group-focus-visible:bg-[#ffe4f0] group-focus-visible:text-[#be185d]',
  },
  {
    name: 'YouTube Music',
    action: 'Watch',
    href: 'https://music.youtube.com/watch?v=lunar-drift-placeholder',
    hoverAccentClass: 'hover:text-[#ea580c] focus-visible:text-[#ea580c]',
    pillClass: 'group-hover:bg-[#ffedd5] group-hover:text-[#c2410c] group-focus-visible:bg-[#ffedd5] group-focus-visible:text-[#c2410c]',
  },
  {
    name: 'SoundCloud',
    action: 'Stream',
    href: 'https://soundcloud.com/themoondevs/lunar-drift-placeholder',
    hoverAccentClass: 'hover:text-[#7c3aed] focus-visible:text-[#7c3aed]',
    pillClass: 'group-hover:bg-[#ede9fe] group-hover:text-[#6d28d9] group-focus-visible:bg-[#ede9fe] group-focus-visible:text-[#6d28d9]',
  },
] as const;

export function Links() {
  return (
    <section id="platforms" className="bg-canvas text-ink py-16 sm:py-24 scroll-mt-6">
      <div className="page-shell">
        <h2 className="headline-display text-[clamp(2.5rem,8vw,5.25rem)] text-ink mb-8 sm:mb-10">
          Hear it everywhere
        </h2>

        <ul className="border-b border-soft-line overflow-x-clip">
          {STREAMING_LINKS.map((platform) => (
            <li key={platform.name} className="border-t border-soft-line">
              <a
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block py-5 sm:py-6 min-h-[60px] text-ink transition-colors duration-200 ${platform.hoverAccentClass}`}
              >
                <span className="flex items-center justify-between gap-4 pr-4 transition-transform duration-200 ease-out group-hover:translate-x-4 group-focus-visible:translate-x-4">
                  <span className="font-black text-[clamp(1.7rem,6vw,3.4rem)] leading-[1.05] tracking-[-0.04em]">
                    {platform.name}
                  </span>
                  <span
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold text-mute bg-soft transition-colors duration-200 shrink-0 ${platform.pillClass}`}
                  >
                    {platform.action}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
