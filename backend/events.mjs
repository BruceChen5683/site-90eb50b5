// Public measurements only. Financial events never enter through this route.
const names = new Set(['page_view','task_start','task_complete','task_error','paywall_shown','cta_click','upgrade_clicked','export','price_view','first_paid_use']);
const pages = new Set(['/','/about/','/contact/','/pricing/','/cookies/','/terms/','/refund/','/privacy/','/sample-report/']);
const hex = bytes => Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2,'0')).join('');
const reply = status => new Response(null, {status,headers:{'Cache-Control':'no-store'}});
export async function receiveEvent(request, env) {
  if (request.method !== 'POST') return reply(405);
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415);
  if (Number(request.headers.get('content-length')) > 4096) return reply(413);
  let event;
  try { const raw = await request.text(); if(raw.length > 4096) return reply(413); event = JSON.parse(raw); } catch { return reply(400); }
  if (!event || !names.has(event.name) || !pages.has(event.path) || !event.props || typeof event.props !== 'object' || Array.isArray(event.props)) return reply(400);
  const props = {};
  const tag = /^[a-z0-9][a-z0-9_.-]{0,39}$/i;
  const variant = /^(?:[a-z0-9][a-z0-9_.-]{0,39}|[a-z][a-z0-9_]{2,15}:[a-z][a-z0-9_]{0,7}(?:,[a-z][a-z0-9_]{2,15}:[a-z][a-z0-9_]{0,7})*)$/;
  for (const [k,v] of Object.entries(event.props)) {
    if (k === 'probe' && v === 1) props.probe = 1;
    if (['entrance','retry'].includes(k) && (v === true || v === 1)) props[k] = v;
    if (typeof v !== 'string') continue;
    if (['attempt_id','ref'].includes(k) && /^[a-f0-9]{16}$/.test(v)) props[k] = v;
    if (k === 'moment' && ['wait','limit','result','export','return','page'].includes(v)) props.moment = v;
    if (k === 'variant' && v.length <= 80 && variant.test(v)) props.variant = v;
    if (['offer_id','reason','where','tool','format','plan_id'].includes(k) && tag.test(v)) props[k] = v;
  }
  const now = Date.now(), minute = Math.floor(now / 60000);
  const visitor = (env.SHIPSITE_ENVIRONMENT === 'preview' && request.headers.get('x-shipsite-qa-visit')) || request.headers.get('cf-connecting-ip') || 'unknown';
  const bucket = hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(`${minute}:${visitor}`)));
  const id = 'evt_' + hex(crypto.getRandomValues(new Uint8Array(8)));
  try {
    const stmt = (sql,...values) => env.DB.prepare(sql).bind(...values);
    const results = await env.DB.batch([
      stmt('DELETE FROM event_rate WHERE expires <= ?',now),
      stmt('INSERT INTO event_rate VALUES (?,1,?) ON CONFLICT(bucket_key) DO UPDATE SET hits=hits+1',bucket,(minute+1)*60000),
      stmt('DELETE FROM shipsite_events WHERE occurred_at < ?',new Date(now-90*86400000).toISOString()),
      stmt("INSERT INTO shipsite_events(id,name,path,props,occurred_at,sid) SELECT ?,?,?,?,?,'' FROM event_rate WHERE bucket_key=? AND hits<=120",id,event.name,event.path,JSON.stringify(props),new Date(now).toISOString(),bucket)
    ]);
    return reply(results[3].meta.changes === 1 ? 204 : 429);
  } catch { return reply(503); }
}
