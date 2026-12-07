import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';

const FONT_SCALE_KEY = 'ihm-font';
const CONTRAST_KEY = 'ihm-contrast';
const REDUCED_MOTION_KEY = 'ihm-reduced-motion';

export const SCALE_OPTIONS = [100, 125, 150, 200] as const;
export type FontScale = (typeof SCALE_OPTIONS)[number];

interface AccessibilityContextValue {
  scale: FontScale;
  contrast: boolean;
  reducedMotion: boolean;
  announcement: string;
  hasCustomPrefs: boolean;
  setScale: (scale: FontScale) => void;
  setContrast: (contrast: boolean) => void;
  setReducedMotion: (reducedMotion: boolean) => void;
  resetPreferences: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

function readStoredScale(): FontScale {
  try {
    const raw = Number(localStorage.getItem(FONT_SCALE_KEY));
    if (SCALE_OPTIONS.includes(raw as FontScale)) {
      return raw as FontScale;
    }
  } catch {
    // Ignore storage access errors
  }
  return 100;
}

function readStoredBoolean(key: string, fallback = false): boolean {
  try {
    const raw = localStorage.getItem(key);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
  } catch {
    // Ignore storage access errors
  }
  return fallback;
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [scale, setScaleState] = useState<FontScale>(readStoredScale);
  const [contrast, setContrastState] = useState<boolean>(() =>
    readStoredBoolean(CONTRAST_KEY, false)
  );
  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    const systemPrefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return readStoredBoolean(REDUCED_MOTION_KEY, systemPrefersReduced);
  });
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${scale}%`;
    root.dataset.fontScale = String(scale);
    root.dataset.contrast = String(contrast);
    root.dataset.reducedMotion = String(reducedMotion);

    try {
      localStorage.setItem(FONT_SCALE_KEY, String(scale));
      localStorage.setItem(CONTRAST_KEY, String(contrast));
      localStorage.setItem(REDUCED_MOTION_KEY, String(reducedMotion));
    } catch {
      // Ignore storage access errors
    }
  }, [scale, contrast, reducedMotion]);

  const setScale = useCallback((nextScale: FontScale) => {
    setScaleState(nextScale);
    setAnnouncement(`Tamaño de texto ajustado al ${nextScale} por ciento.`);
  }, []);

  const setContrast = useCallback((checked: boolean) => {
    setContrastState(checked);
    setAnnouncement(
      checked
        ? 'Modo de alto contraste activado.'
        : 'Modo de alto contraste desactivado.'
    );
  }, []);

  const setReducedMotion = useCallback((checked: boolean) => {
    setReducedMotionState(checked);
    setAnnouncement(
      checked
        ? 'Animaciones decorativas reducidas.'
        : 'Animaciones estándar activadas.'
    );
  }, []);

  const resetPreferences = useCallback(() => {
    setScaleState(100);
    setContrastState(false);
    setReducedMotionState(false);
    setAnnouncement(
      'Preferencias de accesibilidad restauradas a los valores predeterminados.'
    );
  }, []);

  const hasCustomPrefs = scale !== 100 || contrast || reducedMotion;

  const value = useMemo(
    () => ({
      scale,
      contrast,
      reducedMotion,
      announcement,
      hasCustomPrefs,
      setScale,
      setContrast,
      setReducedMotion,
      resetPreferences,
    }),
    [
      scale,
      contrast,
      reducedMotion,
      announcement,
      hasCustomPrefs,
      setScale,
      setContrast,
      setReducedMotion,
      resetPreferences,
    ]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used inside AccessibilityProvider');
  }
  return ctx;
}
