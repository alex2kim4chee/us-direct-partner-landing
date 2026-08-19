import React from 'react';
import { Footprints, HeartPulse, Check, Sparkles } from 'lucide-react';

export const ProductsSection: React.FC = () => {
  return (
    <section id="products" className="py-12 border-t border-white/5 bg-[#0A0C10]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center sm:text-left mb-6 sm:mb-8">
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#BBFF00] font-bold mb-1">
            Каталог и категории
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Товары, которые легко рекомендовать
          </h2>
          <p className="mt-1 text-sm text-white/50">
            Реальные, желанные и узнаваемые бренды без сомнительных ноунейм продуктов
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Card 1: Sneakers & Streetwear */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/5 bg-[#16181D] p-6 transition-all hover:border-white/10">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BBFF00]/10 text-[#BBFF00] border border-[#BBFF00]/20">
                  <Footprints className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold text-[#BBFF00] border border-white/5">
                  StockX
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-2">
                Кроссовки и стрит-одежда
              </h3>

              <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-4">
                Актуальные модели со StockX — то, что уже ищет твоя аудитория.
              </p>

              <div className="space-y-2 border-t border-white/5 pt-4 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <span className="text-[#BBFF00] font-bold">✓</span>
                  <span>Лимитированные релизы Nike, Jordan, Yeezy, New Balance</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#BBFF00] font-bold">✓</span>
                  <span>Проверка на подлинность перед отправкой покупателю</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#BBFF00] font-bold">✓</span>
                  <span>Высокий средний чек ($150 – $400)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: iHerb */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/5 bg-[#16181D] p-6 transition-all hover:border-white/10">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BBFF00]/10 text-[#BBFF00] border border-[#BBFF00]/20">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold text-[#BBFF00] border border-white/5">
                  iHerb Wellness
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-2">
                iHerb: витамины и здоровье
              </h3>

              <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-4">
                Добавки, витамины и уход — товары, которые покупают снова и снова.
              </p>

              <div className="space-y-2 border-t border-white/5 pt-4 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <span className="text-[#BBFF00] font-bold">✓</span>
                  <span>Оригинальные витамины, омега-3, коллаген, минералы</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#BBFF00] font-bold">✓</span>
                  <span>Повторные покупки каждые 1–2 месяца</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#BBFF00] font-bold">✓</span>
                  <span>Легко рекомендовать в бьюти-, фитнес- и лайфстайл-блогах</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
