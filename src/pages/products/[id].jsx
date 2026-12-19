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

import { useRouter } from 'next/router'
import { useState } from 'react'

export default function ProductDetail() {
  const router = useRouter()
  const id = Number(router.query.id)
  const product = products.find((p) => p.id === id) || products[0]
  const [size, setSize] = useState((product.sizes && product.sizes[0]) || '')
  const [color, setColor] = useState((product.colors && product.colors[0]) || '')
  const [added, setAdded] = useState(false)
  function handleAdd() {
    if (typeof addToCart === 'function') addToCart(product, { size, color })
    setAdded(true)
  }
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="relative">
        <img src={product.img} alt={product.name} className="h-96 w-full rounded-2xl border border-slate-200 object-cover" />
        {product.sale && <span className="absolute left-3 top-3 rounded bg-slate-950 px-2.5 py-1 text-xs font-bold uppercase text-white">Sale</span>}
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{product.category || 'Collection'}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">{product.name}</h1>
        <p className="mt-1 text-sm text-amber-600">{'★ ' + product.rating + ' · ' + product.reviews + ' reviews'}</p>
        <div className="mt-3 flex items-baseline gap-2">
          <p className="text-2xl font-bold text-brand">{'₹' + product.price}</p>
          {product.compareAt && <p className="text-base text-slate-400 line-through">{'₹' + product.compareAt}</p>}
        </div>
        <p className="mt-4 leading-relaxed text-slate-600">Premium quality, crafted with care. Part of our curated collection — in stock with free returns within 30 days.</p>
        {product.sizes && product.sizes.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Size</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} type="button" onClick={() => setSize(s)} className={'rounded-lg border px-3 py-1.5 text-sm ' + (size === s ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200')}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {product.colors && product.colors.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Color</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button key={c} type="button" onClick={() => setColor(c)} className={'rounded-lg border px-3 py-1.5 text-sm ' + (color === c ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200')}>{c}</button>
              ))}
            </div>
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={handleAdd} className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">{added ? 'Added ✓' : 'Add to cart'}</button>
          <a href="/cart" className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">View cart</a>
          <a href="/products" className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Back to shop</a>
        </div>
        <div className="mt-8 space-y-2 border-t border-slate-200 pt-6">
          <p className="text-sm text-slate-500">✓ Free shipping over $100</p>
          <p className="text-sm text-slate-500">✓ 30-day returns</p>
          <p className="text-sm text-slate-500">✓ Authenticity guaranteed</p>
        </div>
      </div>
    </div>
  )
}
