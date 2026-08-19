import React from 'react';
import { ShieldCheck, Send } from 'lucide-react';
import { TELEGRAM_BOT_URL, TELEGRAM_BOT_HANDLE } from '../data';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 bg-[#0A0C10] py-10 pb-24 sm:pb-14 text-center text-xs text-white/40">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center gap-2">
          <a
            href={TELEGRAM_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-white hover:text-[#BBFF00] transition-colors"
          >
            <Send className="h-3.5 w-3.5 text-[#BBFF00] fill-current" />
            <span>{TELEGRAM_BOT_HANDLE}</span>
          </a>

          <p className="text-white/40 text-xs">
            US Partner Network — часть экосистемы доставки оригинальных товаров из США.
          </p>

          <div className="mt-1 text-[11px] text-white/30">
            Оригинальные товары со StockX и iHerb с прямой доставкой покупателям.
          </div>
        </div>
      </div>
    </footer>
  );
};
