import { animate, motion, useMotionValue } from 'framer-motion'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { img } from './ui'
import { tickSound } from './Clapper'

const COLS = 4, ROWS = 3, TOTAL = COLS * ROWS

const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

/** satu sisi puzzle: d = 0 rata, +1 tonjolan keluar, -1 lekukan ke dalam */
function edge(ax: number, ay: number, bx: number, by: number, d: number) {
  if (!d) return `L${bx} ${by}`
  const dx = bx - ax, dy = by - ay, px = (dy / 100) * d, py = (-dx / 100) * d
  const P = (t: number, h: number) => `${ax + dx * t + px * h * 100} ${ay + dy * t + py * h * 100}`
  return `L${P(0.38, 0)} C${P(0.38, 0.05)} ${P(0.3, 0.07)} ${P(0.3, 0.15)} C${P(0.3, 0.27)} ${P(0.7, 0.27)} ${P(0.7, 0.15)} C${P(0.7, 0.07)} ${P(0.62, 0.05)} ${P(0.62, 0)} L${bx} ${by}`
}

type Pc = { id: number; r: number; c: number; path: string }
function build(): Pc[] {
  const rnd = rng(11)
  const H = Array.from({ length: ROWS + 1 }, (_, r) => Array.from({ length: COLS }, () => (r === 0 || r === ROWS ? 0 : rnd() > 0.5 ? 1 : -1)))
  const V = Array.from({ length: ROWS }, () => Array.from({ length: COLS + 1 }, (_, c) => (c === 0 || c === COLS ? 0 : rnd() > 0.5 ? 1 : -1)))
  const out: Pc[] = []
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++)
    out.push({ id: r * COLS + c, r, c, path: `M0 0 ${edge(0, 0, 100, 0, H[r][c])} ${edge(100, 0, 100, 100, V[r][c + 1])} ${edge(100, 100, 0, 100, -H[r + 1][c])} ${edge(0, 100, 0, 0, -V[r][c])} Z` })
  return out
}

type Cmd = { t: 'assemble' | 'scatter'; n: number }
type Pos = { x: number; y: number; r: number }
const spring = (delay = 0) => ({ type: 'spring' as const, stiffness: 120, damping: 15, delay })

function Piece({ p, cell, src, home, scat, cmd, onPlace, stageRef, boardRef, z, bump, lim, allDone }: {
  p: Pc; cell: number; src: string; home: Pos; scat: Pos; cmd: Cmd; onPlace: (id: number, ok: boolean) => void
  stageRef: RefObject<HTMLDivElement>; boardRef: RefObject<HTMLDivElement>; z: number; bump: () => void; lim: { t: number; b: number }; allDone: boolean
}) {
  const x = useMotionValue(scat.x), y = useMotionValue(scat.y), rot = useMotionValue(scat.r)
  const [lift, setLift] = useState(false), [ok, setOk] = useState(false), [burst, setBurst] = useState(0)
  const seen = useRef(cmd.n)
  const fly = (to: Pos, d = 0) => { animate(x, to.x, spring(d)); animate(y, to.y, spring(d)); animate(rot, to.r, spring(d)) }
  const snap = () => { fly({ ...home, r: 0 }); setOk(true); setBurst((b) => b + 1); onPlace(p.id, true); tickSound() }

  useEffect(() => {
    if (cmd.n === seen.current) return
    seen.current = cmd.n
    if (cmd.t === 'assemble') { fly({ ...home, r: 0 }, p.id * 0.06); setOk(true); onPlace(p.id, true); setTimeout(tickSound, p.id * 60 + 250) }
    else { fly(scat, p.id * 0.03); setOk(false); onPlace(p.id, false) }
    // eslint-disable-next-line
  }, [cmd])

  const clamp = () => {
    const s = stageRef.current, b = boardRef.current; if (!s || !b) return
    const sr = s.getBoundingClientRect(), br = b.getBoundingClientRect()
    x.set(Math.min(Math.max(x.get(), sr.left - br.left + 4), sr.right - br.left - cell * 1.1))
    y.set(Math.min(Math.max(y.get(), sr.top - br.top + lim.t), sr.bottom - br.top - cell * 1.1 - lim.b))
  }
  const end = () => { setLift(false); if (Math.hypot(x.get() - home.x, y.get() - home.y) < cell * 0.4) snap() }

  return (
    <motion.div data-cursor="Seret" drag dragMomentum={false} dragElastic={0} whileHover={{ scale: ok ? 1 : 1.06 }} whileDrag={{ scale: 1.12 }}
      onDragStart={() => { setLift(true); setOk(false); onPlace(p.id, false); bump(); animate(rot, rot.get() * 0.25, spring()) }} onDrag={clamp} onDragEnd={end}
      style={{ x, y, rotate: rot, position: 'absolute', left: -cell * 0.25, top: -cell * 0.25, width: cell * 1.5, height: cell * 1.5, zIndex: lift ? 60 : z, touchAction: 'none', pointerEvents: 'none' }}>
      {burst > 0 && <motion.span key={burst} className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold" initial={{ scale: 0.4, opacity: 0.9 }} animate={{ scale: 2.2, opacity: 0 }} transition={{ duration: 0.7 }} />}
      <svg viewBox="-25 -25 150 150" className="h-full w-full overflow-visible" style={{ pointerEvents: 'none', animation: ok || lift ? 'none' : `bob ${3.2 + (p.id % 4) * 0.5}s ease-in-out ${p.id * -0.4}s infinite`, filter: lift ? 'drop-shadow(0 24px 22px rgba(0,0,0,.7))' : ok ? 'none' : 'drop-shadow(0 8px 12px rgba(0,0,0,.55))' }}>
        <defs>
          <clipPath id={`cp${p.id}`}><path d={p.path} /></clipPath>
          <linearGradient id={`bv${p.id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".38" /></linearGradient>
        </defs>
        <g clipPath={`url(#cp${p.id})`}>
          <image href={src} x={-p.c * 100} y={-p.r * 100} width={COLS * 100} height={ROWS * 100} preserveAspectRatio="xMidYMid slice" style={{ filter: 'url(#grade) contrast(1.1)' }} />
          {!allDone && <path d={p.path} fill={`url(#bv${p.id})`} />}
        </g>
        <path d={p.path} fill="rgba(0,0,0,0.001)" stroke="#e6b36a" strokeWidth={allDone ? 0 : ok ? 1.6 : 1} strokeOpacity={ok ? 0.95 : 0.65} style={{ pointerEvents: 'all', transition: 'stroke-width .4s' }} />
      </svg>
    </motion.div>
  )
}

export default function Puzzle({ onDone }: { onDone: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null), boardRef = useRef<HTMLDivElement>(null)
  const [dim, setDim] = useState({ w: 0, h: 0, lg: true })
  useEffect(() => {
    const el = stageRef.current; if (!el) return
    const m = () => setDim({ w: el.clientWidth, h: el.clientHeight, lg: innerWidth >= 1024 })
    m(); const ro = new ResizeObserver(m); ro.observe(el); return () => ro.disconnect()
  }, [])
  // taruh fotomu di public/puzzle.jpg untuk mengganti gambar puzzle
  const [src, setSrc] = useState(img('senja-puzzle', 800, 600))
  useEffect(() => { const i = new Image(); i.onload = () => setSrc('/puzzle.jpg'); i.src = '/puzzle.jpg' }, [])

  const { w, h, lg } = dim
  const padT = lg ? 84 : 52, padB = lg ? 130 : 64
  const availW = w - 24, availH = h - padT - padB
  const cell = Math.round(Math.max(46, Math.min(132, (availW * 0.7) / COLS, (availH * 0.62) / ROWS)))
  const bx = (w - COLS * cell) / 2, by = padT + (availH - ROWS * cell) / 2
  const lim = { t: lg ? 60 : 30, b: lg ? 100 : 12 }

  const pieces = useMemo(build, [])
  const scat = useMemo<Pos[]>(() => {
    const rnd = rng(5), X0 = cell * 0.3, X1 = w - cell * 1.3, Y0 = lim.t, Y1 = h - lim.b - cell * 1.3
    const order = Array.from({ length: TOTAL }, (_, i) => i)
    for (let i = TOTAL - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]] }
    return pieces.map((p, i) => {
      const s = order[i], sc = s % COLS, sr = Math.floor(s / COLS)
      let px = X0 + ((sc + 0.2 + rnd() * 0.6) / COLS) * (X1 - X0), py = Y0 + ((sr + 0.2 + rnd() * 0.6) / ROWS) * (Y1 - Y0)
      const hx = bx + p.c * cell, hy = by + p.r * cell
      if (Math.hypot(px - hx, py - hy) < cell * 0.8) px = Math.min(X1, hx + cell * 1.2)
      return { x: px - bx, y: py - by, r: (rnd() - 0.5) * 60 }
    })
  }, [w, h, cell, pieces, bx, by, lim.t, lim.b])

  const [cmd, setCmd] = useState<Cmd>({ t: 'scatter', n: 0 })
  const [placed, setPlaced] = useState<number[]>([]), [top, setTop] = useState(-1)
  useEffect(() => setPlaced([]), [cell, w])
  const onPlace = (id: number, ok: boolean) => setPlaced((s) => (ok ? (s.includes(id) ? s : [...s, id]) : s.filter((i) => i !== id)))
  const done = placed.length === TOTAL
  const bw = COLS * cell, bh = ROWS * cell
  const mark = 'absolute h-5 w-5 border-gold/70'

  return (
    <div ref={stageRef} className="pointer-events-none absolute right-0 top-[8svh] z-20 h-[46svh] w-full lg:inset-y-0 lg:top-0 lg:h-full lg:w-[54%]">
      {w > 0 && (
        <>
          <motion.div className="absolute rounded-full bg-gold/20 blur-[90px]" style={{ left: bx - cell * 0.6, top: by - cell * 0.4, width: bw + cell * 1.2, height: bh + cell * 0.8 }}
            animate={{ opacity: done ? 0.9 : [0.45, 0.7, 0.45] }} transition={{ duration: 5, repeat: Infinity }} />
          <div ref={boardRef} key={`${cell}-${w}`} className="absolute" style={{ left: bx, top: by, width: bw, height: bh }}>
            <i className={`${mark} -left-4 -top-4 border-l border-t`} /><i className={`${mark} -right-4 -top-4 border-r border-t`} />
            <i className={`${mark} -bottom-4 -left-4 border-b border-l`} /><i className={`${mark} -bottom-4 -right-4 border-b border-r`} />
            {pieces.map((p) => (
              <svg key={'g' + p.id} viewBox="-25 -25 150 150" className="pointer-events-none absolute overflow-visible" style={{ left: p.c * cell - cell * 0.25, top: p.r * cell - cell * 0.25, width: cell * 1.5, height: cell * 1.5 }} aria-hidden>
                <defs><clipPath id={`gp${p.id}`}><path d={p.path} /></clipPath></defs>
                <g clipPath={`url(#gp${p.id})`} opacity=".14"><image href={src} x={-p.c * 100} y={-p.r * 100} width={COLS * 100} height={ROWS * 100} preserveAspectRatio="xMidYMid slice" style={{ filter: 'grayscale(1)' }} /></g>
                <path d={p.path} fill="none" stroke="#e6b36a" strokeOpacity=".28" strokeDasharray="3 4" />
              </svg>
            ))}
            {pieces.map((p, i) => (
              <Piece key={p.id} p={p} cell={cell} src={src} home={{ x: p.c * cell, y: p.r * cell, r: 0 }} scat={scat[i]} cmd={cmd} onPlace={onPlace}
                stageRef={stageRef} boardRef={boardRef} z={p.id === top ? 40 : 10 + p.id} bump={() => setTop(p.id)} lim={lim} allDone={done} />
            ))}
            {/* saat lengkap: gambar penuh berwarna terbuka dari kiri ke kanan */}
            <motion.div className="pointer-events-none absolute inset-0 z-50" initial={false} animate={{ clipPath: done ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }} transition={{ duration: 1.2, ease: [0.7, 0, 0.2, 1], delay: done ? 0.3 : 0 }}
              style={{ backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'saturate(.9) contrast(1.06)', boxShadow: '0 30px 80px rgba(0,0,0,.6)' }} />
            {done && <motion.div className="pointer-events-none absolute inset-y-0 z-[55] w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" initial={{ x: '-120%' }} animate={{ x: '420%' }} transition={{ duration: 1.4, delay: 1.2 }} />}
          </div>
          <div className="pointer-events-none absolute z-[70] flex items-center justify-between gap-4" style={{ left: bx, top: by + bh + cell * 0.5, width: Math.max(bw, 300) }}>
            <div className="min-w-0">
              <p className="font-hand text-2xl leading-none text-gold">{done ? 'lengkap — siap diputar' : placed.length ? `${placed.length}/${TOTAL} terpasang` : 'seret potongan ke slot ✦'}</p>
              <div className="mt-2 h-px w-40 bg-bone/20"><motion.div className="h-px origin-left bg-gold" animate={{ scaleX: placed.length / TOTAL }} /></div>
            </div>
            <span className="pointer-events-auto flex shrink-0 gap-2 text-sm">
              {done ? <button onClick={onDone} className="rounded-full bg-gold px-5 py-2 text-ink transition hover:bg-bone">Putar film</button>
                : <button onClick={() => setCmd((c) => ({ t: 'assemble', n: c.n + 1 }))} className="rounded-full border border-bone/40 px-4 py-2 backdrop-blur transition hover:bg-bone hover:text-ink">Susun</button>}
              <button onClick={() => setCmd((c) => ({ t: 'scatter', n: c.n + 1 }))} className="rounded-full border border-bone/40 px-4 py-2 backdrop-blur transition hover:bg-bone hover:text-ink">Acak</button>
            </span>
          </div>
        </>
      )}
    </div>
  )
}
