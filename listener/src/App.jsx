import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Hero from './components/Hero'
import Catalogue from './components/Catalogue'
import ServiceModal from './components/ServiceModal'
import Estimator from './components/Estimator'
import Terms from './components/Terms'
import Contact from './components/Contact'
import WebThreads from './components/WebThreads';


export default function App() {
  const [active, setActive] = useState(null)
  const [picked, setPicked] = useState([])
  const [formService, setFormService] = useState('')
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const add = (id) => {
    setPicked((p) => (p.includes(id) ? p : [...p, id]))
    document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' })
  }
  const inquire = (name) => {
    setFormService(name)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <AnimatePresence initial={false}>
        {showIntro && (
          <motion.div
            key="threads-intro"
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[100]"
            style={{
              background: 'linear-gradient(135deg, #f1ecff 0%, #e8f3ff 45%, #fff1f4 100%)',
            }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <WebThreads
              className="absolute inset-0"
              colors={['#7047eb', '#c084fc', '#60a5fa']}
              coreColor="#ffffff"
              lightMode
              threadCount={5}
              spread={0.2}
              brightness={0.7}
              opacity={0.8}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <Hero />
      <main>
        <Catalogue onOpen={setActive} />
        <Estimator picked={picked} toggle={toggle} />
        <Terms />
        <Contact service={formService} setService={setFormService} />
      </main>
      <footer className="px-5 py-10 text-center text-sm text-slate-600">
        LISTENER - Freelance Digital Solutions
      </footer>
      <ServiceModal service={active} onClose={() => setActive(null)} onAdd={add} onInquire={inquire} />
    </>
  )
}
