import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaArrowUpRightFromSquare, FaEnvelope, FaGithub, FaLinkedin, FaLocationDot, FaPhone, FaTrophy } from 'react-icons/fa6'
import { achievements, experience, profile, projects, services, skills } from '../data'
import { Section, card, reveal } from './ui'
import { SiLeetcode } from 'react-icons/si'

export function Skills() {
  const [tab, setTab] = useState('Backend')
  return (
    <Section id="skills" kicker="My Expertise" title="Skills &" accent="Technologies">
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {Object.keys(skills).map((k) => (
          <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={`rounded-full px-6 py-2.5 text-sm font-bold transition ${tab === k ? 'bg-gold text-black shadow-lg shadow-gold/30' : 'bg-white/5 text-zinc-400 hover:text-white'}`}>{k}</button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-wrap justify-center gap-4">
          {skills[tab].map(([name, Icon, color]) => (
            <motion.div key={name} whileHover={{ y: -8, scale: 1.04 }} className={`${card} flex w-36 flex-col items-center gap-4 px-3 py-8 hover:border-gold/40 sm:w-44`}>
              <Icon size={38} color={color} />
              <span className="text-center text-sm font-medium">{name}</span>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  )
}

export function Work() {
  return (
    <Section id="work" kicker="My Portfolio" title="Featured" accent="Projects">
      <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
        {projects.map(({ icon: Icon, ...p }, i) => (
          <motion.article key={p.title} {...reveal(i * 0.15)} whileHover={{ y: -8 }} className={`${card} overflow-hidden hover:border-gold/40`}>
            <div className="relative grid h-40 place-items-center bg-gradient-to-br from-gold/30 via-zinc-900 to-zinc-950">
              <Icon size={56} className="text-gold" />
              <a href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`} className="absolute right-3 top-3 rounded-full bg-black/60 p-2.5 hover:text-gold"><FaGithub /></a>
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" aria-label="Live demo" className="absolute right-14 top-3 rounded-full bg-black/60 p-2.5 hover:text-gold"><FaArrowUpRightFromSquare /></a>}
            </div>
            <div className="p-5">
              <h3 className="font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{p.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs">{t}</span>)}</div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

export function Services() {
  return (
    <Section id="services" kicker="What I Do" title="My" accent="Services">
      <div className="grid gap-5 md:grid-cols-3">
        {services.map(({ title, icon: Icon, color, text }, i) => (
          <motion.div key={title} {...reveal(i * 0.15)} whileHover={{ y: -8 }} className={`${card} p-7 hover:border-gold/40`}>
            <Icon size={30} color={color} />
            <h3 className="mt-4 text-lg font-bold">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" kicker="My Journey" title="Experience &" accent="Education">
      <div className="mx-auto max-w-3xl space-y-5 border-l-2 border-gold/30 pl-6">
        {experience.map((e, i) => (
          <motion.div key={e.title} {...reveal(i * 0.1, 40, 0)} className={`${card} relative p-6`}>
            <span aria-hidden className="absolute -left-[33px] top-7 h-3 w-3 rounded-full bg-gold" />
            <p className="text-xs font-bold text-gold">{e.date}</p>
            <h3 className="mt-1 font-bold">{e.title}</h3>
            <p className="text-sm text-zinc-300">{e.place}</p>
            <p className="mt-2 text-sm text-zinc-500">{e.text}</p>
          </motion.div>
        ))}
      </div>
      <h3 className="mb-5 mt-14 text-center text-2xl font-bold">Achieve<span className="text-gold">ments</span></h3>
      <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
        {achievements.map((a, i) => (
          <motion.div key={a} {...reveal(i * 0.15)} className={`${card} flex gap-4 p-5`}>
            <FaTrophy className="shrink-0 text-xl text-gold" /><p className="text-sm text-zinc-300">{a}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

export function Contact() {
  const info = [
    ['Email', profile.email, FaEnvelope, `mailto:${profile.email}`],
    ['Phone', profile.phone, FaPhone, `tel:${profile.phone.replaceAll('-', '')}`],
    ['Location', profile.location, FaLocationDot],
  ]
  const send = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    const body = `${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.get('name'))}&body=${encodeURIComponent(body)}`
  }
  const input = 'mt-2 w-full rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm outline-none focus:border-gold'
  return (
    <Section id="contact" kicker="Get In Touch" title="Contact" accent="Me">
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div {...reveal(0, -40, 0)} className="space-y-4">
          {info.map(([label, value, Icon, href]) => (
            <a key={label} href={href} className={`${card} flex items-center gap-4 p-4`}>
              <span className="rounded-xl bg-gold/10 p-3 text-gold"><Icon /></span>
              <span className="min-w-0"><span className="block text-xs text-zinc-500">{label}</span><span className="block break-all text-sm font-bold">{value}</span></span>
            </a>
          ))}
        </motion.div>
        <motion.form {...reveal(0, 40, 0)} onSubmit={send} className={`${card} space-y-4 p-6 text-sm font-medium`}>
          <label className="block">Your Name<input name="name" required placeholder="John Doe" className={input} /></label>
          <label className="block">Your Email<input name="email" type="email" required placeholder="john@example.com" className={input} /></label>
          <label className="block">Your Message<textarea name="message" required rows="4" placeholder="Tell me about your project..." className={input} /></label>
          <button className="w-full rounded-xl bg-gold py-3 font-bold text-black transition hover:brightness-110">Send Message</button>
          <p className="text-center text-xs text-zinc-500">Opens your email app with the message filled in.</p>
        </motion.form>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-5 py-10 text-center text-sm text-zinc-500">
      <div className="mb-4 flex justify-center gap-5 text-2xl text-zinc-300">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-gold"><FaGithub /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-gold"><FaLinkedin /></a>
        <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="hover:text-gold"><SiLeetcode /></a>
        <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-gold"><FaEnvelope /></a>
      </div>
      © {new Date().getFullYear()} {profile.name}. All rights reserved.
    </footer>
  )
}
