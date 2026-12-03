import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import Home from './Home'
import Films from './Films'
import { About, Behind, Journal, Contact } from './Pages'
import { Clapper, clapSound } from './Clapper'
import { Cursor } from './ui'

const MENU = [['home', 'Home'], ['films', 'Karya'], ['about', 'Tentang'], ['bts', 'Di balik layar'], ['journal', 'Jurnal'], ['contact', 'Kontak']] as const
const ICON: Record<string, string> = {
  home: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z',
  films: 'M4 4h16v16H4z M4 9h16 M4 15h16 M9 4v16 M15 4v16',
  about: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7',
  bts: 'M3 7h4l2-3h6l2 3h4v13H3z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  journal: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h11',
  contact: 'M3 6h18v12H3z M3 7l9 7 9-7',
}

function Intro({ done }: { done: () => void }) {
  const [n, setN] = useState(3)
  useEffect(() => { const t = setInterval(() => setN((v) => v - 1), 650); return () => clearInterval(t) }, [])
  useEffect(() => { if (n < 1) done() }, [n, done])
  return (
    <motion.div className="fixed inset-0 z-[100] grid cursor-pointer place-items-center bg-ink" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }} onClick={done}>
      <div className="relative grid h-72 w-72 place-items-center rounded-full border border-bone/40">
        <div className="absolute inset-0 rounded-full opacity-30" style={{ background: 'conic-gradient(from 0deg, rgba(240,232,216,.8), transparent 30%)', animation: 'spin .65s linear infinite' }} />
        <div className="absolute h-px w-full bg-bone/30" /><div className="absolute h-full w-px bg-bone/30" />
        <AnimatePresence mode="wait"><motion.span key={n} initial={{ scale: 1.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} className="relative font-display text-9xl italic">{Math.max(n, 1)}</motion.span></AnimatePresence>
      </div>
      <p className="absolute bottom-10 font-hand text-2xl text-bone/60">ketuk untuk lewati</p>
    </motion.div>
  )
}

/** navigasi kaca mengambang di bawah tengah */
function Dock({ page, go }: { page: string; go: (p: string) => void }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-3 sm:bottom-6">
      <motion.nav aria-label="Menu utama" initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', damping: 20, stiffness: 130, delay: 0.3 }}
        className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-white/15 bg-white/[.07] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,.55),inset_0_1px_0_rgba(255,255,255,.2)] backdrop-blur-2xl backdrop-saturate-150">
        {MENU.map(([k, l]) => {
          const on = page === k
          return (
            <button key={k} onClick={() => go(k)} aria-label={l} aria-current={on ? 'page' : undefined}
              className={`group relative flex h-11 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors ${on ? 'text-ink' : 'text-bone/70 hover:text-bone'}`}>
              {on && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-bone" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <motion.svg whileHover={{ scale: 1.2, y: -2 }} viewBox="0 0 24 24" className="relative z-10 h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={ICON[k]} /></motion.svg>
              {on && <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} className="relative z-10 overflow-hidden whitespace-nowrap">{l}</motion.span>}
              {!on && <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-3 py-1 text-xs text-bone opacity-0 backdrop-blur transition group-hover:opacity-100">{l}</span>}
            </button>
          )
        })}
      </motion.nav>
    </div>
  )
}

export default function App() {
  const [intro, setIntro] = useState(() => !sessionStorage.getItem('seen'))
  const [page, setPage] = useState(() => (location.hash.slice(1) || 'home'))
  const [wipe, setWipe] = useState(0), [dest, setDest] = useState('home')
  const busy = useRef(false)
  const { scrollYProgress } = useScroll()
  const go = (k: string) => {
    if (k === page || busy.current) return
    busy.current = true; setDest(k); setWipe((w) => w + 1)
    setTimeout(clapSound, 575)
    setTimeout(() => { setPage(k); location.hash = k; window.scrollTo(0, 0) }, 1000)
    setTimeout(() => (busy.current = false), 2000)
  }
  useEffect(() => {
    const m = (e: MouseEvent) => { document.documentElement.style.setProperty('--mx', e.clientX + 'px'); document.documentElement.style.setProperty('--my', e.clientY + 'px') }
    addEventListener('mousemove', m); return () => removeEventListener('mousemove', m)
  }, [])
  const finish = () => { sessionStorage.setItem('seen', '1'); setIntro(false) }
  const view = { home: <Home go={go} />, films: <Films />, about: <About />, bts: <Behind />, journal: <Journal />, contact: <Contact /> }[page] ?? <Home go={go} />
  const idx = Math.max(0, MENU.findIndex(([k]) => k === page))

  return (
    <div className="flicker relative min-h-screen">
      <AnimatePresence>{intro && <Intro done={finish} />}</AnimatePresence>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <filter id="grade" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0.33 0.55 0.12 0 0  0.33 0.55 0.12 0 0  0.33 0.55 0.12 0 0  0 0 0 1 0" />
          <feComponentTransfer><feFuncR type="table" tableValues="0.04 0.40 0.94" /><feFuncG type="table" tableValues="0.10 0.36 0.78" /><feFuncB type="table" tableValues="0.12 0.30 0.52" /></feComponentTransfer>
        </filter>
      </svg>
      <div className="grain" /><div className="edge-leak" /><div className="vignette" /><div className="projector" /><Cursor />
      <motion.div className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-gold" style={{ scaleX: scrollYProgress }} />

      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 sm:px-10">
        <button onClick={() => go('home')} className="pointer-events-auto font-display text-xl italic">Rumah Senja</button>
        <span className="font-hand text-xl text-bone/60">scene {idx + 1}/{MENU.length}</span>
      </div>

      {!intro && <Dock page={page} go={go} />}
      {wipe > 0 && <Clapper key={wipe} label={MENU.find(([k]) => k === dest)?.[1] ?? ''} scene={MENU.findIndex(([k]) => k === dest) + 1} take={wipe} />}

      <main key={page}>{view}</main>
      <footer className="border-t border-bone/10 px-6 pb-32 pt-12 text-center">
        <p className="gold-text font-display text-5xl italic opacity-80">Rumah Senja</p>
        <p className="mt-3 font-hand text-2xl text-bone/50">terima kasih sudah menonton.</p>
        <p className="mt-2 text-xs text-bone/40">© 2026 Rumah Senja Films</p>
      </footer>
    </div>
  )
}
