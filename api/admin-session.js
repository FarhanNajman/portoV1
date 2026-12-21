import crypto from 'node:crypto';

function verifyToken(token, secret) {
  if (!token || !secret || !token.includes('.')) return false;
  const [payload, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const bufA = Buffer.from(sig);
  const bufB = Buffer.from(expectedSig);
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) return false;

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return typeof data.exp === 'number' && data.exp > Date.now();
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method === 'DELETE' || req.method === 'POST') {
    res.setHeader('Set-Cookie', 'fn_admin_session=; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age=0');
    return res.status(200).json({ ok: true });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secret = process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD;
  const cookieHeader = req.headers.cookie || '';
  const match = cookieHeader.match(/(?:^|;\s*)fn_admin_session=([^;]+)/);
  const token = match ? match[1] : null;

  const authenticated = verifyToken(token, secret);
  return res.status(200).json({ authenticated });
}
