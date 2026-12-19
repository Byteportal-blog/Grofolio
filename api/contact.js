export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!scriptUrl) {
    return res.status(500).json({ ok: false, error: 'Missing GOOGLE_APPS_SCRIPT_URL' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const params = new URLSearchParams({
      name: String(body.name || '').trim(),
      email: String(body.email || '').trim(),
      goal: String(body.goal || '').trim(),
      details: String(body.details || '').trim(),
    });

    const upstream = await fetch(scriptUrl, {
      method: 'POST',
      body: params,
    });

    if (!upstream.ok) {
      return res.status(502).json({ ok: false, error: 'Upstream error' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Submission failed' });
  }
}
