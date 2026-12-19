import { useEffect, useState } from 'react'

function appPath() {
  if (typeof window === 'undefined') return '/'
  const path = window.location.pathname || '/'
  const nested = path.match(/\/(?:p|api\/preview)\/[^/]+(\/[^?#]*)?/)
  const raw = nested ? (nested[1] || '/') : path
  if (!raw || raw === '/') return '/'
  return raw.replace(/\/$/, '') || '/'
}

export default function Navbar() {
  const [path, setPath] = useState('/')
  useEffect(() => {
    const read = () => setPath(appPath())
    read()
    window.addEventListener('popstate', read)
    const id = window.setInterval(read, 500)
    return () => {
      window.removeEventListener('popstate', read)
      window.clearInterval(id)
    }
  }, [])
  const links = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/cart', label: 'Cart' },
    { href: '/checkout', label: 'Checkout' },
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white">★</span>
          <span>Loom & Co</span>
        </a>
        <nav className="flex w-full flex-wrap items-center gap-1 text-sm font-medium">
          {links.map((link) => {
            const on = link.href === '/' ? path === '/' : path === link.href || path.indexOf(link.href + '/') === 0
            return (
              <a key={link.href} href={link.href} className={on ? 'rounded-lg bg-slate-900 px-3 py-2 text-white' : 'rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100'}>
                {link.label}
              </a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
