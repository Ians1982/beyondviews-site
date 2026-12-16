const MEM = new Map();

function cleanSlug(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 64);
}
function cleanText(s) {
  return String(s || "").replace(/[<>"'&]/g, "").trim().slice(0, 90);
}
function emptyRec(slug) {
  return { slug, hubViews: 0, ytClicks: 0, subClicks: 0, videos: {}, searches: {}, daily: {} };
}
async function readRec(env, slug) {
  const k = `stats:${slug}`;
  if (env && env.BV_STATS) {
    const raw = await env.BV_STATS.get(k);
    if (raw) { try { return { ...emptyRec(slug), ...JSON.parse(raw) }; } catch {} }
  }
  return MEM.get(k) || emptyRec(slug);
}
async function writeRec(env, slug, rec) {
  const k = `stats:${slug}`;
  if (env && env.BV_STATS) await env.BV_STATS.put(k, JSON.stringify(rec));
  else MEM.set(k, rec);
}
function topMap(obj, n) {
  return Object.fromEntries(Object.entries(obj || {}).sort((a, b) => b[1] - a[1]).slice(0, n));
}

export async function onRequestGet({ request, env }) {
  const slug = cleanSlug(new URL(request.url).searchParams.get("slug"));
  if (!slug) return new Response(JSON.stringify({ ok: false }), { status: 400, headers: { "content-type": "application/json" } });
  const rec = await readRec(env, slug);
  return new Response(JSON.stringify({ ok: true, storage: env && env.BV_STATS ? "kv" : "edge-memory", ...rec }), {
    headers: { "content-type": "application/json", "cache-control": "no-store", "access-control-allow-origin": "*" }
  });
}

export async function onRequestPost({ request, env }) {
  let body = {};
  try { body = await request.json(); } catch { return new Response(JSON.stringify({ ok: false }), { status: 400 }); }
  const slug = cleanSlug(body.slug);
  const event = cleanSlug(body.event);
  if (!slug || !event) return new Response(JSON.stringify({ ok: false }), { status: 400 });

  const rec = await readRec(env, slug);
  const day = new Date().toISOString().slice(0, 10);
  rec.daily[day] = (rec.daily[day] || 0) + 1;
  rec.daily = Object.fromEntries(Object.keys(rec.daily).sort().slice(-30).map((d) => [d, rec.daily[d]]));

  if (event === "hub_view") rec.hubViews += 1;
  else if (event === "sub_click") rec.subClicks += 1;
  else if (event === "yt_click") {
    rec.ytClicks += 1;
    const t = cleanText(body.title);
    if (t) { rec.videos[t] = (rec.videos[t] || 0) + 1; rec.videos = topMap(rec.videos, 25); }
  } else if (event === "search") {
    const q = cleanText(body.query).toLowerCase();
    if (q.length >= 3) { rec.searches[q] = (rec.searches[q] || 0) + 1; rec.searches = topMap(rec.searches, 25); }
  }
  await writeRec(env, slug, rec);
  return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
}
