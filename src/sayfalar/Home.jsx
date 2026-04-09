import React, { useState } from 'react';

const Home = () => {
  const [yorum, setYorum] = useState("");

  const handleGonder = (e) => {
    e.preventDefault();
    alert("Geri bildiriminiz için teşekkürler!");
    setYorum("");
  };

  return (
    <div className="home_container">
      <section className="arka_planimiz">
        <div className="cam_kutu"><h1>MOBİLYANIN KALBİNE HOŞGELDİNİZ</h1></div>
      </section>

      <section className="Biz_kimiz" id="hakkimizda">
        <h2>Biz Kimiz?</h2>
        <p>Yılların ustalığını modern tasarımla birleştiriyoruz. Evinizin ruhunu değiştiriyoruz.</p>
      </section>

      <div className="iletisim_yorum_container" id="iletisim">
        <div className="iletisim_bilgi">
          <h3>İletişim</h3>
          <p><strong>E-mail:</strong> sumeyye.dogannn3@gmail.com</p>
          <p><strong>Adres:</strong> Dudullu / İstanbul</p>
        </div>
        <div className="yorum_formu">
          <form onSubmit={handleGonder}>
            <h3>Bize Yazın</h3>
            <textarea 
              value={yorum}
              onChange={(e) => setYorum(e.target.value)}
              placeholder="Görüşleriniz bizim için değerlidir..."
              rows="5"
            />
            <button type="submit">Gönder</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Home;