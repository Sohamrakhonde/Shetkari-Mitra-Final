import { AlertTriangle, ArrowDown, ArrowLeft, ArrowRight, Check, Star } from 'lucide-react';
import { DistrictId, Lang, SHETKARI_DATA, VehicleId } from '../data/shetkariData';
import { TranslationSet } from '../i18n/translations';
import {
  MandiCalculation,
  formatCurrency,
  formatNumber,
  formatShortDate,
} from '../utils/shetkariCore';

interface ResultsScreenProps {
  lang: Lang;
  t: TranslationSet;
  cropId: string;
  quantity: number;
  vehicleId: VehicleId;
  districtId: DistrictId;
  origin: [number, number] | null;
  rows: MandiCalculation[];
  onBackToSetup: () => void;
  onSelectMandi: (mandiId: string) => void;
}

export function ResultsScreen({
  lang,
  t,
  cropId,
  quantity,
  vehicleId,
  districtId,
  origin,
  rows,
  onBackToSetup,
  onSelectMandi,
}: ResultsScreenProps) {
  const crop = SHETKARI_DATA.crops.find((c) => c.id === cropId);
  const best = rows[0];
  const originLabel = origin ? t.myLocation : t.districts[districtId];
  const mandiName = (m: MandiCalculation['mandi']) =>
    lang === 'en' ? m.name : m[lang];

  return (
    <section aria-labelledby="resultsTitle" className="pt-5 pb-10">
      <button
        type="button"
        onClick={onBackToSetup}
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-2 text-base font-extrabold text-[#235739] transition-colors hover:bg-[#e6f1df]/60"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        <span>{t.edit}</span>
      </button>

      <div className="mt-2 mb-4">
        <p className="text-sm font-extrabold tracking-wide text-[#486c50]">
          {t.resultsEyebrow}
        </p>
        <h1
          id="resultsTitle"
          className="mt-1 text-2xl font-extrabold tracking-tight text-[#16281e] text-balance sm:text-3xl"
        >
          {t.resultsTitle}
        </h1>
        <p className="mt-2 text-sm font-semibold text-[#53685b] sm:text-base">
          {formatNumber(quantity, lang)} {t.quintal} · {crop?.[lang] ?? ''}{' '}
          · {t.vehicles[vehicleId]} · {t.fromPrefix}
          {originLabel}
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-[#d6e0d5] bg-white p-6 text-center text-base font-semibold text-[#53685b]">
          {t.noPrices}
        </div>
      ) : (
        <>
          {/* Winner Callout */}
          <div className="mb-4 flex items-center gap-3.5 rounded-2xl border border-[#a4c69c] bg-[#e3f2d9] px-4 py-3.5 text-[#19482c]">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#27633a] text-white">
              <Star className="h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <small className="block text-xs font-bold text-[#3b6745]">
                {t.best}
              </small>
              <strong className="block truncate text-base font-extrabold tabular-nums sm:text-lg">
                {mandiName(best.mandi)} · {formatCurrency(best.net, lang)}
              </strong>
            </div>
            <ArrowDown className="h-5 w-5 shrink-0 text-[#27633a]" aria-hidden="true" />
          </div>

          {/* Ranked Mandi Cards */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {rows.map((row, index) => {
              const isBest = index === 0;
              const diff = Math.max(0, best.net - row.net);
              const isStale = row.ageDays > 2;
              const freshnessText = isStale
                ? t.stale
                : row.ageDays === 0
                  ? t.fresh
                  : t.recent;

              return (
                <article
                  key={row.mandi.id}
                  className={`flex flex-col justify-between rounded-2xl bg-white p-4 shadow-xs sm:p-5 ${
                    isBest
                      ? 'border-2 border-[#4a8752] md:col-span-2'
                      : 'border border-[#d6e0d5]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-extrabold text-[#20392a] sm:text-xl">
                          {mandiName(row.mandi)}
                        </h2>
                        <p className="mt-0.5 text-sm font-semibold text-[#52685a] tabular-nums">
                          {t.districts[row.mandi.district]} · {t.distance}{' '}
                          {formatNumber(row.distanceKm, lang)} km · {t.time}{' '}
                          {formatNumber(row.minutes, lang)} {t.minUnit}
                        </p>
                      </div>

                      {isBest && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#246237] px-2.5 py-1.5 text-xs font-extrabold text-white whitespace-nowrap">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.bestFor}
                        </span>
                      )}
                    </div>

                    <div className="mt-4">
                      <div className="text-sm font-bold text-[#49624f]">
                        {t.net}
                      </div>
                      <div className="mt-0.5 text-3xl font-extrabold tracking-tight text-[#173e29] tabular-nums sm:text-4xl">
                        {formatCurrency(row.net, lang)}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-[#53685a] tabular-nums">
                        {formatCurrency(row.netPerQuintal, lang)} {t.perQ}
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#e9eee8] pt-3 text-sm text-[#516357]">
                      <span className="tabular-nums">
                        {t.headline}:{' '}
                        <strong className="font-bold text-[#25392b]">
                          {formatCurrency(row.price, lang)} / {t.perQ}
                        </strong>
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-extrabold sm:text-sm ${
                          isStale
                            ? 'rounded-md bg-[#fff2d9] px-2 py-1 text-[#824d08]'
                            : 'text-[#286237]'
                        }`}
                      >
                        {isStale ? (
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <span aria-hidden="true">●</span>
                        )}
                        <span>
                          {freshnessText} · {formatShortDate(row.priceDate, lang)}
                        </span>
                      </span>
                    </div>

                    <div
                      className={`mt-2.5 text-sm font-bold tabular-nums ${
                        isBest ? 'text-[#286237]' : 'text-[#8d3d24]'
                      }`}
                    >
                      {isBest
                        ? `★ ${t.bestFor}`
                        : `↓ ${formatCurrency(diff, lang)} ${t.less}`}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectMandi(row.mandi.id)}
                    className="mt-4 flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#a7bda9] bg-[#f8fbf7] px-3.5 text-base font-extrabold text-[#1d5633] transition-colors hover:bg-[#edf5eb]"
                  >
                    <span>{t.openBreakdown}</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>

          <p className="mt-4 px-1 text-sm leading-relaxed text-[#586d5d]">
            {t.footnote}
          </p>

          <div className="mt-4">
            <button
              type="button"
              onClick={onBackToSetup}
              className="flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-xl border-2 border-[#45734f] bg-white px-5 text-base font-extrabold text-[#174c35] transition-colors hover:bg-[#f6faf3]"
            >
              {t.edit}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
