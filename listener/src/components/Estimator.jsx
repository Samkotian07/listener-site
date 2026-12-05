import { Mail, MessageCircle } from 'lucide-react'
import { inr, mailLink, rangeLabel, services, waLink } from '../data/catalogueData'
import Reveal from './Reveal'

const total = (list, unit) => {
  const a = list.filter((s) => s.unit === unit)
  return a.length ? { min: a.reduce((t, s) => t + s.min, 0), max: a.reduce((t, s) => t + s.max, 0) } : null
}

export default function Estimator({ picked, toggle }) {
  const chosen = services.filter((s) => picked.includes(s.id))
  const rows = [['One-time projects', '', ''], ['Monthly retainers', '/month', '/month'], ['Consulting', '/session', '/session']]
    .map(([label, unit, suffix]) => [label, total(chosen, unit), suffix]).filter(([, t]) => t)
  const fmt = ([label, t, suffix]) => `${label}: ${inr(t.min)} - ${t.max.toLocaleString('en-IN')}${suffix}`
  const text = `Hi Samrudh, I would like a quote for:\n${chosen.map((s) => `- ${s.name} (${rangeLabel(s)})`).join('\n')}\n\nIndicative totals:\n${rows.map(fmt).join('\n')}`
  return (
    <section id="estimator" className="mx-auto max-w-5xl px-5 py-12">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Quick scope</p>
        <h2 className="mb-5 text-3xl font-extrabold">Estimate my project</h2>
        <div className="glass grid gap-6 rounded-3xl p-6 md:grid-cols-[1.4fr_1fr]">
          <div>
            {services.map((s) => (
              <label key={s.id} className="mb-2 flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm">
                <input type="checkbox" className="h-4 w-4 accent-violet-600" checked={picked.includes(s.id)} onChange={() => toggle(s.id)} />
                <span>{s.name}</span>
                <b className="ml-auto whitespace-nowrap text-xs text-emerald-700">{rangeLabel(s)}</b>
              </label>
            ))}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-600">Indicative starting range</p>
            {chosen.length === 0 ? (
              <p className="mt-3 text-sm text-slate-600">Select one or more services to see a combined range.</p>
            ) : (
              <>
                {rows.map(([label, t, suffix]) => (
                  <div key={label} className="mt-3">
                    <p className="text-xs text-slate-600">{label}</p>
                    <p className="text-xl font-extrabold">{inr(t.min)} - {t.max.toLocaleString('en-IN')}<span className="text-sm font-medium">{suffix}</span></p>
                  </div>
                ))}
                <p className="mt-3 text-xs text-slate-600">Indicative only. Hosting, domains and API usage are billed separately.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a className="btn btn-wa" target="_blank" rel="noopener noreferrer" href={waLink(text)}><MessageCircle size={16} /> WhatsApp</a>
                  <a className="btn btn-light" href={mailLink('Project estimate request', text)}><Mail size={16} /> Email</a>
                </div>
              </>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
