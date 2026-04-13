import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="nav-logo">
        Mobilyanın <span>Kalbi</span>
      </Link>
      <ul className="nav-links">
        <li><Link to="/">Ana Sayfa</Link></li>
        <li><Link to="/urunler">Koleksiyon</Link></li>
        <li><Link to="/iletisim">İletişim</Link></li>
      </ul>
      <Link to="/giris" className="nav-cta">Hesabım</Link>
      <div className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span style={menuOpen ? { transform: 'rotate(45deg) translate(4px,6px)' } : {}} />
        <span style={menuOpen ? { opacity: 0 } : {}} />
        <span style={menuOpen ? { transform: 'rotate(-45deg) translate(4px,-6px)' } : {}} />
      </div>
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'var(--ebony)', zIndex: 800,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: '2rem'
        }}>
          {[['/', 'Ana Sayfa'], ['/urunler', 'Koleksiyon'], ['/iletisim', 'İletişim'], ['/giris', 'Hesabım']].map(([path, label]) => (
            <Link key={path} to={path} style={{
              font: '300 2.5rem/1 var(--font-display)', color: 'var(--cream)',
              textDecoration: 'none', letterSpacing: '0.02em'
            }}>{label}</Link>
          ))}
        </div>
      )}
    </nav>
  )
}
