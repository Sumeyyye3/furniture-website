import React, { useState } from 'react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth_page">
      <div className="auth_card">
        <h2>{isLogin ? "Giriş Yap" : "Kayıt Ol"}</h2>
        <form className="auth_form">
          <input type="text" placeholder="Kullanıcı Adı / TC" required />
          <input type="password" placeholder="Şifre" required />
          {!isLogin && (
            <>
              <input type="text" placeholder="Adınız" />
              <input type="text" placeholder="Soyadınız" />
            </>
          )}
          <button type="submit" className="primary_btn">
            {isLogin ? "Giriş" : "Kaydol"}
          </button>
        </form>
        <p className="toggle_link" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Hesabınız yok mu? Kayıt Ol" : "Zaten üye misiniz? Giriş Yap"}
        </p>
      </div>
    </div>
  );
};

export default Login;