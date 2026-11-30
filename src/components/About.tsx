import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HERO_SUPPORT } from '../lib/heroAssets'
import { whatsappLink } from '../lib/whatsapp'
import { fadeUp, stagger, view } from '../lib/motion'

const steps = [
  { n: '01', title: 'Choose', text: 'Pick a dress from the edit, or send a photo of the look you want.' },
  { n: '02', title: 'Measure', text: 'Share bust, waist, and hip on WhatsApp. We cut to those numbers.' },
  { n: '03', title: 'Stitch', text: 'The piece is finished in about 15 days and ready to collect or ship.' },
]

function StitchNote() {
  const [note, setNote] = useState('')
  const href = whatsappLink(
    `Hi Ajitha Collection, I would like a custom stitch.${note.trim() ? ` ${note.trim()}` : ''} I will send a reference photo in this chat.`,
  )
  return (
    <div id="stitch" className="mx-auto mt-8 max-w-7xl rounded-[28px] border border-beige bg-ivory px-5 py-7 shadow-[0_16px_40px_rgba(40,21,26,0.04)] sm:px-8">
      <p className="eyebrow">Custom stitching</p>
      <h2 className="display-title max-w-xl">Your design. Our craftsmanship.</h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
        Describe the outfit. WhatsApp opens with your note. Send the reference photo in that chat.
      </p>
      <form
        className="mt-4 max-w-xl"
        onSubmit={(event) => {
          event.preventDefault()
          window.open(href, '_blank', 'noopener,noreferrer')
        }}
      >
        <label className="block text-xs text-muted" htmlFor="stitch-note">
          What should we stitch?
          <textarea
            id="stitch-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={4}
            className="mt-1 w-full border border-beige px-3 py-2 text-sm text-ink"
            placeholder="Neckline, fabric, colour, and the dress you want it based on."
          />
        </label>
        <button type="submit" className="btn mt-3">
          Continue on WhatsApp
        </button>
      </form>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
        <div className="relative mx-auto w-full max-w-sm">
          <span
            aria-hidden
            className="absolute -top-3 -left-3 h-full w-full rounded-[46%_54%_48%_52%] border border-gold/70"
          />
          <img
            src={HERO_SUPPORT.three}
            alt="A dress from the Ajitha atelier"
            className="relative aspect-[3/4] w-full rounded-[46%_54%_48%_52%] object-cover object-top shadow-[0_22px_50px_rgba(40,21,26,0.12)]"
          />
        </div>
        <div className="md:py-4">
          <p className="eyebrow">The making</p>
          <h2 className="display-title max-w-md">
            Not stitched for a rack. Stitched for you.
          </h2>
          <motion.ol
            className="mt-6 space-y-3"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={view}
          >
            {steps.map((step) => (
              <motion.li
                key={step.n}
                variants={fadeUp}
                className="flex gap-4 rounded-2xl border border-beige/80 bg-ivory/70 px-4 py-3"
              >
                <span className="price w-8 shrink-0 pt-0.5 text-sm">{step.n}</span>
                <div>
                  <p className="font-display text-xl text-ink">{step.title}</p>
                  <p className="text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
          <Link to="/products" className="btn mt-5 inline-flex">
            Browse the edit
          </Link>
        </div>
      </div>
      <StitchNote />
    </section>
  )
}
