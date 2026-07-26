import React from "react";
import { Loader2 } from "lucide-react";

export default function CategoryGrid({ categories, loading, onSelect }) {
  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!categories || categories.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">Henüz kategori tanımlı değil.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category)}
          className="flex flex-col items-start gap-2 rounded-2xl border border-border p-4 text-left active:scale-[0.98] hover:bg-secondary"
        >
          <span className="text-sm font-semibold">{category.name}</span>
          {category.description && (
            <span className="line-clamp-2 text-xs text-muted-foreground">{category.description}</span>
          )}
        </button>
      ))}
    </div>
  );
}
