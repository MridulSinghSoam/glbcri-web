// ---------------------------------------------------------------------------
// The ONLY place forms talk to the outside world.
//
// V1: if VITE_FORM_ENDPOINT is set (e.g. a Formspree / Web3Forms / Google Apps
//     Script URL), submissions are POSTed there as JSON and the team gets an
//     email. If it is not set, we run in demo mode: the submission is kept in
//     this browser so the flow can be tested end to end.
// V2: point these functions at the admin panel API. No component changes.
// ---------------------------------------------------------------------------

import { SUPABASE_URL, cmsEnabled, headers } from './cms'
import { track } from './track'

import { site } from '../data/site'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
// Messages are emailed to the address shown on the Contact page. With no endpoint
// configured we use FormSubmit's free AJAX API (no account or key needed). The very
// first message sends an activation email to that inbox; click "Activate form" once
// and every message after that is delivered.
const MAIL_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || ENDPOINT || MAIL_ENDPOINT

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
    // storage can be unavailable (private mode); demo mode just skips saving
  }
}

async function post(url, payload) {
  const isFormSubmit = url.includes('formsubmit.co')
  const body = isFormSubmit
    ? { _captcha: 'false', _template: 'table', _replyto: payload.email, ...payload }
    : payload
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`Submission failed (${res.status})`)
  if (isFormSubmit) {
    // FormSubmit answers 200 with { success: "false", message } when something is off.
    const json = await res.json().catch(() => ({}))
    if (String(json.success) === 'false' && !/activat/i.test(json.message || '')) throw new Error(json.message || 'Submission failed')
  }
  return res
}

// Runs every delivery route; succeeds if at least one of them worked, so a problem
// with one (e.g. the admin-panel inbox) no longer makes the whole form show an error.
async function deliver(tasks) {
  const results = await Promise.allSettled(tasks.filter(Boolean).map((t) => t()))
  const ok = results.some((r) => r.status === 'fulfilled' && r.value !== false)
  if (!ok) {
    const err = results.find((r) => r.status === 'rejected')
    throw err ? err.reason : new Error('No delivery route available')
  }
  results.filter((r) => r.status === 'rejected').forEach((r) => console.warn('[forms] one delivery route failed:', r.reason))
}

// V2: every form also lands in the admin panel's Inbox (Supabase `submissions` table).
// The database lets the website ADD entries but never read them back.
async function toInbox(type, data) {
  if (!cmsEnabled) return false
  const res = await fetch(`${SUPABASE_URL}/rest/v1/submissions`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ type, data }),
  })
  if (!res.ok) throw new Error(`Submission failed (${res.status})`)
  return true
}

export async function submitApplication(data) {
  const ref = makeRef()
  const record = { ...data, ref, kind: 'incubation-application', submittedAt: new Date().toISOString() }
  // Files can't go in JSON; we send the deck's name and ask for a link instead.
  if (record.deckFile instanceof File) record.deckFile = record.deckFile.name

  const sent = await toInbox('application', {
    name: data.fullName, email: data.email, phone: data.phone, startup: data.startupName, stage: data.stage, program: data.program,
    sector: data.sector, message: [data.problem, data.solution].filter(Boolean).join('\n\n'), ref, ...record,
  })
  if (sent) track('apply_click', '/apply')
  if (ENDPOINT) {
    await post(ENDPOINT, { _subject: `New incubation application ${ref} — ${data.startupName}`, ...record })
  } else if (!sent) {
    await new Promise((r) => setTimeout(r, 700))
    keepLocally('glbcri:applications', record)
  }
  return { ref }
}

export async function submitContact(data) {
  const name = [data.firstName, data.lastName].filter(Boolean).join(' ')
  const record = { name, email: data.email, phone: data.phone, company: data.company, interest: data.interest, message: data.message, submittedAt: new Date().toISOString() }
  await deliver([
    () => toInbox('contact', record),
    () => post(CONTACT_ENDPOINT, { _subject: `Website message from ${name} — ${data.interest}`, ...record }),
  ])
  return { ok: true }
}

export async function subscribe(email, list = 'events') {
  const record = { email, list, submittedAt: new Date().toISOString() }
  track('subscribe')
  await deliver([
    () => toInbox('subscribe', { email, source: list }),
    () => post(CONTACT_ENDPOINT, { _subject: `New ${list} subscriber`, ...record }),
  ]).catch((e) => {
    keepLocally('glbcri:subscribers', record)
    throw e
  })
  return { ok: true }
}

export async function submitIicReport(data) {
  const ref = `IIC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
  const record = { ref, ...data, submittedAt: new Date().toISOString() }
  await deliver([
    () => toInbox('iic-report', { name: data.coordinator, email: data.email, phone: data.phone, message: `${data.department} · ${data.title} (${data.date})`, ...record }),
    () => post(CONTACT_ENDPOINT, { _subject: `IIC report ${ref} — ${data.department}: ${data.title}`, ...record }),
  ])
  return { ref }
}

export const isDemoMode = !ENDPOINT && !cmsEnabled
