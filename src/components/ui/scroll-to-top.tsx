'use client';

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();


  useEffect(() => {
    let visible: boolean | undefined;

    const toggleVisibility = () => {
      const next = window.scrollY > 300;
      if (visible === next) return;
      visible = next;
      setIsVisible(next);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  if (pathname?.startsWith('/play')) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-8 right-4 md:right-8 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 border border-white/10 text-white shadow-xl shadow-black/50 transition-[opacity,translate,scale] duration-300 hover:bg-zinc-800 hover:scale-110 active:scale-95 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
      tabIndex={isVisible ? undefined : -1}
      aria-hidden={!isVisible}
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
