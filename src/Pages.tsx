import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { bts, posts } from './data'
import { Frame, Note, PageWrap, Scribble, Strip, Title, ARROW, img } from './ui'

export function About() {
  return (
    <PageWrap>
      <div className="grid items-center gap-14 md:grid-cols-2">
        <div className="relative">
          <Strip rot={-3}><div className="px-6"><Frame seed="portrait-about" className="aspect-[4/5]" hue /></div></Strip>
          <Note className="absolute -bottom-10 -right-2 rotate-[-4deg] text-2xl">kami berempat, satu mobil tua.</Note>
          <Scribble d={ARROW} className="-bottom-6 right-24 h-16 w-40 -scale-x-100" />
        </div>
        <div>
          <Title className="text-6xl sm:text-7xl" eyebrow="03 — Tentang">Tentang kami</Title>
          <p className="mt-8 max-w-prose font-display text-2xl leading-relaxed text-bone/85">Rumah Senja Films adalah rumah produksi dokumenter independen. Sejak 2019 kami membuat film yang bergerak pelan — tentang orang, tempat, dan waktu yang jarang masuk berita.</p>
          <p className="mt-5 max-w-prose leading-relaxed text-bone/65">Kami bekerja dengan kru kecil dan tinggal lama di lokasi sebelum merekam. Film kami telah diputar di festival film dokumenter dan layar komunitas di berbagai kota.</p>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-bone/20 pt-6 text-sm">
            <div><dt className="text-bone/50">Penyutradaraan</dt><dd className="mt-1 font-display text-xl italic">Nama Sutradara</dd></div>
            <div><dt className="text-bone/50">Produser</dt><dd className="mt-1 font-display text-xl italic">Nama Produser</dd></div>
            <div><dt className="text-bone/50">Sinematografi</dt><dd className="mt-1 font-display text-xl italic">Nama DOP</dd></div>
            <div><dt className="text-bone/50">Penyuntingan</dt><dd className="mt-1 font-display text-xl italic">Nama Editor</dd></div>
          </dl>
        </div>
      </div>
    </PageWrap>
  )
}

export function Behind() {
  const ref = useRef<HTMLDivElement>(null); const [w, setW] = useState(0)
  useEffect(() => { const m = () => ref.current && setW(ref.current.scrollWidth - ref.current.offsetWidth); m(); addEventListener('resize', m); return () => removeEventListener('resize', m) }, [])
  return (
    <div className="pt-36 pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8"><Title className="text-6xl sm:text-8xl" eyebrow="04 — Proses">Di balik layar</Title>
        <Note className="mt-4 block text-2xl">geser untuk menggulung rol filmnya →</Note></div>
      <Strip className="mt-14" rot={-1}>
        <div ref={ref} className="overflow-hidden px-6">
          <motion.div drag="x" dragConstraints={{ left: -w - 24, right: 0 }} dragElastic={0.12} className="flex w-max cursor-grab gap-4 active:cursor-grabbing">
            {bts.map((b, i) => (
              <motion.figure key={b.seed} whileHover={{ rotate: b.rot, y: -8 }} className="w-80 shrink-0">
                <Frame seed={b.seed} className="aspect-[4/3] pointer-events-none" />
                <figcaption className="pt-3"><Note>{b.note}</Note></figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </Strip>
    </div>
  )
}

export function Journal() {
  const [open, setOpen] = useState<number | null>(1)
  return (
    <PageWrap>
      <Title className="text-6xl sm:text-8xl" eyebrow="05 — Cerita">Jurnal</Title>
      <ul className="mt-14 divide-y divide-bone/15 border-y border-bone/15">
        {posts.map((p) => (
          <li key={p.id}>
            <button onClick={() => setOpen(open === p.id ? null : p.id)} className="group flex w-full items-baseline justify-between gap-6 py-7 text-left" aria-expanded={open === p.id}>
              <span className="font-display text-3xl italic transition group-hover:translate-x-3 group-hover:text-gold sm:text-4xl">{p.title}</span>
              <span className="shrink-0 text-xs text-bone/50">{p.date} · {p.read}</span>
            </button>
            <AnimatePresence initial={false}>
              {open === p.id && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="grid gap-8 pb-10 md:grid-cols-[1fr_260px]">
                    <p className="max-w-prose font-display text-xl leading-relaxed text-bone/80">{p.body}</p>
                    <Frame seed={`j${p.id}`} className="aspect-[4/3] rotate-2" hue />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </PageWrap>
  )
}

export function Contact() {
  const [take, setTake] = useState(1); const [clap, setClap] = useState(false); const [sent, setSent] = useState(false)
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setClap(true); setSent(true)
    setTimeout(() => setClap(false), 260)
    // Ganti alamat email di bawah dengan emailmu.
    setTimeout(() => { window.location.href = `mailto:halo@rumahsenja.film?subject=${encodeURIComponent('Kolaborasi — ' + f.name)}&body=${encodeURIComponent(f.msg + '\n\n' + f.email)}`; setTake((t) => t + 1) }, 700)
  }
  const field = 'w-full border-b border-bone/30 bg-transparent py-3 font-display text-2xl italic outline-none transition placeholder:text-bone/30 focus:border-gold'
  return (
    <PageWrap>
      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <Title className="text-6xl sm:text-8xl" eyebrow="06 — Kolaborasi">Mari bikin film bersama.</Title>
          <p className="mt-8 max-w-sm text-bone/65">Punya cerita, lembaga, atau festival yang ingin berkolaborasi? Ceritakan singkat; kami balas dalam tiga hari kerja.</p>
          <div className="mt-10 space-y-2 font-display text-2xl italic"><p>halo@rumahsenja.film</p><p className="text-bone/60">+62 812 0000 0000</p><p className="text-bone/60">Instagram @rumahsenja.film</p></div>
        </div>
        <form onSubmit={submit} className="relative">
          <div className="mb-8 w-full max-w-sm">
            <motion.div animate={{ rotate: clap ? 0 : -22 }} transition={{ type: 'spring', stiffness: 700, damping: 16 }} style={{ originX: 0, originY: 1 }}
              className="h-7 bg-[repeating-linear-gradient(115deg,#f0e8d8_0_22px,#0a0809_22px_44px)]" />
            <div className="grid grid-cols-3 border border-bone/40 bg-black text-xs">
              <p className="col-span-3 border-b border-bone/30 p-2">Produksi: <span className="font-hand text-lg">kolaborasi baru</span></p>
              <p className="border-r border-bone/30 p-2">Scene <span className="font-hand text-lg">1</span></p>
              <p className="border-r border-bone/30 p-2">Take <span className="font-hand text-lg">{take}</span></p>
              <p className="p-2">{sent ? 'Aksi!' : 'Siap'}</p>
            </div>
          </div>
          <div className="space-y-6">
            <input required className={field} placeholder="Nama" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-label="Nama" />
            <input required type="email" className={field} placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-label="Email" />
            <textarea required rows={4} className={field} placeholder="Ceritakan proyekmu" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} aria-label="Pesan" />
          </div>
          <button className="mt-10 border border-bone/60 px-8 py-3 text-sm transition hover:bg-bone hover:text-ink">Kirim pesan</button>
        </form>
      </div>
    </PageWrap>
  )
}
