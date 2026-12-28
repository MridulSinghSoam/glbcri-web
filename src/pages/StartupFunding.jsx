import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { ApplyButton, PageHero, SectionHeading } from '../components/ui'
import { portfolio } from '../data/portfolio'
import { applySteps, programs } from '../data/programs'
import { site } from '../data/site'
import { fundingRoutes, prayas, upPolicy, upPolicyBonus, upPolicySource } from '../data/team'
import { useSeo } from '../lib/useSeo'

// Answers one question in plain words: "Where can I raise startup funding in Greater Noida?"
export default function StartupFunding() {
  useSeo('Startup funding and incubation in Greater Noida', 'Where to raise startup funding in Greater Noida: DST NIDHI PRAYAS grants up to ₹10 lakh, UP Startup Policy 2026 incentives, MSME Idea Hackathon and incubation at GLBCRI. Who can apply and how.')
  return (
    <>
      <PageHero eyebrow="Guide for founders" title="Startup funding and incubation in Greater Noida" sub="The grants an early-stage founder can apply for here, who qualifies, and how to start.">
        <ApplyButton />
        <a href={site.bookingUrl} className="btn-outline">Book a 15-min call</a>
      </PageHero>

      <section className="container-x section max-w-4xl">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Where can I raise funding for a startup in Greater Noida?</h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          If you are at the idea or prototype stage, start with grants through a recognised incubator. {site.fullName} (GLBCRI) in Knowledge Park III, Greater Noida, is a DST NIDHI PRAYAS Centre, an MSME-recognised Business Incubator and a Startin UP recognised incubator. It has incubated {portfolio.length} startups. You do not need to be a GL Bajaj student to apply.
        </p>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <SectionHeading align="left" eyebrow="Compare" title="Funding routes at a glance" />
        <div className="mt-8 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-gold-50/60 text-xs uppercase tracking-wider text-ink-mute">
              <tr><th className="p-4 font-semibold">Route</th><th className="p-4 font-semibold">Amount</th><th className="p-4 font-semibold">Best for</th></tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {fundingRoutes.map((f) => (
                <tr key={f.name}>
                  <th scope="row" className="p-4 align-top font-bold text-ink">{f.name}</th>
                  <td className="whitespace-nowrap p-4 align-top font-semibold text-gold-700">{f.amount}</td>
                  <td className="p-4 align-top text-ink-soft">{f.for}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-gold-50/50">
        <div className="container-x section grid gap-8 lg:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold">DST NIDHI PRAYAS: who can apply?</h2>
            <p className="mt-3 text-sm text-ink-soft">A grant of up to ₹10 lakh to turn a science or technology idea into a physical prototype within 18 months.</p>
            <List items={prayas.eligible} />
            <h3 className="mt-6 font-bold">Not covered</h3>
            <List items={prayas.notEligible} icon="close" />
          </div>
          <div className="card p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold">UP Startup Policy 2026: what can I get?</h2>
            <p className="mt-3 text-sm text-ink-soft">State support for startups registered in Uttar Pradesh, recognised by DPIIT and registered on the StartinUP portal.</p>
            <dl className="mt-5 divide-y divide-ink/5">
              {upPolicy.map((u) => (
                <div key={u.name} className="py-3">
                  <dt className="font-semibold">{u.name}: <span className="text-gold-700">{u.amount}</span></dt>
                  <dd className="text-sm text-ink-soft">{u.note}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-ink-soft">{upPolicyBonus}</p>
            <p className="mt-3 text-sm font-semibold">Except at the scaling stage, startups apply with a recommendation from a StartinUP recognised incubator.</p>
            <a href={upPolicySource} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-gold-700 hover:underline">Read the official policy →</a>
          </div>
        </div>
      </section>

      <section className="container-x section">
        <SectionHeading align="left" eyebrow="Programs" title="Which program fits my stage?" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <article key={p.id} className="card p-6">
              <h3 className="font-bold">{p.name}</h3>
              <p className="mt-1 text-xs font-semibold text-gold-700">{p.stage} · {p.duration}</p>
              <p className="mt-3 text-sm text-ink-soft">{p.forWho}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <SectionHeading align="left" eyebrow="How to apply" title="How do I apply to GLBCRI?" />
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {applySteps.map((s, i) => (
            <li key={s.title} className="card p-6">
              <span className="text-2xl font-extrabold text-gold-600">{i + 1}</span>
              <h3 className="mt-2 font-bold">{s.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ApplyButton />
          <Link to="/funding" className="btn-outline">Funding & labs in detail</Link>
        </div>
        <p className="mt-6 text-sm text-ink-soft">
          Visit: {site.address.lines.join(', ')}. Call <a href={site.phoneHref} className="font-semibold text-gold-700">{site.phone}</a> or email <a href={`mailto:${site.email}`} className="font-semibold text-gold-700">{site.email}</a>.
        </p>
      </section>
    </>
  )
}

function List({ items, icon = 'checkCircle' }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5 text-sm"><Icon name={icon} className={`mt-0.5 h-4 w-4 shrink-0 ${icon === 'close' ? 'text-red-500' : 'text-gold-600'}`} />{t}</li>
      ))}
    </ul>
  )
}
