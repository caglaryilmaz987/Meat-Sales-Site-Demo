import heroImg from '../assets/images/hero.jpg';
import assortmentImg from '../assets/images/assortment.jpg';

export const PRODUCTS_DATA = [
  {
    id: 1,
    title: "Özel Kesim Dana Antrikot",
    category: "Dana Eti",
    pricePerKg: 780,
    rating: 4.9,
    reviewsCount: 128,
    badge: "🔥 Çok Satan",
    origin: "Balıkesir / Gönen Yerli Besi",
    image: heroImg,
    description: "İdeal yağ dokusu marbling derecesi yüksek, 28 gün dinlendirilmiş ekstra lezzetli antrikot dilimleri.",
    cookingTips: ["Tavada Yüksek Ateş", "Izgara", "Döküm Tava"],
    nutrition: { calories: "250 kcal", protein: "26g", fat: "16g" },
    weights: ["0.5 kg", "1 kg", "2 kg", "5 kg"]
  },
  {
    id: 2,
    title: "Dana Bonfile (Fillet Mignon)",
    category: "Dana Eti",
    pricePerKg: 940,
    rating: 5.0,
    reviewsCount: 94,
    badge: "👑 Premium",
    origin: "Trakya Çiftlikleri",
    image: assortmentImg,
    description: "Yağsız, pamuk gibi yumuşacık ve en değerli dana eti kesimi. Özel lokum kıvamında.",
    cookingTips: ["Döküm Tava", "Tereyağında Mühürleme"],
    nutrition: { calories: "210 kcal", protein: "28g", fat: "10g" },
    weights: ["0.5 kg", "1 kg", "2 kg"]
  },
  {
    id: 3,
    title: "Özel Harman Dana Kıyma (%15 Yağlı)",
    category: "Dana Eti",
    pricePerKg: 490,
    rating: 4.8,
    reviewsCount: 310,
    badge: "✨ Günlük Taze",
    origin: "Yerli Dana Döş & Kol",
    image: assortmentImg,
    description: "Köfte ve sulu yemekler için tam kıvamında, günlük çekilen taze dana döş kıyması.",
    cookingTips: ["Köfte", "Tava Yemekleri", "Börek & İçi"],
    nutrition: { calories: "230 kcal", protein: "24g", fat: "15g" },
    weights: ["0.5 kg", "1 kg", "2 kg", "5 kg"]
  },
  {
    id: 4,
    title: "Kuzu Pirzola (Kafes)",
    category: "Kuzu Eti",
    pricePerKg: 850,
    rating: 4.9,
    reviewsCount: 86,
    badge: "🥩 Özel Kesim",
    origin: "Balıkesir Kıvırcık Kuzu",
    image: assortmentImg,
    description: "Koku yapmayan süt kuzusu pirzola. Özel marinesi veya sade ızgaraya hazır.",
    cookingTips: ["Mangal / Izgara", "Fırın"],
    nutrition: { calories: "280 kcal", protein: "22g", fat: "21g" },
    weights: ["0.5 kg", "1 kg", "2 kg"]
  },
  {
    id: 5,
    title: "Kuzu İncik (Fırınlık)",
    category: "Kuzu Eti",
    pricePerKg: 690,
    rating: 4.8,
    reviewsCount: 62,
    badge: "🍲 Geleneksel",
    origin: "Bandırma Çiftliği",
    image: heroImg,
    description: "Ağır ateşte fırında lokum gibi pişen, kemikli ve lokum kıvamında kuzu incik.",
    cookingTips: ["Fırın Poşeti", "Ağır Ateş Tencere"],
    nutrition: { calories: "240 kcal", protein: "25g", fat: "15g" },
    weights: ["1 kg", "2 kg", "4 kg"]
  },
  {
    id: 6,
    title: "Kuzu Külbastı",
    category: "Kuzu Eti",
    pricePerKg: 760,
    rating: 4.7,
    reviewsCount: 45,
    badge: "🌟 Yumuşak",
    origin: "Balıkesir Kıvırcık",
    image: assortmentImg,
    description: "Kemiksiz kuzu budundan ince dilimlenmiş, marine edilmeye hazır özel külbastı.",
    cookingTips: ["Izgara", "Sac Tavan"],
    nutrition: { calories: "235 kcal", protein: "26g", fat: "14g" },
    weights: ["0.5 kg", "1 kg", "2 kg"]
  },
  {
    id: 7,
    title: "El Yapımı İnegöl Kasap Köfte",
    category: "Şarküteri & İşlenmiş",
    pricePerKg: 540,
    rating: 4.9,
    reviewsCount: 204,
    badge: "🌭 Katkısız",
    origin: "Han-Et Usta Reçetesi",
    image: assortmentImg,
    description: "%100 dana etinden, koruyucusuz ve katkısız geleneksel İnegöl tarifi kasap köfte.",
    cookingTips: ["Döküm Tava", "Mangal"],
    nutrition: { calories: "245 kcal", protein: "22g", fat: "17g" },
    weights: ["0.5 kg", "1 kg", "2 kg"]
  },
  {
    id: 8,
    title: "Kayseri Ev Tipi Kasap Sucuk",
    category: "Şarküteri & İşlenmiş",
    pricePerKg: 680,
    rating: 5.0,
    reviewsCount: 175,
    badge: "🌶️ Özel Baharatlı",
    origin: "%100 Dana Etinden Fermente",
    image: heroImg,
    description: "Doğal bağırsakta fermente edilmiş, geleneksel Taş Baskı Kayseri baharatlı kasap sucuğu.",
    cookingTips: ["Tava", "Izgara", "Yumurtalı"],
    nutrition: { calories: "320 kcal", protein: "20g", fat: "26g" },
    weights: ["0.5 kg", "1 kg", "2 kg"]
  },
  {
    id: 9,
    title: "Dry Aged T-Bone Steak (28 Gün)",
    category: "Özel Kesim Steak",
    pricePerKg: 1100,
    rating: 5.0,
    reviewsCount: 58,
    badge: "🏆 Chef's Special",
    origin: "Özel Olgunlaştırma Dolabı",
    image: heroImg,
    description: "Bir tarafı bonfile bir tarafı kontrfile olan, 28 gün kuru olgunlaştırılmış gurme steak.",
    cookingTips: ["Döküm Tava", "Tereyağı & Biberiye Mühürleme"],
    nutrition: { calories: "290 kcal", protein: "27g", fat: "19g" },
    weights: ["0.6 kg", "1.2 kg", "2.4 kg"]
  },
  {
    id: 10,
    title: "Tomahawk Steak (Kemikli Ribeye)",
    category: "Özel Kesim Steak",
    pricePerKg: 1250,
    rating: 4.9,
    reviewsCount: 39,
    badge: "👑 Prestij",
    origin: "Özel Besi Dana",
    image: assortmentImg,
    description: "Uzun kaburga kemiğiyle sunulan, muazzam marbling yağ dokusuna sahip kurgusal lezzet.",
    cookingTips: ["Fırın + Döküm Tava", "Mangal"],
    nutrition: { calories: "310 kcal", protein: "26g", fat: "22g" },
    weights: ["0.8 kg", "1.5 kg"]
  },
  {
    id: 11,
    title: "Kuzu Gerdan (Haşlamalık)",
    category: "Sakatat & Yan Ürünler",
    pricePerKg: 420,
    rating: 4.8,
    reviewsCount: 88,
    badge: "🥣 İlikli & Şifalı",
    origin: "Yerli Kuzu",
    image: assortmentImg,
    description: "Şifalı ilikli çorbalar ve ağır ateş haşlamaları için kolajen deposu kuzu gerdan.",
    cookingTips: ["Düdüklü Tencere", "Ağır Ateş Haşlama"],
    nutrition: { calories: "220 kcal", protein: "23g", fat: "14g" },
    weights: ["1 kg", "2 kg", "3 kg"]
  },
  {
    id: 12,
    title: "Organik İlikli Dana Kemik Suyu (750ml)",
    category: "Sakatat & Yan Ürünler",
    pricePerKg: 180,
    rating: 4.9,
    reviewsCount: 142,
    badge: "🌿 Organik",
    origin: "24 Saat Ağır Ateş Pişirim",
    image: heroImg,
    description: "24 saat sebzeler ve elma sirkesi ile kısık ateşte kaynatılmış kolajen zengini kemik suyu.",
    cookingTips: ["Doğrudan İçim", "Çorba & Pilav Katkısı"],
    nutrition: { calories: "45 kcal", protein: "9g", fat: "1g" },
    weights: ["750 ml Jar"]
  }
];

export const CERTIFICATES_DATA = [
  {
    id: 1,
    title: "%100 Helal Kesim Sertifikası",
    code: "HAL-TR-2026-881",
    issuer: "TSE & Dünya Helal Birliği",
    date: "2026 - 2028 Geçerli",
    description: "Tüm kesimlerimiz İslami usullere uygun olarak, veteriner kontrolünde ve usta kasaplarca gerçekleştirilir."
  },
  {
    id: 2,
    title: "ISO 22000 Gıda Güvenliği Yönetimi",
    code: "ISO-22000-FSMS",
    issuer: "TÜRKAK Akredite",
    date: "2026 - 2029 Geçerli",
    description: "Çiftlikten sofraya kadar olan tüm aşamalarda fiziksel, kimyasal ve biyolojik risk analizi standartları."
  },
  {
    id: 3,
    title: "ISO 9001 Kalite Yönetim Sistemi",
    code: "ISO-9001-QMS-44",
    issuer: "TÜRKAK Akredite",
    date: "2025 - 2028 Geçerli",
    description: "Müşteri memnuniyeti, ürün tazeliği ve tedarik zincirinde uluslararası kalite güvencesi."
  },
  {
    id: 4,
    title: "Soğuk Zincir & Hijyen Sanitasyon Belgesi",
    code: "HYG-2026-COOLD",
    issuer: "T.C. Tarım ve Orman Bakanlığı",
    date: "Yıllık Denetimli",
    description: "+2°C ile +4°C arasında değişmeyen soğuk zincir lojistik onay belgesi."
  }
];

export const MEAT_CUTS_GUIDE = {
  dana: [
    { name: "Antrikot", region: "Sırt Bölgesi", style: "Izgara / Tava", desc: "Yağ damarları dengeli, mühürlemeye en uygun yumuşak kesim." },
    { name: "Bonfile", region: "İç Bel Bölgesi", style: "Tava / Fırın", desc: "En az çalışan kas grubu olduğu için lokum gibi yumuşaktır, neredeyse hiç yağ içermez." },
    { name: "Kontrfile", region: "Bel Dış Bölgesi", style: "Biftek / Izgara", desc: "Dış kısmında lezzetli bir yağ tabakası barındırır, yoğun et lezzeti sunar." },
    { name: "Dana Döş", region: "Kaburga Altı", style: "Kıyma / Burger", desc: "İdeal yağ oranına (%15-20) sahip olduğu için en lezzetli kıyma ve burger köftesi döşten çıkar." },
    { name: "Dana Nuar / Tranç", region: "Arka Bacak", style: "Rosto / Haşlama", desc: "Yağsız ve sıkı dokuludur, dilimlenip soslu yemeklerde veya tostluk jambonlarda tercih edilir." }
  ],
  kuzu: [
    { name: "Kuzu Pirzola", region: "Sırt Kaburga", style: "Mangal / Izgara", desc: "Kemikli yapısıyla yüksek ateşte suyunu salmadan pişen en popüler kuzu eti." },
    { name: "Kuzu İncik", region: "Bacak Altı", style: "Fırın / Güveç", desc: "Ağır ateşte piştiğinde kemiğinden ayrılan kolajen deposu lezzet." },
    { name: "Kuzu Külbastı", region: "Bud Bölgesi", style: "Sac / Tava", desc: "Sinirsiz, ince dilimlenmiş hızlı pişen marineye uygun yapıda." },
    { name: "Kuzu Gerdan", region: "Boyun Bölgesi", style: "Haşlama / Çorba", desc: "Yüksek ilik ve yağ oranı ile lokanta usulü çorbaların başrolü." }
  ]
};
