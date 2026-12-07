// Emails a submission to the inbox through the Fluxwright mail relay (in this project's own design).
// The Gmail credentials live only in the relay. Never throws: the booking/enquiry is already saved by the API.
const RELAY = "https://mail.fluxwright.co/v1/contact";
const startedAt = Date.now();

type Contact = { name: string; email?: string; phone?: string; message: string; subject?: string; fields?: Record<string, unknown> };

export function sendContact(project: string, p: Contact): Promise<boolean> {
  const fields = Object.fromEntries(
    Object.entries(p.fields ?? {}).filter(([, v]) => v != null && String(v).trim() !== "").map(([k, v]) => [k, String(v)]),
  );
  return fetch(RELAY, {
    method: "POST",
    headers: { "content-type": "application/json" },
    // keepalive: the page may navigate away right after a booking.
    keepalive: true,
    body: JSON.stringify({ project, ...p, fields, page: typeof location !== "undefined" ? location.href : undefined, startedAt }),
  })
    .then((r) => r.ok)
    .catch(() => false);
}
