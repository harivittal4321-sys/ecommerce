const products = [
  {
    "id": 1,
    "name": "Silk Slip Dress",
    "price": 285,
    "compareAt": 380,
    "rating": 4.9,
    "reviews": 142,
    "sale": true,
    "category": "Women",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Crimson",
      "Black"
    ],
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 2,
    "name": "Oversized Wool Blazer",
    "price": 445,
    "rating": 4.8,
    "reviews": 98,
    "sale": false,
    "category": "Men",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Charcoal",
      "Camel"
    ],
    "img": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 3,
    "name": "Merino Logo Tee",
    "price": 165,
    "rating": 4.7,
    "reviews": 210,
    "sale": false,
    "category": "Women",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Cream",
      "Ink"
    ],
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 4,
    "name": "Wide-Leg Trousers",
    "price": 290,
    "compareAt": 340,
    "rating": 4.6,
    "reviews": 76,
    "sale": true,
    "category": "Women",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Ivory",
      "Black"
    ],
    "img": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 5,
    "name": "Double-Breasted Coat",
    "price": 620,
    "rating": 4.9,
    "reviews": 54,
    "sale": false,
    "category": "Outerwear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Navy",
      "Black"
    ],
    "img": "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 6,
    "name": "Structured Leather Tote",
    "price": 380,
    "rating": 4.8,
    "reviews": 121,
    "sale": false,
    "category": "Accessories",
    "sizes": [
      "One size"
    ],
    "colors": [
      "Cognac",
      "Black"
    ],
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 7,
    "name": "Cashmere Crew Neck",
    "price": 310,
    "rating": 4.7,
    "reviews": 88,
    "sale": false,
    "category": "Men",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Heather",
      "Forest"
    ],
    "img": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 8,
    "name": "Tailored Oxford Shirt",
    "price": 195,
    "rating": 4.6,
    "reviews": 134,
    "sale": false,
    "category": "Men",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Sky"
    ],
    "img": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 9,
    "name": "Pleated Midi Skirt",
    "price": 240,
    "compareAt": 290,
    "rating": 4.8,
    "reviews": 67,
    "sale": true,
    "category": "Women",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Olive"
    ],
    "img": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 10,
    "name": "Suede Ankle Boot",
    "price": 420,
    "rating": 4.9,
    "reviews": 156,
    "sale": false,
    "category": "Accessories",
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41"
    ],
    "colors": [
      "Taupe",
      "Black"
    ],
    "img": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 11,
    "name": "Quilted Puffer Vest",
    "price": 275,
    "rating": 4.5,
    "reviews": 49,
    "sale": false,
    "category": "Outerwear",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Stone",
      "Black"
    ],
    "img": "https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 12,
    "name": "Gold Hoop Earrings",
    "price": 128,
    "rating": 4.8,
    "reviews": 203,
    "sale": false,
    "category": "Accessories",
    "sizes": [
      "One size"
    ],
    "colors": [
      "Gold"
    ],
    "img": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
  }
]


function cartStorageKey() {
  if (typeof window === 'undefined') return 'devflow_store_cart'
  try {
    const saved = sessionStorage.getItem('dfh_cart_scope')
    if (saved) return 'devflow_store_cart:' + saved
  } catch (e) {}
  const blobs = []
  try { blobs.push(window.location.pathname || '') } catch (e) {}
  try { blobs.push(window.location.href || '') } catch (e) {}
  try {
    if (window.parent && window.parent !== window) blobs.push(window.parent.location.pathname || '')
  } catch (e) {}
  let scope = ''
  for (let i = 0; i < blobs.length; i++) {
    const match = String(blobs[i] || '').match(/\/(?:p|api\/preview)\/([A-Za-z0-9_-]+)/)
    if (match) { scope = match[1]; break }
  }
  if (!scope) return 'devflow_store_cart:' + (window.location.host || 'app')
  try { sessionStorage.setItem('dfh_cart_scope', scope) } catch (e) {}
  return 'devflow_store_cart:' + scope
}
function readCart() {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(cartStorageKey()) || '[]') } catch (_) { return [] }
}
function writeCart(items) {
  if (typeof window === 'undefined') return
  localStorage.setItem(cartStorageKey(), JSON.stringify(items))
  try { window.dispatchEvent(new Event('devflow-cart')) } catch (_) {}
}
function addToCart(product, opts) {
  const items = readCart()
  const size = (opts && opts.size) || (product.sizes && product.sizes[0]) || null
  const color = (opts && opts.color) || (product.colors && product.colors[0]) || null
  const existing = items.find((i) => i.id === product.id && i.size === size && i.color === color)
  if (existing) existing.qty += 1
  else items.push({ id: product.id, name: product.name, price: product.price, img: product.img, size, color, qty: 1 })
  writeCart(items)
  return items
}

import { useMemo, useState } from 'react'

export default function ProductsPage() {
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('All')
  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean))
    return ['All', ...Array.from(set)]
  }, [])
  const filtered = products.filter((p) => {
    const matchCat = category === 'All' || p.category === category
    const hay = (p.name + ' ' + (p.category || '') + ' ' + (p.description || '')).toLowerCase()
    const matchQ = !q.trim() || hay.includes(q.trim().toLowerCase())
    return matchCat && matchQ
  })
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">All products</h1>
          <p className="mt-1 text-sm text-slate-500">{filtered.length} items</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products..."
          className="min-w-[200px] flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-brand/30 focus:ring-2"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {(q || category !== 'All') && (
          <button type="button" onClick={() => { setQ(''); setCategory('All') }} className="text-sm font-medium text-brand">
            Clear filters
          </button>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((p) => (
          <a key={p.id} href={'/products/' + p.id} className="group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
            <div className="relative">
              <img src={p.img} alt={p.name} className="h-56 w-full object-cover" />
              {p.sale && <span className="absolute left-2 top-2 rounded bg-slate-950 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Sale</span>}
            </div>
            <div className="p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">{p.category || 'Collection'}</p>
              <h2 className="mt-1 font-semibold text-slate-900">{p.name}</h2>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="text-lg font-bold text-brand">{'₹' + p.price}</p>
                {p.compareAt && <p className="text-sm text-slate-400 line-through">{'₹' + p.compareAt}</p>}
              </div>
              <span className="mt-3 inline-flex rounded-lg bg-brand px-3 py-1.5 text-sm font-medium text-white">View details</span>
            </div>
          </a>
        ))}
      </div>
      {!filtered.length && (
        <p className="py-12 text-center text-sm text-slate-500">No products match your search.</p>
      )}
    </div>
  )
}
