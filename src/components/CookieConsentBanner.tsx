import {useState} from 'react';
import {ShieldCheck, SlidersHorizontal} from 'lucide-react';
import type {CookieBannerLabels} from '@/src/i18n/legal';

export type ConsentStatus = {
  decided: boolean;
  adsAllowed: boolean;
  updatedAtIso: string;
};

const CONSENT_KEY = 'followauditcue_consent_v1';

export function loadConsentStatus(): ConsentStatus {
  if (typeof window === 'undefined') {
    return {decided: false, adsAllowed: false, updatedAtIso: ''};
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return {decided: false, adsAllowed: false, updatedAtIso: ''};
    const parsed = JSON.parse(raw) as Partial<ConsentStatus>;
    if (typeof parsed.decided === 'boolean' && typeof parsed.adsAllowed === 'boolean') {
      return {
        decided: parsed.decided,
        adsAllowed: parsed.adsAllowed,
        updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : '',
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {decided: false, adsAllowed: false, updatedAtIso: ''};
}

export function saveConsentStatus(adsAllowed: boolean): ConsentStatus {
  const next: ConsentStatus = {
    decided: true,
    adsAllowed,
    updatedAtIso: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  }
  return next;
}

interface CookieConsentBannerProps {
  t: CookieBannerLabels;
  isOpen: boolean;
  initialAdsAllowed: boolean;
  onSave: (adsAllowed: boolean) => void;
  onOpenCookiesPage: () => void;
}

export function CookieConsentBanner({
  t,
  isOpen,
  initialAdsAllowed,
  onSave,
  onOpenCookiesPage,
}: CookieConsentBannerProps) {
  const [showPrefs, setShowPrefs] = useState(false);
  const [adsChecked, setAdsChecked] = useState(initialAdsAllowed);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t.title}
      className="no-print fixed bottom-0 inset-x-0 z-50 border-t border-slate-200 bg-white shadow-lg"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
              <span>{t.title}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.body}{' '}
              <button
                type="button"
                onClick={onOpenCookiesPage}
                className="font-semibold text-[#1E40AF] underline underline-offset-2 hover:text-blue-900"
              >
                {t.policyLink}
              </button>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowPrefs((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.manageBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onSave(false)}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors whitespace-nowrap"
            >
              {t.essentialOnly}
            </button>

            <button
              type="button"
              onClick={() => onSave(true)}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#047857] text-white hover:bg-[#065F46] transition-colors whitespace-nowrap"
            >
              {t.acceptAll}
            </button>
          </div>
        </div>

        {showPrefs && (
          <div className="pt-3 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
              <p className="text-xs font-bold text-slate-900">{t.essentialTitle}</p>
              <p className="mt-1 text-xs text-slate-600">{t.essentialDesc}</p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 flex items-start justify-between gap-3">
              <div>
                <label htmlFor="consent-ads-toggle" className="text-xs font-bold text-slate-900 cursor-pointer">
                  {t.adsTitle}
                </label>
                <p className="mt-1 text-xs text-slate-600">{t.adsDesc}</p>
              </div>
              <input
                id="consent-ads-toggle"
                type="checkbox"
                checked={adsChecked}
                onChange={(e) => setAdsChecked(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#047857] shrink-0"
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => onSave(adsChecked)}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#1E40AF] text-white hover:bg-blue-900 transition-colors whitespace-nowrap"
              >
                {t.savePreferences}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
