import { motion } from 'framer-motion'

export function clapSound() {
  try {
    const A = window.AudioContext || (window as any).webkitAudioContext; const ctx = new A()
    const n = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate), d = n.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4)
    const s = ctx.createBufferSource(); s.buffer = n
    const g = ctx.createGain(); g.gain.value = 0.5
    s.connect(g).connect(ctx.destination); s.start()
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(160, ctx.currentTime); o.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.12)
    const og = ctx.createGain(); og.gain.setValueAtTime(0.4, ctx.currentTime); og.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
    o.connect(og).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.16)
  } catch { /* audio tidak tersedia */ }
}

let tctx: AudioContext | null = null
export function tickSound() {
  try {
    tctx = tctx || new (window.AudioContext || (window as any).webkitAudioContext)()
    const o = tctx.createOscillator(), g = tctx.createGain(), t = tctx.currentTime
    o.type = 'triangle'; o.frequency.setValueAtTime(660, t); o.frequency.exponentialRampToValueAtTime(1100, t + 0.07)
    g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12)
    o.connect(g).connect(tctx.destination); o.start(t); o.stop(t + 0.13)
  } catch { /* abaikan */ }
}

const D = 2
const T = [0, 0.2, 0.26, 0.31, 0.6, 0.74, 1]
const stripeA = 'repeating-linear-gradient(115deg,#f0e8d8 0 44px,#0a0809 44px 88px)'
const stripeB = 'repeating-linear-gradient(65deg,#f0e8d8 0 44px,#0a0809 44px 88px)'

/** Clapperboard satu layar: papan naik, tongkat menjepret menutup, lalu papan membuka & turun. */
export function Clapper({ label, scene, take }: { label: string; scene: number; take: number }) {
  const cell = 'border border-bone/40 p-3 sm:p-5'
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden>
      <motion.div className="absolute inset-x-0 bottom-0 top-[15vh] bg-black" initial={{ y: '100%' }} animate={{ y: ['100%', '0%', '0%', '100%', '100%'] }}
        transition={{ duration: D, times: [0, 0.2, 0.6, 0.82, 1], ease: ['easeOut', 'linear', 'easeIn', 'linear'] }}>
        <div className="h-[5vh] border-y-4 border-bone" style={{ background: stripeB }} />
        <div className="mx-auto grid h-[calc(100%-5vh)] max-w-5xl grid-cols-3 grid-rows-[auto_1fr_auto] p-4 text-sm text-bone/60 sm:p-10">
          <div className={`${cell} col-span-2`}>Produksi<p className="font-hand text-3xl text-bone">Rumah Senja Films</p></div>
          <div className={cell}>Take<p className="font-hand text-3xl text-bone">{take}</p></div>
          <div className={`${cell} col-span-3 grid place-items-center`}><div className="text-center">Scene {scene}<p className="font-display text-6xl italic text-gold sm:text-8xl">{label}</p></div></div>
          <div className={`${cell} col-span-2`}>Sutradara<p className="font-hand text-3xl text-bone">—</p></div>
          <div className={cell}>Tanggal<p className="font-hand text-3xl text-bone">{new Date().toLocaleDateString('id-ID')}</p></div>
        </div>
      </motion.div>
      <motion.div className="absolute inset-x-0 top-0 h-[15vh] border-y-4 border-bone bg-black" style={{ originX: 0, originY: 1, background: stripeA }}
        initial={{ y: '-130%', rotate: -20 }} animate={{ rotate: [-20, -20, -20, 0, 0, -20, -20], y: ['-130%', '0%', '0%', '0%', '0%', '0%', '-130%'] }}
        transition={{ rotate: { duration: D, times: T, ease: ['linear', 'linear', 'easeIn', 'linear', 'easeOut', 'linear'] }, y: { duration: D, times: T, ease: ['easeOut', 'linear', 'linear', 'linear', 'linear', 'easeIn'] } }} />
      <motion.div className="absolute inset-0 bg-white" initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.5, 0, 0] }} transition={{ duration: D, times: [0, 0.3, 0.31, 0.42, 1] }} />
    </div>
  )
}
