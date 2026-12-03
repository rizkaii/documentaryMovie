import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState, type ReactNode, type CSSProperties } from 'react'

export const img = (s: string, w = 900, h = 600) => `https://picsum.photos/seed/${s}/${w}/${h}`

/** Coretan tangan yang tergambar saat muncul di layar */
export function Scribble({ d, className = '', vb = '0 0 200 100', delay = 0.3 }: { d: string; className?: string; vb?: string; delay?: number }) {
  return (
    <svg viewBox={vb} className={`pointer-events-none absolute overflow-visible ${className}`} fill="none" aria-hidden>
      <motion.path d={d} stroke="#f0e8d8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 } as any}
        whileInView={{ pathLength: 1 } as any} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeInOut', delay }} />
    </svg>
  )
}
export const ARROW = 'M5 80 C 40 70, 70 30, 160 20 M140 8 L162 20 L146 38'
export const ELLIPSE = 'M20 50 C 20 15, 170 5, 185 45 C 195 80, 60 95, 25 65 C 15 55, 30 30, 80 20'
export const UNDER = 'M2 12 C 50 4, 120 14, 198 5 M10 22 C 70 14, 130 24, 190 16'
export const LOOP = 'M10 50 C 10 10, 90 5, 100 40 C 110 80, 20 90, 30 50 C 40 20, 150 20, 190 50'

export const Note = ({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) => (
  <span style={style} className={`font-hand text-[1.4rem] leading-snug text-bone/90 ${className}`}>{children}</span>
)

export function Strip({ children, className = '', rot = 0 }: { children: ReactNode; className?: string; rot?: number }) {
  return (
    <div className={`relative bg-black py-7 shadow-[0_20px_60px_rgba(0,0,0,.6)] ${className}`} style={{ transform: `rotate(${rot}deg)` }}>
      <div className="perf top-2" />{children}<div className="perf bottom-2" />
    </div>
  )
}

export function Frame({ seed, className = '', hue = false, children }: { seed: string; className?: string; hue?: boolean; children?: ReactNode }) {
  return (
    <div className={`group relative overflow-hidden bg-neutral-900 ${className}`}>
      <img src={img(seed, 700, 480)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" style={{ filter: 'url(#grade) contrast(1.1)' }} />
      {hue && <img src={img(seed, 700, 480)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100" style={{ filter: 'saturate(.85) contrast(1.08) brightness(.9)' }} />}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,.65)]" />
      {children}
    </div>
  )
}

export function Title({ children, className = '', eyebrow }: { children: string; className?: string; eyebrow?: string }) {
  return (
    <div>
      {eyebrow && (
        <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[.3em] text-bone/60">
          <span className="h-px w-10 bg-gold" />{eyebrow}
        </motion.p>
      )}
      <h1 className={`font-display font-light italic leading-[.95] tracking-tight ${className}`}>
        {children.split(' ').map((w, i) => (
          <span key={i} className="mr-[.22em] inline-block overflow-hidden pb-[.14em] align-bottom">
            <motion.span className="gold-text inline-block" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.35 + i * 0.09, ease: [0.2, 0.7, 0.2, 1] }}>{w}</motion.span>
          </span>
        ))}
      </h1>
    </div>
  )
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
  )
}

/** tombol/elemen yang tertarik ke arah kursor */
export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 14 }), sy = useSpring(y, { stiffness: 220, damping: 14 })
  return (
    <motion.div className={`inline-block ${className}`} style={{ x: sx, y: sy }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.35); y.set((e.clientY - r.top - r.height / 2) * 0.45) }}
      onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
  )
}

/** kursor kustom: titik, membesar di elemen interaktif, dan menampilkan label dari atribut data-cursor */
export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 550, damping: 38, mass: 0.4 }), sy = useSpring(y, { stiffness: 550, damping: 38, mass: 0.4 })
  const [label, setLabel] = useState(''), [big, setBig] = useState(false), [on, setOn] = useState(false)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    setOn(true); document.documentElement.classList.add('has-cursor')
    const mv = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY) }
    const ov = (e: MouseEvent) => { const t = e.target as HTMLElement; setLabel(t.closest?.('[data-cursor]')?.getAttribute('data-cursor') || ''); setBig(!!t.closest?.('button,a,input,textarea')) }
    addEventListener('mousemove', mv); addEventListener('mouseover', ov)
    return () => { removeEventListener('mousemove', mv); removeEventListener('mouseover', ov) }
  }, [x, y])
  if (!on) return null
  const size = label ? 88 : big ? 46 : 14
  return (
    <motion.div className="pointer-events-none fixed left-0 top-0 z-[120]" style={{ x: sx, y: sy }}>
      <motion.div animate={{ width: size, height: size }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full text-[11px] font-medium text-ink ${label ? 'bg-gold' : big ? 'border border-bone/80' : 'bg-bone mix-blend-difference'}`}>{label}</motion.div>
    </motion.div>
  )
}
export function PageWrap({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-6xl px-5 pb-28 pt-36 sm:px-8">{children}</div>
}
