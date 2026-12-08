/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Volume2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BreakdownScreen } from './components/BreakdownScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { SetupScreen } from './components/SetupScreen';
import {
  DistrictId,
  Lang,
  SHETKARI_DATA,
  VehicleId,
} from './data/shetkariData';
import { TRANSLATIONS } from './i18n/translations';
import {
  CostOverrides,
  EditableCostKey,
  formatCurrency,
  rankMandis,
} from './utils/shetkariCore';

type Screen = 'setup' | 'results' | 'breakdown';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [screen, setScreen] = useState<Screen>('setup');
  const [cropId, setCropId] = useState<string>('onion');
  const [quantity, setQuantity] = useState<number>(25);
  const [vehicleId, setVehicleId] = useState<VehicleId>('shared');
  const [districtId, setDistrictId] = useState<DistrictId>('pune');
  const [origin, setOrigin] = useState<[number, number] | null>(null);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [activeMandiId, setActiveMandiId] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, CostOverrides>>({});
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.title = t.documentTitle;
    document.documentElement.lang = lang;
  }, [lang, t.documentTitle]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const rankedMandis = useMemo(
    () =>
      rankMandis({
        mandis: SHETKARI_DATA.mandis,
        cropId,
        quantity,
        districtId,
        origin,
        vehicleId,
        costConfig: SHETKARI_DATA.costConfig,
        overrides,
      }),
    [cropId, quantity, districtId, origin, vehicleId, overrides],
  );

  const activeRow = useMemo(() => {
    if (!activeMandiId) return null;
    return rankedMandis.find((row) => row.mandi.id === activeMandiId) ?? null;
  }, [rankedMandis, activeMandiId]);

  const navigateTo = (nextScreen: Screen) => {
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('error');
      return;
    }
    setGeoStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setOrigin([pos.coords.latitude, pos.coords.longitude]);
        setGeoStatus('success');
      },
      () => {
        setGeoStatus('error');
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
    );
  };

  const handleCompare = () => {
    if (!cropId || quantity <= 0) return;
    setOverrides({});
    setActiveMandiId(null);
    navigateTo('results');
  };

  const handleUpdateCost = (mandiId: string, key: EditableCostKey, value: number) => {
    setOverrides((prev) => ({
      ...prev,
      [mandiId]: {
        ...prev[mandiId],
        [key]: value,
      },
    }));
  };

  const handleResetMandiCosts = (mandiId: string) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[mandiId];
      return next;
    });
  };

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) return;
    const best = rankedMandis[0];
    const bestName = best ? (lang === 'en' ? best.mandi.name : best.mandi[lang]) : '';
    const text =
      best && screen !== 'setup'
        ? `${t.voice}: ${bestName}. ${t.net} ${formatCurrency(best.net, lang)}.`
        : `${t.brand}. ${t.intro}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8f2] text-[#16281e]">
      {/* Sticky Top Bar (compact 64px height) */}
      <header className="sticky top-0 z-30 border-b border-[#d7e1d5] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigateTo('setup')}
            className="flex cursor-pointer items-center gap-2 text-left text-[#174c35] whitespace-nowrap shrink-0"
            aria-label={t.brand}
          >
            <span className="text-2xl leading-none" aria-hidden="true">
              🌱
            </span>
            <span className="text-lg font-extrabold tracking-tight sm:text-xl">
              {t.brand}
            </span>
          </button>

          <span className="hidden text-xs font-semibold text-[#6b4a16] sm:inline whitespace-nowrap">
            {t.demo}
          </span>

          <label className="shrink-0">
            <span className="sr-only">Language</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              aria-label={
                lang === 'mr' ? 'भाषा' : lang === 'hi' ? 'भाषा' : 'Language'
              }
              className="h-11 min-w-[92px] cursor-pointer rounded-xl border border-[#bdcdbd] bg-white px-3 text-sm font-bold text-[#103c29] hover:border-[#8da995]"
            >
              <option value="en">English</option>
              <option value="mr">मराठी</option>
              <option value="hi">हिंदी</option>
            </select>
          </label>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6">
        {!isOnline && (
          <div
            role="status"
            className="mt-3 rounded-xl bg-[#fff1d4] px-3.5 py-2 text-sm font-bold text-[#684409]"
          >
            {t.offline}
          </div>
        )}

        {screen === 'setup' && (
          <SetupScreen
            lang={lang}
            t={t}
            cropId={cropId}
            onSelectCrop={setCropId}
            quantity={quantity}
            onChangeQuantity={setQuantity}
            districtId={districtId}
            onSelectDistrict={(nextDistrict) => {
              setDistrictId(nextDistrict);
              setOrigin(null);
              setGeoStatus('idle');
            }}
            origin={origin}
            geoStatus={geoStatus}
            onRequestLocation={handleRequestLocation}
            vehicleId={vehicleId}
            onSelectVehicle={setVehicleId}
            onCompare={handleCompare}
          />
        )}

        {screen === 'results' && (
          <ResultsScreen
            lang={lang}
            t={t}
            cropId={cropId}
            quantity={quantity}
            vehicleId={vehicleId}
            districtId={districtId}
            origin={origin}
            rows={rankedMandis}
            onBackToSetup={() => navigateTo('setup')}
            onSelectMandi={(mandiId) => {
              setActiveMandiId(mandiId);
              navigateTo('breakdown');
            }}
          />
        )}

        {screen === 'breakdown' && activeRow && rankedMandis[0] && (
          <BreakdownScreen
            lang={lang}
            t={t}
            row={activeRow}
            bestRow={rankedMandis[0]}
            quantity={quantity}
            mandiOverride={overrides[activeRow.mandi.id]}
            onUpdateCost={(key, value) =>
              handleUpdateCost(activeRow.mandi.id, key, value)
            }
            onResetMandiCosts={() => handleResetMandiCosts(activeRow.mandi.id)}
            onBackToResults={() => navigateTo('results')}
          />
        )}
      </main>

      <footer className="border-t border-[#dce5da] bg-white/60">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm text-[#526657] sm:px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-bold text-[#174c35]">🌱 {t.brand}</span>
            <span>·</span>
            <span>{t.footer}</span>
          </div>

          <button
            type="button"
            onClick={handleSpeak}
            aria-label={
              lang === 'mr'
                ? 'शिफारस ऐकून घ्या'
                : lang === 'hi'
                  ? 'सिफ़ारिश सुनें'
                  : 'Read recommendation aloud'
            }
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#91a996] bg-white px-3.5 text-sm font-bold text-[#16482e] transition-colors hover:bg-[#f0f7e9]"
          >
            <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.listen}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
