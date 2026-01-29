import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../../api/auth';
import './Register.css';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    privacyPolicyAccepted: false
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Lütfen tüm alanları doldurun');
      return;
    }

    if (!formData.privacyPolicyAccepted) {
      setError('Gizlilik politikasını kabul etmelisiniz');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Şifreler eşleşmiyor');
      return;
    }

    if (formData.password.length < 6) {
      setError('Şifre en az 6 karakter olmalıdır');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Backend expects: { fullName, email, password }
      const userData = {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password
      };
      
      const response = await authAPI.register(userData);
      
      setSuccess(response.message || 'Kayıt başarılı! Giriş yapabilirsiniz.');
      
      // Clear form
      setFormData({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        privacyPolicyAccepted: false
      });
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      const errorMessage = err.response?.data 
        || err.response?.data?.message 
        || err.message
        || 'Kayıt başarısız. Lütfen tekrar deneyin.';
      setError(typeof errorMessage === 'string' ? errorMessage : 'Kayıt başarısız. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Kayıt Ol</h1>
        <p className="auth-subtitle">Yeni bir hesap oluşturun</p>
        
        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="fullName">Ad Soyad</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Adınız Soyadınız"
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">E-posta</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ornek@email.com"
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Şifre</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Şifre Tekrar</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              className="form-input"
            />
          </div>
          
          <div className="form-checkbox">
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                name="privacyPolicyAccepted"
                checked={formData.privacyPolicyAccepted}
                onChange={(e) => setFormData({ ...formData, privacyPolicyAccepted: e.target.checked })}
                required 
              />
              <span>Kullanım şartlarını ve gizlilik politikasını kabul ediyorum</span>
            </label>
          </div>
          
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Kaydediliyor...' : 'Kayıt Ol'}
          </button>
        </form>
        
        <div className="auth-divider">
          <span>veya</span>
        </div>
        
        <div className="auth-footer">
          <p>Zaten hesabınız var mı? <Link to="/login" className="auth-link">Giriş Yap</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;
