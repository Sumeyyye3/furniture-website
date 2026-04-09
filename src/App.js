import React from 'react';

const Navbar = () => {
  return (
    <nav className="sabitleme_kismi">
      <div className="nav_links">
        <a href="/">Ana Sayfa</a>
        <a href="#urunler">Ürünlerimiz</a>
        <a href="#hakkimizda">Biz Kimiz?</a>
        <a href="#iletisim">İletişim</a>
      </div>
      <a id="giris_kismi" href="/login">Giriş Yap</a>
    </nav>
  );
};

export default Navbar;