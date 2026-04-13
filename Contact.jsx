import { useState } from 'react'
import { useReveal } from './useReveal'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const ref = useReveal()

  const update = k => e => setForm(f => ({ ...f, [k]: e.target.value }))
  const submit = e => { e.preventDefault(); setSent(true) }

  return (
    <>
      {/* PAGE HERO */}
      <div style={{
        background: 'var(--ebony)', color: 'var(--cream)',
        padding: '10rem 6rem 5rem', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', right: '-2rem', top: '50%', transform: 'translateY(-50%)',
          fontFamily: 'var(--font-display)', fontSize: '18rem', fontWeight: 300,
          color: 'rgba(255,255,255,0.03)', lineHeight: 1, pointerEvents: 'none'
        }}>İLT.</div>
        <p className="section-eyebrow">Bize Ulaşın</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem,6vw,5.5rem)', fontWeight: 300, lineHeight: 1.05 }}>
          Konuşalım, <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Yaratalım</em>
        </h1>
      </div>

      {/* CONTACT SECTION */}
      <section className="contact">
        <div ref={ref} className="reveal contact-grid">
          {/* Info */}
          <div className="contact-info">
            <h3>Hayalinizdeki Mekanı<br />Birlikte Tasarlayalım</h3>
            <p>
              Uzman tasarım ekibimiz, yaşam alanlarınızı ihtiyaçlarınıza ve zevkinize göre şekillendirmek için hazır. Bir fikriniz varsa, gelin konuşalım.
            </p>
            <div className="contact-detail">
              {[
                { icon: '📍', lbl: 'Adres', val: 'Bağcılar Mobilyacılar Sitesi, D-100 Üzeri No:42\nİstanbul, Türkiye' },
                { icon: '📞', lbl: 'Telefon', val: '+90 (212) 555 0 184' },
                { icon: '✉️', lbl: 'E-posta', val: 'info@mobilyaninkalbi.com.tr' },
                { icon: '🕐', lbl: 'Çalışma Saatleri', val: 'Pzt–Cmt: 09:00–19:00\nPazar: 10:00–17:00' },
              ].map(d => (
                <div key={d.lbl} className="contact-detail-item">
                  <span className="contact-detail-icon">{d.icon}</span>
                  <div>
                    <div className="contact-detail-lbl">{d.lbl}</div>
                    <div className="contact-detail-val" style={{ whiteSpace: 'pre-line' }}>{d.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div style={{
              marginTop: '2.5rem',
              background: 'var(--cream-dk)',
              height: '200px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--gray-lt)', fontSize: '0.85rem',
              letterSpacing: '0.1em', position: 'relative', overflow: 'hidden'
            }}>
              <img
                src="https://images.unsplash.com/photo-1568393691622-c7ba131d1b16?w=600&q=60"
                alt="Konum"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }}
              />
              <span style={{ position: 'relative', zIndex: 1 }}>📍 Haritada Göster</span>
            </div>
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div style={{
                background: 'var(--cream-dk)', padding: '4rem', textAlign: 'center',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem'
              }}>
                <div style={{ fontSize: '3rem' }}>✓</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 300 }}>
                  Mesajınız İletildi
                </h3>
                <p style={{ color: 'var(--gray-lt)', maxWidth: '350px', lineHeight: 1.8 }}>
                  En kısa sürede sizinle iletişime geçeceğiz. Genellikle 24 saat içinde yanıt veriyoruz.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                  className="btn-outline"
                  style={{ marginTop: '1rem' }}
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <div className="contact-form-row">
                  <div className="form-group">
                    <label className="form-label">Ad Soyad *</label>
                    <input className="form-input" type="text" placeholder="Adınız Soyadınız"
                      value={form.name} onChange={update('name')} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">E-posta *</label>
                    <input className="form-input" type="email" placeholder="ornek@email.com"
                      value={form.email} onChange={update('email')} required />
                  </div>
                </div>
                <div className="contact-form-row">
                  <div className="form-group">
                    <label className="form-label">Telefon</label>
                    <input className="form-input" type="tel" placeholder="+90 5XX XXX XX XX"
                      value={form.phone} onChange={update('phone')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Konu *</label>
                    <select className="form-input" value={form.subject} onChange={update('subject')} required
                      style={{ cursor: 'none' }}>
                      <option value="">Seçiniz…</option>
                      <option>Ürün Bilgisi</option>
                      <option>Tasarım Danışmanlığı</option>
                      <option>Sipariş Takibi</option>
                      <option>Şikayet & Öneri</option>
                      <option>Diğer</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Mesajınız *</label>
                  <textarea className={`form-input contact-textarea`}
                    placeholder="Merak ettiğiniz her şeyi yazabilirsiniz…"
                    value={form.message} onChange={update('message')} required />
                </div>
                <button type="submit" className="form-submit">
                  Mesajı Gönder
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* BOTTOM BANNER */}
      <div style={{
        background: 'var(--cream-dk)', padding: '4rem 6rem',
        display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '3rem', textAlign: 'center'
      }}>
        {[
          { icon: '🚚', title: 'Ücretsiz Kargo', text: '500₺ ve üzeri tüm siparişlerde ücretsiz kapıya teslimat.' },
          { icon: '🔧', title: 'Ücretsiz Montaj', text: 'Deneyimli ekibimiz evinizde kurulum yapıyor.' },
          { icon: '↩️', title: '30 Gün İade', text: 'Memnun kalmazsanız, ürünü iade edebilirsiniz.' },
        ].map(f => (
          <div key={f.title}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{f.icon}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400, marginBottom: '0.5rem' }}>{f.title}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--gray-lt)', lineHeight: 1.7 }}>{f.text}</div>
          </div>
        ))}
      </div>
    </>
  )
}
