# Fashion Runway

Bu proje, React, Vite, Three.js ve React Three Fiber kullanılarak hazırlanmış 3D endless runner türünde bir üniversite ödevidir. Oyuncu lüks bir moda podyumunda ilerler, pembe topuk bloklarını toplar ve engellerden kaçmaya çalışır.

## Proje Amacı

Amaç, React bileşen mimarisi ile Three.js tabanlı etkileşimli bir oyun sahnesi geliştirmektir. Projede kamera, ışıklar, WebGL Canvas, oyun döngüsü, çarpışma kontrolü, skor sistemi, zorluk artışı ve yeniden başlatma akışı eksiksiz olarak uygulanmıştır.

## Teknolojiler

- React
- Vite
- Three.js
- @react-three/fiber
- @react-three/drei

## Kurulum

```bash
npm install
npm run dev
```

Vite geliştirme sunucusu açıldıktan sonra terminalde görünen yerel adres üzerinden oyun oynanabilir.

## Kontroller

- Sol hareket: `A` veya `Sol Ok`
- Sağ hareket: `D` veya `Sağ Ok`

Oyuncu podyum sınırlarının dışına çıkamaz.

## Oynanış

- Pembe topuk bloklarını toplayınca skor artar ve topuk yüksekliği yükselir.
- Makas, testere ve kırmızı bariyer engellerine çarpınca topuk yüksekliği azalır.
- Topuk yüksekliği sıfıra düşerse oyun biter.
- Oyun süresi ilerledikçe hız kademeli olarak artar.
- En iyi skor tarayıcı `localStorage` alanında saklanır.

## Görsel ve Etkileşim Özellikleri

- Pembe ve mor neon ışıklar
- Parlak podyum zemini
- Dekoratif ışık direkleri
- Yüzen parıltılar ve parçacık efektleri
- Yumuşak sis
- Toplama animasyonu ve `+10` skor bildirimi
- Çarpma anında ekran sarsıntısı
- Modern glassmorphism arayüz

## Klasör Yapısı

```text
src/
  components/
    Atmosphere.jsx
    Collectible.jsx
    Effects.jsx
    GameUI.jsx
    Lights.jsx
    Obstacle.jsx
    Player.jsx
    Runway.jsx
  hooks/
    useKeyboard.js
  utils/
    collision.js
    spawn.js
  App.jsx
  main.jsx
  styles.css
```

## Notlar

Projede harici 3D model kullanılmamıştır. Oyuncu, koleksiyon nesneleri ve engeller basit Three.js geometrileri ile oluşturulmuştur.
