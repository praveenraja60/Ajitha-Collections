import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Home, LayoutGrid, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../lib/cart.tsx'
import { readWishlist, WISHLIST_EVENT } from '../lib/wishlist'
import { easeLuxury } from '../lib/motion'

const tabs = [
  { to: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
  { to: '/products', label: 'Shop', icon: LayoutGrid, match: (p: string) => p.startsWith('/products') },
  { to: '/wishlist', label: 'Saved', icon: Heart, match: (p: string) => p === '/wishlist' },
  { to: '/cart', label: 'Bag', icon: ShoppingBag, match: (p: string) => p === '/cart', badge: true },
  { to: '/products?q=', label: 'Search', icon: Search, match: () => false },
] as const

export default function BottomNav() {
  const { pathname } = useLocation()
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const [wishCount, setWishCount] = useState(0)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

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

  return (
    <div className="pointer-events-none fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-50 lg:hidden">
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            className="pointer-events-auto mb-3 flex w-[168px] flex-col gap-2 rounded-[24px] border border-white/70 bg-[#F6F2FB]/60 p-2 shadow-[0_16px_40px_rgba(142,180,216,0.28)] backdrop-blur-2xl"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: easeLuxury }}
          >
            {tabs.map((tab, index) => {
              const active = tab.match(pathname)
              const Icon = tab.icon
              const savedLoved = tab.label === 'Saved' && wishCount > 0
              return (
                <motion.div
                  key={tab.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.2, ease: easeLuxury }}
                >
                  <Link
                    to={tab.to}
                    className={`flex min-h-11 items-center gap-3 rounded-2xl px-3 text-[12px] tracking-[0.14em] uppercase ${
                      active || savedLoved ? 'bg-burgundy/10 text-burgundy' : 'text-ink'
                    }`}
                  >
                    <span className="relative inline-flex">
                      <Icon size={18} strokeWidth={1.6} fill={savedLoved ? 'currentColor' : 'none'} />
                      {'badge' in tab && tab.badge && count > 0 && (
                        <span className="absolute -top-0.5 -right-1.5 h-1.5 w-1.5 rounded-full bg-burgundy" />
                      )}
                    </span>
                    {tab.label}
                  </Link>
                </motion.div>
              )
            })}
          </motion.nav>
        )}
      </AnimatePresence>
      <button
        type="button"
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-[#E8886A]/90 text-white shadow-[0_12px_28px_rgba(232,136,106,0.4)] backdrop-blur-md"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
      </button>
    </div>
  )
}
