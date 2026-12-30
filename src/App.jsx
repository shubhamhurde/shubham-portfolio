import { useEffect } from 'react'
import { MotionConfig, motion, useMotionValue, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Contact, Experience, Footer, Services, Skills, Work } from './components/Sections'

function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 300, damping: 28 }), sy = useSpring(y, { stiffness: 300, damping: 28 })
  useEffect(() => {
    const move = (e) => { x.set(e.clientX - 14); y.set(e.clientY - 14) }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])
  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-50 hidden h-7 w-7 place-items-center rounded-full border border-gold/70 pointer-fine:grid">
      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
    </motion.div>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  return (
    <MotionConfig reducedMotion="user">
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gold" />
      <Cursor />
      <Navbar />
      <main><Hero /><Skills /><Work /><Services /><Experience /><Contact /></main>
      <Footer />
    </MotionConfig>
  )
}
