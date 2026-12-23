import crypto from 'node:crypto';

const REDIS_KEY = 'fn_portfolio_feedback_list';

function getRedisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ''), token };
}

async function redisCommand(cfg, args) {
  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(args),
  });
  if (!res.ok) {
    throw new Error(`Redis error ${res.status}`);
  }
  return res.json();
}

function isAdminAuthenticated(req) {
  const secret = process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD;
  const cookieHeader = req.headers.cookie || '';
  const match = cookieHeader.match(/(?:^|;\s*)fn_admin_session=([^;]+)/);
  const token = match ? match[1] : null;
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
  const cfg = getRedisConfig();
  if (!cfg) {
    return res.status(200).json({ configured: false, items: [] });
  }

  try {
    if (req.method === 'GET') {
      const data = await redisCommand(cfg, ['GET', REDIS_KEY]);
      const items = data.result ? JSON.parse(data.result) : [];
      return res.status(200).json({ configured: true, items: Array.isArray(items) ? items : [] });
    }

    if (req.method === 'POST') {
      const { name, message, date } = req.body || {};
      const cleanMessage = String(message || '').trim().slice(0, 600);
      if (!cleanMessage) {
        return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
      }
      const cleanName = String(name || '').trim().slice(0, 60) || 'Anonim';
      const cleanDate =
        String(date || '').trim().slice(0, 30) ||
        new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

      const existing = await redisCommand(cfg, ['GET', REDIS_KEY]);
      const items = existing.result ? JSON.parse(existing.result) : [];
      const list = Array.isArray(items) ? items : [];

      const newItem = {
        id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: cleanName,
        message: cleanMessage,
        date: cleanDate,
      };
      list.push(newItem);

      await redisCommand(cfg, ['SET', REDIS_KEY, JSON.stringify(list.slice(-100))]);
      return res.status(201).json({ configured: true, item: newItem });
    }

    if (req.method === 'DELETE') {
      if (!isAdminAuthenticated(req)) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      const { id, clearAll } = req.body || {};
      if (clearAll) {
        await redisCommand(cfg, ['DEL', REDIS_KEY]);
        return res.status(200).json({ configured: true, items: [] });
      }
      const existing = await redisCommand(cfg, ['GET', REDIS_KEY]);
      const items = existing.result ? JSON.parse(existing.result) : [];
      const filtered = (Array.isArray(items) ? items : []).filter((item) => item.id !== id);
      await redisCommand(cfg, ['SET', REDIS_KEY, JSON.stringify(filtered)]);
      return res.status(200).json({ configured: true, items: filtered });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}
