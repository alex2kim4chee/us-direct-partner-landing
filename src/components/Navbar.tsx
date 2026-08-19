import React from 'react';
import { Send, ShieldCheck } from 'lucide-react';
import { TELEGRAM_BOT_URL, TELEGRAM_BOT_HANDLE } from '../data';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0A0C10]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#BBFF00]/10 border border-[#BBFF00]/20 text-[#BBFF00] font-display font-extrabold text-sm tracking-tight shadow-sm shadow-[#BBFF00]/5">
            US
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold tracking-tight text-white text-sm sm:text-base">
                US PARTNER <span className="text-white/40 font-normal">NETWORK</span>
              </span>
            </div>
            <span className="text-[11px] text-white/40 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#BBFF00] animate-pulse"></span>
              {TELEGRAM_BOT_HANDLE}
            </span>
          </div>
        </div>

        <a
          id="nav-cta-btn"
          href={TELEGRAM_BOT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#BBFF00] px-4 py-2 text-xs sm:text-sm font-bold text-black transition-all hover:bg-[#a3dd00] active:scale-95 shadow-sm shadow-[#BBFF00]/20 whitespace-nowrap"
        >
          <Send className="h-3.5 w-3.5 fill-current" />
          <span>Вход в бота</span>
        </a>
      </div>
    </header>
  );
};
