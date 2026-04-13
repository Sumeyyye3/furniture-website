import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [done, setDone] = useState(false)

  const update = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = e => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <div className="auth-page" style={{ paddingTop: 0 }}>
      {/* Left visual */}
      <div className="auth-left">
        <img
          src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=80"
          alt="Mobilyanın Kalbi"
        />
        <div className="auth-left-content">
          <div className="auth-left-title">
            Eviniz sizin<br /><em>imzanızdır.</em>
          </div>
          <p className="auth-left-sub">
            Hesabınızla siparişlerinizi takip edin, favorilerinizi kaydedin ve özel tekliflerden yararlanın.
          </p>
        </div>
      </div>

      {/* Right form */}
      <div className="auth-right">
        <div className="auth-box">
          <Link to="/" className="auth-logo">Mobilyanın <span>Kalbi</span></Link>

          <div className="auth-tabs">
            <button className={`auth-tab ${mode === 'login' ? 'active' : ''}`} onClick={() => { setMode('login'); setDone(false) }}>Giriş Yap</button>
            <button className={`auth-tab ${mode === 'register' ? 'active' : ''}`} onClick={() => { setMode('register'); setDone(false) }}>Kayıt Ol</button>
          </div>

          {done ? (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✓</div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '0.5rem' }}>
                {mode === 'login' ? 'Hoş Geldiniz!' : 'Kayıt Başarılı!'}
              </p>
              <p style={{ color: 'var(--gray-lt)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                {mode === 'login' ? 'Hesabınıza giriş yapıldı.' : 'Hesabınız oluşturuldu.'}
              </p>
              <Link to="/" className="btn-primary"><span>Ana Sayfaya Dön</span></Link>
            </div>
          ) : (
            <form className="auth-form" onSubmit={submit}>
              {mode === 'register' && (
                <div className="form-group">
                  <label className="form-label">Ad Soyad</label>
                  <input className="form-input" type="text" placeholder="Adınız Soyadınız"
                    value={form.name} onChange={update('name')} required />
                </div>
              )}
              <div className="form-group">
                <label className="form-label">E-posta</label>
                <input className="form-input" type="email" placeholder="ornek@email.com"
                  value={form.email} onChange={update('email')} required />
              </div>
              <div className="form-group">
                <label className="form-label">Şifre</label>
                <input className="form-input" type="password" placeholder="••••••••"
                  value={form.password} onChange={update('password')} required />
              </div>
              {mode === 'register' && (
                <div className="form-group">
                  <label className="form-label">Şifre Tekrar</label>
                  <input className="form-input" type="password" placeholder="••••••••"
                    value={form.confirm} onChange={update('confirm')} required />
                </div>
              )}
              {mode === 'login' && (
                <div style={{ textAlign: 'right' }}>
                  <a href="#" style={{ fontSize: '0.78rem', color: 'var(--walnut)', textDecoration: 'none' }}>
                    Şifremi unuttum
                  </a>
                </div>
              )}
              <button type="submit" className="form-submit">
                {mode === 'login' ? 'Giriş Yap' : 'Hesap Oluştur'}
              </button>
              <div className="form-divider">— veya —</div>
              <button type="button" style={{
                background: 'transparent', border: '1px solid var(--cream-dk)',
                padding: '0.85rem', fontFamily: 'var(--font-body)', fontSize: '0.85rem',
                color: 'var(--ebony)', cursor: 'none', transition: 'border-color 0.3s',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
              }}>
                Google ile devam et
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
