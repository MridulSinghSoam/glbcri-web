// About (vision, directors, MoUs) and IIC & E-Cell pages, rebuilt from the old glbcri.org.
import { useMemo, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from '../components/Icon'
import { Initials, PageHero, Photo } from '../components/ui'
import { Lightbox } from './Media'
import { useSeo } from '../lib/useSeo'
import { submitIicReport } from '../lib/api'
import {
  achievements, ambassadors, directors, ecell, expoPhotos, facultyMembers, iic, iicReportOptions, mission, mous,
  policies, studentMembers, udyamiEvents, udyamiTeam, vision, yukti,
} from '../data/institute'

/* ───────────── Shared pieces ───────────── */

const aboutTabs = [
  ['/about', 'About GLBCRI'],
  ['/about/vision-mission', 'Vision & mission'],
  ['/about/directors', 'Directors'],
  ['/about/mous', 'Academia MoUs'],
]

const iicTabs = [
  ['/iic', 'About IIC 8.0'],
  ['/iic/achievements', 'Achievements'],
  ['/iic/members', 'Members'],
  ['/iic/innovation-ambassadors', 'Innovation Ambassadors'],
  ['/iic/yukti', 'Yukti'],
  ['/iic/submit-report', 'Submit report'],
  ['/e-cell', 'E-Cell & Udyami Cell'],
]

export function SubNav({ tabs, label }) {
  return (
    <nav aria-label={label} className="border-b border-ink/5 bg-cream">
      <div className="container-x flex flex-wrap gap-1 py-3">
        {tabs.map(([to, text]) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-gold-800 text-white' : 'text-ink-soft hover:bg-ink/[0.05]'}`
            }
          >
            {text}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export const AboutTabs = () => <SubNav tabs={aboutTabs} label="About GLBCRI" />
const IicTabs = () => <SubNav tabs={iicTabs} label="IIC and E-Cell" />

// Grid of photos that open in the shared full-screen viewer.
function PhotoGrid({ photos, caption, className = 'grid grid-cols-2 gap-3 sm:grid-cols-3' }) {
  const [open, setOpen] = useState(-1)
  const items = photos.map((p) => (typeof p === 'string' ? { src: p, caption } : p))
  if (!items.length) return null
  return (
    <>
      <div className={className}>
        {items.map((p, i) => (
          <button key={p.src} onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${p.caption}`} className="group overflow-hidden rounded-xl bg-gold-50">
            <Photo src={p.src} alt={p.caption} className="aspect-[4/3] h-full w-full object-cover transition duration-300 group-hover:scale-105" />
          </button>
        ))}
      </div>
      {open >= 0 && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(-1)} />}
    </>
  )
}

function Facts({ facts }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 rounded-xl bg-gold-50 p-4 text-sm sm:grid-cols-2">
      {facts.map(([k, v]) => (
        <div key={k}>
          <dt className="text-xs font-semibold uppercase tracking-wide text-ink-mute">{k}</dt>
          <dd className="mt-0.5 font-semibold text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function Story({ item }) {
  return (
    <article className="card grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr]">
      <div>
        {item.date && <span className="chip"><Icon name="calendar" className="h-3.5 w-3.5" /> {item.date}</span>}
        <h3 className="mt-3 text-xl font-extrabold leading-snug sm:text-2xl">{item.title}</h3>
        {item.body && <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.body}</p>}
        {item.facts && <div className="mt-4"><Facts facts={item.facts} /></div>}
        {item.link && (
          <a href={item.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 hover:underline">
            Read on LinkedIn <Icon name="external" className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
      {item.photos?.length > 0 && (
        <PhotoGrid photos={item.photos} caption={item.title} className={`grid gap-3 self-start ${item.photos.length === 1 ? '' : 'grid-cols-2'}`} />
      )}
    </article>
  )
}

function ListCard({ icon, title, items }) {
  return (
    <div className="card p-6 sm:p-8">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-50 text-gold-700"><Icon name={icon} /></span>
      <h2 className="mt-4 text-2xl font-extrabold">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" strokeWidth={2.4} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Table({ head, rows, caption }) {
  return (
    <>
      <ul className="card divide-y divide-ink/5 overflow-hidden sm:hidden" aria-label={caption}>
        {rows.map((r, i) => (
          <li key={i} className="flex gap-3 p-4 text-sm">
            <span className="w-6 shrink-0 text-ink-mute">{r[0]}</span>
            <span className="min-w-0">
              <span className="block font-semibold text-ink">{r[1]}</span>
              <span className="block text-ink-soft">{r.slice(2).join(' · ')}</span>
            </span>
          </li>
        ))}
      </ul>
    <div className="card hidden overflow-hidden sm:block">
      <div>
        <table className="w-full text-left text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead className="bg-gold-950 text-xs uppercase tracking-wide text-gold-100">
            <tr>{head.map((h) => <th key={h} scope="col" className="px-5 py-3.5 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-ink/5 odd:bg-white even:bg-cream/60">
                {r.map((c, j) => <td key={j} className={`px-5 py-3.5 ${j === 1 ? 'font-semibold text-ink' : 'text-ink-soft'}`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </>
  )
}

function PersonGrid({ names, cols = 'sm:grid-cols-2 lg:grid-cols-4' }) {
  return (
    <ul className={`grid gap-3 ${cols}`}>
      {names.map((n) => (
        <li key={n} className="card flex items-center gap-3 p-4">
          <Initials name={n} className="h-10 w-10 text-sm" />
          <span className="text-sm font-semibold">{n}</span>
        </li>
      ))}
    </ul>
  )
}

const fmt = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
const TODAY = new Date().toISOString().slice(0, 10)

/* ───────────── About pages ───────────── */

export function VisionMission() {
  useSeo('Vision, mission & policies', 'The vision, mission and policies of GL Bajaj Centre for Research and Incubation (GLBCRI).')
  return (
    <>
      <PageHero eyebrow="About GLBCRI" title="Vision, mission & policies" sub="Why GLBCRI exists, and the commitments that guide how we support founders." />
      <AboutTabs />
      <section className="container-x section">
        <figure className="relative overflow-hidden rounded-3xl bg-gold-950 p-8 text-white sm:p-14">
          <div className="glow -right-20 -top-20 h-72 w-72 bg-gold-500/30" />
          <span className="chip bg-white/10 text-gold-200"><Icon name="spark" className="h-3.5 w-3.5" /> Our vision</span>
          <blockquote className="relative mt-5 max-w-4xl font-display text-2xl font-extrabold leading-snug sm:text-4xl">“{vision}”</blockquote>
        </figure>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ListCard icon="rocket" title="Mission" items={mission} />
          <ListCard icon="shield" title="Policies" items={policies} />
        </div>
      </section>
      <section className="container-x pb-16 sm:pb-24">
        <h2 className="text-2xl font-extrabold">Startup Expo at GLBCRI</h2>
        <div className="mt-6"><PhotoGrid photos={expoPhotos} className="grid grid-cols-2 gap-3 md:grid-cols-3" /></div>
      </section>
    </>
  )
}

export function Directors() {
  useSeo('Directors', 'Directors of GL Bajaj Centre for Research and Incubation (GLBCRI).')
  return (
    <>
      <PageHero eyebrow="About GLBCRI" title="Directors" sub="The board that steers GL Bajaj Centre for Research and Incubation." />
      <AboutTabs />
      <section className="container-x section">
        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          {directors.map((d) => (
            <div key={d.name} className="card flex flex-col items-center p-8 text-center">
              <Initials name={d.name.replace(/^(Shri|Smt\.)\s*/, '')} className="h-20 w-20 text-2xl" />
              <h2 className="mt-5 text-xl font-extrabold">{d.name}</h2>
              <p className="mt-1 text-sm font-semibold text-gold-700">{d.role}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-ink-soft">
          Meet the people who run GLBCRI day to day on the <Link to="/about#team" className="font-semibold text-gold-700 hover:underline">team page</Link>.
        </p>
      </section>
    </>
  )
}

export function Mous() {
  useSeo('Academia & industry MoUs', 'Memoranda of understanding signed by GLBCRI with industry, incubators and government agencies.')
  const [cat, setCat] = useState('All')
  const cats = ['All', ...new Set(mous.map((m) => m.category))]
  const list = mous.filter((m) => cat === 'All' || m.category === cat).sort((a, b) => b.signed.localeCompare(a.signed))
  return (
    <>
      <PageHero eyebrow="About GLBCRI" title="Academia & industry MoUs" sub={`${mous.length} partnerships with industry, incubators and government agencies that open doors for our founders.`} />
      <AboutTabs />
      <section className="container-x section">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-gold-800 text-white' : 'bg-gold-50 text-ink-soft hover:bg-gold-100'}`}>{c}</button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((m) => {
            const active = m.validTill >= TODAY
            return (
              <article key={m.partner} className="card flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-700"><Icon name="network" /></span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${active ? 'bg-green-50 text-green-700' : 'bg-ink/[0.05] text-ink-mute'}`}>{active ? 'Active' : 'Completed'}</span>
                </div>
                <h2 className="mt-4 font-display text-lg font-extrabold leading-snug">{m.partner}</h2>
                <span className="tag mt-2 self-start">{m.category}</span>
                <dl className="mt-auto grid grid-cols-2 gap-3 pt-5 text-sm">
                  <div><dt className="text-xs text-ink-mute">Signed</dt><dd className="font-semibold">{fmt(m.signed)}</dd></div>
                  <div><dt className="text-xs text-ink-mute">Valid till</dt><dd className="font-semibold">{fmt(m.validTill)}</dd></div>
                </dl>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}

/* ───────────── IIC pages ───────────── */

export function AboutIic() {
  useSeo('About IIC 8.0', 'Institution’s Innovation Council (IIC 8.0) at GL Bajaj Institute of Technology and Management.')
  return (
    <>
      <PageHero eyebrow="IIC & E-Cell" title="Institution’s Innovation Council (IIC 8.0)" sub={`Set up in ${iic.established} under the Ministry of Education’s Innovation Cell (MIC). IIC ID ${iic.id}.`}>
        <Link to="/iic/achievements" className="btn-primary">See achievements <Icon name="arrow" className="h-4 w-4" /></Link>
        <Link to="/iic/members" className="btn-outline">Council members</Link>
      </PageHero>
      <IicTabs />
      <section className="container-x section grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-3xl font-extrabold">About the council</h2>
          <p className="mt-5 leading-relaxed text-ink-soft">{iic.about}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {iic.highlights.map((h) => (
              <div key={h.label} className="card p-5">
                <p className="font-display text-3xl font-extrabold text-gold-700">{h.value}</p>
                <p className="mt-1 text-sm text-ink-soft">{h.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-extrabold">Recent achievements</h2>
          <div className="mt-4"><PhotoGrid photos={[iic.poster]} caption="IIC achievements" className="grid" /></div>
        </div>
      </section>
    </>
  )
}

export function Achievements() {
  useSeo('IIC achievements', 'Awards, ratings, partnerships and milestones of IIC and GLBCRI startups.')
  return (
    <>
      <PageHero eyebrow="IIC & E-Cell" title="IIC achievements" sub="Ratings, awards, partnerships and wins by our council and incubated startups." />
      <IicTabs />
      <section className="container-x section space-y-6">
        {achievements.map((a) => <Story key={a.title} item={a} />)}
      </section>
    </>
  )
}

export function Members() {
  useSeo('IIC faculty & student members', 'Faculty and student members of the Institution’s Innovation Council (IIC 8.0) at GLBITM.')
  const [tab, setTab] = useState(() => (typeof window !== 'undefined' && window.location.hash === '#students' ? 'students' : 'faculty'))
  const [q, setQ] = useState('')
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase()
    const src = tab === 'faculty' ? facultyMembers.rows : studentMembers.rows
    return src.filter((r) => !s || Object.values(r).join(' ').toLowerCase().includes(s))
  }, [tab, q])
  const leads = facultyMembers.rows.filter((r) => r.role !== 'Member')
  return (
    <>
      <PageHero eyebrow="IIC & E-Cell" title="Faculty & student members" sub={`The Institution’s Innovation Council (IIC 8.0) as constituted for session ${facultyMembers.session}.`} />
      <IicTabs />
      <section className="container-x section">
        {tab === 'faculty' && !q && (
          <>
            <h2 className="text-2xl font-extrabold">Council leadership</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {leads.map((m) => (
                <div key={m.name} className="card flex items-center gap-4 p-5">
                  <Initials name={m.name.replace(/^Prof\.\s*\(Dr\.\)\s*/, '')} className="h-12 w-12 text-sm" />
                  <div>
                    <p className="font-bold">{m.name}</p>
                    <p className="text-sm text-gold-700">{m.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        <div id="students" className="mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex gap-2" role="tablist">
            {[['faculty', `Faculty (${facultyMembers.rows.length})`], ['students', `Students (${studentMembers.rows.length})`]].map(([k, l]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === k ? 'bg-gold-800 text-white' : 'bg-gold-50 text-ink-soft hover:bg-gold-100'}`}>{l}</button>
            ))}
          </div>
          <label className="relative sm:w-72">
            <span className="sr-only">Search members</span>
            <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
            <input className="input pl-10" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, role or department" />
          </label>
        </div>
        <div className="mt-6">
          {tab === 'faculty' ? (
            <Table caption="Faculty members" head={['#', 'Name', 'Member type', 'Role in IIC']} rows={rows.map((r, i) => [i + 1, r.name, r.type, r.role])} />
          ) : (
            <Table caption="Student members" head={['#', 'Name', 'Department', 'Year']} rows={rows.map((r, i) => [i + 1, r.name, r.dept, r.year])} />
          )}
          {!rows.length && <p className="mt-6 text-center text-sm text-ink-soft">No members match “{q}”.</p>}
        </div>
      </section>
    </>
  )
}

export function Ambassadors() {
  useSeo('Innovation Ambassadors', 'Faculty and student Innovation Ambassadors (IAs) of IIC at GLBITM.')
  return (
    <>
      <PageHero eyebrow="IIC & E-Cell" title="Innovation Ambassadors" sub="Trained under MIC’s Innovation Ambassador programme, they mentor students on innovation, IPR and startups." />
      <IicTabs />
      <section className="container-x section">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-extrabold">Faculty Innovation Ambassadors</h2>
          <span className="chip">{ambassadors.faculty.length}</span>
        </div>
        <div className="mt-6"><PersonGrid names={ambassadors.faculty} /></div>
        <div className="mt-14 flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-extrabold">Student Innovation Ambassadors</h2>
          <span className="chip">{ambassadors.students.length}</span>
        </div>
        <div className="mt-6"><PersonGrid names={ambassadors.students} /></div>
      </section>
    </>
  )
}

export function Yukti() {
  useSeo('Yukti', 'YUKTI National Innovation Repository and GLBITM’s Yukti Innovation Challenge winner.')
  return (
    <>
      <PageHero eyebrow="IIC & E-Cell" title="YUKTI – National Innovation Repository" sub="A Ministry of Education initiative to capture and nurture ideas, innovations and startups from academic institutions.">
        <a href={yukti.url} target="_blank" rel="noreferrer" className="btn-primary">Visit yukti.mic.gov.in <Icon name="external" className="h-4 w-4" /></a>
      </PageHero>
      <IicTabs />
      <section className="container-x section grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="text-2xl font-extrabold">About YUKTI</h2>
          <p className="mt-4 leading-relaxed text-ink-soft">{yukti.about}</p>
        </div>
        <div className="card p-6 sm:p-8">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-300 text-ink"><Icon name="trophy" /></span>
          <h2 className="mt-4 text-xl font-extrabold">{yukti.winner.title}</h2>
          <div className="mt-5"><Facts facts={yukti.winner.facts} /></div>
        </div>
      </section>
    </>
  )
}

const emptyReport = {
  department: '', category: '', programType: '', theme: '', title: '', date: '', socialLink: '', level: '',
  students: '', faculty: '', external: '', hours: '', mode: '', objective: '', benefits: '', coordinator: '', email: '', phone: '',
  photo1: '', photo2: '', reportLink: '',
}

export function SubmitIicReport() {
  useSeo('Submit IIC report', 'Departments submit IIC activity reports to the GLBITM Institution’s Innovation Council.')
  const [f, setF] = useState(emptyReport)
  const [state, setState] = useState('idle')
  const [ref, setRef] = useState('')
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))
  const o = iicReportOptions

  const submit = async (e) => {
    e.preventDefault()
    setState('sending')
    try {
      const r = await submitIicReport(f)
      setRef(r.ref)
      setState('sent')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setState('error')
    }
  }

  const sel = (k, label, opts) => (
    <Field label={label} required>
      <select className="input" required value={f[k]} onChange={set(k)}>
        <option value="">Select one</option>
        {opts.map((x) => <option key={x}>{x}</option>)}
      </select>
    </Field>
  )

  return (
    <>
      <PageHero eyebrow="IIC & E-Cell" title="Submit IIC report" sub="For department coordinators: report each IIC activity here so it counts towards the institute’s IIC rating." />
      <IicTabs />
      <section className="container-x section">
        {state === 'sent' ? (
          <div className="card mx-auto max-w-xl p-10 text-center">
            <Icon name="checkCircle" className="mx-auto h-12 w-12 text-gold-600" />
            <h2 className="mt-4 text-2xl font-extrabold">Report submitted</h2>
            <p className="mt-2 text-sm text-ink-soft">Reference <strong className="text-ink">{ref}</strong>. The IIC team will review it and reach out at {f.email} if anything is missing.</p>
            <button className="btn-outline mt-6" onClick={() => { setF(emptyReport); setState('idle') }}>Submit another report</button>
          </div>
        ) : (
          <form onSubmit={submit} className="card mx-auto max-w-4xl space-y-10 p-6 sm:p-10">
            <fieldset className="grid gap-5 sm:grid-cols-2">
              <legend className="mb-4 font-display text-lg font-extrabold">1. Activity</legend>
              {sel('department', 'Name of the department', o.departments)}
              {sel('category', 'Event category', o.categories)}
              {sel('programType', 'Type of program', o.programTypes)}
              {sel('theme', 'Theme of program', o.themes)}
              <Field label="Title of the activity" required><input className="input" required value={f.title} onChange={set('title')} placeholder="e.g. Design Thinking Workshop" /></Field>
              <Field label="Date of the activity" required><input className="input" type="date" required value={f.date} onChange={set('date')} /></Field>
              {sel('level', 'Level', o.levels)}
              {sel('mode', 'Mode of session delivery', o.modes)}
              <div className="sm:col-span-2">
                <Field label="Social media link (Facebook / Instagram / LinkedIn / Twitter)"><input className="input" type="url" value={f.socialLink} onChange={set('socialLink')} placeholder="https://" /></Field>
              </div>
            </fieldset>

            <fieldset className="grid gap-5 sm:grid-cols-4">
              <legend className="mb-4 font-display text-lg font-extrabold">2. Participation</legend>
              <Field label="Students" required><input className="input" type="number" min="0" required value={f.students} onChange={set('students')} /></Field>
              <Field label="Faculty" required><input className="input" type="number" min="0" required value={f.faculty} onChange={set('faculty')} /></Field>
              <Field label="External" required><input className="input" type="number" min="0" required value={f.external} onChange={set('external')} /></Field>
              <Field label="Duration (hours)" required><input className="input" type="number" min="0" step="0.5" required value={f.hours} onChange={set('hours')} /></Field>
            </fieldset>

            <fieldset className="grid gap-5 sm:grid-cols-2">
              <legend className="mb-4 font-display text-lg font-extrabold">3. Outcome</legend>
              <Field label={`Objective (${f.objective.length}/100)`} required><textarea className="input min-h-[110px]" required maxLength={100} value={f.objective} onChange={set('objective')} /></Field>
              <Field label={`Benefits (${f.benefits.length}/150)`} required><textarea className="input min-h-[110px]" required maxLength={150} value={f.benefits} onChange={set('benefits')} /></Field>
            </fieldset>

            <fieldset className="grid gap-5 sm:grid-cols-2">
              <legend className="mb-1 font-display text-lg font-extrabold">4. Photos & report</legend>
              <p className="-mt-1 mb-3 text-sm text-ink-soft sm:col-span-2">Upload the files to Google Drive (or OneDrive) and paste links that anyone with the link can view. Photo 1 should show maximum participation; the report must follow the IIC format (PDF).</p>
              <Field label="Photograph 1 link" required><input className="input" type="url" required value={f.photo1} onChange={set('photo1')} placeholder="https://drive.google.com/…" /></Field>
              <Field label="Photograph 2 link" required><input className="input" type="url" required value={f.photo2} onChange={set('photo2')} placeholder="https://drive.google.com/…" /></Field>
              <div className="sm:col-span-2">
                <Field label="Overall report (PDF) link" required><input className="input" type="url" required value={f.reportLink} onChange={set('reportLink')} placeholder="https://drive.google.com/…" /></Field>
              </div>
            </fieldset>

            <fieldset className="grid gap-5 sm:grid-cols-3">
              <legend className="mb-4 font-display text-lg font-extrabold">5. Coordinator</legend>
              <Field label="Name" required><input className="input" required value={f.coordinator} onChange={set('coordinator')} /></Field>
              <Field label="Email" required><input className="input" type="email" required value={f.email} onChange={set('email')} /></Field>
              <Field label="Phone"><input className="input" type="tel" value={f.phone} onChange={set('phone')} /></Field>
            </fieldset>

            {state === 'error' && <p className="text-sm text-red-600">Something went wrong. Please try again, or email the report to the IIC team.</p>}
            <button className="btn-primary w-full" disabled={state === 'sending'}>{state === 'sending' ? 'Submitting…' : 'Submit report'}</button>
          </form>
        )}
      </section>
    </>
  )
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="label">{label}{required && <span className="text-gold-600"> *</span>}</span>
      {children}
    </label>
  )
}

/* ───────────── E-Cell & Udyami Cell ───────────── */

export function ECell() {
  useSeo('E-Cell & Udyami Cell', 'The Entrepreneurship Cell and Udyami Cell of GL Bajaj Institute of Technology and Management.')
  return (
    <>
      <PageHero eyebrow="IIC & E-Cell" title="E-Cell & Udyami Cell" sub="Student-run cells that bring hackathons, summits, competitions and awareness camps to campus.">
        <a href={ecell.registerUrl} target="_blank" rel="noreferrer" className="btn-primary">Join E-Cell <Icon name="external" className="h-4 w-4" /></a>
        <a href="#udyami" className="btn-outline">Udyami Cell</a>
      </PageHero>
      <IicTabs />

      <section className="container-x section grid items-start gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-24">
          <PhotoGrid photos={[ecell.poster]} caption="E-Cell GLBCRI" className="grid" />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold">E-Cell events</h2>
          <ol className="mt-8 space-y-8 border-l-2 border-gold-200 pl-6">
            {ecell.events.map((ev) => (
              <li key={ev.title} className="relative">
                <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-white bg-gold-500 shadow" />
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">{ev.date}</p>
                <h3 className="mt-1 text-xl font-extrabold">{ev.title}</h3>
                {ev.body && <p className="mt-2 text-sm leading-relaxed text-ink-soft">{ev.body}</p>}
                {ev.photos.length > 0 && <div className="mt-4"><PhotoGrid photos={ev.photos} caption={ev.title} className="grid grid-cols-2 gap-3" /></div>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="udyami" className="scroll-mt-20 bg-cream">
        <div className="container-x section">
          <h2 className="text-3xl font-extrabold">Udyami Cell</h2>
          <p className="mt-2 text-ink-soft">The student team behind Udyami Cell.</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {udyamiTeam.map((m) => (
              <li key={m.name} className="card overflow-hidden text-center">
                <Photo src={m.photo} alt={m.name} className="aspect-square w-full bg-gold-50 object-cover object-top" fallback={<div className="grid aspect-square place-items-center bg-gold-50"><Initials name={m.name} /></div>} />
                <div className="p-4">
                  <p className="font-bold">{m.name}</p>
                  <p className="text-xs text-ink-soft">{m.dept} · {m.year}</p>
                </div>
              </li>
            ))}
          </ul>
          <h2 className="mt-16 text-2xl font-extrabold">Udyami Cell events</h2>
          <div className="mt-6 space-y-6">
            {udyamiEvents.map((ev) => <Story key={ev.title} item={ev} />)}
          </div>
        </div>
      </section>
    </>
  )
}
