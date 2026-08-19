import React from 'react';
import { Send, ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { TELEGRAM_BOT_URL, TELEGRAM_BOT_HANDLE } from '../data';

export const FinalCtaSection: React.FC = () => {
  return (
    <section id="final-cta" className="relative overflow-hidden py-14 sm:py-20 border-t border-white/5 bg-[#0A0C10]">
      {/* Background glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#BBFF00]/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BBFF00]/20 bg-[#BBFF00]/5 px-3.5 py-1 text-xs font-semibold text-[#BBFF00] mb-4">
          <Zap className="h-3.5 w-3.5 text-[#BBFF00] fill-[#BBFF00]" />
          <span>Быстрый старт за 10 секунд</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Начни зарабатывать сегодня
        </h2>

        <p className="mt-3 text-sm sm:text-base text-white/60 max-w-xl mx-auto leading-relaxed">
          Промокод, ссылка и первая продажа — всё может случиться уже сегодня. Открой бота и забери свой код прямо сейчас.
        </p>

        {/* CTA Button */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            id="final-cta-btn"
            href={TELEGRAM_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-[#BBFF00] px-6 py-4 text-center font-display text-base sm:text-lg font-bold text-black shadow-lg shadow-[#BBFF00]/20 transition-all hover:bg-[#a3dd00] active:scale-[0.98]"
          >
            <Send className="h-5 w-5 fill-current transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span>Стать партнёром бесплатно →</span>
          </a>

          {/* Micro assurances */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] uppercase tracking-wider text-white/40 font-medium">
            <span className="flex items-center gap-1 text-[#BBFF00] font-bold">
              <CheckCircle2 className="h-3.5 w-3.5" /> $0 взносов
            </span>
            <span>•</span>
            <span>Без покупок</span>
            <span>•</span>
            <span className="text-white/70">{TELEGRAM_BOT_HANDLE}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
