import { useState, useMemo } from 'react'
import { useReveal } from './useReveal'

const ALL_PRODUCTS = [
  { id: 1,  name: 'Venedik Koltuk',        cat: 'Oturma Odası', price: 18500, tag: 'Yeni',      img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80' },
  { id: 2,  name: 'Oslo Sehpa',            cat: 'Aksesuar',     price: 4200,                   img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80' },
  { id: 3,  name: 'Kyoto Yatak Başlığı',   cat: 'Yatak Odası',  price: 9800,  tag: 'Çok Satan', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80' },
  { id: 4,  name: 'Milano Yemek Masası',   cat: 'Yemek Odası',  price: 24900, tag: 'Yeni',      img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80' },
  { id: 5,  name: 'Nordic Sandalye',       cat: 'Yemek Odası',  price: 3600,                   img: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80' },
  { id: 6,  name: 'Bohem Halı 200x300',    cat: 'Aksesuar',     price: 8700,                   img: 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80' },
  { id: 7,  name: 'Zen Çalışma Masası',    cat: 'Çalışma Odası',price: 12400,                  img: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80' },
  { id: 8,  name: 'Bosphorus Kütüphane',   cat: 'Çalışma Odası',price: 18000, tag: 'Çok Satan', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80' },
  { id: 9,  name: 'Atina Kanepe',          cat: 'Oturma Odası', price: 32000, tag: 'Yeni',      img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80' },
  { id: 10, name: 'Kartal Konsol',         cat: 'Aksesuar',     price: 5800,                   img: 'https://images.unsplash.com/photo-1548536695-c5b50e8f0fd8?w=600&q=80' },
  { id: 11, name: 'Ankara Gardırop',       cat: 'Yatak Odası',  price: 21500,                  img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80' },
  { id: 12, name: 'Rüzgar Berjer',         cat: 'Oturma Odası', price: 14200,                  img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80' },
]

const CATS = ['Tümü', 'Oturma Odası', 'Yatak Odası', 'Yemek Odası', 'Çalışma Odası', 'Aksesuar']
const SORTS = [
  { label: 'Önerilen', fn: () => 0 },
  { label: 'Fiyat: Düşük → Yüksek', fn: (a, b) => a.price - b.price },
  { label: 'Fiyat: Yüksek → Düşük', fn: (a, b) => b.price - a.price },
  { label: 'İsme Göre', fn: (a, b) => a.name.localeCompare(b.name) },
]

export default function Products() {
  const [cat, setCat] = useState('Tümü')
  const [sort, setSort] = useState(0)
  const [search, setSearch] = useState('')
  const [wishlist, setWishlist] = useState(new Set())
  const ref = useReveal()

  const displayed = useMemo(() => {
    let list = ALL_PRODUCTS
    if (cat !== 'Tümü') list = list.filter(p => p.cat === cat)
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    return [...list].sort(SORTS[sort].fn)
  }, [cat, sort, search])

  const toggleWish = (id) => {
    setWishlist(prev => {
      const s = new Set(prev)
      s.has(id) ? s.delete(id) : s.add(id)
      return s
    })
  }

  return (
    <>
      {/* PAGE HERO */}
      <div style={{
        background: 'var(--ebony)', color: 'var(--cream)',
        padding: '10rem 6rem 5rem', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', right: '-3rem', top: '50%', transform: 'translateY(-50%)',
          fontFamily: 'var(--font-display)', fontSize: '18rem', fontWeight: 300,
          color: 'rgba(255,255,255,0.03)', lineHeight: 1, pointerEvents: 'none'
        }}>KOL.</div>
        <p className="section-eyebrow">Koleksiyonumuz</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem,6vw,5.5rem)', fontWeight: 300, lineHeight: 1.05 }}>
          Tüm <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Ürünler</em>
        </h1>
      </div>

      {/* FILTERS */}
      <div style={{
        background: 'var(--white)', padding: '2rem 6rem',
        borderBottom: '1px solid var(--cream-dk)',
        display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              background: cat === c ? 'var(--ebony)' : 'transparent',
              color: cat === c ? 'var(--cream)' : 'var(--gray-lt)',
              border: '1px solid', borderColor: cat === c ? 'var(--ebony)' : 'var(--sand)',
              padding: '0.5rem 1.2rem', fontFamily: 'var(--font-body)', fontSize: '0.75rem',
              letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'none', transition: 'all 0.3s'
            }}>{c}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input
            type="text" placeholder="Ürün ara…"
            value={search} onChange={e => setSearch(e.target.value)}
            style={{
              border: '1px solid var(--cream-dk)', background: 'var(--cream)',
              padding: '0.5rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.85rem',
              color: 'var(--ebony)', outline: 'none', width: '200px'
            }}
          />
          <select value={sort} onChange={e => setSort(Number(e.target.value))} style={{
            border: '1px solid var(--cream-dk)', background: 'var(--cream)',
            padding: '0.5rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem',
            color: 'var(--ebony)', outline: 'none', cursor: 'none'
          }}>
            {SORTS.map((s, i) => <option key={i} value={i}>{s.label}</option>)}
          </select>
        </div>
      </div>

      {/* GRID */}
      <section style={{ background: 'var(--cream)' }}>
        <div ref={ref} className="reveal">
          <p style={{ color: 'var(--gray-lt)', fontSize: '0.8rem', marginBottom: '2rem' }}>
            {displayed.length} ürün gösteriliyor
          </p>
          {displayed.length === 0
            ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray-lt)' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                <p>Arama kriterlerinize uygun ürün bulunamadı.</p>
              </div>
            )
            : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2rem'
              }}>
                {displayed.map(p => (
                  <div key={p.id} className="product-card" style={{ position: 'relative' }}>
                    <button
                      onClick={() => toggleWish(p.id)}
                      style={{
                        position: 'absolute', top: '1rem', right: '1rem', zIndex: 2,
                        width: '36px', height: '36px', borderRadius: '50%',
                        background: 'var(--white)', border: 'none', cursor: 'none',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1rem', transition: 'all 0.3s',
                        boxShadow: '0 2px 8px rgba(26,18,8,0.1)'
                      }}
                    >
                      {wishlist.has(p.id) ? '♥' : '♡'}
                    </button>
                    <div className="product-img-wrap">
                      <img src={p.img} alt={p.name} loading="lazy" />
                      {p.tag && <span className="product-tag">{p.tag}</span>}
                      <div className="product-overlay">
                        <button className="product-quick">Sepete Ekle</button>
                      </div>
                    </div>
                    <div className="product-info">
                      <div className="product-cat">{p.cat}</div>
                      <div className="product-name">{p.name}</div>
                      <div className="product-price">₺{p.price.toLocaleString('tr-TR')}</div>
                    </div>
                  </div>
                ))}
              </div>
            )
          }
        </div>
      </section>
    </>
  )
}
