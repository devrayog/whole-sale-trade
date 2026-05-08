'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AnnouncementBar({ items }: { items: { text: string; link: string }[] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (items.length <= 1) return
    const t = setInterval(() => setI(x => (x + 1) % items.length), 4000)
    return () => clearInterval(t)
  }, [items.length])
  if (!items.length) return null
  return (
    <div className="fixed top-0 left-0 right-0 z-50 text-center py-2 px-4 text-xs font-mono tracking-wider" style={{ background: 'var(--color-accent)', color: 'white' }}>
      <Link href={items[i].link} className="hover:underline">{items[i].text}</Link>
    </div>
  )
}
