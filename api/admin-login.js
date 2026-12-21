import crypto from 'node:crypto';

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SECRET || expectedPass;

  if (!expectedUser || !expectedPass || !secret) {
    return res.status(503).json({
      error: 'Admin environment variables (ADMIN_USERNAME, ADMIN_PASSWORD) are not configured on Vercel.',
    });
  }

  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const userOk = safeEqual(username.trim(), expectedUser.trim());
  const passOk = safeEqual(password, expectedPass);

  if (!userOk || !passOk) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const exp = Date.now() + 1000 * 60 * 60 * 24; // 24 hours
  const payload = Buffer.from(JSON.stringify({ user: expectedUser, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const token = `${payload}.${sig}`;

  res.setHeader(
    'Set-Cookie',
    `fn_admin_session=${token}; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age=86400`
  );
  return res.status(200).json({ ok: true });
}
