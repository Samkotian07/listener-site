import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { CATEGORIES, rangeLabel, services } from '../data/catalogueData'
import Reveal from './Reveal'

export default function Catalogue({ onOpen }) {
  const [cat, setCat] = useState('All')
  const list = services.filter((s) => cat === 'All' || s.category === cat)
  return (
    <section id="services" className="mx-auto max-w-5xl px-5 py-12">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Services and pricing (INR)</p>
        <h2 className="mb-5 text-3xl font-extrabold">What we build and run for you</h2>
        <LayoutGroup>
          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
                className={`relative rounded-full border px-4 py-2 text-sm ${cat === c ? 'border-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
                {cat === c && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-slate-900" />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </Reveal>
      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((s) => (
            <motion.button key={s.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ y: -6 }} onClick={() => onOpen(s)}
              className="glass rounded-2xl p-5 text-left transition-shadow hover:shadow-xl hover:shadow-violet-200/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-600">
              <h3 className="text-lg font-bold">{s.name}</h3>
              <p className="mt-1 text-base font-extrabold text-emerald-700">{rangeLabel(s)}</p>
              <p className="mt-2 text-sm text-slate-600">{s.summary}</p>
              <span className="mt-3 inline-block rounded-full bg-violet-100 px-3 py-0.5 text-xs text-violet-900">{s.unit ? 'Ongoing' : s.category}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
