import React, { useState } from "react";
import { providers } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Loader2, Star, MapPin } from "lucide-react";

export default function AiSearch() {
  const [prompt, setPrompt] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Basit bir NLP (Doğal Dil İşleme) simülasyonu
  const analyzePromptAndFindProviders = (text) => {
    const lowerText = text.toLowerCase();
    let targetCategory = null;

    // Anahtar kelimelere göre kategori eşleştirme
    if (lowerText.match(/(su|damla|boru|tesisat|kaçak|musluk)/)) targetCategory = "Tesisat";
    else if (lowerText.match(/(elektrik|priz|sigorta|ampul|kısa devre)/)) targetCategory = "Elektrik";
    else if (lowerText.match(/(dolap|mobilya|ahşap|raf|montaj)/)) targetCategory = "Mobilya";
    else if (lowerText.match(/(araba|motor|şanzıman|bakım|fren)/)) targetCategory = "Oto Tamir";
    else if (lowerText.match(/(tasarım|3d|çizim|prototip|cad)/)) targetCategory = "Tasarım & Prototip";
    else if (lowerText.match(/(cnc|kalıp|talaşlı|işleme|freze)/)) targetCategory = "Talaşlı İmalat";
    else if (lowerText.match(/(müzik|kayıt|mix|mastering|vokal)/)) targetCategory = "Müzik & Ses";
    else if (lowerText.match(/(boya|badana|fırça|duvar|alçı)/)) targetCategory = "Boya & Badana";
    else if (lowerText.match(/(temiz|süpür|sil|inşaat sonrası)/)) targetCategory = "Temizlik";
    else if (lowerText.match(/(nakliye|taşı|kutu|eşya|kamyonet)/)) targetCategory = "Nakliye";

    // Eğer kategori bulduysa o kategorideki ustaları getir
    if (targetCategory) {
      return providers.filter(provider => provider.category === targetCategory);
    }
    
    return []; // Eşleşme yoksa boş liste
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsSearching(true);
    setHasSearched(false);

    // Gerçekçi bir yapay zeka "düşünme" süresi efekti (1.5 saniye)
    setTimeout(() => {
      const matchedProviders = analyzePromptAndFindProviders(prompt);
      setResults(matchedProviders);
      setIsSearching(false);
      setHasSearched(true);
    }, 1500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 space-y-6">
      {/* Arama Kutusu */}
      <div className="bg-primary/5 p-6 rounded-2xl border border-primary/20">
        <div className="flex items-center gap-3 mb-4">
          <Bot className="h-6 w-6 text-primary" />
          <h2 className="text-lg font-semibold">Yapay Zeka ile Usta Bul</h2>
        </div>
        <form onSubmit={handleSearch} className="flex gap-2">
          <Input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder='Örn: "Mutfaktaki musluk sürekli su damlatıyor..."'
            className="flex-1 bg-background"
          />
          <Button type="submit" disabled={isSearching}>
            {isSearching ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : "Bul"}
            {isSearching ? "Düşünüyor..." : ""}
          </Button>
        </form>
      </div>

      {/* Sonuçlar */}
      {hasSearched && (
        <div className="space-y-4">
          <h3 className="font-medium text-muted-foreground">
            {results.length > 0 
              ? `Yapay zeka talebinizi analiz etti ve ${results.length} usta buldu:` 
              : "Sistem bu talebe uygun bir kategori bulamadı. Farklı kelimelerle deneyin."}
          </h3>
          
          <div className="grid gap-4">
            {results.map((usta) => (
              <div key={usta.id} className="flex items-start gap-4 p-4 rounded-xl border bg-card text-card-foreground shadow-sm">
                <img src={usta.avatar} alt={usta.name} className="h-16 w-16 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-lg">{usta.name}</h4>
                      <p className="text-sm text-primary font-medium">{usta.category}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-secondary px-2 py-1 rounded-md text-sm font-medium">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {usta.rating}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{usta.description}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs font-medium text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3"/> Yakınınızda</span>
                    <span>{usta.jobsCompleted} İş Tamamladı</span>
                    <span className="text-foreground">₺{usta.pricePerHour}/saat</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}