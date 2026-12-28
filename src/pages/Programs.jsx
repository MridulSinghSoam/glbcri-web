import Icon from '../components/Icon'
import { ApplyButton, PageHero, SectionHeading } from '../components/ui'
import { FAQ, MentorGrid, ProgramCard } from '../components/blocks'
import { faqs } from '../data/faq'
import { focusSectors, mentors, policyDocs, programs, supportServices } from '../data/programs'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'

const compareRows = [
  ['Stage', (p) => p.stage],
  ['Duration', (p) => p.duration],
  ['Workspace', (p) => (p.id === 'incubation' ? 'Dedicated desk' : 'Shared / on request')],
  ['Funding route', (p) => (p.id === 'pre-incubation' ? 'NIDHI PRAYAS, up to ₹10 L' : p.id === 'acceleration' ? 'Investor connects, demo day' : 'Grants & investor network')],
  ['Fee & equity', (p) => p.fee || 'Shared on the screening call'],
]

export default function Programs() {
  useSeo('Programs', 'Pre-Incubation, Full Incubation, Student Startup and Acceleration programs at GLBCRI, Greater Noida.')
  return (
    <>
      <PageHero eyebrow="Programs" title="From first idea to first funding round" sub="Pick the program that fits your stage. Not sure? Apply anyway — we’ll place you in the right one.">
        <ApplyButton />
        <a href={site.bookingUrl} className="btn-outline">Book a 15-min call</a>
      </PageHero>

      <section className="container-x section">
        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((p) => (
            <ProgramCard key={p.id} program={p} />
          ))}
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <SectionHeading eyebrow="Compare" title="Programs side by side" />
        <div className="mt-10 grid gap-4 md:hidden">
          {programs.map((p) => (
            <div key={p.id} className="card p-5">
              <h3 className="font-display text-lg font-extrabold">{p.name}</h3>
              <dl className="mt-3 space-y-2 text-sm">
                {compareRows.map(([label, get]) => (
                  <div key={label} className="flex justify-between gap-4 border-t border-ink/5 pt-2">
                    <dt className="font-semibold text-ink">{label}</dt>
                    <dd className="text-right text-ink-soft">{get(p)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-ink/10 bg-white md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-gold-50/60 text-xs uppercase tracking-wider text-ink-mute">
              <tr>
                <th className="p-4 font-semibold">&nbsp;</th>
                {programs.map((p) => (
                  <th key={p.id} className="p-4 font-semibold text-ink">{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {compareRows.map(([label, get]) => (
                <tr key={label}>
                  <th scope="row" className="p-4 font-semibold text-ink">{label}</th>
                  {programs.map((p) => (
                    <td key={p.id} className="p-4 text-ink-soft">{get(p)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="support" className="scroll-mt-20 bg-gold-50/50">
        <div className="container-x section">
          <SectionHeading eyebrow="Beyond the programs" title="Additional support services" sub="Every incubated startup also gets access to these." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supportServices.map((s) => (
              <div key={s.title} className="card p-6 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gold-50 text-gold-700">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="focus-sectors" className="container-x section scroll-mt-20">
        <SectionHeading eyebrow="Focus sectors" title="What we incubate" sub="We back startups across these sectors — and welcome strong ideas outside them too." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {focusSectors.map((s) => (
            <div key={s.name} className="card flex gap-4 p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-700"><Icon name={s.icon} className="h-5 w-5" /></span>
              <div>
                <h3 className="font-bold">{s.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="policies" className="scroll-mt-20 bg-gold-50/50">
        <div className="container-x section">
          <SectionHeading eyebrow="Policies" title="Startup & innovation policies" sub="The institute and state policies that govern incubation at GLBCRI." />
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            {policyDocs.map((d) => (
              <a key={d.href} href={d.href} target="_blank" rel="noreferrer" className="card group flex items-center gap-4 p-6 transition hover:shadow-lift">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-300 text-ink"><Icon name="download" className="h-5 w-5" /></span>
                <span className="min-w-0">
                  <span className="block font-bold group-hover:text-gold-700">{d.title}</span>
                  <span className="mt-0.5 block text-xs text-ink-mute">{d.note} · opens in a new tab</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="mentors" className="container-x section scroll-mt-20">
        <SectionHeading eyebrow="Mentors" title="Expert mentor network" sub="Guidance from industry leaders, founders and domain experts across sectors." />
        <div className="mt-12">
          <MentorGrid mentors={mentors} />
        </div>
        <div className="mt-10 text-center">
          <p className="text-sm text-ink-soft">Want to guide the next generation of founders?</p>
          <a href={`mailto:${site.email}?subject=Become%20a%20mentor`} className="btn-outline mt-4">
            Become a mentor
          </a>
        </div>
      </section>
      <section id="faq" className="container-x scroll-mt-24 pb-16 sm:pb-24">
        <SectionHeading eyebrow="FAQ" title="Questions founders ask" />
        <div className="mt-10"><FAQ items={faqs} /></div>
      </section>
    </>
  )
}
