// Vercel serverless function: POST /api/submit
//
// Every website form (contact, newsletter, IIC report, application) posts here, and this
// function delivers it from Vercel's servers:
//   1. emails it to the inbox via FormSubmit (https://formsubmit.co, no account needed), and
//   2. saves it to the admin panel's Supabase `submissions` table.
// Doing this server-side matters in India: some internet providers block supabase.co and
// formsubmit.co, which made the form hang on "Sending…" in visitors' browsers.
//
// Body: { type, data, subject, email }. Answers { ok, email, inbox } — ok is true if at least
// one delivery worked.
//
// GET /api/submit is a health check: it only tests that both services are reachable.

const MAIL_TO = process.env.CONTACT_EMAIL || 'oa.glbcri@glbitm.ac.in'
const SITE = process.env.SITE_URL || 'https://glbcri.org'
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://gwvfqwopylwldbrjcsaq.supabase.co'
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY || 'sb_publishable_wcw7CazJpnjEdRpKkqKwcA_8OXTOLHo'

async function withTimeout(promiseFn, ms = 9000) {
  const ac = new AbortController()
  const t = setTimeout(() => ac.abort(), ms)
  try {
    return await promiseFn(ac.signal)
  } finally {
    clearTimeout(t)
  }
}

async function sendEmail({ subject, email, data, type }, origin) {
  const res = await withTimeout((signal) =>
    fetch(`https://formsubmit.co/ajax/${MAIL_TO}`, {
      method: 'POST',
      signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: origin, Referer: `${origin}/contact` },
      body: JSON.stringify({ _subject: subject || `New ${type} from the GLBCRI website`, _template: 'table', _captcha: 'false', ...(email ? { _replyto: email } : {}), ...flatten(data) }),
    }),
  )
  const json = await res.json().catch(() => ({}))
  // First message to a new address: FormSubmit emails an "Activate Form" link instead of delivering.
  if (String(json.success) === 'false') return /activat/i.test(json.message || '') ? { ok: true, note: 'activation pending: ' + json.message } : { ok: false, note: json.message || 'not delivered' }
  return { ok: res.ok, note: res.ok ? 'sent' : `status ${res.status}` }
}

async function saveToInbox({ type, data }) {
  const res = await withTimeout((signal) =>
    fetch(`${SUPABASE_URL}/rest/v1/submissions`, {
      method: 'POST',
      signal,
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ type, data }),
    }),
  )
  return { ok: res.ok, note: res.ok ? 'saved' : `status ${res.status}` }
}

// FormSubmit shows nested objects badly; keep values as plain strings.
function flatten(data = {}) {
  const out = {}
  for (const [k, v] of Object.entries(data)) out[k] = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v)
  return out
}

const settle = (p) => p.then((r) => r, (e) => ({ ok: false, note: e.name === 'AbortError' ? 'timed out' : String(e.message || e) }))

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const [mail, db] = await Promise.all([
      settle(withTimeout((signal) => fetch('https://formsubmit.co/', { method: 'HEAD', signal }).then((r) => ({ ok: r.status < 500, note: `status ${r.status}` })))),
      settle(withTimeout((signal) => fetch(`${SUPABASE_URL}/rest/v1/`, { headers: { apikey: SUPABASE_KEY }, signal }).then((r) => ({ ok: r.status < 500, note: `status ${r.status}` })))),
    ])
    res.status(200).json({ formsubmit: mail, supabase: db, mailTo: MAIL_TO })
    return
  }
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Use POST' })
    return
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  const { type = 'contact', data = {} } = body
  if (!data || typeof data !== 'object') {
    res.status(400).json({ ok: false, error: 'Missing data' })
    return
  }
  const origin = req.headers.origin || SITE

  const [email, inbox] = await Promise.all([settle(sendEmail(body, origin)), settle(saveToInbox({ type, data }))])
  const ok = email.ok || inbox.ok
  if (!ok) console.error('[submit] both deliveries failed', { email, inbox })
  res.status(ok ? 200 : 502).json({ ok, email, inbox })
}
