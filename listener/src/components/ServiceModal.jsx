import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, MessageCircle, Plus, X } from 'lucide-react'
import { rangeLabel, waLink } from '../data/catalogueData'

export default function ServiceModal({ service, onClose, onAdd, onInquire }) {
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])
  return (
    <AnimatePresence>
      {service && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label={service.name}
            className="relative max-h-[88vh] w-full max-w-lg overflow-auto rounded-3xl bg-gradient-to-br from-white to-violet-50 p-7 shadow-2xl"
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 hover:bg-slate-200"><X size={16} /></button>
            <h3 className="pr-10 text-2xl font-extrabold">{service.name}</h3>
            <p className="mt-1 text-lg font-extrabold text-emerald-700">{rangeLabel(service)}</p>
            <p className="mt-3 text-slate-600">{service.summary}</p>
            <h4 className="mt-5 text-sm font-bold">Deliverables</h4>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              {service.deliverables.map((d) => (<li key={d} className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-700" />{d}</li>))}
            </ul>
            <h4 className="mt-5 text-sm font-bold">Ideal fit</h4>
            <p className="mt-1 text-sm text-slate-600">{service.fit}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="btn btn-dark" onClick={() => { onAdd(service.id); onClose() }}><Plus size={16} /> Add to estimator</button>
              <a className="btn btn-wa" target="_blank" rel="noopener noreferrer"
                href={waLink(`Hi Samrudh, I would like to request a scope for ${service.name} (${rangeLabel(service)}).`)}><MessageCircle size={16} /> WhatsApp inquiry</a>
              <button className="btn btn-light" onClick={() => { onInquire(service.name); onClose() }}>Use in form</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
