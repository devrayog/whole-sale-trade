import Link from 'next/link'

interface Props {
  siteName: string; tagline: string; copyright: string
  contact: { phone1: string; phone2: string; email: string; address1: string; address2: string; hoursWeekday: string; hoursSunday: string }
  social: { facebook: string; linkedin: string; indiamart: string; tradeindia: string }
  certs: string[]
}

export default function Footer({ siteName, tagline, copyright, contact, social, certs }: Props) {
  return (
    <footer style={{ background: 'var(--color-primary)' }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h3 className="font-display font-black text-2xl uppercase tracking-wide mb-3">{siteName}</h3>
          <p className="text-white/50 text-sm leading-relaxed mb-5">{tagline}</p>
          <div className="flex flex-wrap gap-2">
            {social.facebook && <a href={social.facebook} target="_blank" rel="noopener" className="text-xs px-3 py-1 border border-white/20 hover:border-accent hover:text-accent transition-colors">Facebook</a>}
            {social.linkedin && <a href={social.linkedin} target="_blank" rel="noopener" className="text-xs px-3 py-1 border border-white/20 hover:border-accent hover:text-accent transition-colors">LinkedIn</a>}
            {social.indiamart && <a href={social.indiamart} target="_blank" rel="noopener" className="text-xs px-3 py-1 border border-white/20 hover:border-accent hover:text-accent transition-colors">IndiaMART</a>}
            {social.tradeindia && <a href={social.tradeindia} target="_blank" rel="noopener" className="text-xs px-3 py-1 border border-white/20 hover:border-accent hover:text-accent transition-colors">TradeIndia</a>}
          </div>
        </div>
        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-white/30 mb-4">Quick Links</h4>
          <ul className="space-y-2.5">
            {[['/', 'Home'],['/products','Products'],['/about','About Us'],['/enquiry','Get Quote'],['/contact','Contact']].map(([href, label]) => (
              <li key={href}><Link href={href} className="text-white/60 hover:text-white text-sm transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-white/30 mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li><a href={`tel:${contact.phone1}`} className="hover:text-white transition-colors">📞 {contact.phone1}</a></li>
            {contact.phone2 && <li><a href={`tel:${contact.phone2}`} className="hover:text-white transition-colors">📞 {contact.phone2}</a></li>}
            <li><a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">✉️ {contact.email}</a></li>
            <li className="leading-relaxed">📍 {contact.address1}<br />{contact.address2}</li>
            <li>🕐 {contact.hoursWeekday}</li>
            <li className="text-white/30">{contact.hoursSunday}</li>
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-white/30 mb-4">Certifications</h4>
          <div className="flex flex-wrap gap-2">
            {certs.map(c => (
              <span key={c} className="text-xs px-3 py-1.5 border font-mono" style={{ borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}>{c}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-white/30 text-xs px-6 font-mono">{copyright}</div>
    </footer>
  )
}
