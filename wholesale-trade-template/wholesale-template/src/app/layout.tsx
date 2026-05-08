import type { Metadata } from 'next'
import './globals.css'
import { site, seo, theme, contact, social, nav, announcements, footer, features, certs } from '@/lib/config'
import AnnouncementBar from '@/components/AnnouncementBar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'
import ScrollReveal from '@/components/ScrollReveal'
import SchemaOrg from '@/components/SchemaOrg'

export const metadata: Metadata = {
  title: { default: seo.pages.home.title, template: `%s ${seo.titleSuffix}` },
  description: seo.pages.home.desc,
  openGraph: { siteName: site.name, images: [{ url: seo.ogImage }] },
  icons: { icon: site.favicon },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cssVars = {
    '--color-primary': theme.primary,
    '--color-accent': theme.accent,
    '--color-accent2': theme.accent2,
    '--color-bg': theme.bg,
    '--color-text': theme.text,
  } as React.CSSProperties

  const hasAnnouncement = announcements.enabled && announcements.items.length > 0

  if (features.maintenanceMode) {
    return (
      <html lang="en"><body style={cssVars}>
        <div className="min-h-screen flex items-center justify-center text-center p-8" style={{ background: 'var(--color-primary)' }}>
          <div>
            <h1 className="font-display font-black text-5xl text-white uppercase mb-4">{site.name}</h1>
            <p className="text-white/60 text-lg mb-8">{features.maintenanceMessage}</p>
            <a href={`tel:${contact.phone1}`} className="btn-primary">{contact.phone1}</a>
          </div>
        </div>
      </body></html>
    )
  }

  return (
    <html lang="en">
      <head>
        {seo.gaId && <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${seo.gaId}`} />
          <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${seo.gaId}');` }} />
        </>}
        <SchemaOrg />
      </head>
      <body style={cssVars} className="noise">
        {hasAnnouncement && <AnnouncementBar items={announcements.items} />}
        <Navbar siteName={site.name} ctaText={nav.ctaText} ctaLink={nav.ctaLink}
          showBlog={nav.showBlog} showClients={nav.showClients} hasAnnouncement={hasAnnouncement} />
        <main>{children}</main>
        <Footer siteName={site.name} tagline={footer.tagline} copyright={footer.copyright}
          contact={contact} social={social} certs={certs} />
        {features.showWhatsappFloat && <WhatsAppFloat link={contact.whatsappLink} />}
        <ScrollReveal />
      </body>
    </html>
  )
}
