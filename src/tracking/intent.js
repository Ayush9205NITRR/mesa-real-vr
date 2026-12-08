function detectDevice() {
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iPad|iPhone|iPod/i.test(ua)) return 'ios';
  return 'desktop';
}

function makeUuid() {
  if (crypto && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function createIntentTracker() {
  const params = new URLSearchParams(window.location.search);
  const leadId = params.get('lead') || params.get('lead_id') || 'demo-lead';
  const utmSource = params.get('utm_source') || null;
  const utmCampaign = params.get('utm_campaign') || null;
  const sessionId = makeUuid();
  const device = detectDevice();
  const startedAt = Date.now();
  let fellBack = false;

  function secondsInScene() {
    return Math.max(0, Math.round((Date.now() - startedAt) / 1000));
  }

  function setFellBack(v) {
    fellBack = Boolean(v);
  }

  function track(event, extra = {}) {
    const payload = {
      lead_id: leadId,
      session_id: sessionId,
      event,
      module: extra.module ?? null,
      chosen_track: extra.chosen_track ?? null,
      grad_year: extra.grad_year ?? null,
      traits: extra.traits ?? null,
      seconds_in_scene: secondsInScene(),
      device,
      fell_back: fellBack,
      utm_source: utmSource,
      utm_campaign: utmCampaign,
      timestamp: new Date().toISOString(),
    };

    const body = JSON.stringify(payload);
    if (event === 'exit' && navigator.sendBeacon) {
      try {
        const blob = new Blob([body], { type: 'application/json' });
        navigator.sendBeacon('/api/intent', blob);
        return;
      } catch {
        // fall through to fetch
      }
    }

    fetch('/api/intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {
      // Non-blocking in local/offline mode
    });
  }

  window.addEventListener('pagehide', () => track('exit'));

  return { leadId, sessionId, device, track, setFellBack, secondsInScene };
}
