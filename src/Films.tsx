import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cats, films, type Film } from './data'
import { Frame, Note, PageWrap, Title, img } from './ui'

function Modal({ f, close }: { f: Film; close: () => void }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && close(); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [close])
  return (
    <motion.div className="fixed inset-0 z-[95] grid place-items-center bg-black/90 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
      <motion.div initial={{ scale: 0.85, rotate: -2 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: 'spring', damping: 22 }}
        className="relative w-full max-w-4xl bg-black p-6 ring-1 ring-bone/20" onClick={(e) => e.stopPropagation()}>
        <div className="perf top-1.5" /><div className="perf bottom-1.5" />
        <div className="my-3 aspect-video bg-neutral-900">
          {f.video ? <video src={f.video} controls autoPlay className="h-full w-full" /> : <img src={img(f.seed, 1200, 680)} alt={f.title} className="h-full w-full object-cover grayscale" />}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4 px-1 pb-3">
          <div><h3 className="font-display text-4xl italic">{f.title}</h3><p className="mt-2 max-w-xl text-sm text-bone/70">{f.synopsis}</p>
            {!f.video && <Note className="mt-2 block text-gold">isi properti video di data.ts untuk memutar film</Note>}</div>
          <p className="text-sm text-bone/60">{f.year} · {f.dur} · {f.cat}</p>
        </div>
        <button onClick={close} className="absolute -top-3 -right-3 grid h-9 w-9 place-items-center rounded-full bg-bone text-ink" aria-label="Tutup">✕</button>
      </motion.div>
    </motion.div>
  )
}

export default function Films() {
  const [cat, setCat] = useState('Semua'); const [open, setOpen] = useState<Film | null>(null)
  const list = films.filter((f) => cat === 'Semua' || f.cat === cat)
  return (
    <PageWrap>
      <Title className="text-6xl sm:text-8xl" eyebrow="02 — Karya">Karya</Title>
      <div className="mt-8 flex gap-6">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`font-hand text-3xl transition ${cat === c ? 'text-gold [text-decoration:underline_wavy] underline-offset-8' : 'text-bone/60 hover:text-bone'}`}>{c}</button>
        ))}
      </div>
      <div className="mt-14">
        <AnimatePresence mode="popLayout">
          {list.map((f, i) => (
            <motion.button layout key={f.id} onClick={() => setOpen(f)} initial={{ opacity: 0, x: i % 2 ? 80 : -80 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.7, delay: i * 0.06 }}
              data-cursor="Putar" className="group relative block w-full text-left" style={{ clipPath: 'polygon(0 7%,100% 0,100% 93%,0 100%)', marginTop: i ? '-2.5rem' : 0 }}>
              <Frame seed={f.seed} hue className="h-72 sm:h-80">
                <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-40" style={{ background: `linear-gradient(${i % 2 ? 270 : 90}deg, ${f.tint}f0, ${f.tint}55 55%, ${f.tint}d0)` }} />
                <div className={`absolute inset-0 flex items-center gap-8 px-8 sm:px-16 ${i % 2 ? 'flex-row-reverse text-right' : ''}`}>
                  <div className="flex-1"><Note className="block max-w-[14rem] text-xl">{f.tagline}</Note><p className="mt-2 font-mono text-xs text-bone/60">0{i + 1} · {f.year} · {f.dur}</p></div>
                  <h2 className="font-display text-5xl italic text-gold transition-transform duration-500 group-hover:scale-110 sm:text-7xl" style={{ textShadow: '0 4px 30px #000' }}>{f.title}</h2>
                </div>
              </Frame>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      <AnimatePresence>{open && <Modal f={open} close={() => setOpen(null)} />}</AnimatePresence>
    </PageWrap>
  )
}
