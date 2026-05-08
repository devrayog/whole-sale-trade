'use client'
import { categories, enquiry, contact, seo } from '@/lib/config'

export default function EnquiryPage() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const name = (f.querySelector('[name=name]') as HTMLInputElement)?.value
    const company = (f.querySelector('[name=company]') as HTMLInputElement)?.value
    const phone = (f.querySelector('[name=phone]') as HTMLInputElement)?.value
    const product = (f.querySelector('[name=product]') as HTMLSelectElement)?.value
    const qty = (f.querySelector('[name=qty]') as HTMLInputElement)?.value
    const city = (f.querySelector('[name=city]') as HTMLInputElement)?.value
    const msg = `Bulk Enquiry%0AName: ${name}%0ACompany: ${company}%0APhone: ${phone}%0AProduct: ${product}%0AQty: ${qty}%0ACity: ${city}`
    window.open(`https://wa.me/${contact.whatsappNumber}?text=${msg}`, '_blank')
  }

  return (
    <>
      <section className="pt-40 pb-16 px-6" style={{ background: 'var(--color-primary)' }}>
        <div className="max-w-7xl mx-auto">
          <span className="section-label">BULK PRICING</span>
          <h1 className="font-display font-black text-6xl text-white uppercase">{enquiry.heading}</h1>
          <p className="text-white/40 mt-2 font-mono text-sm">{enquiry.subheading}</p>
        </div>
      </section>

      <section className="py-16 max-w-3xl mx-auto px-6">
        <div className="reveal" style={{ background: 'white', border: '1px solid #e5e5e5' }}>
          <div className="p-2" style={{ background: 'var(--color-accent)' }}>
            <p className="text-white font-mono text-xs text-center tracking-widest uppercase py-1">Fill form → Opens WhatsApp with your details pre-filled</p>
          </div>
          <div className="p-8">
            {enquiry.minOrderNote && (
              <div className="mb-6 p-3 font-mono text-xs" style={{ background: '#f9f9f6', borderLeft: '3px solid var(--color-accent)', color: 'var(--color-accent)' }}>
                ℹ️ {enquiry.minOrderNote}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {[['name','text','Your Name *'], ['company','text','Company / Business Name *'], ['phone','tel','Phone Number *'], ['city','text','Your City *']].map(([n,t,p]) => (
                  <div key={n}>
                    <label className="font-mono text-xs uppercase tracking-widest text-gray-400 block mb-1">{p}</label>
                    <input name={n} type={t} required={p.includes('*')} placeholder={p.replace(' *','')}
                      className="w-full border border-gray-200 px-4 py-3 text-sm font-mono focus:outline-none focus:border-accent"
                      style={{ '--tw-border-accent': 'var(--color-accent)' } as React.CSSProperties} />
                  </div>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-gray-400 block mb-1">Product Category *</label>
                  <select name="product" required className="w-full border border-gray-200 px-4 py-3 text-sm font-mono focus:outline-none bg-white">
                    <option value="">Select category...</option>
                    {categories.map(c => <option key={c.name} value={c.name}>{c.name} (MOQ: {c.moq})</option>)}
                    <option value="Other / Not Listed">Other / Not Listed</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-gray-400 block mb-1">Quantity Required *</label>
                  <input name="qty" required placeholder="e.g. 500 kg, 1000 units, 5 MT"
                    className="w-full border border-gray-200 px-4 py-3 text-sm font-mono focus:outline-none" />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full text-center py-4 text-base">
                Send Enquiry via WhatsApp 📲
              </button>
            </form>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <a href={`tel:${contact.phone1}`} className="flex items-center gap-3 p-4 bg-white border border-gray-200 hover:border-accent transition-colors">
            <span className="text-2xl">📞</span>
            <div><p className="font-mono text-xs text-gray-400 uppercase">Call Directly</p><p className="font-display font-bold text-lg uppercase" style={{ color: 'var(--color-primary)' }}>{contact.phone1}</p></div>
          </a>
          <a href={contact.whatsappLink} target="_blank" rel="noopener" className="flex items-center gap-3 p-4 bg-white border border-gray-200 hover:border-accent transition-colors">
            <span className="text-2xl">💬</span>
            <div><p className="font-mono text-xs text-gray-400 uppercase">WhatsApp</p><p className="font-display font-bold text-lg uppercase" style={{ color: '#25D366' }}>Chat Now</p></div>
          </a>
        </div>
      </section>
    </>
  )
}
