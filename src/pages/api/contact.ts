export const prerender = false;

import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  const json = (data: object, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  try {
    const body = await request.json().catch(() => null);
    if (!body) return json({ ok: false, error: 'Invalid JSON' }, 400);

    const { name, email, message, website } = body as {
      name?: string;
      email?: string;
      message?: string;
      website?: string;
    };

    // Honeypot — silently succeed to not reveal anti-spam logic
    if (website) return json({ ok: true });

    if (!name || !email || !message) {
      return json({ ok: false, error: 'Missing fields' }, 400);
    }

    const token = import.meta.env.TG_BOT_TOKEN;
    const chatId = import.meta.env.TG_CHAT_ID;

    if (!token || !chatId) {
      return json({ ok: false, error: 'Server not configured' }, 500);
    }

    const text = `📩 Нове повідомлення з форми
👤 Ім'я: ${name}
📧 Email: ${email}
💬 Повідомлення:
${message}`;

    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
      }
    );

    if (!tgRes.ok) {
      const err = await tgRes.text();
      console.error('Telegram API error:', err);
      return json({ ok: false, error: 'Telegram error' }, 502);
    }

    return json({ ok: true });
  } catch (err) {
    console.error('Contact form error:', err);
    return json({ ok: false }, 500);
  }
};
