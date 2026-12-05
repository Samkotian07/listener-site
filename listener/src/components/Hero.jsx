import { motion } from 'framer-motion'
import { ArrowRight, Calculator, MessageCircle } from 'lucide-react'
import { PHONE } from '../data/catalogueData'

const Blob = ({ className, x, y }) => (
  <motion.div
    aria-hidden
    className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
    animate={{ x: [0, x, 0], y: [0, y, 0], scale: [1, 1.1, 1] }}
    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
  />
)

export default function Hero() {
  return (
    <header className="relative overflow-hidden">
      <Blob className="-left-20 -top-20 h-80 w-80 bg-violet-300/50" x={40} y={30} />
      <Blob className="-right-24 top-20 h-72 w-72 bg-sky-300/50" x={-40} y={40} />
      <Blob className="bottom-0 left-1/3 h-64 w-64 bg-rose-200/60" x={30} y={-30} />
      <div className="relative mx-auto max-w-5xl px-5">
        <nav className="flex items-center justify-between py-5">
          <span className="text-sm font-extrabold tracking-[0.18em]">LISTENER</span>
          <div className="hidden gap-6 text-sm text-slate-600 sm:flex">
            {[['Services', '#services'], ['Estimator', '#estimator'], ['Good to know', '#terms'], ['Contact', '#contact']].map(([l, h]) => (
              <a key={h} href={h} className="hover:text-slate-900">{l}</a>
            ))}
          </div>
        </nav>
        <motion.div className="py-16 text-center sm:py-24" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="glass mx-auto mb-5 inline-block rounded-full px-4 py-1.5 text-xs text-slate-600 sm:text-sm">
            Websites. Applications. AI Integration. Consulting.
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Your Ideas.<br /><span className="text-gradient">Our Digital Execution.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
            LISTENER is a freelance digital studio for Mangalore startups, local businesses and growing teams.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#services" className="btn btn-dark">Explore services <ArrowRight size={16} /></a>
            <a href="#estimator" className="btn btn-light"><Calculator size={16} /> Estimate my project</a>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><MessageCircle size={16} /> WhatsApp us</a>
          </div>
         
        </motion.div>
      </div>
    </header>
  )
}
