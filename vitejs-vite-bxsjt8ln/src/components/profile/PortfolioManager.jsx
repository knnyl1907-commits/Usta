import React, { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Plus, X, Loader2, ImagePlus } from "lucide-react";
import { fileToCompressedDataUrl } from "@/lib/imageUtils";

function uid() {
  return `pf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export default function PortfolioManager({ items = [], onChange }) {
  const inputRef = useRef(null);
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [pendingTitle, setPendingTitle] = useState("");

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const image_url = await fileToCompressedDataUrl(file, { maxWidth: 800, quality: 0.75 });
      onChange([...items, { id: uid(), image_url, title: pendingTitle.trim() }]);
      setPendingTitle("");
    } catch {
      toast({ title: "Görsel eklenemedi", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const removeItem = (id) => {
    onChange(items.filter((it) => it.id !== id));
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          value={pendingTitle}
          onChange={(e) => setPendingTitle(e.target.value)}
          placeholder="İş başlığı (örn. Mutfak tesisatı yenileme)"
          className="flex-1"
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        </Button>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-1.5 rounded-xl border border-dashed border-border py-6 text-center">
          <ImagePlus className="h-5 w-5 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">Henüz iş örneği eklemedin</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {items.map((item) => (
            <div key={item.id} className="group relative aspect-square overflow-hidden rounded-xl border border-border">
              <img src={item.image_url} alt={item.title || "Portföy"} className="h-full w-full object-cover" />
              {item.title && (
                <span className="absolute inset-x-0 bottom-0 truncate bg-black/50 px-1.5 py-1 text-[10px] text-white">
                  {item.title}
                </span>
              )}
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white"
                aria-label="Kaldır"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
