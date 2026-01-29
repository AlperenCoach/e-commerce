# E-Commerce React Uygulaması

Modern bir React e-ticaret uygulaması. Vite, React Router ve modern React özellikleri kullanılarak geliştirilmiştir.

## Özellikler

- 🚀 Vite ile hızlı geliştirme ortamı
- ⚛️ React 18 ile modern React özellikleri
- 🧭 React Router ile sayfa yönlendirme
- 📱 Responsive tasarım
- 🎨 Modern CSS ile stilizasyon

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

3. Tarayıcınızda `http://localhost:3000` adresine gidin.

## Proje Yapısı

```
src/
├── components/          # Yeniden kullanılabilir bileşenler
│   └── Layout/         # Layout bileşeni
├── pages/              # Sayfa bileşenleri
│   ├── Home/           # Ana sayfa
│   ├── Products/       # Ürünler sayfası
│   ├── ProductDetail/  # Ürün detay sayfası
│   └── Cart/           # Sepet sayfası
├── App.jsx             # Ana uygulama bileşeni
├── App.css             # Uygulama stilleri
├── main.jsx            # Giriş noktası
└── index.css           # Global stiller
```

## Kullanılan Teknolojiler

- **React** - UI kütüphanesi
- **React Router DOM** - Sayfa yönlendirme
- **Vite** - Build tool ve dev server
- **ESLint** - Kod kalitesi kontrolü

## Scripts

- `npm run dev` - Geliştirme sunucusunu başlatır
- `npm run build` - Production build oluşturur
- `npm run preview` - Production build'i önizler
- `npm run lint` - ESLint ile kod kontrolü yapar

## Geliştirme Notları

- Bu proje e-ticaret uygulaması için temel bir yapı sağlar
- API entegrasyonu ve state management (Context API veya Redux) eklenebilir
- Ürün verileri şu anda mock data olarak kullanılmaktadır
