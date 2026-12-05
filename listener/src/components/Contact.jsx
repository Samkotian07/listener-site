import { useState } from 'react'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import { EMAIL, FOUNDER, PHONE, PHONE_DISPLAY, mailLink, services, waLink } from '../data/catalogueData'
import CopyButton from './CopyButton'
import Reveal from './Reveal'

const Row = ({ icon: Icon, href, text, copy }) => (
  <div className="flex items-center gap-3 border-b border-slate-200 py-3 text-sm">
    <Icon size={18} className="text-violet-700" />
    <a href={href} className="break-all hover:underline">{text}</a>
    <CopyButton text={copy} label={text} />
  </div>
)

export default function Contact({ service, setService }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [msg, setMsg] = useState('')
  const body = `Hi Samrudh, this is ${name || '(name)'}. I am interested in: ${service || 'a digital project'}.\n${msg}${phone ? `\nMy number: ${phone}` : ''}`
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-12">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Contact</p>
        <h2 className="mb-5 text-3xl font-extrabold">Let's Build Something Useful.</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="glass rounded-3xl p-6">
            <p className="text-lg font-bold">{FOUNDER}</p>
            <Row icon={Phone} href={`tel:+${PHONE}`} text={PHONE_DISPLAY} copy="7306075880" />
            <Row icon={MessageCircle} href={`https://wa.me/${PHONE}`} text="Chat on WhatsApp" copy={`https://wa.me/${PHONE}`} />
            <Row icon={Mail} href={`mailto:${EMAIL}`} text={EMAIL} copy={EMAIL} />
            <p className="mt-4 text-sm text-slate-600">Share your requirements for a confirmed written scope and project quote.</p>
          </div>
          <div className="glass rounded-3xl p-6">
            <label htmlFor="n" className="text-xs font-semibold text-slate-600">Your name</label>
            <input id="n" className="field" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="p" className="text-xs font-semibold text-slate-600">Phone (optional)</label>
            <input id="p" inputMode="tel" className="field" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <label htmlFor="s" className="text-xs font-semibold text-slate-600">Service</label>
            <select id="s" className="field" value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">Choose a service</option>
              {services.map((s) => <option key={s.id}>{s.name}</option>)}
            </select>
            <label htmlFor="m" className="text-xs font-semibold text-slate-600">Project details</label>
            <textarea id="m" rows={3} className="field" value={msg} onChange={(e) => setMsg(e.target.value)} />
            <div className="flex flex-wrap gap-2">
              <a className="btn btn-wa" target="_blank" rel="noopener noreferrer" href={waLink(body)}><MessageCircle size={16} /> Send via WhatsApp</a>
              <a className="btn btn-light" href={mailLink(`Inquiry: ${service || 'Digital project'}`, body)}><Mail size={16} /> Send via email</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
