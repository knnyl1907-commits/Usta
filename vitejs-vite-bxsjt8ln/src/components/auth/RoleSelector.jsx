import React from "react";
import { Briefcase, Search } from "lucide-react";

const ROLES = [
  {
    value: "provider",
    title: "Hizmet Veren",
    description: "Kategorinde açık talepleri gör, iş al",
    icon: Briefcase,
  },
  {
    value: "seeker",
    title: "Hizmet Arayan",
    description: "İhtiyacını anlat, sana en yakın ustayı bul",
    icon: Search,
  },
];

export default function RoleSelector({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {ROLES.map(({ value: roleValue, title, description, icon: Icon }) => {
        const selected = value === roleValue;
        return (
          <button
            key={roleValue}
            type="button"
            onClick={() => onChange(roleValue)}
            className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-colors active:scale-[0.98] ${
              selected ? "border-primary bg-primary/5" : "border-border hover:bg-secondary"
            }`}
          >
            <Icon className={`h-5 w-5 ${selected ? "text-primary" : "text-muted-foreground"}`} />
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
