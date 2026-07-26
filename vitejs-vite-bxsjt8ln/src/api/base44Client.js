import {
  initStore,
  getSessionUserId,
  setSessionUserId,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  listCategories,
  filterUsers,
  listContacts,
  createContact,
  updateContact,
  matchCategoryByText,
} from "./mockStore";

// 1. DEĞİŞİKLİK: Kendi sahte verilerimizi içeri alıyoruz
import { providers, seekers } from "@/lib/mockData";

initStore();

function publicUser(user) {
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
}

export const base44 = {
  auth: {
    async login({ email, password }) {
      await delay(300);
      const user = getUserByEmail(email);
      if (!user || user.password !== password) {
        throw new Error("Geçersiz giriş");
      }
      setSessionUserId(user.id);
      return publicUser(user);
    },

    async register(data) {
      await delay(400);
      if (getUserByEmail(data.email)) {
        throw new Error("Bu e-posta zaten kayıtlı");
      }
      const user = createUser(data);
      setSessionUserId(user.id);
      return publicUser(user);
    },

    async logout() {
      setSessionUserId(null);
    },

    async me() {
      await delay(100);
      const id = getSessionUserId();
      return publicUser(getUserById(id));
    },
  },

  entities: {
    Category: {
      async list() {
        await delay(150);
        return listCategories();
      },
    },

    User: {
      async filter(query) {
        await delay(200);
        // 2. DEĞİŞİKLİK: Eğer sistem Usta veya Müşteri listesi isterse mockData'yı gönder
        if (query?.role === 'provider') return providers;
        if (query?.role === 'seeker') return seekers;
        
        return filterUsers(query);
      },

      async update(id, patch) {
        await delay(200);
        return publicUser(updateUser(id, patch));
      },
    },

    Contact: {
      async filter(query) {
        await delay(200);
        
        // 3. DEĞİŞİKLİK: "Talepler" sayfasının dönmesini durdurmak için sahte talepler üretiyoruz
        // Seekers (Hizmet arayanlar) listemizdeki "lookingFor" (ne arıyor) alanını kullanıyoruz
        const mockRequests = seekers
          .filter(seeker => seeker.lookingFor) // Sadece arayışı olanları listele
          .map((seeker, index) => ({
            id: `talep-${index}`,
            user_id: seeker.id,
            provider_id: getSessionUserId() || "p1",
            status: "pending",
            message: seeker.lookingFor, // Arayan kişinin notu/talebi
            created_at: new Date().toISOString(),
            // Sayfada gösterebilmek için müşteri bilgileri
            sender_name: seeker.name,
            sender_avatar: seeker.avatar,
            location: seeker.location
          }));

        // Orijinal veritabanı yanıtı yerine, yapay taleplerimizi sayfaya iletiyoruz
        return mockRequests;
      },

      async create(data) {
        await delay(300);
        return createContact(data);
      },

      async update(id, patch) {
        await delay(200);
        return updateContact(id, patch);
      },
    },
  },

  integrations: {
    Core: {
      async InvokeLLM({ prompt }) {
        await delay(600);
        const categories = listCategories();
        const match = prompt.match(/anlattı: "([^"]+)"/);
        const userText = match?.[1] || prompt;
        const category_name = matchCategoryByText(userText, categories);
        return { category_name };
      },
    },
  },
};

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}