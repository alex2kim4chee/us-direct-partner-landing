import React, { useState } from 'react';
import { Sparkles, Calculator, HelpCircle, Layers, TrendingUp } from 'lucide-react';
import { TIERS_DATA } from '../data';

export const TiersSection: React.FC = () => {
  const [selectedTierId, setSelectedTierId] = useState<string>('starter');
  const [sampleOrderAmount, setSampleOrderAmount] = useState<number>(200);

  // Math explanation from prompt:
  // Example in prompt: "$200 order at 25% STARTER tier brings partner approx $17 from real profit (which implies store profit ~ $68 on a $200 order, i.e. ~34% margin)"
  // Profit = order * 0.34
  // Commission = Profit * (tier.sellerPct / 100)
  const currentTier = TIERS_DATA.find((t) => t.id === selectedTierId) || TIERS_DATA[0];
  const estimatedOrderProfit = Math.round(sampleOrderAmount * 0.34);
  const estimatedPartnerCommission = Math.round(estimatedOrderProfit * (currentTier.sellerPct / 100));
  const estimatedL1Commission = Math.round(estimatedOrderProfit * (currentTier.l1Pct / 100));
  const estimatedL2Commission = Math.round(estimatedOrderProfit * (currentTier.l2Pct / 100));

  return (
    <section id="tiers" className="py-12 border-t border-white/5 bg-[#0A0C10]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-2">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#BBFF00] font-bold mb-1">
              Уровни партнёра
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Твой процент растёт
            </h2>
          </div>
          <span className="text-white/40 text-xs italic">
            % от реальной прибыли магазина
          </span>
        </div>

        {/* Stacked / Grid Tier Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {TIERS_DATA.map((tier, idx) => {
            const isSelected = selectedTierId === tier.id;
            return (
              <div
                key={tier.id}
                onClick={() => setSelectedTierId(tier.id)}
                className={`cursor-pointer rounded-2xl border p-5 transition-all relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#BBFF00]/40 bg-[#16181D] shadow-lg shadow-[#BBFF00]/5'
                    : 'border-white/5 bg-[#16181D]/80 hover:border-white/10'
                }`}
              >
                <div className="absolute top-2 right-3 text-white/5 font-black text-3xl select-none">
                  0{idx + 1}
                </div>

                <div>
                  <div className="text-[#BBFF00] text-[10px] font-bold uppercase tracking-wider mb-2">
                    {tier.name}
                  </div>

                  <div className="text-3xl font-extrabold text-white mb-1">
                    {tier.sellerPct}% <span className="text-xs font-normal text-white/40">Seller</span>
                  </div>

                  <div className="text-xs text-white/40 mb-3">
                    {tier.salesVolume}
                  </div>
                </div>

                {/* Sub-percentages L1/L2 */}
                <div className="mt-2 pt-3 border-t border-white/5 grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="bg-[#0F1116] p-2 rounded-xl border border-white/5">
                    <div className="text-[10px] text-white/40">L1 Сеть</div>
                    <div className="font-bold text-white mt-0.5">{tier.l1Pct}%</div>
                  </div>
                  <div className="bg-[#0F1116] p-2 rounded-xl border border-white/5">
                    <div className="text-[10px] text-white/40">L2 Сеть</div>
                    <div className="font-bold text-white mt-0.5">{tier.l2Pct}%</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Illustrative Calculation Example */}
        <div className="mt-6 rounded-2xl border border-white/5 bg-[#0F1116] p-5 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Calculator className="h-4 w-4 text-[#BBFF00]" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Интерактивный пример расчёта
              </span>
            </div>
            <span className="text-[11px] text-white/60 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
              Уровень: <strong className="text-[#BBFF00]">{currentTier.name}</strong>
            </span>
          </div>

          <p className="text-xs text-white/60 leading-relaxed mb-4">
            Пример расчёта: заказ на <strong className="text-white">${sampleOrderAmount}</strong> приносит партнёру уровня{' '}
            <strong className="text-[#BBFF00]">{currentTier.name}</strong> примерно{' '}
            <strong className="text-[#BBFF00]">${estimatedPartnerCommission}</strong> с одной личной продажи — это % от реальной прибыли магазина, а не от цены товара.
          </p>

          {/* Slider for sample order amount */}
          <div className="space-y-2 mb-4 bg-[#16181D] p-4 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-white/60">Сумма заказа покупателя:</span>
              <span className="font-display font-extrabold text-white text-base">${sampleOrderAmount}</span>
            </div>
            <input
              type="range"
              min={50}
              max={600}
              step={25}
              value={sampleOrderAmount}
              onChange={(e) => setSampleOrderAmount(Number(e.target.value))}
              className="w-full accent-[#BBFF00] cursor-pointer h-2 bg-[#0A0C10] rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] text-white/40 uppercase tracking-wider pt-1">
              <span>$50 (iHerb)</span>
              <span>$200 (StockX кроссовки)</span>
              <span>$600 (корзина / редкая пара)</span>
            </div>
          </div>

          {/* Payout Breakdown Simulation */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-2xl bg-[#16181D] border border-[#BBFF00]/20 p-3.5">
              <div className="text-[10px] text-[#BBFF00] font-bold uppercase tracking-wider">С личной продажи:</div>
              <div className="font-display text-xl font-extrabold text-white mt-1">
                ~${estimatedPartnerCommission}
              </div>
              <div className="text-[10px] text-white/40 mt-0.5">
                ({currentTier.sellerPct}% от чистой прибыли)
              </div>
            </div>

            <div className="rounded-2xl bg-[#16181D] border border-white/5 p-3.5">
              <div className="text-[10px] text-white/60 font-medium">С продажи партнёра L1:</div>
              <div className="font-display text-xl font-extrabold text-white mt-1">
                ~${estimatedL1Commission}
              </div>
              <div className="text-[10px] text-white/40 mt-0.5">
                ({currentTier.l1Pct}% от прибыли)
              </div>
            </div>

            <div className="rounded-2xl bg-[#16181D] border border-white/5 p-3.5">
              <div className="text-[10px] text-white/60 font-medium">С продажи партнёра L2:</div>
              <div className="font-display text-xl font-extrabold text-white mt-1">
                ~${estimatedL2Commission}
              </div>
              <div className="text-[10px] text-white/40 mt-0.5">
                ({currentTier.l2Pct}% от прибыли)
              </div>
            </div>
          </div>

          <div className="mt-3.5 flex items-start gap-1.5 text-[11px] text-white/40">
            <HelpCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-white/40" />
            <span>
              Расчёт является иллюстративным примером на основе средней маржинальности категорий и не является гарантией фиксированного дохода.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
