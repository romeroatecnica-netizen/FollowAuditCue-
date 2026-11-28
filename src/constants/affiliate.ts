export const AMAZON_ES_ORIGIN = 'https://www.amazon.es';
export const AMAZON_AFFILIATE_TAG = 'bastelar-21';

export type AffiliateProductId = 'earbuds' | 'powerbank' | 'ringlight' | 'ssd';

export interface AffiliateProductConfig {
  id: AffiliateProductId;
  imagePath: string;
  indicativePriceEur: string;
  amazonSearchQuery: string;
}

/**
 * Builds a canonical Amazon Spain (amazon.es) search URL with the centralized affiliate tag.
 */
export function buildAmazonEsSearchUrl(searchQuery: string): string {
  const url = new URL('/s', AMAZON_ES_ORIGIN);
  url.searchParams.set('k', searchQuery.trim());
  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return url.toString();
}

/**
 * Forces any product/Amazon URL to exclusively use https://www.amazon.es and tag=bastelar-21.
 */
export function enforceAmazonEsAffiliateUrl(rawUrl: string, fallbackQuery = 'tecnologia'): string {
  try {
    const parsed = new URL(rawUrl);
    if (!parsed.hostname.includes('amazon.')) {
      return buildAmazonEsSearchUrl(fallbackQuery);
    }
    const enforced = new URL(`${parsed.pathname}${parsed.search}`, AMAZON_ES_ORIGIN);
    enforced.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return enforced.toString();
  } catch {
    return buildAmazonEsSearchUrl(fallbackQuery);
  }
}

export const AFFILIATE_PRODUCTS: Record<AffiliateProductId, AffiliateProductConfig> = {
  earbuds: {
    id: 'earbuds',
    imagePath: '/src/assets/images/product_wireless_earbuds_1795878276229.jpg',
    indicativePriceEur: '39,99 €',
    amazonSearchQuery: 'auriculares inalambricos bluetooth cancelacion ruido',
  },
  powerbank: {
    id: 'powerbank',
    imagePath: '/src/assets/images/product_power_bank_1795878277200.jpg',
    indicativePriceEur: '26,99 €',
    amazonSearchQuery: 'bateria externa 20000mah carga rapida usb c',
  },
  ringlight: {
    id: 'ringlight',
    imagePath: '/src/assets/images/product_ring_light_1795878276998.jpg',
    indicativePriceEur: '24,99 €',
    amazonSearchQuery: 'aro de luz led tripode movil',
  },
  ssd: {
    id: 'ssd',
    imagePath: '/src/assets/images/product_external_ssd_1795878277773.jpg',
    indicativePriceEur: '74,99 €',
    amazonSearchQuery: 'disco duro ssd externo 1tb usb c',
  },
};
