import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { site, hero, stats, about, categories, whyUs, clients, certs, contact, seo, features, enquiry } from '@/lib/config'

export const metadata: Metadata = {
  title: seo.pages.home.title,
  description: seo.pages.home.desc,
}

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        {hero.image && <Image src={hero.image} alt="warehouse" fill className="object-cover object-center" priority style={{animation:'slowZoom 20s ease-in-out infinite alternate'}} />}
        <div className="absolute inset-0" style={{background:'linear-gradient(135deg,rgba(28,28,28,0.97) 0%,rgba(28,28,28,0.7) 45%,rgba(28,28,28,0.45) 70%,rgba(28,28,28,0.6) 100%)'}} />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{background:'var(--color-accent)',transform:'translate(-30%,30%)'}} />
        <div className="absolute inset-0 opacity-5" style={{backgroundImage:'linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)',backgroundSize:'60px 60px'}} />

        <div className="absolute top-24 right-8 hidden lg:flex flex-col items-end gap-2">
          <div className="w-px h-14 ml-auto" style={{background:'var(--color-accent)'}} />
          <p className="font-mono text-xs tracking-[0.3em] uppercase" style={{color:'var(--color-accent)'}}>Est. {site.established}</p>
          <p className="font-display font-black text-white text-lg uppercase tracking-widest">{site.businessType}</p>
        </div>

        <div className="absolute top-24 left-6 hidden lg:flex flex-col gap-2">
          {certs.map((c,i)=>(<div key={c} className="flex items-center gap-2 reveal" style={{transitionDelay:`${i*0.1}s`}}><div className="w-2 h-2 rotate-45 flex-shrink-0" style={{background:'var(--color-accent)'}} /><span className="font-mono text-xs text-white/50 tracking-wider">{c}</span></div>))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-40 w-full">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6 reveal">
              <div className="h-px w-12" style={{background:'var(--color-accent)'}} />
              <span className="font-mono text-xs tracking-[0.2em] uppercase" style={{color:'var(--color-accent)'}}>{hero.label}</span>
            </div>
            <h1 className="font-display font-black text-white uppercase leading-none mb-8 reveal reveal-delay-1" style={{fontSize:'clamp(4.5rem,13vw,10rem)',lineHeight:0.88}}>
              {hero.line1}<br/>
              <span style={{background:'linear-gradient(90deg,var(--color-accent) 0%,var(--color-accent2) 60%,white 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>{hero.line2}</span><br/>
              {hero.line3}
            </h1>
            <p className="text-white/55 text-lg leading-relaxed max-w-2xl mb-10 reveal reveal-delay-2">{hero.subheading}</p>
            <div className="flex flex-wrap gap-4 reveal reveal-delay-3">
              <Link href={hero.btn1Link} className="btn-primary text-base px-10 py-4">{hero.btn1Text}</Link>
              <Link href={hero.btn2Link} className="btn-outline text-base px-10 py-4">{hero.btn2Text}</Link>
              <a href={contact.whatsappLink} target="_blank" rel="noopener" className="flex items-center gap-2 font-display font-bold uppercase tracking-wider text-base px-6 py-4 hover:opacity-80 transition-opacity" style={{color:'#25D366'}}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-white/30">
          <span className="font-mono text-xs tracking-widest" style={{writingMode:'vertical-rl'}}>SCROLL DOWN</span>
        </div>
      </section>

      {/* STATS */}
      <section style={{background:'var(--color-primary)',borderBottom:'1px solid rgba(255,255,255,0.06)'}}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
          {stats.map((s,i)=>(
            <div key={s.label} className={`py-10 px-8 reveal reveal-delay-${i+1} relative`}>
              <div className="absolute top-0 left-8 w-8 h-0.5" style={{background:'var(--color-accent)'}} />
              <p className="font-display font-black text-6xl leading-none mt-2" style={{background:'linear-gradient(135deg,var(--color-accent),var(--color-accent2))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>{s.number}</p>
              <p className="font-mono text-xs uppercase tracking-[0.15em] text-white/30 mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="reveal">
            <span className="section-label">WHAT WE SUPPLY</span>
            <h2 className="font-display font-black uppercase leading-none" style={{fontSize:'clamp(3rem,7vw,5.5rem)',color:'var(--color-primary)'}}>Product<br/>Range</h2>
          </div>
          <div className="reveal reveal-delay-2 lg:text-right">
            <p className="text-gray-400 text-sm max-w-sm mb-4">150+ SKUs always in stock. Same-day dispatch for orders before 2PM.</p>
            <Link href="/products" className="btn-primary">View Full Catalogue →</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {categories.map((c,i)=>(
            <Link href="/enquiry" key={c.name}
              className={`group relative overflow-hidden reveal reveal-delay-${(i%4)+1} ${i===0?'lg:col-span-2 lg:row-span-2':''}`}
              style={{minHeight:i===0?'360px':'180px',display:'block'}}>
              <Image src={c.image} alt={c.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 transition-opacity duration-300" style={{background:i===0?'linear-gradient(to top,rgba(28,28,28,0.95) 0%,rgba(28,28,28,0.3) 60%)':'linear-gradient(to top,rgba(28,28,28,0.92) 0%,rgba(28,28,28,0.45) 100%)'}} />
              <div className="absolute top-0 right-0 w-0 h-0" style={{borderLeft:`${i===0?'56px':'36px'} solid transparent`,borderTop:`${i===0?'56px':'36px'} solid var(--color-accent)`}} />
              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className={i===0?'text-3xl':'text-xl'}>{c.icon}</span>
                  <h3 className={`font-display font-black text-white uppercase ${i===0?'text-2xl':'text-sm'}`}>{c.name}</h3>
                </div>
                {i===0&&<p className="text-white/50 text-sm mb-2 line-clamp-2">{c.desc}</p>}
                <div className="flex justify-between">
                  <span className="font-mono text-xs" style={{color:'var(--color-accent)'}}>MOQ: {c.moq}</span>
                  <span className="font-mono text-xs text-white/0 group-hover:text-white/60 transition-colors">Quote →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="relative overflow-hidden" style={{background:'var(--color-primary)'}}>
        <div className="absolute inset-y-0 right-0 w-1/2 hidden lg:block opacity-5" style={{background:'var(--color-accent)',clipPath:'polygon(20% 0%,100% 0%,100% 100%,0% 100%)'}} />
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="reveal">
            <div className="relative">
              <Image src={about.image} alt="About" width={600} height={480} className="w-full object-cover" style={{height:'480px',filter:'grayscale(20%) contrast(1.1)'}} />
              <div className="absolute inset-0 opacity-15 pointer-events-none" style={{backgroundImage:'linear-gradient(rgba(249,115,22,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(249,115,22,.5) 1px,transparent 1px)',backgroundSize:'30px 30px'}} />
              <div className="absolute bottom-0 right-0 p-6 text-center" style={{background:'var(--color-accent)',minWidth:'110px'}}>
                <p className="font-display font-black text-white text-4xl leading-none">{site.established}</p>
                <p className="font-mono text-white/70 text-xs tracking-widest uppercase mt-1">Since</p>
              </div>
            </div>
            {about.ownerName&&(
              <div className="flex items-center gap-4 mt-4 p-4" style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)'}}>
                {about.ownerImage&&<Image src={about.ownerImage} alt={about.ownerName} width={48} height={48} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />}
                <div>
                  <p className="font-display font-black text-white text-lg uppercase">{about.ownerName}</p>
                  <p className="font-mono text-white/30 text-xs">{about.ownerTitle}</p>
                </div>
              </div>
            )}
          </div>
          <div className="reveal reveal-delay-2">
            <span className="section-label">{about.label}</span>
            <h2 className="font-display font-black text-white uppercase leading-tight mb-6" style={{fontSize:'clamp(2.2rem,4vw,3.5rem)'}}>{about.heading}</h2>
            <p className="text-white/50 leading-relaxed mb-4">{about.para1}</p>
            <p className="text-white/50 leading-relaxed mb-8">{about.para2}</p>
            <ul className="space-y-4 mb-8">
              {[about.usp1,about.usp2,about.usp3].filter(Boolean).map((u,i)=>(
                <li key={u} className="flex items-center gap-4">
                  <span className="font-mono text-xs text-white/20">0{i+1}</span>
                  <div className="flex-1 h-px" style={{background:'rgba(249,115,22,0.2)'}} />
                  <span className="text-white font-medium text-sm">{u}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {certs.map(c=><span key={c} className="font-mono text-xs px-3 py-1.5 border" style={{borderColor:'rgba(249,115,22,0.4)',color:'rgba(249,115,22,0.7)'}}>{c}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 px-6 stripe-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <span className="section-label">THE DIFFERENCE</span>
            <h2 className="font-display font-black uppercase" style={{fontSize:'clamp(2.5rem,7vw,5rem)',color:'var(--color-primary)'}}>Why 2000+ Businesses<br/>Choose Us</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyUs.map((w,i)=>(
              <div key={w.title} className={`group p-7 bg-white reveal reveal-delay-${i+1} transition-all duration-300`}
                style={{borderTop:'3px solid transparent'}}
                onMouseEnter={e=>(e.currentTarget.style.borderTopColor='var(--color-accent)')}
                onMouseLeave={e=>(e.currentTarget.style.borderTopColor='transparent')}>
                <div className="w-12 h-12 flex items-center justify-center mb-4 text-2xl" style={{background:'rgba(249,115,22,0.08)'}}>{w.icon}</div>
                <h3 className="font-display font-bold text-xl uppercase mb-3" style={{color:'var(--color-primary)'}}>{w.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{w.desc}</p>
                <div className="mt-5 w-8 h-0.5 group-hover:w-full transition-all duration-500" style={{background:'var(--color-accent)'}} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {features.showClients&&clients.length>0&&(
        <section className="py-24" style={{background:'var(--color-primary)'}}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="reveal">
                <span className="section-label">CLIENT VOICES</span>
                <h2 className="font-display font-black text-white uppercase" style={{fontSize:'clamp(2.5rem,6vw,4.5rem)',lineHeight:0.95}}>What Our<br/><span className="gradient-text">Partners Say</span></h2>
              </div>
              <p className="text-white/30 font-mono text-sm max-w-xs reveal reveal-delay-2">Real words from manufacturers, exporters &amp; retailers across India.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {clients.map((c,i)=>(
                <div key={c.name} className={`p-8 reveal reveal-delay-${(i%2)+1} transition-all duration-300`}
                  style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)'}}
                  onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.background='rgba(249,115,22,0.06)';(e.currentTarget as HTMLDivElement).style.borderColor='rgba(249,115,22,0.25)'}}
                  onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.background='rgba(255,255,255,0.03)';(e.currentTarget as HTMLDivElement).style.borderColor='rgba(255,255,255,0.06)'}}>
                  <div className="text-5xl font-display font-black mb-4 opacity-20 leading-none" style={{color:'var(--color-accent)'}}>"</div>
                  <p className="text-white/60 text-base leading-relaxed mb-6">{c.text}</p>
                  <div className="flex items-center justify-between pt-4" style={{borderTop:'1px solid rgba(255,255,255,0.08)'}}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex items-center justify-center font-display font-black text-white text-lg flex-shrink-0" style={{background:'var(--color-accent)'}}>{c.name.charAt(0)}</div>
                      <div>
                        <p className="font-display font-bold text-white uppercase">{c.name}</p>
                        <p className="font-mono text-xs text-white/30">{c.location}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs px-3 py-1 text-white" style={{background:'rgba(249,115,22,0.3)'}}>{c.industry}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0" style={{background:'var(--color-accent)'}} />
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:'repeating-linear-gradient(45deg,white 0,white 1px,transparent 0,transparent 50%)',backgroundSize:'20px 20px'}} />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <span className="font-display font-black text-white opacity-5 whitespace-nowrap select-none" style={{fontSize:'18vw'}}>BULK</span>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/60 block mb-4">READY TO ORDER?</span>
          <h2 className="font-display font-black text-white uppercase mb-4" style={{fontSize:'clamp(3rem,8vw,6rem)',lineHeight:0.9}}>{enquiry.heading}</h2>
          <p className="text-white/70 text-lg mb-4">{enquiry.subheading}</p>
          {enquiry.minOrderNote&&<p className="font-mono text-sm text-white/50 mb-10">{enquiry.minOrderNote}</p>}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/enquiry" className="font-display font-black uppercase text-lg px-12 py-4 transition-all hover:shadow-2xl" style={{background:'var(--color-primary)',color:'white',letterSpacing:'0.08em'}}>Request Bulk Quote</Link>
            <a href={contact.whatsappLink} target="_blank" rel="noopener" className="font-display font-black uppercase text-lg px-12 py-4 border-2 border-white text-white transition-all hover:bg-white hover:text-orange-500" style={{letterSpacing:'0.08em'}}>WhatsApp Now</a>
          </div>
          <a href={`tel:${contact.phone1}`} className="inline-block mt-8 font-mono text-white/60 hover:text-white transition-colors text-sm">Call directly: {contact.phone1}</a>
        </div>
      </section>

      <style jsx global>{`
        @keyframes slowZoom{from{transform:scale(1.05)}to{transform:scale(1.12)}}
      `}</style>
    </>
  )
}
