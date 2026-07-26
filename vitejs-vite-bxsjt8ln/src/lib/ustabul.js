// NOT: CITIES listesi kaldırıldı. Şehir/ilçe artık kullanıcıya manuel
// seçtirilmiyor; tarayıcı konum izniyle alınan latitude/longitude üzerinden
// (bkz. src/lib/geocode.js -> reverseGeocode) otomatik olarak tespit ediliyor.

export const DEFAULT_CATEGORIES = [
  { id: "cat-1", name: "Tesisatçı", description: "Su tesisatı, kaçak, lavabo, batarya" },
  { id: "cat-2", name: "Elektrikçi", description: "Arıza, priz, aydınlatma, sigorta" },
  { id: "cat-3", name: "Boyacı", description: "İç-dış boya, badana, dekorasyon" },
  { id: "cat-4", name: "Temizlik", description: "Ev/ofis temizliği, detaylı temizlik" },
  { id: "cat-5", name: "Taşıma", description: "Ev taşıma, eşya nakliyesi" },
  { id: "cat-6", name: "Bahçıvan", description: "Bahçe bakımı, budama, peyzaj" },
  { id: "cat-7", name: "Klima", description: "Montaj, bakım, gaz dolumu" },
  { id: "cat-8", name: "Marangoz", description: "Mobilya, dolap, kapı pencere" },
];
