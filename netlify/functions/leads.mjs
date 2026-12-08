import { getStore } from '@netlify/blobs';

const TRACK_LABELS = {
  d2c: 'D2C Brand (BYOB)',
  ai: 'AI Product (BYOP)',
  founders_office: "Founder's Office Intern",
};

const MODULE_LABELS = {
  founders: 'Founders',
  huddle: 'Huddle Room',
  builders: 'Builders',
  your_desk: 'Your Desk',
  four_years: '4-Year & Global',
};

function computeLeadSummary(leadId, events) {
  const sorted = [...events].sort((a, b) =>
    String(a.received_at || a.timestamp).localeCompare(String(b.received_at || b.timestamp))
  );

  let openedGame = false;
  const modulesOpened = new Set();
  let chosenTrack = null;
  let completed = false;
  let ctaClicked = false;
  let shared = false;
  let maxSeconds = 0;
  let fellBack = false;
  let device = 'unknown';
  let geoCity = null;
  let geoRegion = null;
  let utmSource = null;

  for (const ev of sorted) {
    if (ev.event === 'load' || ev.event === 'start') openedGame = true;
    if (ev.event === 'card_open' && ev.module) modulesOpened.add(String(ev.module));
    if (ev.event === 'track_select' && ev.chosen_track) chosenTrack = String(ev.chosen_track);
    if (ev.chosen_track && !chosenTrack) chosenTrack = String(ev.chosen_track);
    if (ev.event === 'complete') completed = true;
    if (ev.event === 'cta_click') ctaClicked = true;
    if (ev.event === 'share') shared = true;
    if (typeof ev.seconds_in_scene === 'number' && ev.seconds_in_scene > maxSeconds) {
      maxSeconds = ev.seconds_in_scene;
    }
    if (ev.fell_back) fellBack = true;
    if (ev.device && ev.device !== 'unknown') device = ev.device;
    if (ev.geo_city) geoCity = ev.geo_city;
    if (ev.geo_region) geoRegion = ev.geo_region;
    if (ev.utm_source) utmSource = ev.utm_source;
  }

  let score = 0;
  if (openedGame) score += 1;
  score += Math.min(4, modulesOpened.size);
  if (chosenTrack) score += 1;
  if (completed) score += 2;
  if (ctaClicked) score += 3;
  if (shared) score += 2;

  const callPriority =
    score >= 5 ? 'TOP_OF_LIST' : score >= 1 ? 'STANDARD' : 'WHATSAPP_RESEND';

  const moduleNames = [...modulesOpened].map((m) => MODULE_LABELS[m] || m);
  const hookParts = [];
  if (chosenTrack) hookParts.push(`Picked ${TRACK_LABELS[chosenTrack] || chosenTrack}`);
  if (moduleNames.length) hookParts.push(`Explored: ${moduleNames.join(', ')}`);
  if (ctaClicked) hookParts.push('Clicked Book Info Session');
  else if (completed) hookParts.push('Saw 5-stage admissions screen');
  if (maxSeconds > 0) hookParts.push(`${maxSeconds}s in scene`);

  return {
    lead_id: leadId,
    score,
    call_priority: callPriority,
    chosen_track: chosenTrack,
    chosen_track_label: chosenTrack ? TRACK_LABELS[chosenTrack] || chosenTrack : null,
    modules_opened: [...modulesOpened],
    completed,
    cta_clicked: ctaClicked,
    shared,
    seconds_in_scene: maxSeconds,
    device,
    fell_back: fellBack,
    geo_city: geoCity,
    geo_region: geoRegion,
    utm_source: utmSource,
    event_count: sorted.length,
    first_seen: sorted[0]?.received_at || sorted[0]?.timestamp || null,
    last_seen: sorted[sorted.length - 1]?.received_at || sorted[sorted.length - 1]?.timestamp || null,
    caller_hook: hookParts.join(' · ') || 'Opened link only',
  };
}

export default async (req) => {
  if (req.method !== 'GET') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const store = getStore('mesa-intent-events');
    const { blobs } = await store.list({ prefix: 'events/' });

    const byLead = new Map();
    const recentBlobs = blobs.slice(-600);
    await Promise.all(
      recentBlobs.map(async (b) => {
        const data = await store.get(b.key, { type: 'json' });
        if (!data || !data.lead_id) return;
        if (!byLead.has(data.lead_id)) byLead.set(data.lead_id, []);
        byLead.get(data.lead_id).push(data);
      })
    );

    const leads = [...byLead.entries()]
      .map(([leadId, events]) => computeLeadSummary(leadId, events))
      .sort((a, b) => b.score - a.score || String(b.last_seen).localeCompare(String(a.last_seen)));

    return Response.json({
      total_leads: leads.length,
      top_priority_count: leads.filter((l) => l.call_priority === 'TOP_OF_LIST').length,
      leads,
    });
  } catch (err) {
    console.error('[leads] blob read error:', err);
    return Response.json({
      total_leads: 0,
      top_priority_count: 0,
      leads: [],
      note: 'Storage not initialized in local Vite mode; deploy on Netlify or run netlify dev.',
    });
  }
};

export const config = {
  path: '/api/leads',
  method: ['GET'],
};
