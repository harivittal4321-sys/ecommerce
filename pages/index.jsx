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

import { useEffect, useState } from 'react'

export default function Home() {
  const [items, setItems] = useState(products)
  useEffect(() => {
    let cancelled = false
    fetch('/api/products')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const list = Array.isArray(data?.products) ? data.products : []
        if (cancelled || !list.length) return
        const cleaned = list
          .map((p) => ({
            id: p.id,
            name: p.name,
            price: p.price,
            rating: p.rating || 4.5,
            reviews: p.reviews || 0,
            sale: Boolean(p.sale),
            img: p.img || p.image,
          }))
          .filter((p) => p.name && !/stores*picks*d+/i.test(String(p.name)))
        if (cleaned.length) setItems(cleaned)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl shadow-lg">
        <img src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80" alt="Loom & Co" className="h-64 w-full object-cover sm:h-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
        <div className="absolute inset-0 flex flex-col justify-center px-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Loom & Co</h1>
          <p className="mt-2 max-w-xl text-white/90">Curated luxury fashion for the modern wardrobe — every piece tells a story.</p>
          <a href="/products" className="mt-4 inline-flex w-fit rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow hover:bg-slate-100">Shop now</a>
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">Featured products</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <a key={p.id} href={'/products/' + p.id} className="block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
              <img src={p.img} alt={p.name} className="h-40 w-full object-cover" />
              <div className="p-4">
                {p.sale && <span className="mb-1 inline-block rounded bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-700">Sale</span>}
                <h3 className="font-semibold text-slate-900">{p.name}</h3>
                <p className="mt-0.5 text-xs text-amber-600">{'★ ' + p.rating + ' · ' + p.reviews + ' reviews'}</p>
                <p className="mt-1 text-lg font-bold text-brand">{'₹' + p.price}</p>
                <span className="mt-3 inline-flex rounded-lg bg-brand px-3 py-1.5 text-sm font-medium text-white">View details</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
