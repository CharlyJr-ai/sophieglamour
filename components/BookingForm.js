'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const WHATSAPP = '237699027227'

const SERVICES = [
  'Coupe femme',
  'Coupe homme',
  'Coloration',
  'Tresses africaines',
  'Brushing',
  'Coiffure mariée / soirée',
  'Manucure',
  'Pédicure',
  'Pose ongles gel / acrylique',
  'Nail art',
  'Soin du visage',
  'Épilation (sourcils / corps)',
  'Gommage corps',
  'Massage relaxant',
  'Autre / À préciser',
]

export default function BookingForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    gender: '',
    date: '',
    time: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const lines = [
      `Bonjour Sophie Glamour, je souhaite prendre rendez-vous :`,
      ``,
      `👤 Nom : ${form.name}`,
      `📞 Téléphone : ${form.phone || 'Non renseigné'}`,
      `💄 Service : ${form.service}`,
      form.gender ? `⚧ Pour : ${form.gender}` : '',
      form.date ? `📅 Date : ${form.date}` : '',
      form.time ? `🕐 Heure : ${form.time}` : '',
      form.notes ? `📝 Notes : ${form.notes}` : '',
    ].filter(Boolean)

    const msg = encodeURIComponent(lines.join('\n'))
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, '_blank')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 px-8"
      >
        <div className="text-5xl mb-6">💚</div>
        <h3 className="font-display text-3xl text-dark-soft mb-3">WhatsApp ouvert !</h3>
        <p className="text-muted max-w-sm mx-auto mb-6">
          Votre demande a été préparée. Finalisez la réservation en envoyant le message sur WhatsApp.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-sm text-primary border border-primary px-6 py-2.5 hover:bg-primary hover:text-white transition-colors"
        >
          Nouvelle réservation
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label className="block section-label mb-2">Prénom & Nom *</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="Marie Dupont"
          className="w-full border border-gold/30 bg-white px-4 py-3 text-dark-soft text-sm focus:outline-none focus:border-primary transition-colors"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block section-label mb-2">Téléphone</label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+237 6XX XXX XXX"
          className="w-full border border-gold/30 bg-white px-4 py-3 text-dark-soft text-sm focus:outline-none focus:border-primary transition-colors"
        />
      </div>

      {/* Service */}
      <div>
        <label className="block section-label mb-2">Service souhaité *</label>
        <select
          name="service"
          value={form.service}
          onChange={handleChange}
          required
          className="w-full border border-gold/30 bg-white px-4 py-3 text-dark-soft text-sm focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
        >
          <option value="">— Choisir un service —</option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Gender */}
      <div>
        <label className="block section-label mb-2">Pour</label>
        <div className="flex gap-3">
          {['Femme', 'Homme'].map((g) => (
            <label key={g} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                value={g}
                checked={form.gender === g}
                onChange={handleChange}
                className="accent-primary w-4 h-4"
              />
              <span className="text-sm text-dark-soft">{g}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Date + Time */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block section-label mb-2">Date souhaitée</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            className="w-full border border-gold/30 bg-white px-4 py-3 text-dark-soft text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <div>
          <label className="block section-label mb-2">Heure souhaitée</label>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className="w-full border border-gold/30 bg-white px-4 py-3 text-dark-soft text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block section-label mb-2">Notes / Précisions</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Précisez votre demande, vos préférences..."
          className="w-full border border-gold/30 bg-white px-4 py-3 text-dark-soft text-sm focus:outline-none focus:border-primary transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-white font-semibold text-sm tracking-widest uppercase hover:bg-primary-dark transition-colors duration-200 group"
      >
        <svg viewBox="0 0 24 24" fill="white" width="18" height="18">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Confirmer via WhatsApp
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </button>

      <p className="text-muted text-xs text-center">
        Un message pré-rempli s&apos;ouvrira dans WhatsApp pour confirmer votre rendez-vous.
      </p>
    </form>
  )
}
