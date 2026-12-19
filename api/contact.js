export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const scriptUrl = (process.env.GOOGLE_APPS_SCRIPT_URL || '').trim();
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
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: params.toString(),
      redirect: 'follow',
    });

    const text = await upstream.text();
    if (!upstream.ok) {
      return res.status(502).json({
        ok: false,
        error: 'Upstream error',
        status: upstream.status,
        detail: text.slice(0, 200),
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || 'Submission failed' });
  }
}
