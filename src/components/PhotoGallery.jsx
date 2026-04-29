import { motion } from 'framer-motion'

const photos = [
  { id: 1, src: "foto1.jpg", alt: "Memory 1", size: "col-span-1 row-span-1" },
  { id: 2, src: "foto3.jpg", alt: "Memory 2", size: "col-span-1 row-span-2 md:col-span-2 md:row-span-2" },
  { id: 3, src: "foto2.jpg", alt: "Memory 3", size: "col-span-1 row-span-1 md:col-span-1 md:row-span-1" },
  { id: 4, src: "foto4.jpg", alt: "Memory 4", size: "col-span-1 row-span-2 md:col-span-1 md:row-span-2" },
  { id: 5, src: "foto5.jpg", alt: "Memory 5", size: "col-span-2 row-span-1 md:col-span-2 md:row-span-1" },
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
          <h2 className="text-3xl md:text-5xl font-serif text-navy mb-4">Самый прекрасный человек на свете!✨</h2>
          <div className="w-12 h-px bg-gold mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-none md:grid-rows-3 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className={`relative overflow-hidden group border-[0.5px] border-gold/20 p-1 md:p-2 bg-white shadow-sm ${photo.size}`}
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
                  className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-1000 ease-[0.22,1,0.36,1] filter grayscale-[30%] group-hover:grayscale-0 sepia-[10%] group-hover:sepia-0"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
