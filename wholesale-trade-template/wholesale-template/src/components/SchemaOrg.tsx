import { site, contact, social, schema, seo } from '@/lib/config'
export default function SchemaOrg() {
  const data = {
    "@context": "https://schema.org", "@type": schema.type,
    "name": site.name, "description": site.description, "url": site.url,
    "telephone": contact.phone1, "email": contact.email,
    "address": { "@type": "PostalAddress", "streetAddress": contact.address1, "addressLocality": contact.city, "addressRegion": contact.state, "postalCode": contact.pincode, "addressCountry": "IN" },
    "foundingDate": schema.foundingDate, "areaServed": schema.areaServed, "priceRange": schema.priceRange,
    "sameAs": [social.facebook, social.linkedin, social.indiamart].filter(Boolean)
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
