import React from 'react';
import { Users, Award, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const TeamBonusSection: React.FC = () => {
  return (
    <section id="team-bonus" className="py-12 border-t border-white/5 bg-[#0A0C10]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-white/5 bg-[#0F1116] p-6 sm:p-8">
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#BBFF00] font-bold mb-2">
            Командный бонус
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Собирай команду — получай больше
          </h2>

          <p className="mt-2 text-sm text-white/60 leading-relaxed max-w-2xl">
            Приглашай других партнёров. Когда продажи твоей команды достигают <strong className="text-white">$5 000</strong> в месяц, ты получаешь дополнительно <strong className="text-[#BBFF00]">2–4%</strong> от прибыли всей команды — при условии, что сам продолжаешь продавать.
          </p>

          {/* 3 milestone bonus tiers */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-2xl border border-white/5 bg-[#16181D] p-4 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Оборот команды от</div>
                <div className="font-display text-xl font-extrabold text-white mt-1">$5 000 / мес</div>
              </div>
              <div className="mt-3 inline-flex items-center gap-1 rounded-xl bg-[#BBFF00]/10 px-2.5 py-1 text-xs font-bold text-[#BBFF00] border border-[#BBFF00]/20 w-fit">
                +2% к прибыли команды
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 bg-[#16181D] p-4 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Оборот команды от</div>
                <div className="font-display text-xl font-extrabold text-white mt-1">$15 000 / мес</div>
              </div>
              <div className="mt-3 inline-flex items-center gap-1 rounded-xl bg-[#BBFF00]/10 px-2.5 py-1 text-xs font-bold text-[#BBFF00] border border-[#BBFF00]/20 w-fit">
                +3% к прибыли команды
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 bg-[#16181D] p-4 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Оборот команды от</div>
                <div className="font-display text-xl font-extrabold text-white mt-1">$30 000 / мес</div>
              </div>
              <div className="mt-3 inline-flex items-center gap-1 rounded-xl bg-[#BBFF00]/10 px-2.5 py-1 text-xs font-bold text-[#BBFF00] border border-[#BBFF00]/20 w-fit">
                +4% к прибыли команды
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-2xl bg-[#16181D] p-3.5 text-xs text-white/70 border border-white/5">
            <span className="text-[#BBFF00] font-bold">✓</span>
            <span>Условие активации бонуса: от 5 твоих личных продаж в расчётном месяце.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
