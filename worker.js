// Password gate for the demo. Only the password is checked; the username field can be left empty.
// The password comes from the DEMO_PASSWORD secret. If it is not set, the site stays locked.
function passwordFrom(header) {
  if (!header.startsWith('Basic ')) return '';
  try {
    const decoded = atob(header.slice(6));
    return decoded.slice(decoded.indexOf(':') + 1);
  } catch {
    return '';
  }
}

export default {
  async fetch(request, env) {
    const given = passwordFrom(request.headers.get('Authorization') || '');
    if (!env.DEMO_PASSWORD || given !== env.DEMO_PASSWORD) {
      return new Response('Password required', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Monthio demo", charset="UTF-8"',
          'Cache-Control': 'no-store',
        },
      });
    }
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    out.headers.set('Cache-Control', 'private, no-store');
    return out;
  },
};
