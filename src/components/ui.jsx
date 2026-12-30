import { motion } from 'framer-motion'

export const reveal = (delay = 0, x = 0, y = 30) => ({
  initial: { opacity: 0, x, y },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay },
})

export function Section({ id, kicker, title, accent, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-5 py-20 scroll-mt-16">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-gold/15 blur-[110px]" />
      <motion.div {...reveal()} className="relative mb-12 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{kicker}</p>
        <h2 className="mt-2 text-4xl font-bold md:text-5xl">{title} <span className="text-gold">{accent}</span></h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />
      </motion.div>
      <div className="relative">{children}</div>
    </section>
  )
}

export const card = 'rounded-2xl border border-white/5 bg-white/[0.04]'
