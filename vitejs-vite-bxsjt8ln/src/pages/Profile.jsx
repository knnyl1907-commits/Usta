import React, { useEffect, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import CategorySelect from "@/components/auth/CategorySelect";
import AvatarUpload from "@/components/profile/AvatarUpload";
import SkillsInput from "@/components/profile/SkillsInput";
import PortfolioManager from "@/components/profile/PortfolioManager";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();
  const isProvider = user?.role === "provider";

  const [form, setForm] = useState({
    full_name: "",
    bio: "",
    category_id: "",
    hourly_rate: "",
    skills: [],
  });
  const [avatarUrl, setAvatarUrl] = useState("");
  const [portfolio, setPortfolio] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        full_name: user.full_name || "",
        bio: user.bio || "",
        category_id: user.category_id || "",
        hourly_rate: user.hourly_rate ?? "",
        skills: user.skills || [],
      });
      setAvatarUrl(user.avatar_url || "");
      setPortfolio(user.portfolio || []);
    }
  }, [user]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        full_name: form.full_name,
        bio: form.bio,
        avatar_url: avatarUrl,
        ...(isProvider
          ? {
              category_id: form.category_id,
              hourly_rate: form.hourly_rate === "" ? null : Number(form.hourly_rate),
              skills: form.skills,
              portfolio,
            }
          : {}),
      });
      toast({ title: "Profil güncellendi" });
    } catch {
      toast({ title: "Kaydedilemedi", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <MobileLayout title="Profilim">
      <form onSubmit={handleSave} className="space-y-5">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border p-4">
          <AvatarUpload value={avatarUrl} onChange={setAvatarUrl} fallback={form.full_name?.[0]} />
          <p className="text-xs text-muted-foreground">Profil fotoğrafını değiştirmek için dokun</p>
        </div>

        <div className="space-y-3 rounded-2xl border border-border p-4">
          <div>
            <Label htmlFor="full_name">Ad soyad</Label>
            <Input
              id="full_name"
              value={form.full_name}
              onChange={(e) => set("full_name", e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="bio">Hakkında</Label>
            <Textarea
              id="bio"
              value={form.bio}
              onChange={(e) => set("bio", e.target.value)}
              rows={3}
              className="mt-1.5"
              placeholder={isProvider ? "Deneyimini ve yaklaşımını kısaca anlat" : "Kendinden kısaca bahset"}
            />
          </div>
        </div>

        {isProvider && (
          <div className="space-y-4 rounded-2xl border border-border p-4">
            <p className="text-sm font-semibold">Hizmet alanı</p>
            <CategorySelect value={form.category_id} onChange={(v) => set("category_id", v)} id="profile-category" />
            <div>
              <Label htmlFor="hourly_rate">Saatlik ücret (₺)</Label>
              <Input
                id="hourly_rate"
                type="number"
                min="0"
                value={form.hourly_rate}
                onChange={(e) => set("hourly_rate", e.target.value)}
                placeholder="Örn. 350"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Yetkinlikler</Label>
              <div className="mt-1.5">
                <SkillsInput value={form.skills} onChange={(v) => set("skills", v)} />
              </div>
            </div>
          </div>
        )}

        {isProvider && (
          <div className="space-y-3 rounded-2xl border border-border p-4">
            <p className="text-sm font-semibold">Portföy / iş geçmişi</p>
            <PortfolioManager items={portfolio} onChange={setPortfolio} />
          </div>
        )}

        <Button type="submit" disabled={saving} className="w-full">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Kaydet"}
        </Button>
      </form>
    </MobileLayout>
  );
}
