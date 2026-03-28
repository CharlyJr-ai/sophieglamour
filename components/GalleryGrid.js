'use client'

import { motion, AnimatePresence } from 'framer-motion'

export default function GalleryGrid({ images, limit }) {
  const displayed = limit ? images.slice(0, limit) : images

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
      <AnimatePresence mode="popLayout">
        {displayed.map((img, i) => (
          <motion.div
            key={img.src + i}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, delay: i * 0.04 }}
            className="img-zoom relative overflow-hidden aspect-square group cursor-pointer"
          >
            <img
              src={img.src}
              alt={img.alt || 'Sophie Glamour'}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/40 transition-all duration-300 flex items-end">
              {img.label && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="opacity-0 group-hover:opacity-100 transition-all duration-300 p-3 w-full"
                >
                  <span className="text-white text-xs font-semibold tracking-wide uppercase">{img.label}</span>
                </motion.div>
              )}
            </div>
            {/* Gold corner accent */}
            <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-gold/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
