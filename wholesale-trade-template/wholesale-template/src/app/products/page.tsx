import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { categories, seo, contact } from '@/lib/config'

export const metadata: Metadata = {
  title: seo.pages.products.title,
  description: seo.pages.products.desc,
}

export default function ProductsPage() {
  return (
    <>
      <section className="pt-40 pb-16 px-6" style={{ background: 'var(--color-primary)' }}>
        <div className="max-w-7xl mx-auto">
          <span className="section-label">FULL CATALOGUE</span>
          <h1 className="font-display font-black text-6xl text-white uppercase">Products</h1>
          <p className="text-white/40 mt-3 font-mono text-sm">150+ SKUs always in stock. Minimum order ₹10,000.</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((c, i) => (
            <div key={c.name} className={`card-hover reveal reveal-delay-${(i % 3) + 1} overflow-hidden`} style={{ background: 'white', border: '1px solid #e5e5e5' }}>
              <div className="relative h-48">
                <Image src={c.image} alt={c.name} fill className="object-cover" />
                <div className="absolute top-3 left-3 text-3xl">{c.icon}</div>
              </div>
              <div className="p-5">
                <h2 className="font-display font-bold text-2xl uppercase mb-2" style={{ color: 'var(--color-primary)' }}>{c.name}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{c.desc}</p>
                <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                  <div>
                    <p className="font-mono text-xs text-gray-400">Min Order</p>
                    <p className="font-bold text-sm" style={{ color: 'var(--color-accent)' }}>{c.moq}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs text-gray-400">Pricing</p>
                    <p className="font-bold text-sm" style={{ color: 'var(--color-primary)' }}>{c.unit}</p>
                  </div>
                </div>
                <Link href="/enquiry" className="btn-primary w-full text-center block mt-4 text-sm">Get Quote</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 text-center px-6" style={{ background: '#f0f0eb' }}>
        <h2 className="font-display font-black text-3xl uppercase mb-3" style={{ color: 'var(--color-primary)' }}>Don't see what you need?</h2>
        <p className="text-gray-500 mb-6">We source to order. Tell us what you need and we'll arrange it.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a href={`tel:${contact.phone1}`} className="btn-primary">{contact.phone1}</a>
          <a href={contact.whatsappLink} target="_blank" rel="noopener" className="btn-dark" style={{ background: '#25D366' }}>WhatsApp Us</a>
        </div>
      </section>
    </>
  )
}
