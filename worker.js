import { onRequestGet, onRequestPost } from "./functions/api/ref.js";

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
      const notFoundReq = new Request(new URL("/404.html", url.origin).toString(), {
        method: "GET",
        headers: request.headers
      });
      const notFoundRes = await env.ASSETS.fetch(notFoundReq);
      const headers = new Headers(notFoundRes.headers);
      headers.set("cache-control", "no-store");
      return new Response(notFoundRes.body, {
        status: 404,
        statusText: "Not Found",
        headers
      });
    }
    return res;
  }
};
