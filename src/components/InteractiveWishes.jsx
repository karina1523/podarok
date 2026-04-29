import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const wishes = [
  "Желаю крепкого здоровья, огромного счастья, искренней любви и финансового благополучия. ",
  "Пусть сбываются самые заветные мечты, а каждый день приносит радость, удачу и новые яркие возможности.",
  " Оставайтесь таким же замечательным человеком! ",
];

export default function InteractiveWishes() {
  return (
    <section className="py-32 px-4 bg-navy text-ivory relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gold/30" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gold/30" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <Quote className="w-10 h-10 text-gold/50 mx-auto mb-6" strokeWidth={1} />
          <h2 className="text-3xl md:text-4xl font-serif text-gold-light tracking-wide">Искренние пожелания</h2>
        </motion.div>

        <div className="space-y-24 md:space-y-32">
          {wishes.map((wish, index) => (
            <motion.div
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'md:items-start text-left' : 'md:items-end md:text-right'}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="max-w-xl">
                <p className="font-serif text-2xl md:text-4xl leading-relaxed text-ivory/90 italic">
                  "{wish}"
                </p>
                <div className={`h-px w-12 bg-gold mt-6 ${index % 2 === 0 ? 'ml-0' : 'md:ml-auto'}`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
    </section>
  )
}
