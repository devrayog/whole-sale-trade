// src/lib/config.ts — entire site controlled from .env

export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Sharma Traders",
  tagline: process.env.NEXT_PUBLIC_SITE_TAGLINE || "",
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION || "",
  url: process.env.NEXT_PUBLIC_SITE_URL || "",
  established: process.env.NEXT_PUBLIC_ESTABLISHED_YEAR || "1998",
  logo: process.env.NEXT_PUBLIC_LOGO_URL || "/logo.png",
  favicon: process.env.NEXT_PUBLIC_FAVICON_URL || "/favicon.ico",
  businessType: process.env.NEXT_PUBLIC_BUSINESS_TYPE || "Wholesaler",
  industry: process.env.NEXT_PUBLIC_INDUSTRY || "Industrial Supplies",
}

export const contact = {
  phone1: process.env.NEXT_PUBLIC_PHONE_PRIMARY || "",
  phone2: process.env.NEXT_PUBLIC_PHONE_SECONDARY || "",
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  address1: process.env.NEXT_PUBLIC_ADDRESS_LINE1 || "",
  address2: process.env.NEXT_PUBLIC_ADDRESS_LINE2 || "",
  city: process.env.NEXT_PUBLIC_CITY || "",
  state: process.env.NEXT_PUBLIC_STATE || "",
  pincode: process.env.NEXT_PUBLIC_PINCODE || "",
  mapsEmbed: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED || "",
  hoursWeekday: process.env.NEXT_PUBLIC_HOURS_WEEKDAY || "Mon–Sat: 9AM–7PM",
  hoursSunday: process.env.NEXT_PUBLIC_HOURS_SUNDAY || "Sunday: Closed",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  whatsappMessage: process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE || "",
  get whatsappLink() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`
  },
}

export const social = {
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  indiamart: process.env.NEXT_PUBLIC_INDIAMART_URL || "",
  tradeindia: process.env.NEXT_PUBLIC_TRADEINDIA_URL || "",
}

export const announcements = {
  enabled: process.env.NEXT_PUBLIC_ANNOUNCEMENT_ENABLED === "true",
  items: [
    { text: process.env.NEXT_PUBLIC_ANNOUNCEMENT_1 || "", link: process.env.NEXT_PUBLIC_ANNOUNCEMENT_1_LINK || "/" },
    { text: process.env.NEXT_PUBLIC_ANNOUNCEMENT_2 || "", link: process.env.NEXT_PUBLIC_ANNOUNCEMENT_2_LINK || "/" },
    { text: process.env.NEXT_PUBLIC_ANNOUNCEMENT_3 || "", link: process.env.NEXT_PUBLIC_ANNOUNCEMENT_3_LINK || "/" },
  ].filter(a => a.text),
}

export const nav = {
  ctaText: process.env.NEXT_PUBLIC_NAV_CTA_TEXT || "Get Bulk Quote",
  ctaLink: process.env.NEXT_PUBLIC_NAV_CTA_LINK || "/enquiry",
  showBlog: process.env.NEXT_PUBLIC_SHOW_NAV_BLOG === "true",
  showClients: process.env.NEXT_PUBLIC_SHOW_NAV_CLIENTS !== "false",
}

export const hero = {
  label: process.env.NEXT_PUBLIC_HERO_LABEL || "",
  line1: process.env.NEXT_PUBLIC_HERO_HEADING_LINE1 || "",
  line2: process.env.NEXT_PUBLIC_HERO_HEADING_LINE2 || "",
  line3: process.env.NEXT_PUBLIC_HERO_HEADING_LINE3 || "",
  subheading: process.env.NEXT_PUBLIC_HERO_SUBHEADING || "",
  btn1Text: process.env.NEXT_PUBLIC_HERO_BTN1_TEXT || "Request Quote",
  btn1Link: process.env.NEXT_PUBLIC_HERO_BTN1_LINK || "/enquiry",
  btn2Text: process.env.NEXT_PUBLIC_HERO_BTN2_TEXT || "Browse Products",
  btn2Link: process.env.NEXT_PUBLIC_HERO_BTN2_LINK || "/products",
  image: process.env.NEXT_PUBLIC_HERO_IMAGE || "",
}

export const stats = [
  { number: process.env.NEXT_PUBLIC_STAT1_NUMBER || "25+", label: process.env.NEXT_PUBLIC_STAT1_LABEL || "Years" },
  { number: process.env.NEXT_PUBLIC_STAT2_NUMBER || "2000+", label: process.env.NEXT_PUBLIC_STAT2_LABEL || "Clients" },
  { number: process.env.NEXT_PUBLIC_STAT3_NUMBER || "150+", label: process.env.NEXT_PUBLIC_STAT3_LABEL || "Products" },
  { number: process.env.NEXT_PUBLIC_STAT4_NUMBER || "28", label: process.env.NEXT_PUBLIC_STAT4_LABEL || "States" },
]

export const about = {
  label: process.env.NEXT_PUBLIC_ABOUT_LABEL || "WHO WE ARE",
  heading: process.env.NEXT_PUBLIC_ABOUT_HEADING || "",
  para1: process.env.NEXT_PUBLIC_ABOUT_PARA1 || "",
  para2: process.env.NEXT_PUBLIC_ABOUT_PARA2 || "",
  usp1: process.env.NEXT_PUBLIC_ABOUT_USP1 || "",
  usp2: process.env.NEXT_PUBLIC_ABOUT_USP2 || "",
  usp3: process.env.NEXT_PUBLIC_ABOUT_USP3 || "",
  image: process.env.NEXT_PUBLIC_ABOUT_IMAGE || "",
  warehouseImage: process.env.NEXT_PUBLIC_ABOUT_WAREHOUSE_IMAGE || "",
  ownerName: process.env.NEXT_PUBLIC_OWNER_NAME || "",
  ownerTitle: process.env.NEXT_PUBLIC_OWNER_TITLE || "",
  ownerImage: process.env.NEXT_PUBLIC_OWNER_IMAGE || "",
}

function parseCat(n: number) {
  const p = (k: string) => process.env[`NEXT_PUBLIC_CAT${n}_${k}`] || ""
  return { name: p("NAME"), icon: p("ICON"), desc: p("DESC"), image: p("IMAGE"), moq: p("MOQ"), unit: p("UNIT") }
}
export const categories = [1,2,3,4,5,6,7,8].map(parseCat).filter(c => c.name)

export const whyUs = [
  { icon: process.env.NEXT_PUBLIC_WHY1_ICON||"💰", title: process.env.NEXT_PUBLIC_WHY1_TITLE||"", desc: process.env.NEXT_PUBLIC_WHY1_DESC||"" },
  { icon: process.env.NEXT_PUBLIC_WHY2_ICON||"🚚", title: process.env.NEXT_PUBLIC_WHY2_TITLE||"", desc: process.env.NEXT_PUBLIC_WHY2_DESC||"" },
  { icon: process.env.NEXT_PUBLIC_WHY3_ICON||"📦", title: process.env.NEXT_PUBLIC_WHY3_TITLE||"", desc: process.env.NEXT_PUBLIC_WHY3_DESC||"" },
  { icon: process.env.NEXT_PUBLIC_WHY4_ICON||"🤝", title: process.env.NEXT_PUBLIC_WHY4_TITLE||"", desc: process.env.NEXT_PUBLIC_WHY4_DESC||"" },
].filter(w => w.title)

function parseClient(n: number) {
  const p = (k: string) => process.env[`NEXT_PUBLIC_CLIENT${n}_${k}`] || ""
  return { name: p("NAME"), location: p("LOCATION"), text: p("TEXT"), industry: p("INDUSTRY") }
}
export const clients = [1,2,3,4].map(parseClient).filter(c => c.name)

export const certs = [
  process.env.NEXT_PUBLIC_CERT1,
  process.env.NEXT_PUBLIC_CERT2,
  process.env.NEXT_PUBLIC_CERT3,
  process.env.NEXT_PUBLIC_CERT4,
].filter(Boolean) as string[]

export const enquiry = {
  heading: process.env.NEXT_PUBLIC_ENQUIRY_HEADING || "Get Wholesale Pricing",
  subheading: process.env.NEXT_PUBLIC_ENQUIRY_SUBHEADING || "",
  minOrderNote: process.env.NEXT_PUBLIC_MIN_ORDER_NOTE || "",
}

export const seo = {
  titleSuffix: process.env.NEXT_PUBLIC_SEO_TITLE_SUFFIX || "",
  ogImage: process.env.NEXT_PUBLIC_OG_IMAGE || "",
  gaId: process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID || "",
  pages: {
    home: { title: process.env.NEXT_PUBLIC_SEO_HOME_TITLE||"", desc: process.env.NEXT_PUBLIC_SEO_HOME_DESC||"" },
    products: { title: process.env.NEXT_PUBLIC_SEO_PRODUCTS_TITLE||"", desc: process.env.NEXT_PUBLIC_SEO_PRODUCTS_DESC||"" },
    about: { title: process.env.NEXT_PUBLIC_SEO_ABOUT_TITLE||"", desc: process.env.NEXT_PUBLIC_SEO_ABOUT_DESC||"" },
    contact: { title: process.env.NEXT_PUBLIC_SEO_CONTACT_TITLE||"", desc: process.env.NEXT_PUBLIC_SEO_CONTACT_DESC||"" },
    enquiry: { title: process.env.NEXT_PUBLIC_SEO_ENQUIRY_TITLE||"", desc: process.env.NEXT_PUBLIC_SEO_ENQUIRY_DESC||"" },
  }
}

export const theme = {
  primary: process.env.NEXT_PUBLIC_COLOR_PRIMARY || "#1c1c1c",
  accent: process.env.NEXT_PUBLIC_COLOR_ACCENT || "#f97316",
  accent2: process.env.NEXT_PUBLIC_COLOR_ACCENT2 || "#fbbf24",
  bg: process.env.NEXT_PUBLIC_COLOR_BG || "#f5f5f0",
  text: process.env.NEXT_PUBLIC_COLOR_TEXT || "#1c1c1c",
}

export const footer = {
  tagline: process.env.NEXT_PUBLIC_FOOTER_TAGLINE || "",
  copyright: process.env.NEXT_PUBLIC_FOOTER_COPYRIGHT || "",
}

export const features = {
  showWhatsappFloat: process.env.NEXT_PUBLIC_SHOW_WHATSAPP_FLOAT !== "false",
  showClients: process.env.NEXT_PUBLIC_SHOW_CLIENTS_SECTION !== "false",
  showBlog: process.env.NEXT_PUBLIC_SHOW_BLOG === "true",
  maintenanceMode: process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true",
  maintenanceMessage: process.env.NEXT_PUBLIC_MAINTENANCE_MESSAGE || "",
}

export const schema = {
  type: process.env.NEXT_PUBLIC_SCHEMA_TYPE || "LocalBusiness",
  priceRange: process.env.NEXT_PUBLIC_SCHEMA_PRICE_RANGE || "₹₹",
  foundingDate: process.env.NEXT_PUBLIC_SCHEMA_FOUNDING_DATE || "1998",
  areaServed: process.env.NEXT_PUBLIC_SCHEMA_AREA_SERVED || "India",
}
