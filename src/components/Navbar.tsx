import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, ShoppingBag, X, Heart } from 'lucide-react'
import { INSTAGRAM_URL, whatsappLink } from '../lib/whatsapp'
import { scrollToId } from '../lib/scroll'
import { useCart } from '../lib/cart.tsx'
import { readWishlist, WISHLIST_EVENT } from '../lib/wishlist'
import InstagramGlyph from './InstagramGlyph'
import { easeLuxury } from '../lib/motion'

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.5 3.5A11 11 0 0 0 2.2 16.5L1 22l5.7-1.2A11 11 0 0 0 20.5 3.5Zm-8.5 17a9.1 9.1 0 0 1-4.6-1.2l-.3-.2-3.4.7.7-3.3-.2-.3A9.1 9.1 0 1 1 12 20.5Zm5-6.8c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.4.1-.3c0-.1 0-.3 0-.4s-.6-1.4-.8-1.9-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3s-.8.8-.8 1.9.8 2.2.9 2.3c.1.2 1.6 2.5 3.8 3.4 1.4.6 1.9.7 2.6.6.4 0 1.2-.5 1.4-1s.2-.9.1-1-.3-.2-.6-.3Z"
      />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [wishCount, setWishCount] = useState(0)
  const location = useLocation()
  const navigate = useNavigate()
  const { count } = useCart()
  const onHome = location.pathname === '/'
  const linkClass =
    'nav-link text-[13px] font-medium tracking-[0.08em] text-ink/80 uppercase'
  const wishLoved = wishCount > 0

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sync = () => setWishCount(readWishlist().length)
    sync()
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<number[]>).detail
      setWishCount(Array.isArray(detail) ? detail.length : readWishlist().length)
    }
    window.addEventListener(WISHLIST_EVENT, onCustom)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(WISHLIST_EVENT, onCustom)
      window.removeEventListener('storage', sync)
    }
  }, [])

  function goSection(id: string) {
    setOpen(false)
    if (onHome) {
      scrollToId(id)
      return
    }
    navigate('/')
    window.setTimeout(() => scrollToId(id), 50)
  }

  function submitSearch(e: FormEvent) {
    e.preventDefault()
    setSearchOpen(false)
    setOpen(false)
    navigate(`/products?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.25, ease: easeLuxury }}
      className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-[background,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'border-burgundy/40 shadow-[0_10px_30px_rgba(20,6,12,0.35)]'
          : 'border-burgundy/30'
      }`}
    >
      <p className="bg-[#A9C7E8]/80 px-4 py-1.5 text-center text-[11px] tracking-[0.16em] text-[#3A3348] uppercase backdrop-blur-md">
        Made to order · about 15 days
      </p>
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-[padding] duration-400 sm:px-6 ${
          scrolled ? 'py-2.5' : 'py-3.5'
        }`}
        aria-label="Primary"
      >
        <Link
          to="/"
          className="flex items-baseline gap-2"
          onClick={(e) => {
            setOpen(false)
            if (location.pathname === '/') e.preventDefault()
            else sessionStorage.removeItem('ajitha-home-y')
          }}
        >
          <span
            className={`font-script leading-none text-burgundy transition-[font-size] duration-300 ${
              scrolled ? 'text-[28px]' : 'text-[32px]'
            }`}
          >
            Ajitha
          </span>
          <span className="hidden font-display text-[13px] font-semibold tracking-[0.22em] text-burgundy/80 uppercase sm:inline">
            Collection
          </span>
        </Link>

        <ul className="hidden items-center gap-5 min-[1100px]:flex">
          <li>
            <Link to="/" className={linkClass}>Home</Link>
          </li>
          <li>
            <Link to="/products" className={linkClass}>Collections</Link>
          </li>
          <li>
            <button type="button" className={linkClass} onClick={() => goSection('about')}>About</button>
          </li>
          <li>
            <button type="button" className={linkClass} onClick={() => goSection('contact')}>Contact</button>
          </li>
        </ul>

        <div className="flex items-center">
          <button type="button" className="icon-btn" aria-label="Search" onClick={() => setSearchOpen((v) => !v)}>
            <Search size={20} strokeWidth={1.5} />
          </button>
          <Link
            to="/wishlist"
            className={`like-btn like-btn--nav ${wishLoved ? 'is-loved' : ''}`}
            aria-label={wishLoved ? `Wishlist, ${wishCount} saved` : 'Wishlist'}
          >
            <Heart size={18} strokeWidth={2} fill={wishLoved ? 'currentColor' : 'none'} />
          </Link>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="icon-btn hidden sm:inline-flex" aria-label="Instagram">
            <InstagramGlyph />
          </a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="icon-btn hidden sm:inline-flex" aria-label="WhatsApp">
            <WhatsAppGlyph className="h-[18px] w-[18px]" />
          </a>
          <Link to="/cart" className="icon-btn relative" aria-label="Cart">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-rose" />
            )}
          </Link>
          <button type="button" className="icon-btn min-[1100px]:hidden" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {searchOpen && (
          <motion.form
            onSubmit={submitSearch}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/50 bg-[#F6F2FB]/55 px-4 py-2.5 backdrop-blur-xl"
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dresses…"
              className="w-full rounded-[10px] border border-beige bg-cream/70 px-4 py-2.5 text-sm text-ink outline-none"
            />
          </motion.form>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-[60] bg-[#282522]/35 min-[1100px]:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-label="Menu"
              className="fixed top-3 right-3 bottom-3 z-[70] flex w-[min(82vw,300px)] flex-col overflow-hidden rounded-[28px] border border-white/70 bg-[#F6F2FB]/55 px-5 py-6 text-ink shadow-[0_24px_60px_rgba(142,180,216,0.28)] backdrop-blur-2xl min-[1100px]:hidden"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ duration: 0.32, ease: easeLuxury }}
            >
              <p className="font-script text-[2.4rem] leading-none text-burgundy">Ajitha</p>
              <p className="mt-1 text-[10px] tracking-[0.28em] text-muted uppercase">Collection</p>
              <motion.ul
                className="mt-6 flex flex-col"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.05 } } }}
              >
                {[
                  { label: 'Home', node: <Link to="/" className="block min-h-12 py-3 font-display text-[1.65rem] text-ink" onClick={() => setOpen(false)}>Home</Link> },
                  { label: 'Collections', node: <Link to="/products" className="block min-h-12 py-3 font-display text-[1.65rem] text-ink" onClick={() => setOpen(false)}>Collections</Link> },
                  { label: 'WhatsApp', node: <a href={whatsappLink()} target="_blank" rel="noreferrer" className="block min-h-12 py-3 font-display text-[1.65rem] text-ink" onClick={() => setOpen(false)}>WhatsApp</a> },
                  { label: 'About', node: <button type="button" className="block min-h-12 w-full py-3 text-left font-display text-[1.65rem] text-ink" onClick={() => goSection('about')}>About</button> },
                  { label: 'Contact', node: <button type="button" className="block min-h-12 w-full py-3 text-left font-display text-[1.65rem] text-ink" onClick={() => goSection('contact')}>Contact</button> },
                ].map((item) => (
                  <motion.li
                    key={item.label}
                    variants={{ hidden: { opacity: 0, x: 16 }, show: { opacity: 1, x: 0 } }}
                    className="border-b border-beige/80 last:border-0"
                  >
                    {item.node}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
