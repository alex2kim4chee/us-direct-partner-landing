import React from 'react';
import { QrCode, Share2, Tag, Wallet } from 'lucide-react';
import { STEPS_DATA } from '../data';

const getIcon = (name: string) => {
  switch (name) {
    case 'QrCode':
      return <QrCode className="h-5 w-5 text-emerald-400" />;
    case 'Share2':
      return <Share2 className="h-5 w-5 text-emerald-400" />;
    case 'Tag':
      return <Tag className="h-5 w-5 text-emerald-400" />;
    case 'Wallet':
      return <Wallet className="h-5 w-5 text-emerald-400" />;
    default:
      return <QrCode className="h-5 w-5 text-emerald-400" />;
  }
};

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-12 border-t border-white/5 bg-[#0A0C10]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center sm:text-left mb-6 sm:mb-8">
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#BBFF00] font-bold mb-1">
            Простой процесс
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Как это работает
          </h2>
          <p className="mt-1 text-sm text-white/50">
            Всего 4 простых шага от перехода в бота до первого вывода дохода
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          {STEPS_DATA.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col justify-between rounded-2xl border border-white/5 bg-[#1A1D23]/40 p-5 transition-all hover:border-white/10"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#BBFF00]/10 border border-[#BBFF00]/20 flex items-center justify-center text-[#BBFF00] font-bold text-sm">
                    {step.number}
                  </div>
                  {step.badge && (
                    <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold text-[#BBFF00] border border-white/5">
                      {step.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-base font-bold text-white mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
