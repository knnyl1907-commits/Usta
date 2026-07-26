import { DEFAULT_CATEGORIES } from "@/lib/ustabul";

const KEYS = {
  users: "ustabul_users",
  contacts: "ustabul_contacts",
  categories: "ustabul_categories",
  session: "ustabul_session",
  seeded: "ustabul_seeded",
};

// Demo verilere yeni alanlar (hourly_rate, skills, portfolio) eklendiği için
// sürüm bump edildi. Eski "1" değerine sahip kurulumlar otomatik yeniden
// seed edilir. NOT: Bu, tarayıcıda daha önce oluşturulmuş demo-dışı
// kullanıcı/talep verilerini de sıfırlar (mock/localStorage tabanlı demo
// ortamı olduğu için kabul edilebilir).
const SEED_VERSION = "2";

function read(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function seedDemoData() {
  if (localStorage.getItem(KEYS.seeded) === SEED_VERSION) return;

  write(KEYS.categories, DEFAULT_CATEGORIES);

  const demoUsers = [
    {
      id: "user-demo-seeker",
      full_name: "Demo Kullanıcı",
      email: "demo@demo.com",
      password: "demo123",
      role: "seeker",
      city: "Ankara",
      district: "Çankaya",
      latitude: 39.925,
      longitude: 32.8369,
      avatar_url: "",
      bio: "",
    },
    {
      id: "user-demo-1",
      full_name: "Mehmet Yılmaz",
      email: "mehmet@demo.com",
      password: "demo123",
      role: "provider",
      city: "Ankara",
      district: "Çankaya",
      category_id: "cat-1",
      bio: "15 yıllık tesisat deneyimi. Acil müdahale.",
      latitude: 39.9208,
      longitude: 32.8541,
      avatar_url: "",
      hourly_rate: 400,
      skills: ["Kaçak tespiti", "Kombi bakımı", "Acil müdahale"],
      portfolio: [],
    },
    {
      id: "user-demo-2",
      full_name: "Ali Demir",
      email: "ali@demo.com",
      password: "demo123",
      role: "provider",
      city: "Ankara",
      district: "Keçiören",
      category_id: "cat-2",
      bio: "Elektrik tesisatı ve arıza giderme.",
      latitude: 39.97,
      longitude: 32.86,
      avatar_url: "",
      hourly_rate: 350,
      skills: ["Pano bakımı", "Aydınlatma", "Arıza tespiti"],
      portfolio: [],
    },
    {
      id: "user-demo-3",
      full_name: "Ayşe Kaya",
      email: "ayse@demo.com",
      password: "demo123",
      role: "provider",
      city: "Ankara",
      district: "Yenimahalle",
      category_id: "cat-4",
      bio: "Profesyonel ev ve ofis temizliği.",
      latitude: 39.95,
      longitude: 32.81,
      avatar_url: "",
      hourly_rate: 250,
      skills: ["Derin temizlik", "Ofis temizliği"],
      portfolio: [],
    },
    {
      id: "user-demo-4",
      full_name: "Hasan Öztürk",
      email: "hasan@demo.com",
      password: "demo123",
      role: "provider",
      city: "Ankara",
      district: "Etimesgut",
      category_id: "cat-3",
      bio: "İç ve dış cephe boya işleri.",
      latitude: 39.94,
      longitude: 32.68,
      avatar_url: "",
      hourly_rate: 300,
      skills: ["Cephe boyası", "Dekoratif boya"],
      portfolio: [],
    },
  ];

  write(KEYS.users, demoUsers);
  write(KEYS.contacts, []);
  localStorage.setItem(KEYS.seeded, SEED_VERSION);
}

export function initStore() {
  seedDemoData();
  if (!read(KEYS.categories).length) {
    write(KEYS.categories, DEFAULT_CATEGORIES);
  }
}

export function getSessionUserId() {
  return localStorage.getItem(KEYS.session);
}

export function setSessionUserId(id) {
  if (id) localStorage.setItem(KEYS.session, id);
  else localStorage.removeItem(KEYS.session);
}

export function getUserById(id) {
  return read(KEYS.users).find((u) => u.id === id) || null;
}

export function getUserByEmail(email) {
  return read(KEYS.users).find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export function createUser(data) {
  const users = read(KEYS.users);
  const user = {
    id: uid("user"),
    avatar_url: "",
    bio: "",
    hourly_rate: null,
    skills: [],
    portfolio: [],
    ...data,
  };
  users.push(user);
  write(KEYS.users, users);
  return user;
}

export function updateUser(id, patch) {
  const users = read(KEYS.users);
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) throw new Error("Kullanıcı bulunamadı");
  users[idx] = { ...users[idx], ...patch };
  write(KEYS.users, users);
  return users[idx];
}

export function listCategories() {
  return read(KEYS.categories, DEFAULT_CATEGORIES);
}

export function filterUsers(query) {
  let users = read(KEYS.users);
  if (query.role) users = users.filter((u) => u.role === query.role);
  if (query.category_id) users = users.filter((u) => u.category_id === query.category_id);
  return users.map(({ password, ...safe }) => safe);
}

export function listContacts(filter = {}) {
  let contacts = read(KEYS.contacts);
  if (filter.provider_id) contacts = contacts.filter((c) => c.provider_id === filter.provider_id);
  if (filter.seeker_id) contacts = contacts.filter((c) => c.seeker_id === filter.seeker_id);
  if (filter.category_id) contacts = contacts.filter((c) => c.category_id === filter.category_id);
  return contacts;
}

export function createContact(data) {
  const contacts = read(KEYS.contacts);
  const contact = { id: uid("contact"), created_at: new Date().toISOString(), ...data };
  contacts.unshift(contact);
  write(KEYS.contacts, contacts);
  return contact;
}

export function updateContact(id, patch) {
  const contacts = read(KEYS.contacts);
  const idx = contacts.findIndex((c) => c.id === id);
  if (idx === -1) throw new Error("Talep bulunamadı");
  contacts[idx] = { ...contacts[idx], ...patch };
  write(KEYS.contacts, contacts);
  return contacts[idx];
}

const KEYWORD_MAP = {
  su: "cat-1", lavabo: "cat-1", tesisat: "cat-1", kaçak: "cat-1", musluk: "cat-1",
  elektrik: "cat-2", priz: "cat-2", sigorta: "cat-2", ampul: "cat-2",
  boya: "cat-3", badana: "cat-3", duvar: "cat-3",
  temizlik: "cat-4", temizle: "cat-4",
  taşıma: "cat-5", taşın: "cat-5", nakliye: "cat-5",
  bahçe: "cat-6", budama: "cat-6",
  klima: "cat-7", soğutma: "cat-7",
  marangoz: "cat-8", dolap: "cat-8", mobilya: "cat-8",
};

export function matchCategoryByText(text, categories) {
  const lower = text.toLowerCase();
  for (const [keyword, catId] of Object.entries(KEYWORD_MAP)) {
    if (lower.includes(keyword)) {
      const cat = categories.find((c) => c.id === catId);
      if (cat) return cat.name;
    }
  }
  for (const cat of categories) {
    if (lower.includes(cat.name.toLowerCase())) return cat.name;
  }
  return categories[0]?.name || "";
}
