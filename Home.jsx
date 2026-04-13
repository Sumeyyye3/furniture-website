import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from './useReveal'

const PRODUCTS = [
  {
    id: 1, name: 'Venedik Koltuk', cat: 'Oturma Odası',
    price: '18.500', tag: 'Yeni',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'
  },
  {
    id: 2, name: 'Oslo Sehpa', cat: 'Aksesuar',
    price: '4.200',
    img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80'
  },
  {
    id: 3, name: 'Kyoto Yatak Başlığı', cat: 'Yatak Odası',
    price: '9.800', tag: 'Çok Satan',
    img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80'
  },
]

const CATEGORIES = [
  { name: 'Oturma Odası', count: '48 ürün', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80' },
  { name: 'Yatak Odası', count: '36 ürün', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80' },
  { name: 'Yemek Odası', count: '29 ürün', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80' },
  { name: 'Çalışma Odası', count: '22 ürün', img: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80' },
]

const TESTIMONIALS = [
  {
    quote: 'Mobilyanın Kalbi\'nden aldığımız yemek masası, evimizin ruhunu değiştirdi. Kalite ve estetik mükemmel bir uyum içinde.',
    name: 'Ayşe Kaya', loc: 'İstanbul',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80'
  },
  {
    quote: 'Her parça bir sanat eseri gibi. Tasarım danışmanlığı hizmeti de inanılmaz yardımcı oldu; hayallerimi gerçeğe dönüştürdüler.',
    name: 'Mert Demir', loc: 'Ankara',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80'
  },
  {
    quote: 'Yıllarca aradığım o mükemmel kanepeyi burada buldum. Hem görsel hem de konfor açısından beklentilerimin çok üzerinde.',
    name: 'Selin Arslan', loc: 'İzmir',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80'
  },
]

const MARQUEE_ITEMS = ['Ücretsiz Kargo', 'El Yapımı', 'Sürdürülebilir Malzeme', '30 Gün İade', 'Ücretsiz Montaj', 'Özel Tasarım', '5 Yıl Garanti', 'Türk Ustalığı']

function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">
            <span className="marquee-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function Testimonials() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % TESTIMONIALS.length), 5000)
    return () => clearInterval(t)
  }, [])
  const ref = useReveal()

  return (
    <section className="testimonials">
      <div ref={ref} className="reveal">
        <p className="section-eyebrow">Müşteri Deneyimleri</p>
        <h2 className="section-title">Onlar <em>Anlattı</em></h2>
        <div className="testimonials-slider">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={`testimonial ${i === active ? 'active' : ''}`}>
              <p className="testimonial-quote">{t.quote}</p>
              <div className="testimonial-author">
                <img src={t.img} alt={t.name} className="testimonial-avatar" />
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-loc">{t.loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonial-dots">
          {TESTIMONIALS.map((_, i) => (
            <button key={i} className={`testimonial-dot ${i === active ? 'active' : ''}`} onClick={() => setActive(i)} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const ref = useReveal()
  const submit = (e) => {
    e.preventDefault()
    if (email) { setSent(true); setEmail('') }
  }
  return (
    <section className="newsletter">
      <div ref={ref} className="reveal">
        <p className="section-eyebrow">Abone Ol</p>
        <h2 className="section-title" style={{ color: 'var(--cream)' }}>
          İlk <em style={{ color: 'var(--gold)' }}>Haberdar</em> Ol
        </h2>
        <p>Yeni koleksiyonlar, özel indirimler ve tasarım ipuçlarından ilk siz haberdar olun.</p>
        {sent
          ? <p style={{ color: 'var(--gold)', fontSize: '1rem', marginTop: '1rem' }}>✓ Teşekkürler! Sizi listeye ekledik.</p>
          : (
            <form className="newsletter-form" onSubmit={submit}>
              <input className="newsletter-input" type="email" placeholder="E-posta adresiniz"
                value={email} onChange={e => setEmail(e.target.value)} required />
              <button type="submit" className="newsletter-btn">Abone Ol</button>
            </form>
          )
        }
      </div>
    </section>
  )
}

export default function Home() {
  const aboutRef = useReveal()
  const productsRef = useReveal()
  const catRef = useReveal()

  return (
    <>
      {/* HERO */}
      <section style={{ padding: 0 }}>
        <div className="hero">
          <div className="hero-left">
            <p className="hero-eyebrow">2003'ten Bu Yana · El Sanatçılığı</p>
            <h1 className="hero-title">
              Evinize<br /><em>Ruh</em> Katın
            </h1>
            <p className="hero-subtitle">
              Zamansız tasarım anlayışı ve Türk el sanatçılığının buluştuğu noktada, yaşam alanlarınızı dönüştüren mobilyalar yaratıyoruz.
            </p>
            <div className="hero-actions">
              <Link to="/urunler" className="btn-primary"><span>Koleksiyonu Keşfet</span></Link>
              <Link to="/iletisim" className="btn-outline">Tasarım Danışmanlığı →</Link>
            </div>
            <div className="hero-stats">
              <div>
                <span className="hero-stat-num">22+</span>
                <span className="hero-stat-lbl">Yıl Deneyim</span>
              </div>
              <div>
                <span className="hero-stat-num">4.800+</span>
                <span className="hero-stat-lbl">Mutlu Müşteri</span>
              </div>
              <div>
                <span className="hero-stat-num">350+</span>
                <span className="hero-stat-lbl">Ürün Çeşidi</span>
              </div>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85"
                alt="Mobilyanın Kalbi – Oturma Odası"
              />
            </div>
          </div>
          <div className="hero-scroll-hint">
            <div className="hero-scroll-line" />
            Aşağı Kaydır
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <Marquee />

      {/* ABOUT */}
      <section className="about">
        <div ref={aboutRef} className="about-grid reveal">
          <div className="about-images">
            <img className="about-img-main"
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80"
              alt="Atölye" />
            <img className="about-img-accent"
              src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500&q=80"
              alt="Detay" />
            <div className="about-badge">
              22<small>Yıl</small>
            </div>
          </div>
          <div className="about-text">
            <p className="section-eyebrow">Hikayemiz</p>
            <h2 className="section-title">Her Parça Bir <em>Hikaye</em> Taşır</h2>
            <p>
              2003 yılında küçük bir atölyede başlayan yolculuğumuz, bugün Türkiye'nin dört bir yanındaki evlere ulaşan bir tutku hikayesine dönüştü. Her mobilyamız, nesiller boyu sürecek şekilde tasarlanır.
            </p>
            <p>
              Usta ustanın elinden çıkan her parça, sadece bir mobilya değil; ailenizin hayatına eşlik edecek bir dost.
            </p>
            <div className="about-values">
              {[
                { icon: '🌿', title: 'Sürdürülebilir Malzeme', text: 'FSC sertifikalı ağaçlar ve doğal tekstiller.' },
                { icon: '✋', title: 'El İşçiliği', text: 'Her parça deneyimli ustalar tarafından özenle üretilir.' },
                { icon: '♾️', title: 'Ömür Boyu Garanti', text: 'Kalitemize olan güvenimizin simgesi.' },
              ].map(v => (
                <div key={v.title} className="about-value">
                  <div className="about-value-icon">{v.icon}</div>
                  <div>
                    <div className="about-value-title">{v.title}</div>
                    <div className="about-value-text">{v.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products">
        <div ref={productsRef} className="reveal">
          <div className="products-header">
            <div>
              <p className="section-eyebrow">Öne Çıkanlar</p>
              <h2 className="section-title">Seçkin <em>Koleksiyon</em></h2>
            </div>
            <Link to="/urunler" className="btn-outline">Tümünü Gör →</Link>
          </div>
          <div className="products-grid">
            {PRODUCTS.map(p => (
              <div key={p.id} className="product-card">
                <div className="product-img-wrap">
                  <img src={p.img} alt={p.name} loading="lazy" />
                  {p.tag && <span className="product-tag">{p.tag}</span>}
                  <div className="product-overlay">
                    <button className="product-quick">Hızlı İncele</button>
                  </div>
                </div>
                <div className="product-info">
                  <div className="product-cat">{p.cat}</div>
                  <div className="product-name">{p.name}</div>
                  <div className="product-price">
                    ₺{p.price}
                    {p.oldPrice && <span className="product-price-old">₺{p.oldPrice}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTION BANNER */}
      <div className="collection-banner">
        <div>
          <p className="section-eyebrow" style={{ color: 'var(--gold)' }}>2025 Koleksiyonu</p>
          <h2 className="section-title" style={{ color: 'var(--cream)' }}>
            Doğadan <em style={{ color: 'var(--gold)' }}>İlham</em> Alan Tasarımlar
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.6)', marginBottom: '2rem', lineHeight: 1.9 }}>
            Ormanların sessizliğini, doğanın dengesini ve zamanın sınavından geçmiş materyallerin sıcaklığını evinize taşıyoruz.
          </p>
          <Link to="/urunler" className="btn-primary"><span>Koleksiyonu Keşfet</span></Link>
        </div>
        <div className="collection-img">
          <img src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80" alt="Koleksiyon" />
          <div className="collection-img-badge">
            <span className="num">350+</span>
            <span className="lbl">Tasarım</span>
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="categories">
        <div ref={catRef} className="reveal">
          <p className="section-eyebrow">Kategoriler</p>
          <h2 className="section-title">Odanıza Göre <em>Keşfedin</em></h2>
          <div className="categories-grid">
            {CATEGORIES.map(c => (
              <Link to="/urunler" key={c.name} className="category-card">
                <img src={c.img} alt={c.name} loading="lazy" />
                <div className="category-label">
                  <span className="category-label-name">{c.name}</span>
                  <span className="category-label-count">{c.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* NEWSLETTER */}
      <Newsletter />
    </>
  )
}
