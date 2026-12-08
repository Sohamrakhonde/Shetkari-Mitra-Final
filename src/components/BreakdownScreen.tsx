import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { Lang } from '../data/shetkariData';
import { TranslationSet } from '../i18n/translations';
import {
  CostKey,
  CostOverrides,
  EditableCostKey,
  MandiCalculation,
  formatCurrency,
  formatNumber,
} from '../utils/shetkariCore';

interface BreakdownScreenProps {
  lang: Lang;
  t: TranslationSet;
  row: MandiCalculation;
  bestRow: MandiCalculation;
  quantity: number;
  mandiOverride?: CostOverrides;
  onUpdateCost: (key: EditableCostKey, value: number) => void;
  onResetMandiCosts: () => void;
  onBackToResults: () => void;
}

const COST_ITEMS: { key: CostKey; icon: string; editable: boolean }[] = [
  { key: 'gross', icon: '🧺', editable: false },
  { key: 'transport', icon: '🚚', editable: true },
  { key: 'hamali', icon: '📦', editable: true },
  { key: 'commission', icon: '🤝', editable: true },
  { key: 'weighing', icon: '⚖️', editable: true },
  { key: 'marketFee', icon: '🏛️', editable: true },
  { key: 'other', icon: '🧾', editable: true },
];

export function BreakdownScreen({
  lang,
  t,
  row,
  bestRow,
  quantity,
  mandiOverride,
  onUpdateCost,
  onResetMandiCosts,
  onBackToResults,
}: BreakdownScreenProps) {
  const mandiName = (m: MandiCalculation['mandi']) =>
    lang === 'en' ? m.name : m[lang];
  const hasEdits = Boolean(mandiOverride && Object.keys(mandiOverride).length > 0);
  const isBest = bestRow.mandi.id === row.mandi.id;

  return (
    <section aria-labelledby="breakdownTitle" className="pt-5 pb-10">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToResults}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-2 text-base font-extrabold text-[#235739] transition-colors hover:bg-[#e6f1df]/60"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>{t.backResults}</span>
        </button>

        {hasEdits && (
          <button
            type="button"
            onClick={onResetMandiCosts}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#b9cbbc] bg-white px-3 text-sm font-bold text-[#174c35] transition-colors hover:bg-[#f0f7e9]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'mr' ? 'मूळ खर्च' : lang === 'hi' ? 'रीसेट' : 'Reset'}
            </span>
          </button>
        )}
      </div>

      <div className="mt-2 mb-4">
        <p className="text-sm font-extrabold tracking-wide text-[#486c50]">
          {t.breakdownEyebrow}
        </p>
        <h1
          id="breakdownTitle"
          className="mt-1 text-2xl font-extrabold tracking-tight text-[#16281e] text-balance sm:text-3xl"
        >
          {t.breakdownTitle}
        </h1>
        <p className="mt-1.5 text-base font-bold text-[#4f6555] tabular-nums">
          {mandiName(row.mandi)} · {formatNumber(row.distanceKm, lang)} km ·{' '}
          {formatNumber(quantity, lang)} {t.quintal}
        </p>
      </div>

      {/* Why this mandi rationale box (clean hairline border, no thick left bar) */}
      <div className="mb-4 rounded-xl border border-[#e0b86c] bg-[#fff4dd] px-4 py-3.5 text-base leading-relaxed text-[#49360e]">
        <strong className="mb-0.5 block text-xs font-extrabold tracking-wide text-[#633f00]">
          {t.why}
        </strong>
        {isBest ? (
          <span>
            {t.bestFor} · {formatCurrency(row.net, lang)} {t.net}
          </span>
        ) : (
          <span>
            {t.costReasons(
              mandiName(bestRow.mandi),
              formatCurrency(bestRow.costs.transport, lang),
              formatCurrency(row.costs.transport, lang),
            )}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        {/* Waterfall cost table */}
        <div className="rounded-2xl border border-[#d7e1d5] bg-white px-4 py-1.5 shadow-xs lg:col-span-7">
          {COST_ITEMS.map(({ key, icon, editable }) => {
            const value = row.costs[key];
            const label = t[key];
            const isGross = key === 'gross';

            return (
              <div
                key={key}
                className={`flex min-h-[60px] items-center gap-3 border-b border-[#e9eee8] last:border-b-0 ${
                  isGross ? '-mx-4 rounded-t-xl bg-[#f4f8f1] px-4' : ''
                }`}
              >
                <span className="w-8 shrink-0 text-center text-xl" aria-hidden="true">
                  {icon}
                </span>

                <span
                  className={`flex-1 text-base ${
                    isGross
                      ? 'font-extrabold text-[#16281e]'
                      : 'font-bold text-[#33483a]'
                  }`}
                >
                  {label}
                  {isGross && (
                    <small className="block text-sm font-medium text-[#64776a] tabular-nums">
                      {formatCurrency(row.price, lang)} ×{' '}
                      {formatNumber(quantity, lang)} {t.quintal}
                    </small>
                  )}
                </span>

                {editable ? (
                  <div className="flex items-center gap-1.5">
                    <span className="text-base font-extrabold text-[#8b5545]" aria-hidden="true">
                      −
                    </span>
                    <label className="flex items-center gap-1 text-sm font-bold text-[#435b49]">
                      <span className="sr-only">{label}</span>
                      <span aria-hidden="true">₹</span>
                      <input
                        type="number"
                        min={0}
                        step={1}
                        inputMode="decimal"
                        aria-label={label}
                        value={Math.round(value)}
                        onChange={(e) => {
                          const parsed = Number(e.target.value);
                          onUpdateCost(
                            key as EditableCostKey,
                            Number.isFinite(parsed) ? Math.max(0, parsed) : 0,
                          );
                        }}
                        className="h-11 w-24 rounded-lg border border-[#a8bbaa] bg-white px-2.5 text-right text-base font-bold text-[#263b2b] tabular-nums focus:border-[#174c35] focus:outline-none sm:w-28"
                      />
                    </label>
                  </div>
                ) : (
                  <strong className="text-base font-extrabold whitespace-nowrap text-[#16281e] tabular-nums sm:text-lg">
                    {formatCurrency(value, lang)}
                  </strong>
                )}
              </div>
            );
          })}
        </div>

        {/* Net Total & Actions */}
        <div className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#174c35] px-5 py-5 text-white shadow-xs">
            <div>
              <small className="block text-sm font-bold text-[#d7e9d6]">
                {t.netLabel}
              </small>
              <span className="text-sm font-semibold text-[#e1efdf] tabular-nums">
                {formatCurrency(row.netPerQuintal, lang)} {t.perQ}
              </span>
            </div>
            <strong className="text-3xl font-extrabold tracking-tight whitespace-nowrap tabular-nums">
              {formatCurrency(row.net, lang)}
            </strong>
          </div>

          <p className="px-1 text-sm leading-relaxed text-[#506657]">
            {t.editable}
          </p>

          <button
            type="button"
            onClick={onBackToResults}
            className="flex min-h-[56px] w-full cursor-pointer items-center justify-between rounded-xl bg-[#174c35] px-5 text-lg font-extrabold text-white shadow-md shadow-[#123a25]/25 transition-colors hover:bg-[#123f2b]"
          >
            <span>{t.backCompare}</span>
            <ArrowRight className="h-6 w-6 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
