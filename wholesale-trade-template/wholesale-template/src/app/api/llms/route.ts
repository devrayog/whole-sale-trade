import { NextResponse } from 'next/server'
export async function GET() {
  const name = process.env.NEXT_PUBLIC_SITE_NAME || ''
  const desc = process.env.NEXT_PUBLIC_SITE_DESCRIPTION || ''
  const url = process.env.NEXT_PUBLIC_SITE_URL || ''
  const phone = process.env.NEXT_PUBLIC_PHONE_PRIMARY || ''
  const city = process.env.NEXT_PUBLIC_CITY || ''
  const industry = process.env.NEXT_PUBLIC_INDUSTRY || ''
  const content = `# ${name}\n\n> ${desc}\n\n## Business\n- Type: Wholesale / B2B Supplier\n- Industry: ${industry}\n- Location: ${city}, India\n- Phone: ${phone}\n- Website: ${url}\n\n## Pages\n- [Home](${url}/)\n- [Products](${url}/products)\n- [About](${url}/about)\n- [Get Quote](${url}/enquiry)\n- [Contact](${url}/contact)\n`
  return new NextResponse(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
