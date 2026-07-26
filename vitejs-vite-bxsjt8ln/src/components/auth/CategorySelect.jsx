import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

export default function CategorySelect({ value, onChange, id = "category" }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const list = await base44.entities.Category.list();
        if (active) setCategories(list || []);
      } catch {
        if (active) setCategories([]);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <div>
      <Label htmlFor={id}>Hizmet kategorin</Label>
      <div className="relative mt-1.5">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={loading}
          className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm disabled:opacity-60"
        >
          <option value="">{loading ? "Yükleniyor..." : "Seçin"}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        {loading && (
          <Loader2 className="absolute right-3 top-3 h-4 w-4 animate-spin text-muted-foreground" />
        )}
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        Tek kategori seçebilirsin, sonradan profilinden değiştirebilirsin.
      </p>
    </div>
  );
}
