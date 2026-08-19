import React, { useState, useEffect } from 'react';
import { Send, ArrowRight } from 'lucide-react';
import { TELEGRAM_BOT_URL } from '../data';

export const StickyCta: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling past ~240px
      if (window.scrollY > 240) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Быстрый переход в бота"
      className="fixed bottom-0 left-0 right-0 z-50 p-3 sm:p-4 bg-[#0A0C10]/95 border-t border-white/10 backdrop-blur-lg transition-all duration-300"
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
        <div className="hidden sm:flex flex-col text-left">
          <div className="font-display font-bold text-sm text-white">
            Старт без вложений в 1 клик
          </div>
          <div className="text-xs text-white/40">
            Промокод готов сразу в Telegram-боте
          </div>
        </div>

        <a
          id="sticky-mobile-cta"
          href={TELEGRAM_BOT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#BBFF00] px-5 py-3.5 text-center font-display text-sm sm:text-base font-bold text-black shadow-lg shadow-[#BBFF00]/20 transition-all hover:bg-[#a3dd00] active:scale-95 whitespace-nowrap"
        >
          <Send className="h-4 w-4 fill-current" />
          <span>Стать партнёром бесплатно →</span>
        </a>
      </div>
    </aside>
  );
};
