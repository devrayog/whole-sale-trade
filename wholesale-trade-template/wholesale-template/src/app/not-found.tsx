import Link from 'next/link'
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-6" style={{ background: 'var(--color-primary)' }}>
      <div>
        <p className="font-display font-black gradient-text" style={{ fontSize: '10rem', lineHeight: 1 }}>404</p>
        <h1 className="font-display font-black text-3xl text-white uppercase mb-3">Page Not Found</h1>
        <p className="text-white/40 font-mono mb-8">The page you're looking for doesn't exist.</p>
        <Link href="/" className="btn-primary">Back to Home</Link>
      </div>
    </div>
  )
}
