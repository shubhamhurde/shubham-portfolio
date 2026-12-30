import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaDownload } from 'react-icons/fa6'
import photo from '../assets/shubham.jpg'
import { profile } from '../data'
import { go } from './Navbar'

function useTyping(words) {
  const [s, set] = useState({ i: 0, n: 0, del: false })
  const word = words[s.i]
  useEffect(() => {
    const full = !s.del && s.n === word.length
    const t = setTimeout(() => set((p) => {
      if (full) return { ...p, del: true }
      if (p.del && p.n === 0) return { i: (p.i + 1) % words.length, n: 0, del: false }
      return { ...p, n: p.n + (p.del ? -1 : 1) }
    }), full ? 1800 : s.del ? 40 : 90)
    return () => clearTimeout(t)
  }, [s, word, words.length])
  return word.slice(0, s.n)
}

export default function Hero() {
  const typed = useTyping(profile.roles)
  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-14 px-5 pb-16 pt-28 md:grid-cols-[2fr_3fr]">
      <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="relative mx-auto w-64 lg:w-72">
        <div aria-hidden className="absolute inset-0 -rotate-6 rounded-3xl border-2 border-gold/40" />
        <div aria-hidden className="absolute inset-0 rotate-6 rounded-3xl border-2 border-gold/30" />
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="relative overflow-hidden rounded-3xl border-4 border-gold bg-gold shadow-[0_0_60px_rgba(252,200,0,0.35)]">
          <img src={photo} alt={profile.name} className="aspect-[3/4] w-full object-cover" />
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="min-w-0 text-center md:text-left">
        <p className="font-medium">Hi! I'm <span className="font-bold text-gold">{profile.name}</span></p>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Creative Web &amp;<br />
          <span className="block min-h-[2.5em] text-gold sm:min-h-[1.25em]">{typed}<span className="animate-pulse">|</span></span>
        </h1>
        <p className="mt-4 text-lg text-zinc-400">{profile.intro}</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-500">{profile.about}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
          <a href="#contact" onClick={go('contact')} className="rounded-full bg-gold px-7 py-3 text-sm font-bold text-black transition hover:-translate-y-1">Contact Me</a>
          <a href="#work" onClick={go('work')} className="rounded-full border-2 border-gold/70 px-7 py-3 text-sm font-bold text-gold transition hover:-translate-y-1">My Work</a>
          <a href={`${import.meta.env.BASE_URL}Shubham_Hurde_Resume.pdf`} download className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-zinc-300 hover:text-gold"><FaDownload /> Download Resume</a>
        </div>
      </motion.div>
    </section>
  )
}
