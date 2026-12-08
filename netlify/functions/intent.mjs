import { getStore } from '@netlify/blobs';

const ALLOWED_EVENTS = new Set([
  'load',
  'start',
  'card_open',
  'card_close',
  'track_select',
  'complete',
  'cta_click',
  'share',
  'exit',
]);

export default async (req, context) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const event = String(body.event || '').trim();
  if (!ALLOWED_EVENTS.has(event)) {
    return Response.json({ error: 'Unsupported event type' }, { status: 400 });
  }

  const leadId = String(body.lead_id || 'anonymous').slice(0, 80).replace(/[^a-zA-Z0-9._@-]/g, '_');
  const sessionId = String(body.session_id || crypto.randomUUID()).slice(0, 64);
  const nowIso = new Date().toISOString();

  const record = {
    lead_id: leadId,
    session_id: sessionId,
    event,
    module: body.module ?? null,
    chosen_track: body.chosen_track ?? null,
    grad_year: body.grad_year ?? null,
    traits: Array.isArray(body.traits) ? body.traits.slice(0, 6) : null,
    seconds_in_scene: Number.isFinite(Number(body.seconds_in_scene))
      ? Math.max(0, Math.round(Number(body.seconds_in_scene)))
      : 0,
    device: String(body.device || 'unknown').slice(0, 24),
    fell_back: Boolean(body.fell_back),
    utm_source: body.utm_source ? String(body.utm_source).slice(0, 64) : null,
    utm_campaign: body.utm_campaign ? String(body.utm_campaign).slice(0, 64) : null,
    geo_city: context?.geo?.city ?? null,
    geo_region: context?.geo?.subdivision?.name ?? null,
    geo_country: context?.geo?.country?.code ?? null,
    timestamp: body.timestamp || nowIso,
    received_at: nowIso,
  };

  try {
    const store = getStore('mesa-intent-events');
    const key = `events/${leadId}/${Date.now()}_${crypto.randomUUID().slice(0, 8)}.json`;
    await store.setJSON(key, record);
    return Response.json({ ok: true, key }, { status: 201 });
  } catch (err) {
    console.error('[intent] blob write error:', err);
    return Response.json({ ok: false, error: 'Storage unavailable', record }, { status: 202 });
  }
};

export const config = {
  path: '/api/intent',
  method: ['POST', 'OPTIONS'],
};
