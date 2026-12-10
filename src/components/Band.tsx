export function Band() {
  return (
    <div className="w-full overflow-x-clip py-6 sm:py-9 bg-canvas">
      <div className="relative w-[108%] -ml-[4%] -rotate-[2.2deg] bg-lime text-ink py-3.5 sm:py-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 texture-grain opacity-35"
        />
        <p className="relative text-center font-black uppercase text-base sm:text-xl tracking-[-0.02em]">
          New single, out now
        </p>
      </div>
    </div>
  );
}
