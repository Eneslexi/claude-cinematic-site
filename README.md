<div align="center">

# 🌌 AURORA° — Sinematik Web Deneyimi

### Tek bir prompt fikriyle, **kod yazmadan**, Claude Code ile üretilmiş sinematik scroll sitesi.

WebGL shader · dönen 3D dünya · buharlaşan yazı · scroll'a bağlı sinematik geçişler

**Bunu ben yaptım — sen de yapabilirsin.** Aşağıda hangi araçları kurduğumu, Claude Code'a
hangi prompt'ları verdiğimi ve hangi kodları kullandığımı adım adım anlattım.

</div>

---

## 🎬 Bu ne?

Kaydırdıkça arka planda plazma dalgaları süzülen, sonra noktalardan bir dünyaya dönüşen,
ardından proje kartlarının derinlikten uçarak geldiği **tek akışlı sinematik bir web sitesi.**
Hepsi tarayıcıda gerçek zamanlı çalışıyor (Three.js + WebGL + Framer Motion).

> **Not:** Ben "yazılımcı" değilim. Bu sitenin tamamını **Claude Code**'a doğal dilde ne
> istediğimi anlatarak yaptırdım. Aşağıdaki rehber, aynısını yapman için gerekenlerin hepsi.

---

## ⚡ Çalıştırma (30 saniye)

```bash
git clone <bu-repo-linki>
cd claude-site-demo
npm install
npm run dev
```

Tarayıcıda: **http://localhost:5173**

---

## 🧰 Kullanılan araçlar (hepsi ücretsiz)

| Araç | Ne işe yarar |
|------|--------------|
| **[Claude Code](https://docs.anthropic.com/en/docs/claude-code)** | Anthropic'in terminal AI ajanı — asıl "geliştirici" bu |
| **[Vite](https://vitejs.dev) + React + [Tailwind](https://tailwindcss.com)** | Proje iskeleti (shadcn yapısı) |
| **[Framer Motion](https://motion.dev)** | Tüm scroll animasyonları ve geçişler |
| **[Three.js](https://threejs.org) + postprocessing** | 3D dünya + metalik obje + bloom |
| **[Lenis](https://lenis.darkroom.engineering)** | Ağır & akıcı "momentum" scroll |
| **UI UX Pro Max skill** | Claude Code'a profesyonel tasarım aklı katan ücretsiz skill |
| **[21st.dev](https://21st.dev)** | Hazır efekt bileşenleri (buharlaşan yazı, shader arka plan) |

---

## 🪄 Sıfırdan nasıl yapılır — adım adım

Her adımda **Claude Code'a vereceğin prompt** ve **kurulacak paket** yazıyor.
Sadece terminalde `claude` yazıp sohbet ederek ilerliyorsun.

### 0) Kurulum

```bash
# Node.js kurulu olmalı (nodejs.org)
npm install -g @anthropic-ai/claude-code   # Claude Code
```

UI UX Pro Max skill'i kur (Claude Code'a tasarım standartlarını öğretir):
```bash
npm i -g ui-ux-pro-max-cli
uipro init --ai claude --global
```

### 1) Proje iskeleti

> **Prompt:**
> *"Vite + React + Tailwind + shadcn yapısında yeni bir proje kur. `@/` alias, `cn` util
> ve bir Button bileşeni olsun. Koyu tema."*

### 2) Hero — WebGL shader + buharlaşan yazı  *(21st.dev)*

21st.dev'den iki bileşeni kopyala:
- **Vapour Text Effect** (yazının partiküllere ayrılıp buharlaştığı efekt)
- **Shader Background** (mor plazma/grid arka plan)

> **Prompt:**
> *"Şu iki bileşeni `src/components/ui/` altına ekle (TypeScript'i JSX'e çevir): [kodları
> yapıştır]. Sonra bir hero bölümü yap: arkada shader plazma, üstünde buharlaşan büyük
> başlık cycle etsin (YARATICI / SİNEMATİK / ETKİLEYİCİ)."*

Bu repodaki karşılıkları: `src/components/ui/vapour-text-effect.jsx`, `src/components/ShaderBackground.jsx`

### 3) Dönen noktalı dünya  *(Three.js)*

> **Prompt:**
> *"Three.js ile dönen NOKTALI bir dünya yap: enlem/boylam ızgarasında binlerce parlayan
> nokta, neon cyan→mor gradient, additive blending + bloom, içinde koyu bir occluder küre
> olsun ki arka yüz gizlensin, 23° eksen eğik. Performans için sadece ekrandayken render
> etsin (IntersectionObserver)."*

Karşılığı: `src/components/Globe.jsx`

### 4) Uçan proje kartları (flythrough)

> **Prompt:**
> *"Pinned bir 3D sahne yap: scroll ettikçe proje kartları derinlikten (küçük) öne (büyük)
> uçarak gelip geçsin — scale + opacity + hafif rotate ile. Arkada dev sabit bir başlık dursun.
> Framer Motion `useScroll`/`useTransform` kullan."*

Karşılığı: `Cinematic.jsx` içindeki `Showcase` / `FlyCard`.

### 5) Sabit arka plan + akan içerik (asıl sinematik his)

> **Prompt:**
> *"Bölüm bölüm 'aşağı inen sayfa' hissi olmasın. Görseli (shader/dünya) `fixed` yap, ekranı
> sabit doldursun; scroll ettikçe opaklıkla shader'dan dünyaya YERİNDE dönüşsün. Yazılar
> üstünde normal aksın. Shader dalgaları ve dünya dönüşü scroll'a bağlı ve YAVAŞ olsun."*

### 6) Ağır & akıcı scroll

```bash
npm i lenis
```
> **Prompt:**
> *"Lenis ekle: duration 1.6, wheelMultiplier 0.85 — ağır, tereyağı gibi momentum scroll."*

---

## 🧩 Öne çıkan dosyalar

```
src/
├─ cinematic/Cinematic.jsx      # Ana sayfa: tüm bölümler + sabit arka plan sahnesi
├─ components/
│  ├─ ShaderBackground.jsx      # WebGL plazma (21st.dev, scroll-sürülü)
│  ├─ Globe.jsx                 # Three.js dönen noktalı dünya
│  └─ ui/vapour-text-effect.jsx # Buharlaşan yazı (21st.dev)
└─ index.css                    # Tema tokenları + Lenis stilleri
```

---

## ⚠️ Yaşadığım en büyük tuzak (senin de başına gelir)

**Framer Motion v12 + React 19:** scroll `useTransform`'un **giriş aralığı `[0,1]` içinde
kalmalı**. `[-0.14, ...]` gibi negatif bir giriş verdiğimde tüm sayfa siyaha döndü:
`Offsets must be monotonically non-decreasing`. Çözüm: girişleri hep `0..1` tut.

---

## 🙌 Bunu sen de istiyorsan

Bu siteyi tek başına, kod bilmeden Claude Code ile yaptım.
Kendi sinematik siteni istersen ya da nasıl yapıldığını daha detaylı görmek istersen —
**Instagram'da yoruma `WEBSITE` yaz.** 🚀

<div align="center">

**Made with Claude Code × Three.js × Framer Motion — 2026**

</div>
