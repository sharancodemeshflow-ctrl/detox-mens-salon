import { useEffect } from 'react';
import { SEO_CONFIG } from '../data/seoData';

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function setLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export default function SEOHead({ pageKey, jsonLd }) {
  useEffect(() => {
    const pageMeta = SEO_CONFIG.pages[pageKey] || SEO_CONFIG.pages.home;
    const canonicalUrl = `${SEO_CONFIG.siteUrl}${pageMeta.path}`;
    const imageUrl = `${SEO_CONFIG.siteUrl}${SEO_CONFIG.defaultImage}`;

    document.title = pageMeta.title;

    setMeta('meta[name="description"]', {
      name: 'description',
      content: pageMeta.description,
    });

    setMeta('meta[name="keywords"]', {
      name: 'keywords',
      content: pageMeta.keywords.join(', '),
    });

    setLink('canonical', canonicalUrl);

    // Open Graph
    setMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: pageMeta.title,
    });
    setMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: pageMeta.description,
    });
    setMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonicalUrl,
    });
    setMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: imageUrl,
    });

    // Twitter
    setMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: pageMeta.title,
    });
    setMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: pageMeta.description,
    });
    setMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: imageUrl,
    });

    // LocalBusiness / HairSalon JSON-LD
    if (jsonLd) {
      let script = document.head.querySelector('script[data-schema="salon"]');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.setAttribute('data-schema', 'salon');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    }
  }, [pageKey, jsonLd]);

  return null;
}
