import { watch } from 'vue';
import { useRoute } from 'vue-router';
import { useCampaigns } from './useCampaigns';

const SITE_ORIGIN = 'https://djobrothers.com';
const DYNAMIC_JSONLD_ID = 'djo-dynamic-campaigns-jsonld';

function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return '';
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_ORIGIN}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

function upsertMeta(attrName, attrValue, content) {
  if (typeof document === 'undefined' || !content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function syncDynamicCampaignJsonLd(campaigns) {
  if (typeof document === 'undefined') return;
  let script = document.getElementById(DYNAMIC_JSONLD_ID);

  if (!campaigns || campaigns.length === 0) {
    if (script) script.remove();
    return;
  }

  const imageList = Array.from(
    new Set(
      campaigns
        .map((c) => toAbsoluteUrl(c.mediaType === 'image' ? c.mediaUrl : c.posterUrl))
        .filter(Boolean)
    )
  );

  const itemListElements = campaigns.map((c, idx) => {
    const offerUrl = `${SITE_ORIGIN}/contact?service=${encodeURIComponent(c.targetService || 'Hardware Procurement')}&campaign=${encodeURIComponent(c.id)}`;
    const mediaAbs = toAbsoluteUrl(c.mediaUrl);
    const posterAbs = toAbsoluteUrl(c.posterUrl || c.mediaUrl);

    if (c.mediaType === 'video') {
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'VideoObject',
          name: c.title,
          description: c.subtitle,
          thumbnailUrl: posterAbs,
          contentUrl: mediaAbs,
          embedUrl: `${SITE_ORIGIN}/#featured-campaign`,
          uploadDate: c.startDate ? `${c.startDate}T00:00:00+01:00` : '2026-12-23T00:00:00+01:00',
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        },
      };
    }

    return {
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Product',
        name: c.title,
        description: c.subtitle,
        image: posterAbs,
        brand: { '@type': 'Organization', name: 'DJO Brothers Limited' },
        offers: {
          '@type': 'Offer',
          url: offerUrl,
          availability: 'https://schema.org/InStock',
          seller: { '@id': `${SITE_ORIGIN}/#organization` },
        },
      },
    };
  });

  const payload = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'DJO Brothers Limited — Featured Equipment & Active Promotions',
    numberOfItems: campaigns.length,
    image: imageList,
    itemListElement: itemListElements,
  };

  if (!script) {
    script = document.createElement('script');
    script.id = DYNAMIC_JSONLD_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

/**
 * Automatically keeps canonical URLs, Open Graph metadata, and Schema.org
 * structured data synced with both the active route and live `campaigns.js` ads.
 */
export function useSeo() {
  const route = useRoute();
  const { activeCampaigns } = useCampaigns();

  const updateSeo = () => {
    const cleanPath = route.path === '/' ? '/' : route.path.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`;
    upsertCanonical(canonicalUrl);
    upsertMeta('property', 'og:url', canonicalUrl);

    const active = activeCampaigns.value;
    syncDynamicCampaignJsonLd(active);

    if (route.path === '/' && active.length > 0) {
      const lead = active[0];
      const leadImg = toAbsoluteUrl(lead.posterUrl || lead.mediaUrl);
      const seoTitle = `${lead.title} | DJO Brothers Limited`;
      document.title = seoTitle;
      upsertMeta('name', 'description', `${lead.subtitle} Offered by DJO Brothers Limited — Engineering, Procurement, Marine & Industrial Solutions.`);
      upsertMeta('property', 'og:title', seoTitle);
      upsertMeta('property', 'og:description', lead.subtitle);
      if (leadImg) {
        upsertMeta('property', 'og:image', leadImg);
        upsertMeta('name', 'twitter:image', leadImg);
      }
    } else if (route.meta && route.meta.title) {
      document.title = route.meta.title;
      upsertMeta('property', 'og:title', route.meta.title);
    }
  };

  watch(
    () => [route.fullPath, activeCampaigns.value],
    () => updateSeo(),
    { immediate: true, deep: true }
  );
}
