import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_DATA } from '../data';

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1']);

  const toggleItem = (id: string) => {
    if (openIds.includes(id)) {
      setOpenIds(openIds.filter((item) => item !== id));
    } else {
      setOpenIds([...openIds, id]);
    }
  };

  return (
    <section id="faq" className="py-12 border-t border-white/5 bg-[#0A0C10]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center sm:text-left mb-6 sm:mb-8">
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#BBFF00] font-bold mb-1">
            Ответы на вопросы
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Частые вопросы
          </h2>
          <p className="mt-1 text-sm text-white/50">
            Всё, что нужно знать перед тем, как получить свой промокод
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-white/5 bg-[#16181D] transition-all hover:border-white/10"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full min-h-[48px] items-center justify-between gap-3 p-5 text-left font-display text-sm sm:text-base font-bold text-white transition-colors hover:text-[#BBFF00] focus:outline-none"
                >
                  <span>{item.question}</span>
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/5 text-white transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#BBFF00]/10 text-[#BBFF00]' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-white/60 leading-relaxed border-t border-white/5">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
