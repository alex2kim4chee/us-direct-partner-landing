import React from 'react';
import { ShieldCheck, Check, XCircle, CheckCircle2 } from 'lucide-react';
import { TRUST_POINTS } from '../data';

export const TrustSection: React.FC = () => {
  return (
    <section id="trust" className="py-12 border-t border-white/5 bg-[#0A0C10]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-white/5 bg-[#0F1116] p-6 sm:p-8 relative overflow-hidden">
          {/* Section Heading */}
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#BBFF00] font-bold mb-2">
            Почему это не МЛМ
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Это не МЛМ и не пирамида
          </h2>

          <p className="mt-2 text-sm text-white/60 max-w-2xl leading-relaxed">
            Мы строим классическую партнёрскую программу интернет-магазина. Без вступительных взносов, скрытых комиссий и навязанных покупок.
          </p>

          {/* Points list */}
          <div className="mt-6 space-y-3">
            {TRUST_POINTS.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3.5 rounded-2xl border border-white/5 bg-[#16181D] p-4 transition-colors"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#BBFF00]/10 text-[#BBFF00] font-bold text-sm">
                  ✓
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    {item.title}
                  </div>
                  <div className="text-xs text-white/60 mt-0.5 leading-relaxed">
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison mini summary */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-white/5 text-xs">
            <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-4 text-white/70">
              <div className="flex items-center gap-1.5 font-bold text-red-400 mb-1.5 text-xs">
                <XCircle className="h-4 w-4 shrink-0" />
                <span>В сомнительных схемах:</span>
              </div>
              <p className="text-white/40 leading-relaxed text-[11px]">
                Платный вход, навязанные стартовые коробки, заработок только за счёт заманивания новых людей без реального товара.
              </p>
            </div>

            <div className="rounded-2xl bg-[#BBFF00]/[0.03] border border-[#BBFF00]/20 p-4 text-white/90">
              <div className="flex items-center gap-1.5 font-bold text-[#BBFF00] mb-1.5 text-xs">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>В программе US Direct:</span>
              </div>
              <p className="text-white/70 leading-relaxed text-[11px]">
                Бесплатный вход, реальные оригинальные товары из США, честный % с чистой прибыли каждой покупки.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
