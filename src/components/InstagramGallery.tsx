import { motion } from 'framer-motion'
import { products } from '../lib/catalog'
import { HERO_SUPPORT } from '../lib/heroAssets'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../lib/whatsapp'
import InstagramGlyph from './InstagramGlyph'
import Reveal from './Reveal'
import { fadeScale, imageZoom, stagger, view } from '../lib/motion'

const frames = [
  'col-span-2 aspect-[4/5] rounded-[28px] sm:col-span-2 sm:row-span-2 sm:aspect-[3/4]',
  'aspect-square rounded-full',
  'aspect-[4/5] rounded-2xl',
  'col-span-2 aspect-[16/10] rounded-[32px] sm:col-span-2 sm:aspect-[5/3]',
  'aspect-[3/4] rounded-[22px]',
  'aspect-square rounded-[40%]',
]

const posts = [
  { src: products[0]?.main.src, alt: products[0]?.name ?? 'Ajitha Collection' },
  { src: HERO_SUPPORT.three, alt: 'Atelier look' },
  { src: products[2]?.main.src, alt: products[2]?.name ?? 'Ajitha Collection' },
  { src: HERO_SUPPORT.five, alt: 'Studio styling' },
  { src: products[5]?.main.src, alt: products[5]?.name ?? 'Ajitha Collection' },
  { src: HERO_SUPPORT.four, alt: 'Boutique studio' },
].filter((p): p is { src: string; alt: string } => Boolean(p.src))

export default function InstagramGallery() {
  return (
    <section className="content-auto px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Studio</p>
            <h2 className="display-title">On Instagram</h2>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-[11px] tracking-[0.2em] text-burgundy uppercase">
            {INSTAGRAM_HANDLE}
          </a>
        </Reveal>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="mt-6 grid grid-cols-2 items-stretch gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {posts.map((post, index) => (
            <motion.a
              key={post.src}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              variants={fadeScale}
              className={`group relative overflow-hidden bg-cream shadow-[0_12px_30px_rgba(40,21,26,0.06)] ${frames[index] ?? 'aspect-square rounded-2xl'}`}
            >
              <motion.img
                src={post.src}
                alt={post.alt}
                variants={imageZoom}
                className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-110 group-active:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-burgundy/55 text-champagne opacity-0 transition duration-500 group-hover:opacity-100 group-active:opacity-100">
                <InstagramGlyph className="h-5 w-5" />
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
