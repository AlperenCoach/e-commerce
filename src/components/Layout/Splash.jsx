import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash.css';

const Splash = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogoClick = () => {
    setLoading(true); // Splash ekranını aç

    // 2.5 saniye sonra yönlendirme yap ve ekranı kapat
    setTimeout(() => {
      setLoading(false);
      navigate('/'); // Home'a git
    }, 5000);
  };

  return (
    <>
      {/* Tıklanacak Logo */}
      <img 
        src="/images/logo.png" 
        alt="Logo" 
        onClick={handleLogoClick} 
        className="splash-trigger-logo"
      />

      {/* Splash Screen (Yükleme Ekranı) */}
      {loading && (
        <div className="splash-screen">
          <div className="splash-content">
            <div className="logo-animation">
              <img 
                src="/images/logo.png" 
                alt="Logo" 
                className="splash-logo"
              />
            </div>
            <div className="splash-loader">
              <div className="loader-bar"></div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Splash;