import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Loader2 } from "lucide-react";

export default function AiMatchInput({ categories, onMatch }) {
  const { toast } = useToast();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    if (!categories?.length) {
      toast({ title: "Kategori listesi yüklenemedi, lütfen aşağıdan manuel seç", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const categoryNames = categories.map((c) => c.name).join(", ");
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Bir kullanıcı şu ihtiyacını anlattı: "${trimmed}". Aşağıdaki hizmet kategorilerinden en uygun olanı seç: ${categoryNames}. Sadece kategori adını döndür, başka bir şey yazma.`,
        response_json_schema: {
          type: "object",
          properties: { category_name: { type: "string" } },
          required: ["category_name"],
        },
      });

      const matched = categories.find(
        (c) => c.name.trim().toLowerCase() === (result?.category_name || "").trim().toLowerCase()
      );

      if (!matched) {
        toast({ title: "Uygun kategori bulunamadı, listeden seçebilirsin" });
        return;
      }

      onMatch(matched, trimmed);
      toast({ title: `"${matched.name}" kategorisi önerildi` });
    } catch {
      toast({ title: "Analiz yapılamadı, listeden seçebilirsin", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4 space-y-2 rounded-2xl border border-primary/20 bg-primary/5 p-4">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-primary" />
        <p className="text-sm font-semibold">Neye ihtiyacın var, anlat</p>
      </div>
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="Örn. mutfak lavabomun altından su sızdırıyor"
      />
      <Button onClick={handleSubmit} disabled={!text.trim() || loading} className="w-full" size="sm">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Bana uygun ustayı bul"}
      </Button>
    </div>
  );
}
