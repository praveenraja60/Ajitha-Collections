import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDresses } from '../lib/dresses'
import ProductCard from '../components/ProductCard'
import Seo from '../components/Seo'

export default function CollectionsPage() {
  const [params] = useSearchParams()
  const { searchProducts, products } = useDresses()
  const q = params.get('q') ?? ''

  const list = useMemo(() => {
    const source = q ? searchProducts(q) : products
    return [...source].sort((a, b) => b.id - a.id)
  }, [q, products, searchProducts])

  return (
    <div className="px-4 pb-6 pt-[7.25rem] sm:px-6 sm:pt-32">
      <Seo
        title="Shop dresses | Ajitha Collection"
        description="Browse the Ajitha Collection dresses. Custom stitching on WhatsApp."
      />
      <div className="mx-auto max-w-7xl">
        <div>
          <p className="eyebrow">Shop</p>
          <h1 className="display-title">All Products</h1>
        </div>

        {q && <p className="mt-3 text-sm text-muted">Results for “{q}”</p>}

        <div
          key={q}
          className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-9"
        >
          {list.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        {list.length === 0 && <p className="mt-10 text-sm text-muted">No pieces match this filter.</p>}
      </div>
    </div>
  )
}
