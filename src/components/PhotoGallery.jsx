import { motion } from 'framer-motion'

const photos = [
  { id: 1, src: "foto1.jpg", alt: "Memory 1", size:"col-span-2 row-span-3" },
  { id: 2, src: "foto2.jpg", alt: "Memory 2", size: "col-span-1 row-span-2"  },
  { id: 3, src: "foto3.jpg", alt: "Memory 3", size: "col-span-1 row-span-1" },
  { id: 4, src: "foto4.jpg", alt: "Memory 4", size: "col-span-1 row-span-1"  },
  { id: 5, src: "foto5.jpg", alt: "Memory 5", size: "col-span-2 row-span-3"  },
  { id: 6, src: "foto6.jpg", alt: "Memory 6", size: "col-span-1 row-span-2"  },
  { id: 7, src: "foto7.jpg", alt: "Memory 7", size: "col-span-1 row-span-2"  },

];

export default function PhotoGallery() {
  return (
    <section className="py-24 px-4 bg-ivory/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-navy mb-4">Незабываемые моменты!✨</h2>
          <div className="w-14 h-px bg-gold mx-auto" />
        </motion.div>

       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 auto-rows-[180px]" >
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className={`relative overflow-hidden group border border-gold/20 p-2 bg-white shadow-sm rounded-xl ${photo.size}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-full h-full relative overflow-hidden bg-gray-100">
                <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-auto object-cover transform scale-105 group-hover:scale-100 transition-transform duration-700 ease-[0.22,1,0.36,1] rounded-xl"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
