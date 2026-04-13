import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">Mobilyanın <span>Kalbi</span></div>
          <p className="footer-tagline">Zamansız tasarım, el sanatçılığı ve sürdürülebilir yaşam anlayışıyla evinize ruh katıyoruz.</p>
          <div className="footer-socials">
            {['İG', 'FB', 'Pİ', 'TW'].map(s => (
              <a key={s} href="#" className="footer-social">{s}</a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>Keşfet</h4>
          <ul>
            <li><Link to="/urunler">Oturma Odası</Link></li>
            <li><Link to="/urunler">Yatak Odası</Link></li>
            <li><Link to="/urunler">Yemek Odası</Link></li>
            <li><Link to="/urunler">Çalışma Odası</Link></li>
            <li><Link to="/urunler">Bahçe & Teras</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Hizmetler</h4>
          <ul>
            <li><a href="#">İç Tasarım</a></li>
            <li><a href="#">Ücretsiz Kargo</a></li>
            <li><a href="#">Montaj Hizmeti</a></li>
            <li><a href="#">Sipariş Takibi</a></li>
            <li><a href="#">İade & Değişim</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Kurumsal</h4>
          <ul>
            <li><a href="#">Hakkımızda</a></li>
            <li><a href="#">Sürdürülebilirlik</a></li>
            <li><Link to="/iletisim">İletişim</Link></li>
            <li><a href="#">Basın</a></li>
            <li><a href="#">Kariyer</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Mobilyanın Kalbi. Tüm hakları saklıdır.</p>
        <p>Gizlilik Politikası · Kullanım Şartları · KVKK</p>
      </div>
    </footer>
  )
}
