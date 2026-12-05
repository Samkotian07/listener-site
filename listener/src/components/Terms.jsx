import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { payment, terms } from '../data/catalogueData'
import Reveal from './Reveal'

export default function Terms() {
  const [open, setOpen] = useState(0)
  return (
    <section id="terms" className="mx-auto max-w-5xl px-5 py-12">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Good to know</p>
        <h2 className="mb-5 text-3xl font-extrabold">Transparent terms</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {payment.map(([pct, title, note]) => (
            <div key={title} className="glass rounded-2xl p-5">
              <p className="text-3xl font-extrabold text-blue-700">{pct}</p>
              <p className="font-bold">{title}</p>
              <p className="text-sm text-slate-600">{note}</p>
            </div>
          ))}
        </div>
        <p className="mb-4 mt-2 text-sm text-slate-600">Suggested payment schedule.</p>
        {terms.map(([title, body], i) => (
          <div key={title} className="glass mb-2 rounded-2xl">
            <button className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {title}
              <motion.span animate={{ rotate: open === i ? 180 : 0 }}><ChevronDown size={18} /></motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="px-5 pb-4 text-sm text-slate-600">{body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
