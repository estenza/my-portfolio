const counterId = Number(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || '115102450');
const scriptUrl = 'https://mc.yandex.ru/metrika/tag.js';

let initialized = false;
let lastUrl;

function canTrack() {
  if (typeof window === 'undefined' || process.env.NODE_ENV !== 'production') return false;
  const host = window.location.hostname;
  return Number.isSafeInteger(counterId) && counterId > 0 &&
    host !== 'localhost' && host !== '127.0.0.1' && host !== '[::1]' &&
    !navigator.webdriver;
}

// Keep campaign attribution while excluding arbitrary query values and fragments.
function safeUrl(rawUrl) {
  try {
    const url = new URL(rawUrl, window.location.origin);
    const params = new URLSearchParams();
    for (const [key, value] of url.searchParams) {
      if (/^(utm_(source|medium|campaign|content|term)|yclid|gclid)$/i.test(key) &&
          value.length <= 256 && !value.includes('@')) params.append(key, value);
    }
    return `${url.origin}${url.pathname}${params.size ? `?${params}` : ''}`;
  } catch {
    return undefined;
  }
}

export function trackMetrikaPage(url) {
  if (!canTrack()) return;
  const pageUrl = safeUrl(url);
  if (!pageUrl || pageUrl === lastUrl) return;

  if (!initialized) {
    if (!window.ym) {
      const queue = function () { (queue.a = queue.a || []).push(arguments); };
      queue.l = Date.now();
      window.ym = queue;
      const script = document.createElement('script');
      script.async = true;
      script.src = scriptUrl;
      document.head.appendChild(script);
    }
    window.ym(counterId, 'init', {
      defer: true,
      clickmap: false,
      trackLinks: false,
      webvisor: false,
      accurateTrackBounce: true,
    });
    initialized = true;
  }

  const referer = lastUrl || (document.referrer ? safeUrl(document.referrer) : undefined);
  window.ym(counterId, 'hit', pageUrl, { referer });
  lastUrl = pageUrl;
}
