import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from 'framer-motion'
import Puzzle from './Puzzle'
import { Frame, Magnetic, Note, Reveal, img } from './ui'
import { films } from './data'

const pad = (n: number) => String(n).padStart(2, '0')

function Timecode() {
  const [t, setT] = useState(0)
  useEffect(() => { const i = setInterval(() => setT((v) => v + 1), 40); return () => clearInterval(i) }, [])
  return <span className="font-mono text-xs tracking-widest text-bone/70"><i className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-ember" />REC {pad(Math.floor(t / 1500))}:{pad(Math.floor(t / 25) % 60)}:{pad(t % 25)}</span>
}

const LINES = ['Merekam', 'yang nyaris', 'terlupakan.']

function Row({ fill, rev, skew }: { fill?: boolean; rev?: boolean; skew: MotionValue<number> }) {
  const items = [...films, ...films].map((f, i) => (
    <span key={i} className="flex items-center gap-10 pr-10">
      <span className={`font-display text-4xl italic sm:text-6xl ${fill ? 'text-ink' : 'outline-text'}`}>{f.title}</span>
      <span className={`text-2xl ${fill ? 'text-wine' : 'text-gold'}`}>✦</span>
    </span>
  ))
  return (
    <div className={`overflow-hidden py-3 sm:py-4 ${fill ? 'bg-gold shadow-[0_0_60px_rgba(230,179,106,.35)]' : 'border-y border-bone/25 bg-black/70 backdrop-blur'}`}>
      <motion.div style={{ skewX: skew }}><div className="flex w-max" style={{ animation: `marq ${fill ? 50 : 60}s linear infinite ${rev ? 'reverse' : ''}` }}>{items}</div></motion.div>
    </div>
  )
}
function Marquee() {
  const { scrollY } = useScroll()
  const skew = useTransform(useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 }), [-2500, 2500], [-10, 10])
  return (
    <div className="relative h-[250px] overflow-hidden sm:h-[300px]">
      <div className="absolute inset-x-[-6%] top-[16%] rotate-[-3deg]"><Row fill skew={skew} /></div>
      <div className="absolute inset-x-[-6%] top-[46%] rotate-[2.5deg]"><Row rev skew={skew} /></div>
    </div>
  )
}

const STATEMENT = 'Kami tidak mengarang cerita. Kami menunggu sampai ia muncul sendiri, di dapur, di dermaga, di peron yang sepi.'.split(' ')
function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.14, 1])
  return <motion.span style={{ opacity: o }} className={`mr-[.25em] inline-block ${/dapur|dermaga|peron/.test(w) ? 'gold-text' : ''}`}>{w}</motion.span>
}
function Statement() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const { scrollYProgress: sp } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(sp, [0, 1], [90, -140]), y2 = useTransform(sp, [0, 1], [-60, 180])
  const card = 'bg-black p-2 pb-8 shadow-[0_30px_60px_rgba(0,0,0,.6)]'
  return (
    <section ref={ref} className="relative mx-auto max-w-6xl px-6 py-40 sm:py-56">
      <motion.div style={{ y: y1 }} className="absolute left-2 top-24 hidden w-44 -rotate-6 lg:block"><div className={card}><Frame seed="stm1" className="aspect-[4/5]" /></div></motion.div>
      <motion.div style={{ y: y2 }} className="absolute bottom-24 right-2 hidden w-52 rotate-[5deg] lg:block"><div className={card}><Frame seed="stm2" className="aspect-[4/5]" /></div></motion.div>
      <div className="mx-auto max-w-4xl lg:px-16">
        <p className="mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[.3em] text-bone/60"><span className="h-px w-10 bg-gold" />Cara kami bekerja</p>
        <p className="font-display text-4xl font-light italic leading-[1.15] sm:text-6xl">{STATEMENT.map((w, i) => <Word key={i} w={w} i={i} n={STATEMENT.length} p={scrollYProgress} />)}</p>
      </div>
    </section>
  )
}

function Reel({ go }: { go: (p: string) => void }) {
  const ref = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0), [i, setI] = useState(0)
  useEffect(() => { const m = () => track.current && setDist(Math.max(0, track.current.scrollWidth - innerWidth)); m(); addEventListener('resize', m); return () => removeEventListener('resize', m) }, [])
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(p, [0, 1], [0, -dist])
  useMotionValueEvent(p, 'change', (v) => setI(Math.min(films.length - 1, Math.floor(v * films.length))))
  return (
    <section ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <AnimatePresence>
          <motion.img key={films[i].seed} src={img(films[i].seed, 1000, 700)} alt="" initial={{ opacity: 0 }} animate={{ opacity: 0.32 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}
            className="absolute inset-0 h-full w-full scale-125 object-cover" style={{ filter: 'url(#grade) blur(46px)' }} />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-display text-[34vw] italic leading-none text-bone/[.045]">{pad(i + 1)}</span>
        <div className="relative mx-auto mb-10 flex w-full max-w-6xl items-end justify-between px-5 sm:px-8">
          <h2 className="font-display text-5xl font-light italic sm:text-7xl">Sedang <span className="gold-text">diputar</span></h2>
          <p className="font-mono text-sm text-bone/60">{pad(i + 1)} / {pad(films.length)}</p>
        </div>
        <div className="relative bg-black/90 py-12 shadow-[0_0_100px_rgba(0,0,0,.9)]">
          <div className="perf top-2.5" /><div className="perf bottom-2.5" />
          <motion.div ref={track} style={{ x }} className="flex w-max gap-6 px-[6vw]">
            {films.map((f, k) => (
              <motion.div key={f.id} role="button" tabIndex={0} onClick={() => go('films')} onKeyDown={(e) => e.key === 'Enter' && go('films')} data-cursor="Buka" animate={{ scale: k === i ? 1 : 0.92, rotate: k % 2 ? 1.2 : -1.2, opacity: k === i ? 1 : 0.55 }} transition={{ duration: 0.6 }} className="group w-[74vw] shrink-0 text-left sm:w-[30vw]">
                <Frame seed={f.seed} hue className="aspect-[4/3]" />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className={`font-display text-3xl italic transition-colors duration-500 ${k === i ? 'text-gold' : 'text-bone/70'}`}>{f.title}</h3>
                  <span className="font-mono text-xs text-bone/50">{f.year}</span>
                </div>
                <Note className="block">{f.tagline}</Note>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <motion.div style={{ scaleX: p }} className="relative mx-auto mt-8 h-px w-[calc(100%-3rem)] max-w-6xl origin-left bg-gold" />
      </div>
    </section>
  )
}

function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null), inView = useInView(ref, { once: true }), [n, setN] = useState(0)
  useEffect(() => { if (!inView) return; const c = animate(0, to, { duration: 2.2, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop() }, [inView, to])
  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-white/[.03] p-6 backdrop-blur transition duration-500 hover:-translate-y-1 hover:border-gold/40 sm:p-8">
      <p className="gold-text font-display text-6xl font-light italic sm:text-8xl">{n}</p><p className="mt-2 text-sm text-bone/60">{label}</p>
    </div>
  )
}

export default function Home({ go }: { go: (p: string) => void }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, 140]), fade = useTransform(scrollY, [0, 500], [1, 0])
  const word = (w: string, i: number, off: number) => (
    <motion.span key={w + i} className="mr-[.25em] inline-block" initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1.2, delay: 0.5 + (i + off) * 0.22, ease: [0.2, 0.7, 0.2, 1] }}>{w}</motion.span>
  )
  return (
    <>
      <section className="relative h-[100svh] min-h-[680px] overflow-hidden">
        {/* Letakkan video di public/videos/hero.mp4 */}
        <video className="absolute inset-0 h-full w-full object-cover opacity-50" style={{ filter: 'url(#grade)' }} src="/videos/hero.mp4" autoPlay muted loop playsInline onError={(e) => (e.currentTarget.style.display = 'none')} />
        <motion.div className="absolute -left-24 top-1/3 h-[460px] w-[460px] rounded-full bg-ember/25 blur-[130px]" animate={{ x: [0, 70, -30, 0], y: [0, -50, 30, 0] }} transition={{ duration: 20, repeat: Infinity }} />
        <motion.div className="absolute -right-20 bottom-0 h-[520px] w-[520px] rounded-full bg-[#1d5a5c]/30 blur-[140px]" animate={{ x: [0, -60, 40, 0], y: [0, 40, -40, 0] }} transition={{ duration: 24, repeat: Infinity }} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/70" />
        <Puzzle onDone={() => go('films')} />
        <motion.div style={{ y, opacity: fade }} className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-5 pb-24 sm:px-12 sm:pb-32 lg:max-w-[46%]">
          <p className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[.3em] text-bone/70"><span className="h-px w-10 bg-gold" />Rumah Senja Films · Dokumenter</p>
          <h1 className="font-display text-[clamp(2.3rem,6.4vw,6.2rem)] font-light italic leading-[.95] text-bone">
            {LINES.map((l, li) => <span key={l} className={`block ${li === 2 ? 'gold-text' : ''}`}>{l.split(' ').map((w, i) => word(w, i, li * 2))}</span>)}
          </h1>
          <p className="mt-6 hidden max-w-md leading-relaxed text-bone/70 sm:block">Film dokumenter tentang orang, tempat, dan waktu yang jarang masuk berita.</p>
          <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-6 sm:mt-8">
            <Magnetic><button onClick={() => go('films')} className="rounded-full border border-bone/60 px-8 py-3 text-sm transition hover:bg-bone hover:text-ink">Tonton film</button></Magnetic>
            <Timecode />
          </div>
        </motion.div>
      </section>

      <Marquee />
      <Statement />
      <Reel go={go} />

      <section className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
        <Reveal className="grid grid-cols-3 gap-3 sm:gap-6">
          <Counter to={6} label="film dokumenter" /><Counter to={12} label="desa & kota" /><Counter to={4} label="festival" />
        </Reveal>
        <Reveal className="relative mt-24 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-wine via-ink to-teal p-10 text-center sm:p-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/25 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-ember/20 blur-[110px]" />
          <svg viewBox="0 0 120 120" className="absolute right-4 top-4 hidden h-28 w-28 animate-[spin_20s_linear_infinite] sm:block" aria-hidden>
            <defs><path id="circ" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
            <text fill="#e6b36a" fontSize="11" letterSpacing="3"><textPath href="#circ">kolaborasi · dokumenter · cerita · </textPath></text>
          </svg>
          <p className="relative mb-6 text-[11px] uppercase tracking-[.3em] text-bone/60">Kolaborasi</p>
          <h2 className="relative font-display text-5xl font-light italic leading-none sm:text-8xl">Punya cerita yang <span className="gold-text">perlu direkam?</span></h2>
          <div className="relative mt-12"><Magnetic><button onClick={() => go('contact')} className="rounded-full bg-gold px-10 py-4 text-sm font-medium text-ink transition hover:bg-bone">Mari bicara</button></Magnetic></div>
        </Reveal>
      </section>
    </>
  )
}
