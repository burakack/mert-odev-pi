# Pi Sayısı Arama Motoru 🥧

Modern, interaktif ve görsel olarak şık bir Pi sayısı arama motorudur. Sonsuz basamaklı Pi sayısında kendi doğum tarihinizi veya başka bir sayı dizilimini arayabilirsiniz!

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🚀 Özellikler

- **Asenkron Veri Yükleme**: 1 milyon basamak Pi sayısını dinamik olarak yükle
- **Hızlı Arama**: İndeksOf metoduyla hızlı arama işlemi
- **Şık Görselleştirme**: Bulunan sayıyı 30+30 basamak bağlamında neon efektiyle göster
- **Dark Mode**: Matrix tarzı koyu tema
- **Glassmorphism**: Buzlu cam efekti (frosted glass)
- **Animasyonlar**: Framer Motion ile smooth animasyonlar
- **Responsive**: Mobil cihazlarda da çalışır

## 🛠 Teknolojiler

- **React 18** - UI Framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animasyonlar
- **Lucide React** - İkonlar

## 📦 Kurulum

### Adım 1: Bağımlılıkları Yükle

```bash
npm install
```

### Adım 2: Geliştirme Sunucusunu Başlat

```bash
npm run dev
```

Uygulama açılacak: `http://localhost:5173`

### Adım 3: Üretim Yapısı

```bash
npm run build
```

Optimized dosyalar `dist/` klasöründe oluşturulur.

## 📁 Proje Yapısı

```
mert-odev-pi/
├── src/
│   ├── components/
│   │   ├── SearchCard.jsx       # Arama input kartı
│   │   ├── ResultsDisplay.jsx   # Sonuç gösterimi
│   │   └── LoadingScreen.jsx    # Yükleme ekranı
│   ├── api/
│   │   └── piService.js         # Pi sayıları API servisi
│   ├── App.jsx                  # Ana bileşen
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global stiller
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── package.json                # Bağımlılıklar
```

## 🎯 Kullanım

1. Uygulama açıldığında Pi sayıları yüklenir (loading animasyonu gösterilir)
2. "Aranacak Rakam Dizilimi" input alanına rakamlar girin
   - Örn: `14032010` (doğum tarihi)
   - Örn: `31415926` (Pi'nin başında)
3. "Pi'de Ara" butonuna basın
4. Sonuç ekranda gösterilir:
   - Bulunan konum (basamak numarası)
   - 30+30 basamak bağlamında vurgulanan dizi
5. Yeni arama için "Yeni Arama Yap" butonuna basın

## 🔍 Veri Kaynağı

Pi sayıları `https://api.pi.delivery/v1/pi` API'sinden dinamik olarak yüklenir.

### Alternatif Kaynaklar:
- **pi.delivery API** - Recommended, hızlı ve güvenilir
- **GitHub Raw** - Fallback olarak 1 milyon basamak dosyası
- **Hardcoded Fallback** - En azından 10,000 basamak lokal

## 🎨 Tema Özelleştirmesi

### Renkler (tailwind.config.js):
```javascript
colors: {
  neon: {
    green: '#39FF14',   // Neon yeşil
    pink: '#FF10F0',    // Neon pembe
  }
}
```

### Arka Plan:
```css
background: linear-gradient(to bottom, #0f1622, #1a1f35);
```

## ⚡ Performans Tüyoları

1. **Büyük Veri**: 1 milyon rakam (~1MB) yüklendi
2. **Arama**: `indexOf()` metoduyla O(n) kompleksitesi
3. **Animasyonlar**: GPU-accelerated Framer Motion

## 🐛 Sorun Giderme

### Veri yüklenmiyorsa
- Konsolu kontrol et (F12)
- İnternet bağlantısını kontrol et
- Fallback veri otomatik yüklenir

### CSS stilleri uygulanmıyorsa
```bash
npm install
npm run dev
```

Vite'i yeniden başlat.

## 📚 API Ayrıntıları

### fetchPiDigits(numberOfDigits, onProgress)
```javascript
import { fetchPiDigits } from './api/piService'

const piDigits = await fetchPiDigits(100000, (progress) => {
  console.log(`Loaded: ${progress}%`)
})
```

### getPiContext(piDigits, index, contextLength)
```javascript
import { getPiContext } from './api/piService'

const context = getPiContext(piDigits, 42, 30)
// "...önceki30rakam[ARANANDI]sonraki30rakam..."
```

## 🎓 Eğitim Amaçlı

Bu proje lise seviyesi bir okul başarı projesinden türetilmiştir. Şunları öğretir:

- Modern React patternleri
- API entegrasyonu ve asenkron veri yükleme
- Tailwind CSS ile professional tasarım
- Framer Motion ile animasyonlar
- Performanslı JavaScript (indexOf vb.)

## 📝 Lisans

MIT License

## 🤝 Katkı

Pull request'ler hoş karşılanır!

---

**Pi Günü Kutlu Olsun! 🥧 14 Mart**
