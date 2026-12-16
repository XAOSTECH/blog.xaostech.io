import type { APIRoute } from 'astro';
import { env as cfEnv } from 'cloudflare:workers';

export const GET: APIRoute = async ({ params }) => {
  const username = params.username;
  if (!username) {
    return new Response(JSON.stringify({ error: 'Username required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const api = (cfEnv as { API?: { fetch: typeof fetch } }).API;
  if (!api) {
    return new Response(JSON.stringify({ error: 'API service not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    return await api.fetch(`https://api.xaostech.io/blog/authors/${encodeURIComponent(username)}`);
  } catch (error) {
    console.error('[blog] Author proxy failed:', error);
    return new Response(JSON.stringify({ error: 'Author proxy failed' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
