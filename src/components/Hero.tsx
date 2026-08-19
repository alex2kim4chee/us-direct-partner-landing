import React from 'react';
import { Send, ArrowRight, Zap, CheckCircle2, ShoppingBag, Sparkles, Footprints, HeartPulse } from 'lucide-react';
import { TELEGRAM_BOT_URL } from '../data';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-6 pb-10 sm:pt-10 sm:pb-16 bg-[#0A0C10]">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#BBFF00]/10 blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-[-10%] h-60 w-60 rounded-full bg-[#BBFF00]/5 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        {/* Trust pill above headline */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BBFF00]/20 bg-[#BBFF00]/5 px-3.5 py-1 text-xs font-semibold text-[#BBFF00] mb-4">
          <Zap className="h-3.5 w-3.5 text-[#BBFF00] fill-[#BBFF00]" />
          <span>Официальная партнёрская программа в Telegram</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl leading-[1.12]">
          Зарабатывай на трендовых товарах из США
        </h1>

        {/* Subheadline */}
        <p className="mt-3.5 text-base sm:text-lg text-white/60 leading-relaxed max-w-2xl">
          Кроссовки со <span className="font-semibold text-white">StockX</span> и товары для здоровья с{' '}
          <span className="font-semibold text-white">iHerb</span>. Без вложений, без склада, без продаж вручную — всё через Telegram.
        </p>

        {/* Action Block - CTA Button + Microcopy */}
        <div className="mt-6 flex flex-col items-start gap-2.5 sm:mt-8">
          <a
            id="hero-main-cta"
            href={TELEGRAM_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex w-full items-center justify-center gap-2 rounded-2xl bg-[#BBFF00] px-6 py-4 text-center font-display text-base sm:text-lg font-bold text-black shadow-lg shadow-[#BBFF00]/15 transition-all hover:bg-[#a3dd00] hover:shadow-[#BBFF00]/25 active:scale-[0.98] sm:w-auto sm:min-w-[320px]"
          >
            <Send className="h-5 w-5 fill-current transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span>Стать партнёром бесплатно →</span>
          </a>

          {/* Micro-copy directly under button */}
          <div className="flex w-full flex-wrap items-center justify-center sm:justify-start gap-3 text-[11px] text-white/40 uppercase tracking-wider font-medium pt-1">
            <span className="flex items-center gap-1 text-[#BBFF00] font-bold">
              <CheckCircle2 className="h-3.5 w-3.5" /> Бесплатно
            </span>
            <span>•</span>
            <span>Без обязательной покупки</span>
            <span>•</span>
            <span className="text-white/70">Промокод за 1 клик</span>
          </div>
        </div>

        {/* Product Visual Cards Preview on Mobile & Desktop */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          {/* Card 1: StockX */}
          <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#16181D] p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#BBFF00]/10 text-[#BBFF00] border border-[#BBFF00]/20">
                  <Footprints className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#BBFF00] uppercase tracking-widest">Магазин #1</span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white">StockX: Кроссовки и стритвир</h3>
                </div>
              </div>
              <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium text-white/60 border border-white/5">
                100% оригинал
              </span>
            </div>

            <p className="mt-3 text-xs text-white/60 leading-relaxed">
              Nike, Jordan, Yeezy, New Balance, Supreme — доставка редких и трендовых пар напрямую покупателям.
            </p>

            <div className="mt-3.5 flex items-center gap-2 text-[11px] text-white/80 bg-[#0F1116] rounded-xl px-3 py-2 border border-white/5">
              <span className="text-[#BBFF00] font-bold">Скидка клиенту: 5%</span>
              <span className="text-white/20">|</span>
              <span className="text-white/60">Твой доход: % с прибыли</span>
            </div>
          </div>

          {/* Card 2: iHerb */}
          <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#16181D] p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#BBFF00]/10 text-[#BBFF00] border border-[#BBFF00]/20">
                  <HeartPulse className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#BBFF00] uppercase tracking-widest">Магазин #2</span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white">iHerb: Витамины и здоровье</h3>
                </div>
              </div>
              <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium text-white/60 border border-white/5">
                Регулярный спрос
              </span>
            </div>

            <p className="mt-3 text-xs text-white/60 leading-relaxed">
              California Gold Nutrition, Solgar, Now Foods, уходовая косметика — то, что покупают снова и снова.
            </p>

            <div className="mt-3.5 flex items-center gap-2 text-[11px] text-white/80 bg-[#0F1116] rounded-xl px-3 py-2 border border-white/5">
              <span className="text-[#BBFF00] font-bold">Повторные заказы</span>
              <span className="text-white/20">|</span>
              <span className="text-white/60">Постоянная база</span>
            </div>
          </div>
        </div>

        {/* Fast Value Bar */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-white/5 bg-[#0F1116] p-3 text-center sm:p-4">
          <div>
            <div className="font-display text-sm sm:text-base font-extrabold text-white">0 ₽</div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider mt-0.5">Без вложений</div>
          </div>
          <div className="border-x border-white/5">
            <div className="font-display text-sm sm:text-base font-extrabold text-[#BBFF00]">10 сек</div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider mt-0.5">Код в боте</div>
          </div>
          <div>
            <div className="font-display text-sm sm:text-base font-extrabold text-white">2 уровня</div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider mt-0.5">Прозрачная сеть</div>
          </div>
        </div>
      </div>
    </section>
  );
};
