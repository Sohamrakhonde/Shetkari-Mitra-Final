import { ArrowRight, Crosshair, Minus, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import {
  District,
  DistrictId,
  Lang,
  SHETKARI_DATA,
  VehicleId,
} from '../data/shetkariData';
import { TranslationSet } from '../i18n/translations';
import { formatNumber } from '../utils/shetkariCore';

interface SetupScreenProps {
  lang: Lang;
  t: TranslationSet;
  cropId: string;
  onSelectCrop: (cropId: string) => void;
  quantity: number;
  onChangeQuantity: (quantity: number) => void;
  districtId: DistrictId;
  onSelectDistrict: (districtId: DistrictId) => void;
  origin: [number, number] | null;
  geoStatus: 'idle' | 'loading' | 'success' | 'error';
  onRequestLocation: () => void;
  vehicleId: VehicleId;
  onSelectVehicle: (vehicleId: VehicleId) => void;
  onCompare: () => void;
}

const QUANTITY_PRESETS = [10, 25, 50, 100];

export function SetupScreen({
  lang,
  t,
  cropId,
  onSelectCrop,
  quantity,
  onChangeQuantity,
  districtId,
  onSelectDistrict,
  origin,
  geoStatus,
  onRequestLocation,
  vehicleId,
  onSelectVehicle,
  onCompare,
}: SetupScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const filteredCrops = SHETKARI_DATA.crops.filter((crop) => {
    if (!normalizedQuery) return true;
    return [crop[lang], crop.en, crop.mr, crop.hi]
      .join(' ')
      .toLocaleLowerCase()
      .includes(normalizedQuery);
  });

  const geoLabel =
    geoStatus === 'loading'
      ? t.loading
      : geoStatus === 'success' && origin
        ? t.geoSuccess
        : geoStatus === 'error'
          ? t.geoError
          : t.useLocation;

  const districtName = (d: District) => t.districts[d.id] || d[lang];

  return (
    <section aria-labelledby="pageTitle" className="pt-5 pb-8">
      {/* Welcome Banner with Field Contour Motif */}
      <div className="relative overflow-hidden rounded-2xl bg-[#174c35] px-6 py-6 text-white shadow-sm sm:px-8 sm:py-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-20"
        >
          <svg
            viewBox="0 0 400 220"
            fill="none"
            className="h-full w-full object-cover"
            preserveAspectRatio="xMaxYMid slice"
          >
            <path
              d="M40 220 C120 150, 220 130, 400 95"
              stroke="#c6e5b9"
              strokeWidth="2"
            />
            <path
              d="M70 220 C150 170, 250 155, 400 130"
              stroke="#c6e5b9"
              strokeWidth="1.5"
            />
            <path
              d="M110 220 C190 185, 290 175, 400 165"
              stroke="#c6e5b9"
              strokeWidth="1.5"
            />
            <circle cx="325" cy="52" r="28" stroke="#c6e5b9" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="relative z-10 max-w-2xl">
          <p className="mb-1.5 text-sm font-bold tracking-wide text-[#c6e5b9]">
            {t.hello}
          </p>
          <h1
            id="pageTitle"
            className="text-2xl leading-snug font-extrabold tracking-tight text-balance sm:text-3xl"
          >
            {t.titleLine1}
            <br />
            {t.titleLine2}
          </h1>
          <p className="mt-2.5 text-base text-[#e0ebdf]">{t.intro}</p>
        </div>
      </div>

      {/* Main 2-column responsive layout */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        {/* Left column: Crop & Quantity */}
        <div className="space-y-4 lg:col-span-7">
          {/* Step 1: Crop selection */}
          <div className="rounded-2xl border border-[#d7e1d5] bg-white p-4 shadow-xs sm:p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#e6f1df] text-sm font-extrabold text-[#174c35]">
                1
              </span>
              <h2 className="text-lg font-extrabold text-[#16281e]">{t.crop}</h2>
            </div>

            <label className="mb-3 flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#b6c7b7] bg-white px-3 focus-within:border-[#174c35] focus-within:ring-2 focus-within:ring-[#174c35]/20">
              <Search className="h-5 w-5 shrink-0 text-[#55735b]" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.cropSearchPlaceholder}
                aria-label={t.cropSearchPlaceholder}
                className="h-11 w-full bg-transparent text-base text-[#16281e] placeholder:text-[#5c7262] focus:outline-none"
              />
            </label>

            {filteredCrops.length === 0 ? (
              <p className="py-4 text-center text-sm font-medium text-[#53685b]">
                {t.noCropsMatch}
              </p>
            ) : (
              <div
                className="grid grid-cols-3 gap-2.5 sm:grid-cols-4"
                role="group"
                aria-label={t.crop}
              >
                {filteredCrops.map((crop) => {
                  const selected = crop.id === cropId;
                  return (
                    <button
                      key={crop.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        onSelectCrop(crop.id);
                        setSearchQuery('');
                      }}
                      className={`flex min-h-[82px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 px-2 py-2.5 text-center text-sm font-bold transition-colors ${
                        selected
                          ? 'border-[#367348] bg-[#f0f7e9] text-[#174c35] ring-2 ring-[#dcebd7]'
                          : 'border-[#dce6dc] bg-white text-[#26382c] hover:border-[#9eb9a2] hover:bg-[#fafcf8]'
                      }`}
                    >
                      <span className="text-2xl leading-none" aria-hidden="true">
                        {crop.icon}
                      </span>
                      <span className="leading-tight">{crop[lang]}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Step 2: Quantity */}
          <div className="rounded-2xl border border-[#d7e1d5] bg-white p-4 shadow-xs sm:p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#e6f1df] text-sm font-extrabold text-[#174c35]">
                2
              </span>
              <h2 className="text-lg font-extrabold text-[#16281e]">
                {t.quantity}
              </h2>
            </div>

            <div className="flex items-center justify-center gap-6">
              <button
                type="button"
                disabled={quantity <= 1}
                onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
                aria-label={
                  lang === 'mr'
                    ? 'प्रमाण कमी करा'
                    : lang === 'hi'
                      ? 'मात्रा घटाएँ'
                      : 'Decrease quantity'
                }
                className="grid h-14 w-14 cursor-pointer place-items-center rounded-full border-2 border-[#8da995] bg-white text-[#174c35] transition-colors hover:bg-[#f0f7e9] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-6 w-6" />
              </button>

              <div className="flex min-w-[132px] items-baseline justify-center gap-2 text-[#103c29]">
                <strong className="text-4xl font-extrabold tracking-tight tabular-nums">
                  {formatNumber(quantity, lang)}
                </strong>
                <span className="text-base font-bold">{t.quintal}</span>
              </div>

              <button
                type="button"
                disabled={quantity >= 200}
                onClick={() => onChangeQuantity(Math.min(200, quantity + 1))}
                aria-label={
                  lang === 'mr'
                    ? 'प्रमाण वाढवा'
                    : lang === 'hi'
                      ? 'मात्रा बढ़ाएँ'
                      : 'Increase quantity'
                }
                className="grid h-14 w-14 cursor-pointer place-items-center rounded-full border-2 border-[#8da995] bg-white text-[#174c35] transition-colors hover:bg-[#f0f7e9] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-6 w-6" />
              </button>
            </div>

            <input
              type="range"
              min={1}
              max={200}
              value={quantity}
              onChange={(e) => onChangeQuantity(Number(e.target.value))}
              aria-label={
                lang === 'mr'
                  ? 'क्विंटलमधील प्रमाण'
                  : lang === 'hi'
                    ? 'क्विंटल में मात्रा'
                    : 'Quantity in quintals'
              }
              aria-valuetext={`${quantity} ${t.quintal}`}
              className="mt-4 h-7 w-full cursor-pointer accent-[#174c35]"
            />

            <div className="mt-2.5 flex flex-wrap justify-center gap-2">
              {QUANTITY_PRESETS.map((preset) => {
                const active = quantity === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onChangeQuantity(preset)}
                    className={`min-h-[44px] min-w-[58px] cursor-pointer rounded-xl border px-3 text-sm font-bold tabular-nums transition-colors ${
                      active
                        ? 'border-[#457b50] bg-[#e6f1df] text-[#103c29]'
                        : 'border-[#b9cbbc] bg-white text-[#103c29] hover:bg-[#f6faf3]'
                    }`}
                  >
                    {formatNumber(preset, lang)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Location, Transport & CTA */}
        <div className="space-y-4 lg:col-span-5">
          {/* Step 3: Location */}
          <div className="rounded-2xl border border-[#d7e1d5] bg-white p-4 shadow-xs sm:p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#e6f1df] text-sm font-extrabold text-[#174c35]">
                3
              </span>
              <h2 className="text-lg font-extrabold text-[#16281e]">
                {t.location}
              </h2>
            </div>

            <button
              type="button"
              onClick={onRequestLocation}
              className={`flex min-h-[56px] w-full cursor-pointer items-center gap-3 rounded-xl border-2 px-3.5 text-left text-base font-bold transition-colors ${
                origin
                  ? 'border-[#367348] bg-[#f0f7e9] text-[#174c35]'
                  : 'border-[#8ca895] bg-white text-[#103c29] hover:bg-[#f8fbf7]'
              }`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#e6f1df] text-[#174c35]">
                <Crosshair className="h-5 w-5" />
              </span>
              <span className="flex-1 truncate">{geoLabel}</span>
              <span aria-hidden="true" className="text-xl text-[#657c6a]">
                ›
              </span>
            </button>

            <div className="my-3 text-center text-sm font-semibold text-[#53685b]">
              {t.locationOr}
            </div>

            <select
              value={districtId}
              onChange={(e) => onSelectDistrict(e.target.value as DistrictId)}
              aria-label={
                lang === 'mr'
                  ? 'जिल्हा निवडा'
                  : lang === 'hi'
                    ? 'जिला चुनें'
                    : 'Choose district'
              }
              className="h-14 w-full cursor-pointer rounded-xl border border-[#aabdae] bg-white px-3.5 text-base font-semibold text-[#16281e] hover:border-[#7f9c85]"
            >
              {SHETKARI_DATA.districts.map((district) => (
                <option key={district.id} value={district.id}>
                  {districtName(district)}
                </option>
              ))}
            </select>
          </div>

          {/* Step 4: Transport */}
          <div className="rounded-2xl border border-[#d7e1d5] bg-white p-4 shadow-xs sm:p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#e6f1df] text-sm font-extrabold text-[#174c35]">
                4
              </span>
              <h2 className="text-lg font-extrabold text-[#16281e]">
                {t.vehicle}
              </h2>
            </div>

            <div
              className="grid grid-cols-3 gap-2.5"
              role="group"
              aria-label={
                lang === 'mr'
                  ? 'वाहतुकीचा पर्याय निवडा'
                  : lang === 'hi'
                    ? 'परिवहन चुनें'
                    : 'Choose transport'
              }
            >
              {(
                Object.entries(SHETKARI_DATA.costConfig.vehicleRates) as [
                  VehicleId,
                  (typeof SHETKARI_DATA.costConfig.vehicleRates)[VehicleId],
                ][]
              ).map(([id, rate]) => {
                const selected = vehicleId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectVehicle(id)}
                    className={`flex min-h-[88px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 px-2 py-2.5 text-center text-xs font-bold sm:text-sm transition-colors ${
                      selected
                        ? 'border-[#367348] bg-[#f0f7e9] text-[#174c35] ring-2 ring-[#dcebd7]'
                        : 'border-[#d9e4da] bg-white text-[#26382c] hover:border-[#9eb9a2] hover:bg-[#fafcf8]'
                    }`}
                  >
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {rate.icon}
                    </span>
                    <span className="leading-tight">{t.vehicles[id]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary CTA */}
          <div className="sticky bottom-0 z-10 -mx-4 bg-gradient-to-t from-[#f6f8f2] via-[#f6f8f2]/95 to-transparent px-4 pt-3 pb-3 sm:static sm:mx-0 sm:bg-none sm:p-0">
            <button
              type="button"
              onClick={onCompare}
              className="flex min-h-[58px] w-full cursor-pointer items-center justify-between rounded-xl bg-[#174c35] px-5 text-lg font-extrabold text-white shadow-md shadow-[#123a25]/25 transition-all hover:bg-[#123f2b] active:translate-y-px"
            >
              <span>{t.compare}</span>
              <ArrowRight className="h-6 w-6 shrink-0" aria-hidden="true" />
            </button>
            <small className="mt-2 block text-center text-xs font-semibold text-[#526858]">
              {t.dataHint}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
