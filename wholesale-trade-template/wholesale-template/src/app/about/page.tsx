import type { Metadata } from 'next'
import Image from 'next/image'
import { about, clients, whyUs, certs, features, seo, site } from '@/lib/config'

export const metadata: Metadata = {
  title: seo.pages.about.title,
  description: seo.pages.about.desc,
}

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-16 px-6" style={{ background: 'var(--color-primary)' }}>
        <div className="max-w-7xl mx-auto">
          <span className="section-label">OUR STORY</span>
          <h1 className="font-display font-black text-6xl text-white uppercase">About Us</h1>
        </div>
      </section>

      {/* About */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="reveal">
            <Image src={about.warehouseImage || about.image} alt="Warehouse" width={600} height={450} className="w-full h-80 object-cover" />
          </div>
          <div className="reveal reveal-delay-2">
            <span className="section-label">{about.label}</span>
            <h2 className="font-display font-black text-4xl uppercase mb-5" style={{ color: 'var(--color-primary)' }}>{about.heading}</h2>
            <p className="text-gray-600 leading-relaxed mb-4">{about.para1}</p>
            <p className="text-gray-600 leading-relaxed mb-6">{about.para2}</p>
            <ul className="space-y-3">
              {[about.usp1, about.usp2, about.usp3].filter(Boolean).map(u => (
                <li key={u} className="flex items-center gap-3 font-medium" style={{ color: 'var(--color-primary)' }}>
                  <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-white text-xs" style={{ background: 'var(--color-accent)' }}>✓</span>
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Owner */}
      {about.ownerName && (
        <section className="py-16 stripe-bg">
          <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row gap-8 items-center reveal">
            {about.ownerImage && <Image src={about.ownerImage} alt={about.ownerName} width={160} height={160} className="w-36 h-36 object-cover flex-shrink-0" />}
            <div style={{ borderLeft: '4px solid var(--color-accent)' }} className="pl-6">
              <span className="section-label">FOUNDER & DIRECTOR</span>
              <h2 className="font-display font-black text-4xl uppercase" style={{ color: 'var(--color-primary)' }}>{about.ownerName}</h2>
              <p className="font-mono text-sm text-gray-400 mb-3">{about.ownerTitle}</p>
              <p className="text-gray-600">{about.para1}</p>
            </div>
          </div>
        </section>
      )}

      {/* Certifications */}
      {certs.length > 0 && (
        <section className="py-16" style={{ background: 'var(--color-primary)' }}>
          <div className="max-w-7xl mx-auto px-6 text-center reveal">
            <span className="section-label">VERIFIED & CERTIFIED</span>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              {certs.map(c => (
                <div key={c} className="px-8 py-4 border font-display font-bold text-xl uppercase tracking-wide" style={{ borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}>{c}</div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why us */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 reveal">
          <span className="section-label">OUR ADVANTAGES</span>
          <h2 className="font-display font-black text-5xl uppercase" style={{ color: 'var(--color-primary)' }}>Why Choose {site.name}</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {whyUs.map((w, i) => (
            <div key={w.title} className={`p-6 reveal reveal-delay-${i + 1}`} style={{ background: '#f9f9f6', borderTop: '3px solid var(--color-accent)' }}>
              <span className="text-3xl block mb-3">{w.icon}</span>
              <h3 className="font-display font-bold text-xl uppercase mb-2" style={{ color: 'var(--color-primary)' }}>{w.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clients */}
      {features.showClients && clients.length > 0 && (
        <section id="clients" className="py-16 px-6" style={{ background: '#f0f0eb' }}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 reveal">
              <span className="section-label">CLIENT TESTIMONIALS</span>
              <h2 className="font-display font-black text-5xl uppercase" style={{ color: 'var(--color-primary)' }}>Trusted by 2000+ Businesses</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {clients.map((c, i) => (
                <div key={c.name} className={`p-7 bg-white reveal reveal-delay-${(i % 2) + 1}`} style={{ borderLeft: '4px solid var(--color-accent)' }}>
                  <p className="text-gray-700 leading-relaxed mb-5 italic">"{c.text}"</p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="font-display font-bold text-lg uppercase" style={{ color: 'var(--color-primary)' }}>{c.name}</p>
                      <p className="font-mono text-xs text-gray-400">{c.location}</p>
                    </div>
                    <span className="font-mono text-xs px-2 py-1 text-white" style={{ background: 'var(--color-accent)' }}>{c.industry}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
