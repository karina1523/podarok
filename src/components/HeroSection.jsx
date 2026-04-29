import { motion } from 'framer-motion'

export default function HeroSection() {
  const friendName = "Пончик"; 
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-t from-navy/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center z-10">
        <motion.p
          className="text-gold uppercase tracking-[0.3em] text-sm md:text-base font-sans mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          С Днём Рождения, Пончик🥳!
        </motion.p>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center overflow-hidden"
        >
          {("С одним из самых прекрасных дней, ".split("").map((char, index) => (
            <motion.span
              key={`toast-${index}`}
              variants={letterVariants}
              className="text-navy font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          )))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center overflow-hidden mt-2 md:mt-4"
        >
          {(friendName.split("").map((char, index) => (
            <motion.span
              key={`name-${index}`}
              variants={letterVariants}
              className="text-gold font-serif text-6xl md:text-8xl lg:text-9xl tracking-tighter italic pr-2"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          )))}
        </motion.div>

        <motion.div
          className="mt-16 h-24 w-px bg-gradient-to-b from-navy/50 to-transparent mx-auto origin-top"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.5, delay: 1.5, ease: "circOut" }}
        />
      </div>
    </section>
  )
}
