import { onRequestGet, onRequestPost } from "./functions/api/ref.js";

const FALLBACK_404 = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 — Beyond Views</title></head><body style="background:#0b1120;color:#f1f5f9;font-family:system-ui,sans-serif;padding:48px;text-align:center"><h1>404 — Page Not Found</h1><p><a href="/" style="color:#38bdf8">Back to Beyond Views</a></p></body></html>`;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/ref") {
      if (request.method === "GET") return onRequestGet({ request, env, ctx });
      if (request.method === "POST") return onRequestPost({ request, env, ctx });
      if (request.method === "OPTIONS") {
        return new Response(null, {
          headers: {
            "access-control-allow-origin": "*",
            "access-control-allow-methods": "GET, POST, OPTIONS",
            "access-control-allow-headers": "content-type"
          }
        });
      }
      return new Response("Method Not Allowed", { status: 405 });
    }

    const res = await env.ASSETS.fetch(request);
    if (res.status === 404) {
      try {
        const pageRes = await env.ASSETS.fetch(new Request(new URL("/404.html", url.origin).toString(), { method: "GET" }));
        if (pageRes && pageRes.ok) {
          const headers = new Headers(pageRes.headers);
          headers.set("cache-control", "no-store");
          return new Response(pageRes.body, {
            status: 404,
            statusText: "Not Found",
            headers
          });
        }
      } catch (_) {}
      return new Response(FALLBACK_404, {
        status: 404,
        statusText: "Not Found",
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }
      });
    }
    return res;
  }
};
