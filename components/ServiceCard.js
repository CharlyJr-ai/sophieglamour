'use client'

import { motion } from 'framer-motion'

const WHATSAPP = '237699027227'

const genderStyles = {
  femmes: { label: 'Femme', color: '#B5174E' },
  hommes: { label: 'Homme', color: '#64748b' },
  mixte:  { label: 'Mixte', color: '#D4AF7A' },
}

export default function ServiceCard({ image, title, description, duration, price, gender }) {
  const gStyle = genderStyles[gender] || genderStyles.mixte
  const waMsg = encodeURIComponent(`Bonjour Sophie Glamour, je souhaite réserver : ${title}`)
  const waLink = `https://wa.me/${WHATSAPP}?text=${waMsg}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden bg-dark flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-dark-soft" />
        )}
        {/* Dark scrim on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />

        {/* Gender pill — top right */}
        <div
          className="absolute top-3 right-3 text-[9px] font-semibold tracking-[0.2em] uppercase px-2.5 py-1 text-white"
          style={{ backgroundColor: gStyle.color }}
        >
          {gStyle.label}
        </div>

        {/* Gold top border slides in on hover */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 bg-white">
        {/* Title row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg font-semibold text-dark leading-tight">{title}</h3>
          {duration && (
            <span className="text-muted text-xs whitespace-nowrap mt-0.5 shrink-0">{duration}</span>
          )}
        </div>

        {/* Description */}
        <p className="text-muted text-sm leading-relaxed line-clamp-2 flex-1 mb-4">{description}</p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="font-display text-primary font-semibold">
            {price || 'Sur devis'}
          </span>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-semibold tracking-[0.18em] uppercase px-4 py-2 bg-dark text-white hover:bg-primary transition-colors duration-300"
          >
            Réserver
          </a>
        </div>
      </div>
    </motion.div>
  )
}
