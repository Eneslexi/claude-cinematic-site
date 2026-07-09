import { Hand, Sparkles, Wind, Droplets, Flower2, Leaf } from "lucide-react";

export const NAV_LINKS = [
  { label: "Hizmetler", href: "#services" },
  { label: "Hakkımızda", href: "#about" },
  { label: "Galeri", href: "#gallery" },
  { label: "Fiyatlar", href: "#pricing" },
  { label: "İletişim", href: "#contact" },
];

export const SERVICES = [
  {
    icon: Hand,
    title: "Aromaterapi Masajı",
    desc: "Uçucu yağlar ve uzman dokunuşuyla kaslarınızı ve zihninizi tamamen gevşetin.",
    tag: "60 / 90 dk",
  },
  {
    icon: Sparkles,
    title: "Işıltı Cilt Bakımı",
    desc: "Cildinizi derinlemesine temizleyen, nemlendiren ve canlandıran kişiye özel ritüel.",
    tag: "50 dk",
  },
  {
    icon: Wind,
    title: "Finlandiya Saunası",
    desc: "Yüksek ısıda arınma; dolaşımı hızlandıran, toksinlerden arındıran klasik deneyim.",
    tag: "Sınırsız",
  },
  {
    icon: Droplets,
    title: "Hidroterapi & Havuz",
    desc: "Su jetleri ve ısıtmalı havuzla eklem ağrılarını hafifletip bedeni yeniden dengeleyin.",
    tag: "45 dk",
  },
  {
    icon: Flower2,
    title: "Sıcak Taş Terapisi",
    desc: "Volkanik bazalt taşlarının sıcaklığıyla derin kas gevşemesi ve enerji dengesi.",
    tag: "75 dk",
  },
  {
    icon: Leaf,
    title: "Detoks Vücut Peelingi",
    desc: "Doğal minerallerle ölü hücrelerden arınıp pürüzsüz, ışıldayan bir cilde kavuşun.",
    tag: "40 dk",
  },
];

export const STATS = [
  { value: "15+", label: "Yıllık deneyim" },
  { value: "12K", label: "Mutlu misafir" },
  { value: "30+", label: "Uzman terapist" },
  { value: "4.9", label: "Misafir puanı" },
];

export const GALLERY = [
  { tone: "blush", label: "Dinlenme Salonu" },
  { tone: "lavender", label: "Masaj Odaları" },
  { tone: "sage", label: "Islak Alan & Sauna" },
  { tone: "gold", label: "Ritüel Banyosu" },
  { tone: "lavender", label: "Cilt Bakım Süiti" },
  { tone: "blush", label: "Çay & Dinlenme" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Şehrin gürültüsünden bir anda başka bir dünyaya geçtim. Aromaterapi masajından sonra haftalardır ilk kez bu kadar dinlendim.",
    name: "Elif Kaya",
    role: "Misafir · İstanbul",
  },
  {
    quote:
      "Detaylara verilen özen inanılmaz. Karşılamadan çıkışa kadar her an özenle düşünülmüş. Artık her ay buradayım.",
    name: "Deniz Aydın",
    role: "Üye · 2 yıldır",
  },
  {
    quote:
      "Cilt bakımı sonrası cildim gerçekten ışıldıyordu. Terapistler işinin uzmanı, ortam ise tarifsiz huzurlu.",
    name: "Selin Yıldız",
    role: "Misafir · Ankara",
  },
];

export const PRICING = [
  {
    name: "Dinginlik",
    price: "1.450",
    period: "seans",
    desc: "İlk kez gelenler için ideal bir başlangıç.",
    features: ["60 dk aromaterapi masajı", "Sauna & buhar erişimi", "Bitki çayı ikramı", "Dinlenme salonu"],
    featured: false,
  },
  {
    name: "Yenilenme",
    price: "2.900",
    period: "gün",
    desc: "En çok tercih edilen tam gün deneyimi.",
    features: [
      "90 dk sıcak taş terapisi",
      "Işıltı cilt bakımı",
      "Detoks vücut peelingi",
      "Havuz & hidroterapi",
      "Öğle menüsü dahil",
    ],
    featured: true,
  },
  {
    name: "Ritüel Üyeliği",
    price: "7.500",
    period: "ay",
    desc: "Düzenli kaçamaklar arayan misafirler için.",
    features: ["Ayda 4 seans (istediğiniz)", "%20 tüm ek hizmetlerde", "Öncelikli rezervasyon", "Misafir davet hakkı"],
    featured: false,
  },
];
