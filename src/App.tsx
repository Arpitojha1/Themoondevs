import { Band } from './components/Band';
import { Credits } from './components/Credits';
import { FilmGrain } from './components/FilmGrain';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Links } from './components/Links';
import { Player } from './components/Player';
import { Statement } from './components/Statement';
import { VideoShowcase } from './components/VideoShowcase';
import { AudioLoopProvider } from './context/AudioLoopContext';
import { useSmoothScroll } from './hooks/useSmoothScroll';

export default function App() {
  useSmoothScroll();

  return (
    <AudioLoopProvider>
      <div className="min-h-dvh bg-canvas text-ink">
        <FilmGrain />
        <main>
          <Hero />
          <Band />
          <VideoShowcase />
          <Statement />
          <Player />
          <Credits />
          <Links />
        </main>
        <Footer />
      </div>
    </AudioLoopProvider>
  );
}
