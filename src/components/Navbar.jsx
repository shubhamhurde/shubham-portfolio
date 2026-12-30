import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { profile } from '../data'

const links = [['Home', 'home'], ['Skills', 'skills'], ['Work', 'work'], ['Services', 'services'], ['Experience', 'experience']]
export const go = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const click = (id) => (e) => { setOpen(false); go(id)(e) }
  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="fixed inset-x-0 top-3 z-40 px-4">
      <nav className="mx-auto flex max-w-3xl items-center justify-between rounded-full bg-zinc-900/90 px-6 py-3 shadow-xl shadow-black/50 backdrop-blur">
        <a href="#home" onClick={click('home')} className="text-lg font-bold tracking-widest">{profile.first}<span className="text-gold">.</span></a>
        <div className="hidden items-center gap-6 text-sm font-medium text-zinc-300 md:flex">
          {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={click(id)} className="transition hover:text-gold">{label}</a>)}
        </div>
        <a href="#contact" onClick={click('contact')} className="hidden rounded-full bg-gold px-5 py-2 text-sm font-bold text-black shadow-lg shadow-gold/30 md:block">Contact me</a>
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="text-xl md:hidden">{open ? <FaXmark /> : <FaBars />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-2 flex flex-col gap-4 rounded-3xl bg-zinc-900 p-6 text-center md:hidden">
            {[...links, ['Contact me', 'contact']].map(([label, id]) => <a key={id} href={`#${id}`} onClick={click(id)}>{label}</a>)}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
