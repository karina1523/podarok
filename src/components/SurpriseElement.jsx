import { useState,  useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

export default function SurpriseElement() {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const message = "Спасибо, Пончик. За всё, за всё. За то что вы всегда рядом, за то что всегда поддерживаете, за то что вы и в горе и в радости со мной рядом. Я вас Ценю, Уважаю и просто Обожаю❤️";

  const handleReveal = () => {
    if (!isOpen) {
      setIsOpen(true);
      fireConfetti();
    }
  };

  const fireConfetti = () => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#D4AF37', '#F3E5AB', '#ffffff']
    };

    function fire(particleRatio, opts) {
      confetti(Object.assign({}, defaults, opts, {
        particleCount: Math.floor(count * particleRatio)
      }));
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  useEffect(() => {
    if (isOpen) {
      let i = 0;
      const typingEffect = setInterval(() => {
        if (i < message.length) {
          setDisplayedText(message.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typingEffect);
        }
      }, 50); // Typing speed
      return () => clearInterval(typingEffect);
    }
  }, [isOpen]);

  return (
    <section className="py-32 px-4 bg-ivory flex flex-col items-center justify-center min-h-[60vh] relative">
      {!isOpen ? (
        <motion.button
          onClick={handleReveal}
          className="group relative px-10 py-4 bg-navy text-gold-light uppercase tracking-[0.2em] text-sm hover:bg-navy/90 transition-colors duration-300 border border-transparent hover:border-gold shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="relative z-10 font-serif">Секрет</span>
          <div className="absolute inset-0 border border-gold/30 m-1 pointer-events-none" />
        </motion.button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl text-center px-6 py-12 border-y border-gold/30 relative"
          >
            <div className="absolute top-0 left-0 w-4 h-px bg-gold" />
            <div className="absolute top-0 right-0 w-4 h-px bg-gold" />
            <div className="absolute bottom-0 left-0 w-4 h-px bg-gold" />
            <div className="absolute bottom-0 right-0 w-4 h-px bg-gold" />
            
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-relaxed text-navy min-h-[120px] flex items-center justify-center">
              {displayedText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-1 h-6 md:h-8 bg-gold ml-1"
              />
            </p>
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  )
}
