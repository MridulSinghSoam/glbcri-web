// ---------------------------------------------------------------------------
// The ONLY place forms talk to the outside world.
//
// V1: if VITE_FORM_ENDPOINT is set (e.g. a Formspree / Web3Forms / Google Apps
//     Script URL), submissions are POSTed there as JSON and the team gets an
//     email. If it is not set, we run in demo mode: the submission is kept in
//     this browser so the flow can be tested end to end.
// V2: point these functions at the admin panel API. No component changes.
// ---------------------------------------------------------------------------

import { cmsEnabled } from './cms'
import { track } from './track'

// All forms post to our own Vercel function (api/submit.js), which emails the inbox
// (oa.glbcri@glbitm.ac.in, via FormSubmit) and saves to the admin panel from Vercel's
// servers. Sending from the browser hung for visitors whose internet provider blocks
// formsubmit.co or supabase.co. Optional extra route: VITE_FORM_ENDPOINT (e.g. Formspree).
const SUBMIT_URL = '/api/submit'
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const TIMEOUT_MS = 15000

function makeRef() {
  const n = Math.floor(1000 + Math.random() * 9000)
  return `GLB-${new Date().getFullYear()}-${n}`
}

function keepLocally(key, record) {
  try {
    const list = JSON.parse(localStorage.getItem(key) || '[]')
    list.push(record)
    localStorage.setItem(key, JSON.stringify(list))
  } catch {
    // storage can be unavailable (private mode)
  }
}

// fetch that gives up after TIMEOUT_MS, so a form can never hang on "Sending…".
async function postJson(url, body) {
  const ac = new AbortController()
  const timer = setTimeout(() => ac.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: ac.signal,
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok || json.ok === false) throw new Error(json.error || `Submission failed (${res.status})`)
    return json
  } catch (e) {
    throw e.name === 'AbortError' ? new Error('Submission timed out') : e
  } finally {
    clearTimeout(timer)
  }
}

// Sends one submission. Succeeds if our server delivered it (email or inbox) or, when
// configured, the extra endpoint accepted it.
async function sendForm(type, data, subject) {
  const tasks = [postJson(SUBMIT_URL, { type, data, subject, email: data.email })]
  if (ENDPOINT) tasks.push(postJson(ENDPOINT, { _subject: subject, ...data }))
  const results = await Promise.allSettled(tasks)
  if (!results.some((r) => r.status === 'fulfilled')) throw results[0].reason
  results.filter((r) => r.status === 'rejected').forEach((r) => console.warn('[forms] one delivery route failed:', r.reason))
  results.filter((r) => r.status === 'fulfilled').forEach((r) => r.value?.email?.note?.startsWith('activation') && console.info('[forms] FormSubmit activation pending — click "Activate Form" in the inbox.'))
}

export async function submitApplication(data) {
  const ref = makeRef()
  const record = { ...data, ref, submittedAt: new Date().toISOString() }
  // Files can't go in JSON; we send the deck's name and ask for a link instead.
  if (record.deckFile instanceof File) record.deckFile = record.deckFile.name
  await sendForm('application', {
    name: data.fullName, email: data.email, phone: data.phone, startup: data.startupName, stage: data.stage, program: data.program,
    sector: data.sector, message: [data.problem, data.solution].filter(Boolean).join('\n\n'), ...record,
  }, `New incubation application ${ref} — ${data.startupName}`)
  track('apply_click', '/apply')
  return { ref }
}

export async function submitContact(data) {
  const name = [data.firstName, data.lastName].filter(Boolean).join(' ')
  const record = { name, email: data.email, phone: data.phone, company: data.company, interest: data.interest, message: data.message, submittedAt: new Date().toISOString() }
  await sendForm('contact', record, `Website message from ${name} — ${data.interest}`)
  return { ok: true }
}

export async function subscribe(email, list = 'events') {
  const record = { email, source: list, submittedAt: new Date().toISOString() }
  track('subscribe')
  await sendForm('subscribe', record, `New ${list} subscriber`).catch((e) => {
    keepLocally('glbcri:subscribers', record)
    throw e
  })
  return { ok: true }
}

export async function submitIicReport(data) {
  const ref = `IIC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
  const record = { ref, name: data.coordinator, message: `${data.department} · ${data.title} (${data.date})`, ...data, submittedAt: new Date().toISOString() }
  await sendForm('iic-report', record, `IIC report ${ref} — ${data.department}: ${data.title}`)
  return { ref }
}

export const isDemoMode = !ENDPOINT && !cmsEnabled
