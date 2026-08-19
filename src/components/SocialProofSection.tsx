import React from 'react';
import { MessageSquareQuote, Store, Layers, WalletCards, Info } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export const SocialProofSection: React.FC = () => {
  return (
    <section id="social-proof" className="py-12 border-t border-white/5 bg-[#0A0C10]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center sm:text-left mb-6 sm:mb-8">
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#BBFF00] font-bold mb-1">
            Опыт участников
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Партнёры уже зарабатывают
          </h2>
          <p className="mt-1 text-sm text-white/50">
            Как авторы каналов и активные пользователи рекомендуют товары своим подписчикам
          </p>
        </div>

        {/* Real architectural stats strip */}
        <div className="grid grid-cols-3 gap-2.5 rounded-3xl border border-white/5 bg-[#0F1116] p-4 mb-6 text-center">
          <div className="flex flex-col items-center justify-center">
            <Store className="h-4 w-4 sm:h-5 sm:w-5 text-[#BBFF00] mb-1" />
            <div className="font-display text-sm sm:text-base font-extrabold text-white">2 магазина</div>
            <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider mt-0.5">StockX и iHerb</div>
          </div>
          <div className="flex flex-col items-center justify-center border-x border-white/5">
            <Layers className="h-4 w-4 sm:h-5 sm:w-5 text-[#BBFF00] mb-1" />
            <div className="font-display text-sm sm:text-base font-extrabold text-white">2 уровня</div>
            <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider mt-0.5">Сеть L1 / L2</div>
          </div>
          <div className="flex flex-col items-center justify-center">
            <WalletCards className="h-4 w-4 sm:h-5 sm:w-5 text-[#BBFF00] mb-1" />
            <div className="font-display text-sm sm:text-base font-extrabold text-white">30 дней</div>
            <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider mt-0.5">Холд до вывода</div>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-white/5 bg-[#16181D] p-5"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-xl font-display font-bold text-xs bg-white/5 text-white border border-white/5"
                    >
                      {item.name[0]}
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-white">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-white/40">
                        {item.handle}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="inline-block rounded-lg bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-[#BBFF00] uppercase tracking-wider mb-3 border border-white/5">
                  {item.role}
                </div>

                <p className="text-xs text-white/70 leading-relaxed italic">
                  «{item.quote}»
                </p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between text-[11px] text-white/40">
                <span>Статус:</span>
                <span className="font-bold text-[#BBFF00]">{item.metric}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Notice to owner regarding placeholder testimonials */}
        <div className="mt-4 flex items-center gap-1.5 rounded-2xl bg-white/[0.02] p-3 text-[11px] text-white/40 border border-white/5">
          <Info className="h-3.5 w-3.5 shrink-0 text-white/40" />
          <span>
            Примеры отзывов и сценариев использования размещены для демонстрации формата интеграции.
          </span>
        </div>
      </div>
    </section>
  );
};
