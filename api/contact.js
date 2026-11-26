export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, message, website } = req.body || {};

  if (website) return res.status(204).end(); // honeypot: bots fill this in

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email || "")) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM,
      to: process.env.CONTACT_TO,
      reply_to: email,
      subject: `Website message from ${name}`,
      text: message,
    }),
  });

  if (!r.ok) return res.status(502).json({ error: "Could not send" });
  res.json({ ok: true });
}
