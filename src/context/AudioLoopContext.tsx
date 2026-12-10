import { createContext, useContext, type ReactNode } from 'react';
import { useAudioLoop, type UseAudioLoopResult } from '../hooks/useAudioLoop';

const AudioLoopContext = createContext<UseAudioLoopResult | null>(null);

export function AudioLoopProvider({ children }: { children: ReactNode }) {
  const audioLoop = useAudioLoop();
  return <AudioLoopContext.Provider value={audioLoop}>{children}</AudioLoopContext.Provider>;
}

export function useSharedAudioLoop(): UseAudioLoopResult {
  const ctx = useContext(AudioLoopContext);
  if (!ctx) {
    throw new Error('useSharedAudioLoop must be used inside AudioLoopProvider');
  }
  return ctx;
}
