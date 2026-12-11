export interface TripDetails {
  loc: string;
  date: string;
  dur: string;
  rew: string;
}

export const DEFAULT_TRIP: TripDetails = {
  loc: 'That abandoned factory',
  date: 'Saturday at 2:00 PM',
  dur: '90 minutes',
  rew: 'food & drinks after',
};

export function readTripFromUrl(): TripDetails {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_TRIP };
  }
  const params = new URLSearchParams(window.location.search);
  const clean = (key: keyof TripDetails) => {
    const raw = params.get(key);
    if (!raw) return DEFAULT_TRIP[key];
    const trimmed = raw.trim();
    return trimmed.length > 0 ? trimmed.slice(0, 120) : DEFAULT_TRIP[key];
  };

  return {
    loc: clean('loc'),
    date: clean('date'),
    dur: clean('dur'),
    rew: clean('rew'),
  };
}

export function buildTripUrl(details: TripDetails): string {
  const url = new URL(window.location.href);
  const params = new URLSearchParams();

  const keys: (keyof TripDetails)[] = ['loc', 'date', 'dur', 'rew'];
  for (const key of keys) {
    const value = details[key].trim();
    if (value && value !== DEFAULT_TRIP[key]) {
      params.set(key, value);
    } else if (value) {
      // Include explicit params when generating a custom share link so recipients always see exact details
      params.set(key, value);
    }
  }

  url.search = params.toString();
  return url.toString();
}

export function syncUrlWithTrip(details: TripDetails): string {
  const nextUrl = buildTripUrl(details);
  if (typeof window !== 'undefined' && window.history?.replaceState) {
    window.history.replaceState({}, '', nextUrl);
  }
  return nextUrl;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted iframe contexts
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
