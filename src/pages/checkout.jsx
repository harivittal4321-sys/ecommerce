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

import { useEffect, useState } from 'react'

export default function CheckoutPage() {
  const [items, setItems] = useState([])
  const [orderId, setOrderId] = useState('')
  const [busy, setBusy] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  useEffect(() => {
    setItems(typeof readCart === 'function' ? readCart() : [])
  }, [])
  const total = items.reduce((s, p) => s + p.price * (p.qty || 1), 0)
  async function placeOrder(e) {
    e.preventDefault()
    if (!items.length) return
    setBusy(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, total, items }),
      })
      const data = await res.json().catch(() => ({}))
      const id = (data && data.order && data.order.id) || ('ord_' + Date.now().toString(36))
      if (typeof writeCart === 'function') writeCart([])
      setItems([])
      setOrderId(id)
    } catch (_) {
      const id = 'ord_' + Date.now().toString(36)
      if (typeof writeCart === 'function') writeCart([])
      setItems([])
      setOrderId(id)
    } finally {
      setBusy(false)
    }
  }
  if (orderId) {
    return (
      <div className="mx-auto max-w-lg space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Order confirmed</h1>
        <p className="text-slate-600">Thank you{name ? ', ' + name : ''}. This was a demo order. No payment was collected. Your order ID is</p>
        <p className="font-mono text-lg font-semibold text-brand">{orderId}</p>
        <a href="/products" className="inline-flex rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white">Continue shopping</a>
      </div>
    )
  }
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Checkout</h1>
      <p className="text-sm text-slate-500">Order total: <span className="font-semibold text-slate-900">{'₹' + total.toFixed(2)}</span> · {items.length} line(s)</p>
      <p className="text-sm text-slate-500">This order is a demo. No payment is collected.</p>
      <form className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={placeOrder}>
        <label className="block text-sm font-medium text-slate-700">Full name
          <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="Jane Doe" />
        </label>
        <label className="block text-sm font-medium text-slate-700">Email
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="you@example.com" />
        </label>
        <label className="block text-sm font-medium text-slate-700">Card (demo)
          <input className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="4242 4242 4242 4242" />
        </label>
        <button disabled={busy || !items.length} type="submit" className="w-full rounded-lg bg-brand py-2.5 text-sm font-semibold text-white disabled:opacity-50">{busy ? 'Placing order…' : 'Place order'}</button>
      </form>
    </div>
  )
}
