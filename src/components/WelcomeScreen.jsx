import { motion } from 'framer-motion'
import { MailOpen } from 'lucide-react'

export default function WelcomeScreen({ onEnter }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] } }}
    >
      {/* Decorative Border */}
      <div className="absolute inset-4 border border-gold/30 rounded-sm pointer-events-none" />
      <div className="absolute inset-5 border border-gold/10 rounded-sm pointer-events-none" />

      <div className="flex flex-col items-center justify-center text-center px-4 max-w-lg w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <MailOpen className="w-8 h-8 text-gold mb-8 mx-auto" strokeWidth={1} />
        </motion.div>

        <motion.h1
          className="text-ivory font-serif text-4xl md:text-5xl lg:text-6xl tracking-wider mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          С Днём <br /> Рождения!
        </motion.h1>

        <motion.div
          className="h-px w-24 bg-gold/50 my-8 mx-auto"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        />

        <motion.button
          onClick={onEnter}
          className="group relative overflow-hidden px-8 py-3 bg-transparent text-gold uppercase tracking-[0.2em] text-sm hover:text-navy transition-colors duration-500 border border-gold/50 hover:border-gold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <span className="relative z-10">Открыть Открытку</span>
          <div className="absolute inset-0 bg-gold transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[0.22,1,0.36,1] z-0" />
        </motion.button>
      </div>

      {/* Subtle Noise Overlay for texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
    </motion.div>
  )
}
