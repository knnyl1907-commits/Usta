// Ustalar (Hizmet Verenler)
export const providers = [
  {
    id: "p1",
    name: "Usta Mehmet",
    category: "Tesisat",
    rating: 4.8,
    jobsCompleted: 124,
    avatar: "https://i.pravatar.cc/150?u=mehmet",
    description: "20 yıllık tecrübeyle su tesisatı ve kaçak tespiti.",
    pricePerHour: 450
  },
  {
    id: "p2",
    name: "Elektrikçi Ali",
    category: "Elektrik",
    rating: 4.9,
    jobsCompleted: 89,
    avatar: "https://i.pravatar.cc/150?u=ali",
    description: "Priz değişimi, avize montajı ve pano arızaları.",
    pricePerHour: 400
  },
  {
    id: "p3",
    name: "Marangoz Hasan",
    category: "Mobilya",
    rating: 4.5,
    jobsCompleted: 56,
    avatar: "https://i.pravatar.cc/150?u=hasan",
    description: "Özel ölçü dolap yapımı ve mobilya montajı.",
    pricePerHour: 550
  },
  {
    id: "p4",
    name: "Kemal Usta",
    category: "Oto Tamir",
    rating: 4.7,
    jobsCompleted: 210,
    avatar: "https://i.pravatar.cc/150?u=kemal",
    description: "Özellikle Opel Corsa D serisi şanzıman ve motor yağı bakımlarında uzman.",
    pricePerHour: 600
  },
  {
    id: "p5",
    name: "Caner Mühendislik",
    category: "Tasarım & Prototip",
    rating: 5.0,
    jobsCompleted: 42,
    avatar: "https://i.pravatar.cc/150?u=caner",
    description: "Fusion 360 ve SolidWorks ile endüstriyel parça tasarımı, Creality K1C ile hızlı prototipleme.",
    pricePerHour: 750
  },
  {
    id: "p6",
    name: "Demir CNC & Kalıp",
    category: "Talaşlı İmalat",
    rating: 4.8,
    jobsCompleted: 315,
    avatar: "https://i.pravatar.cc/150?u=demir",
    description: "Geleneksel ve CNC işleme, kalıp tasarımı ve özel üretim parça programlama.",
    pricePerHour: 900
  },
  {
    id: "p7",
    name: "Studio Yankı",
    category: "Müzik & Ses",
    rating: 4.9,
    jobsCompleted: 78,
    avatar: "https://i.pravatar.cc/150?u=yanki",
    description: "Cubase ve Ableton Live ile vokal zinciri kurulumu, rap ve drill parçalar için mix & mastering.",
    pricePerHour: 500
  },
  {
    id: "p8",
    name: "Boya Ustası Serkan",
    category: "Boya & Badana",
    rating: 4.6,
    jobsCompleted: 145,
    avatar: "https://i.pravatar.cc/150?u=serkan",
    description: "Temiz işçilik, alçıpan tamiri ve iç cephe boyama hizmetleri.",
    pricePerHour: 350
  },
  {
    id: "p9",
    name: "Titiz Temizlik",
    category: "Temizlik",
    rating: 4.7,
    jobsCompleted: 430,
    avatar: "https://i.pravatar.cc/150?u=titiz",
    description: "İnşaat sonrası temizlik, ofis ve ev detaylı temizlik hizmetleri.",
    pricePerHour: 300
  },
  {
    id: "p10",
    name: "Hızlı Nakliye",
    category: "Nakliye",
    rating: 4.4,
    jobsCompleted: 890,
    avatar: "https://i.pravatar.cc/150?u=nakliye",
    description: "Şehir içi ve şehirler arası sigortalı, asansörlü eşya taşıma.",
    pricePerHour: 1200
  }
];

// Hizmet Arayanlar (Müşteriler)
export const seekers = [
  {
    id: "s1",
    name: "Demo Arayan",
    location: "Kadıköy, İstanbul",
    activeRequests: 2,
    avatar: "https://i.pravatar.cc/150?u=demo",
    lookingFor: "Acil su tesisatçısı"
  },
  {
    id: "s2",
    name: "Ayşe Yılmaz",
    location: "Beşiktaş, İstanbul",
    activeRequests: 0,
    avatar: "https://i.pravatar.cc/150?u=ayse",
    lookingFor: "Evi boyatmak için usta arayışı"
  },
  {
    id: "s3",
    name: "Arif Mert Kılıç",
    location: "Üsküdar, İstanbul",
    activeRequests: 1,
    avatar: "https://i.pravatar.cc/150?u=arif",
    lookingFor: "Üniversite projesi için teknik çizim desteği"
  },
  {
    id: "s4",
    name: "Burak Taş",
    location: "Şişli, İstanbul",
    activeRequests: 3,
    avatar: "https://i.pravatar.cc/150?u=burak",
    lookingFor: "2007 model aracım için periyodik bakım"
  },
  {
    id: "s5",
    name: "Zeynep Kaya",
    location: "Maltepe, İstanbul",
    activeRequests: 1,
    avatar: "https://i.pravatar.cc/150?u=zeynep",
    lookingFor: "Yeni taşındığım eve avize montajı"
  },
  {
    id: "s6",
    name: "Oğuzhan Tekin",
    location: "Bostancı, İstanbul",
    activeRequests: 1,
    avatar: "https://i.pravatar.cc/150?u=oguzhan",
    lookingFor: "Kaydettiğim şarkıya mix & mastering yapacak biri"
  },
  {
    id: "s7",
    name: "Elif Demirci",
    location: "Ataşehir, İstanbul",
    activeRequests: 0,
    avatar: "https://i.pravatar.cc/150?u=elif",
    lookingFor: "Özel ölçü mutfak dolabı"
  },
  {
    id: "s8",
    name: "Gökhan Aydın",
    location: "Kartal, İstanbul",
    activeRequests: 2,
    avatar: "https://i.pravatar.cc/150?u=gokhan",
    lookingFor: "Bozulan çamaşır makinesi tamiri"
  },
  {
    id: "s9",
    name: "Ceren Gül",
    location: "Beylikdüzü, İstanbul",
    activeRequests: 1,
    avatar: "https://i.pravatar.cc/150?u=ceren",
    lookingFor: "Haftalık detaylı ev temizliği"
  },
  {
    id: "s10",
    name: "Emre Yıldız",
    location: "Pendik, İstanbul",
    activeRequests: 1,
    avatar: "https://i.pravatar.cc/150?u=emre",
    lookingFor: "3 boyutlu yazıcıda bastırmak üzere parça tasarımı"
  }
];
