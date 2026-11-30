import { motion } from 'framer-motion'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, whatsappLink } from '../lib/whatsapp'
import { HERO_SUPPORT } from '../lib/heroAssets'
import { easeLuxury, imageZoom, view } from '../lib/motion'

export default function Contact() {
  return (
    <section id="contact" className="content-auto px-4 py-10 sm:px-6 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={{ duration: 0.3, ease: easeLuxury }}
        className="mx-auto grid max-w-7xl items-center gap-6 rounded-[28px] border border-beige bg-ivory/90 px-4 py-6 shadow-[0_18px_48px_rgba(40,21,26,0.05)] sm:px-8 md:grid-cols-[220px_1fr] md:gap-10 md:py-8"
      >
        <div className="relative mx-auto w-44 sm:w-52">
          <span aria-hidden className="absolute inset-2 rounded-full border border-gold/60" />
          <motion.img
            src={HERO_SUPPORT.four}
            alt="Ajitha Collection studio"
            initial="hidden"
            whileInView="show"
            viewport={view}
            variants={imageZoom}
            className="aspect-square w-full rounded-full object-cover object-top shadow-[0_16px_36px_rgba(40,21,26,0.12)]"
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-6 sm:px-8">
          <p className="eyebrow">Contact</p>
          <h2 className="display-title">Let’s create your outfit</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Share a reference on WhatsApp or Instagram — we’ll help with fabric, fitting and custom stitching.
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <motion.a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="btn"
              whileTap={{ scale: 0.98 }}
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </motion.a>
            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              whileTap={{ scale: 0.98 }}
            >
              {INSTAGRAM_HANDLE}
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
