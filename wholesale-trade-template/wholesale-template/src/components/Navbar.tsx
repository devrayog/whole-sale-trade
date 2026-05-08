'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Props {
  siteName: string; ctaText: string; ctaLink: string
  showBlog: boolean; showClients: boolean; hasAnnouncement: boolean
}

export default function Navbar({ siteName, ctaText, ctaLink, showBlog, showClients, hasAnnouncement }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'About', href: '/about' },
    ...(showClients ? [{ label: 'Clients', href: '/about#clients' }] : []),
    { label: 'Contact', href: '/contact' },
    ...(showBlog ? [{ label: 'Blog', href: '/blog' }] : []),
  ]

  const top = hasAnnouncement ? 'top-8' : 'top-0'

  return (
    <>
      <nav className={`fixed left-0 right-0 z-40 transition-all duration-300 ${top} ${scrolled ? 'bg-white shadow-md border-b border-gray-200' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className={`font-display font-black text-2xl tracking-tight uppercase ${scrolled ? '' : 'text-white'}`} style={{ color: scrolled ? 'var(--color-primary)' : 'white' }}>
            {siteName}
          </Link>
          <div className="hidden lg:flex items-center gap-7">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={`text-sm font-medium uppercase tracking-wide transition-colors hover:text-accent ${scrolled ? 'text-gray-700' : 'text-white/80'}`}>
                {l.label}
              </Link>
            ))}
            <Link href={ctaLink} className="btn-primary text-sm">{ctaText}</Link>
          </div>
          <button onClick={() => setOpen(!open)} className="lg:hidden flex flex-col gap-1.5 p-2">
            {[0,1,2].map(i => (
              <span key={i} className="block w-6 h-0.5 transition-all duration-300"
                style={{ background: scrolled ? 'var(--color-primary)' : 'white',
                  transform: open ? (i===0?'rotate(45deg) translateY(8px)':i===2?'rotate(-45deg) translateY(-8px)':'') : '',
                  opacity: open && i===1 ? 0 : 1 }} />
            ))}
          </button>
        </div>
      </nav>
      {/* Mobile menu */}
      <div className={`fixed inset-0 z-30 flex flex-col justify-center items-center gap-7 lg:hidden transition-all duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} style={{ background: 'var(--color-primary)' }}>
        {links.map(l => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display font-black text-4xl uppercase text-white hover:text-accent transition-colors tracking-wide">{l.label}</Link>
        ))}
        <Link href={ctaLink} onClick={() => setOpen(false)} className="btn-primary mt-4 text-lg px-10">{ctaText}</Link>
      </div>
    </>
  )
}
