import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';

interface WelcomeIntroProps {
  onComplete: () => void;
}

const headlineWords = ['Welcome', 'to', 'my', 'digital', 'lab'];

const ambientDots: Array<{ className: string; style: CSSProperties }> = [
  { className: 'top-[22%] left-[18%] size-1.5 bg-lavender/45', style: { '--dur': '6.5s', '--delay': '0s', '--dx': '18px', '--dy': '-22px', '--p-opacity': '0.45' } as CSSProperties },
  { className: 'top-[30%] right-[20%] size-2 bg-pale/35 blur-[1px]', style: { '--dur': '7.5s', '--delay': '-1.2s', '--dx': '-16px', '--dy': '-18px', '--p-opacity': '0.35' } as CSSProperties },
  { className: 'bottom-[28%] left-[24%] size-1 bg-lavender/55', style: { '--dur': '6s', '--delay': '-2.1s', '--dx': '14px', '--dy': '-16px', '--p-opacity': '0.4' } as CSSProperties },
  { className: 'bottom-[24%] right-[26%] size-1.5 bg-purple/50 blur-[0.5px]', style: { '--dur': '7s', '--delay': '-0.8s', '--dx': '-12px', '--dy': '-20px', '--p-opacity': '0.38' } as CSSProperties },
  { className: 'top-[54%] left-[12%] size-1 bg-pale/40', style: { '--dur': '8s', '--delay': '-3s', '--dx': '16px', '--dy': '-14px', '--p-opacity': '0.3' } as CSSProperties },
  { className: 'top-[48%] right-[13%] size-1.5 bg-lavender/40', style: { '--dur': '7.2s', '--delay': '-1.7s', '--dx': '-18px', '--dy': '-15px', '--p-opacity': '0.34' } as CSSProperties },
];

export default function WelcomeIntro({ onComplete }: WelcomeIntroProps) {
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);
  const exitingRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  const finishNow = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.documentElement.classList.remove('intro-active');
    onComplete();
  }, [onComplete]);

  const startExit = useCallback((fast = false) => {
    if (completedRef.current) return;
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (fast) {
      if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);
      finishNow();
      return;
    }
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    // Remove scroll lock & trigger Hero entrance just as overlay begins dissolving
    document.documentElement.classList.remove('intro-active');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    doneTimerRef.current = window.setTimeout(finishNow, reduced ? 360 : 900);
  }, [finishNow]);

  useEffect(() => {
    document.documentElement.classList.add('intro-active');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Schedule transition into main portfolio
    exitTimerRef.current = window.setTimeout(() => startExit(false), reduced ? 1150 : 3400);

    // Hard safety net so the intro can never remain stuck on screen
    const safetyTimer = window.setTimeout(finishNow, 6500);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') startExit(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.classList.remove('intro-active');
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);
      window.clearTimeout(safetyTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finishNow, startExit]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-intro-title"
      aria-describedby="welcome-intro-subtitle"
      className={`welcome-intro fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-plum px-6 ${
        exiting ? 'is-exiting' : ''
      }`}
    >
      {/* Subtle layered Midnight Plum + Lavender gradient atmosphere */}
      <div aria-hidden="true" className="welcome-backdrop pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="welcome-orb pointer-events-none absolute size-[34rem] rounded-full sm:size-[48rem]" />
      <div aria-hidden="true" className="welcome-sweep-bg pointer-events-none absolute inset-0" />

      {/* Delicate floating lavender micro-particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {ambientDots.map((dot, idx) => (
          <span key={idx} className={`ambient-particle welcome-particle absolute rounded-full ${dot.className}`} style={dot.style} />
        ))}
      </div>

      {/* Centered typography */}
      <div className="welcome-content relative z-10 flex max-w-4xl flex-col items-center text-center">
        <div aria-hidden="true" className="welcome-top-line mb-7 h-px w-20 rounded-full" />

        <h1
          id="welcome-intro-title"
          className="welcome-title text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          {headlineWords.map((word, idx) => (
            <span
              key={word}
              className={`welcome-word inline-block ${idx >= 3 ? 'welcome-accent-word' : ''}`}
              style={{ '--word-delay': `${440 + idx * 120}ms` } as CSSProperties}
            >
              {word}
              {idx < headlineWords.length - 1 ? '\u00A0' : ''}
            </span>
          ))}
        </h1>

        <p
          id="welcome-intro-subtitle"
          className="welcome-subtitle mt-5 max-w-xl text-base font-medium tracking-wide text-muted sm:text-lg"
        >
          Where concepts become functional software
        </p>

        <div aria-hidden="true" className="welcome-progress mt-8 h-[1.5px] w-36 overflow-hidden rounded-full bg-charcoal/80 sm:w-44">
          <div className="welcome-progress-bar h-full w-full origin-left rounded-full bg-gradient-to-r from-purple via-lavender to-pale" />
        </div>
      </div>

      {/* Discreet Skip Intro control */}
      <button
        type="button"
        onClick={() => startExit(true)}
        className="welcome-skip absolute right-5 bottom-5 z-20 rounded-full border border-line/80 bg-charcoal/60 px-4 py-2 text-xs font-semibold tracking-wider text-muted backdrop-blur-sm transition duration-200 ease-out hover:border-lavender/70 hover:bg-lavender/10 hover:text-pale focus-visible:border-lavender focus-visible:text-pale sm:right-8 sm:bottom-8"
      >
        Skip Intro
      </button>
    </div>
  );
}
