'use client'
import Image from 'next/image'
import { contact, about, seo } from '@/lib/config'

export default function ContactPage() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const name = (f.querySelector('[name=name]') as HTMLInputElement)?.value
    const phone = (f.querySelector('[name=phone]') as HTMLInputElement)?.value
    const msg = (f.querySelector('[name=message]') as HTMLTextAreaElement)?.value
    window.open(`https://wa.me/${contact.whatsappNumber}?text=Hello!%0AName: ${name}%0APhone: ${phone}%0A${msg}`, '_blank')
  }

  return (
    <>
      <section className="pt-40 pb-16 px-6" style={{ background: 'var(--color-primary)' }}>
        <div className="max-w-7xl mx-auto">
          <span className="section-label">GET IN TOUCH</span>
          <h1 className="font-display font-black text-6xl text-white uppercase">Contact</h1>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
        <div className="reveal">
          <div className="space-y-4 mb-8">
            {[
              ['📞', 'Phone', <><a href={`tel:${contact.phone1}`} className="block hover:text-accent transition-colors font-mono">{contact.phone1}</a>{contact.phone2 && <a href={`tel:${contact.phone2}`} className="block hover:text-accent transition-colors font-mono">{contact.phone2}</a>}</>],
              ['✉️', 'Email', <a href={`mailto:${contact.email}`} className="hover:text-accent transition-colors font-mono">{contact.email}</a>],
              ['📍', 'Address', <span className="font-mono">{contact.address1}<br />{contact.address2}</span>],
              ['🕐', 'Hours', <span className="font-mono">{contact.hoursWeekday}<br /><span className="text-gray-400">{contact.hoursSunday}</span></span>],
            ].map(([icon, label, val]) => (
              <div key={String(label)} className="flex gap-4 p-5 bg-white border border-gray-200">
                <span className="text-2xl">{icon as string}</span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-gray-400 mb-1">{label as string}</p>
                  <div className="text-gray-800 text-sm">{val as React.ReactNode}</div>
                </div>
              </div>
            ))}
          </div>
          {contact.mapsEmbed && (
            <iframe src={contact.mapsEmbed} width="100%" height="220" style={{ border: 0 }} loading="lazy" allowFullScreen />
          )}
        </div>

        <div className="reveal reveal-delay-2">
          <div className="bg-white border border-gray-200 p-8">
            <h2 className="font-display font-black text-3xl uppercase mb-6" style={{ color: 'var(--color-primary)' }}>Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[['name','text','Full Name *'],['phone','tel','Phone Number *'],['email','email','Email Address']].map(([n,t,p]) => (
                <div key={n}>
                  <label className="font-mono text-xs uppercase tracking-widest text-gray-400 block mb-1">{p}</label>
                  <input name={n} type={t} required={p.includes('*')} placeholder={p.replace(' *','')}
                    className="w-full border border-gray-200 px-4 py-3 text-sm font-mono focus:outline-none" />
                </div>
              ))}
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-gray-400 block mb-1">Message</label>
                <textarea name="message" rows={4} placeholder="What are you looking for?"
                  className="w-full border border-gray-200 px-4 py-3 text-sm font-mono focus:outline-none resize-none" />
              </div>
              <button type="submit" className="btn-primary w-full text-center py-4">Send via WhatsApp 📲</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
