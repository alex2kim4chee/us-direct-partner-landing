import React from 'react';
import { PackageCheck, Headset, CreditCard, Truck, Share2, Bot } from 'lucide-react';

export const NoHassleSection: React.FC = () => {
  return (
    <section id="no-hassle" className="py-12 border-t border-white/5 bg-[#0A0C10]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-white/5 bg-[#0F1116] p-6 sm:p-8">
          <div className="text-center sm:text-left mb-6">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#BBFF00] font-bold mb-1">
              Автоматизация
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Тебе не нужно ничего продавать вручную
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/60 leading-relaxed max-w-2xl">
              Все заказы, оплата и подтверждения происходят в Telegram-боте. Ты просто делишься кодом — доставку, оплату и поддержку покупателя берёт на себя магазин.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* What you do */}
            <div className="rounded-2xl border border-[#BBFF00]/20 bg-[#16181D] p-5">
              <div className="flex items-center gap-2 text-[#BBFF00] font-bold text-sm mb-3">
                <Share2 className="h-4 w-4" />
                <span>Всё, что делаешь ты:</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
                <li className="flex items-start gap-2">
                  <span className="text-[#BBFF00] font-bold">✓</span>
                  <span>Получаешь промокод в боте за 1 клик</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BBFF00] font-bold">✓</span>
                  <span>Публикуешь код в Telegram, Instagram или сторис</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BBFF00] font-bold">✓</span>
                  <span>Наблюдаешь за начислением комиссии на баланс</span>
                </li>
              </ul>
            </div>

            {/* What the store does */}
            <div className="rounded-2xl border border-white/5 bg-[#16181D] p-5">
              <div className="flex items-center gap-2 text-white font-bold text-sm mb-3">
                <Bot className="h-4 w-4 text-white/60" />
                <span>Всё остальное берёт на себя сервис:</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/60">
                <li className="flex items-start gap-2">
                  <CreditCard className="h-4 w-4 text-white/40 shrink-0 mt-0.5" />
                  <span>Приём и безопасная обработка оплат</span>
                </li>
                <li className="flex items-start gap-2">
                  <Truck className="h-4 w-4 text-white/40 shrink-0 mt-0.5" />
                  <span>Выкуп оригиналов со StockX / iHerb и авиадоставка</span>
                </li>
                <li className="flex items-start gap-2">
                  <Headset className="h-4 w-4 text-white/40 shrink-0 mt-0.5" />
                  <span>Общение с клиентами, подбор размеров и поддержка 24/7</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
