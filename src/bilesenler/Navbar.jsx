import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sabitleme_kismi">
      <div className="logo">Mobilyanın Kalbi</div>
      <div className="nav_links">
        <Link to="/">Ana Sayfa</Link>
        <Link to="/urunler">Ürünlerimiz</Link>
        <a href="/#hakkimizda">Biz Kimiz?</a>
        <a href="/#iletisim">İletişim</a>
      </div>
      <Link id="giris_kismi" to="/login">Giriş Yap</Link>
    </nav>
  );
};

export default Navbar;