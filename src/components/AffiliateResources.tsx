import {useState} from 'react';
import {ExternalLink, ShoppingBag} from 'lucide-react';
import {
  AFFILIATE_PRODUCTS,
  buildAmazonEsSearchUrl,
  enforceAmazonEsAffiliateUrl,
} from '@/src/constants/affiliate';
import type {Translations} from '@/src/i18n/types';

interface AffiliateResourcesProps {
  t: Translations['affiliate'];
}

export function AffiliateResources({t}: AffiliateResourcesProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-labelledby="affiliate-resources-heading"
      className="no-print rounded-xl border border-slate-200 bg-white p-6 md:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h2
            id="affiliate-resources-heading"
            className="text-xl font-bold text-slate-900 tracking-tight"
          >
            {t.title}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">{t.subtitle}</p>
        </div>
        <p className="text-xs text-slate-500 max-w-md leading-relaxed">{t.disclosure}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {t.items.map((item) => {
          const config = AFFILIATE_PRODUCTS[item.id];
          const rawUrl = buildAmazonEsSearchUrl(config.amazonSearchQuery);
          const affiliateHref = enforceAmazonEsAffiliateUrl(rawUrl, config.amazonSearchQuery);
          const hasFailed = Boolean(failedImages[item.id]);

          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] overflow-hidden"
            >
              <div>
                <a
                  href={affiliateHref}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  aria-label={`${item.title} — ${item.ctaLabel}`}
                  className="block aspect-[4/3] w-full bg-slate-100 border-b border-slate-200 overflow-hidden group"
                >
                  {hasFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 p-4 text-center">
                      <ShoppingBag className="w-7 h-7" aria-hidden="true" />
                      <span className="text-xs font-medium">{item.title}</span>
                    </div>
                  ) : (
                    <img
                      src={config.imagePath}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  )}
                </a>

                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-medium text-[#1E40AF] truncate">{item.category}</span>
                    <span className="font-mono font-bold text-sm text-slate-900 tabular-nums whitespace-nowrap shrink-0">
                      {item.pricePrefix} {config.indicativePriceEur}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1">
                <a
                  href={affiliateHref}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-lg bg-[#047857] text-white hover:bg-[#065F46] transition-colors whitespace-nowrap"
                >
                  <span>{item.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
