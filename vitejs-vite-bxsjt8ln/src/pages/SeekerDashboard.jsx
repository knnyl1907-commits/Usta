import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { ArrowLeft, Loader2, Users, Sparkles } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import CategoryGrid from "@/components/seeker/CategoryGrid";
import ProviderCard from "@/components/seeker/ProviderCard";
import AiMatchInput from "@/components/seeker/AiMatchInput";
import { haversineDistanceKm } from "@/lib/distance";

// 1. EKLENTİ: Sahte ustalarımızı (mockData) doğrudan buraya çekiyoruz
import { providers as mockProviders } from "@/lib/mockData";

// 2. EKLENTİ: Arayüzde gösterilecek ve yapay zekanın kullanacağı kategoriler
const MOCK_CATEGORIES = [
  { id: "c1", name: "Tesisat" },
  { id: "c2", name: "Elektrik" },
  { id: "c3", name: "Mobilya" },
  { id: "c4", name: "Oto Tamir" },
  { id: "c5", name: "Tasarım & Prototip" },
  { id: "c6", name: "Talaşlı İmalat" },
  { id: "c7", name: "Müzik & Ses" },
  { id: "c8", name: "Boya & Badana" },
  { id: "c9", name: "Temizlik" },
  { id: "c10", name: "Nakliye" },
];

export default function SeekerDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [matchedViaAi, setMatchedViaAi] = useState(false);
  const [providers, setProviders] = useState([]);
  const [loadingProviders, setLoadingProviders] = useState(false);

  // Sayfa açıldığında kategorileri hemen yükle
  useEffect(() => {
    setCategories(MOCK_CATEGORIES);
    setLoadingCategories(false);
  }, []);

  // Kullanıcı bir kategori seçtiğinde sadece o kategorideki ustaları getir
  useEffect(() => {
    if (!selectedCategory) return;
    
    setLoadingProviders(true);
    
    // Gerçekçi bir "sunucudan veri çekme" hissi için minik bir gecikme
    setTimeout(() => {
      const filtered = mockProviders.filter(
        (p) => p.category === selectedCategory.name
      );
      setProviders(filtered);
      setLoadingProviders(false);
    }, 400);
    
  }, [selectedCategory]);

  const sortedProviders = useMemo(() => {
    const withDistance = providers.map((p) => ({
      provider: p,
      distanceKm: haversineDistanceKm(user?.latitude, user?.longitude, p.latitude, p.longitude),
    }));
    return withDistance.sort((a, b) => {
      if (a.distanceKm === null) return 1;
      if (b.distanceKm === null) return -1;
      return a.distanceKm - b.distanceKm;
    });
  }, [providers, user?.latitude, user?.longitude]);

  const handleAiMatch = (category) => {
    setMatchedViaAi(true);
    setSelectedCategory(category);
  };

  const handleManualSelect = (category) => {
    setMatchedViaAi(false);
    setSelectedCategory(category);
  };

  const handleBack = () => {
    setSelectedCategory(null);
    setMatchedViaAi(false);
  };

  return (
    <MobileLayout title={selectedCategory ? selectedCategory.name : "Keşfet"}>
      {!selectedCategory ? (
        <>
          <div className="mb-4">
            <h2 className="text-lg font-bold">Ne tür bir hizmete ihtiyacın var?</h2>
            <p className="text-xs text-muted-foreground">İhtiyacını anlat veya bir kategori seç</p>
          </div>

          <AiMatchInput categories={categories} onMatch={handleAiMatch} />
          <CategoryGrid categories={categories} loading={loadingCategories} onSelect={handleManualSelect} />
        </>
      ) : (
        <>
          <div className="mb-4 flex items-center gap-2">
            <button onClick={handleBack} className="rounded-full p-1.5 hover:bg-secondary">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <div className="flex items-center gap-1.5">
                {matchedViaAi && (
                  <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                    <Sparkles className="h-2.5 w-2.5" /> AI önerisi
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">Sana en yakınlardan başlıyoruz</p>
            </div>
          </div>

          {loadingProviders ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : sortedProviders.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-border p-8 text-center">
              <Users className="h-6 w-6 text-muted-foreground" />
              <p className="text-sm font-medium">Bu kategoride henüz hizmet veren yok</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedProviders.map(({ provider, distanceKm }) => (
                <ProviderCard key={provider.id} provider={provider} seeker={user} distanceKm={distanceKm} />
              ))}
            </div>
          )}
        </>
      )}
    </MobileLayout>
  );
}