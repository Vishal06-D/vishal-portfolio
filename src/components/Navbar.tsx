import { useEffect, useState, type CSSProperties } from 'react';
import { navItems } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import DownloadCv from './DownloadCv';

const ids = navItems.map((item) => item.toLowerCase());

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      setScrolled(window.scrollY > 16);
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const desktopLinks = navItems.map((item) => {
    const id = item.toLowerCase();
    const isActive = active === id;
    return (
      <li key={id}>
        <a
          href={`#${id}`}
          onClick={() => setOpen(false)}
          aria-current={isActive ? 'location' : undefined}
          className={`relative block rounded-full px-3 py-2 text-sm font-semibold transition duration-200 ease-out ${
            isActive ? 'bg-lavender/15 text-lavender' : 'text-muted hover:text-pale'
          }`}
        >
          <span className={`link-underline ${isActive ? 'is-active' : ''}`}>{item}</span>
        </a>
      </li>
    );
  });

  const mobileLinks = navItems.map((item, idx) => {
    const id = item.toLowerCase();
    const isActive = active === id;
    return (
      <li
        key={id}
        className="mobile-drawer-item"
        style={{ '--delay': `${40 + idx * 35}ms` } as CSSProperties}
      >
        <a
          href={`#${id}`}
          onClick={() => setOpen(false)}
          aria-current={isActive ? 'location' : undefined}
          className={`block rounded-full px-3 py-2.5 text-sm font-semibold transition duration-200 ease-out ${
            isActive ? 'bg-lavender/15 text-lavender' : 'text-muted hover:bg-lavender/5 hover:text-pale'
          }`}
        >
          {item}
        </a>
      </li>
    );
  });

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition duration-300 ease-out ${
        scrolled
          ? 'border-line bg-plum/95 shadow-[0_10px_32px_-16px_rgb(10_7_16/0.95)]'
          : 'border-line/60 bg-plum/80'
      }`}
    >
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="text-lg font-extrabold tracking-widest transition duration-200 ease-out hover:text-pale"
        >
          VISHAL<span className="text-lavender">.</span>
        </a>
        <ul className="hidden items-center gap-0.5 lg:flex">{desktopLinks}</ul>
        <div className="flex items-center gap-2">
          <DownloadCv className="btn btn-primary hidden sm:inline-flex" />
          <button
            type="button"
            className="hamburger icon-box hover:border-lavender hover:bg-lavender/20 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span aria-hidden="true" className="flex flex-col items-center justify-center gap-[4px]">
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </span>
          </button>
        </div>
      </nav>
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`mobile-drawer border-line bg-plum/98 lg:hidden ${open ? 'is-open border-t' : 'border-t-0'}`}
      >
        <div>
          <div className="wrap max-h-[calc(100dvh-4rem)] overflow-y-auto py-3">
            <ul className="space-y-0.5">{mobileLinks}</ul>
            <div
              className="mobile-drawer-item mt-3 sm:hidden"
              style={{ '--delay': `${40 + navItems.length * 35}ms` } as CSSProperties}
            >
              <DownloadCv className="btn btn-primary w-full" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
