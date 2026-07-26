import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, MapPin, ArrowLeft, CheckCircle2, AlertCircle } from "lucide-react";
import RoleSelector from "@/components/auth/RoleSelector";
import CategorySelect from "@/components/auth/CategorySelect";
import { useGeolocation } from "@/hooks/useGeolocation";
import { reverseGeocode } from "@/lib/geocode";

export default function Register() {
  const navigate = useNavigate();
  const { checkUserAuth } = useAuth();
  const { toast } = useToast();
  const { status: locationStatus, requestLocation } = useGeolocation();

  const [form, setForm] = useState({
    role: "",
    full_name: "",
    email: "",
    password: "",
    category_id: "",
  });
  const [location, setLocation] = useState(null); // { latitude, longitude }
  const [place, setPlace] = useState(null); // { city, district } - sadece gösterim amaçlı
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const detectLocation = async () => {
    setLocating(true);
    const loc = await requestLocation();
    if (loc) {
      setLocation(loc);
      const geo = await reverseGeocode(loc.latitude, loc.longitude);
      setPlace(geo);
    }
    setLocating(false);
  };

  // Kayıt ekranına girer girmez konum izni otomatik isteniyor;
  // artık manuel şehir/ilçe seçimi yok.
  useEffect(() => {
    detectLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const canSubmit =
    form.role &&
    form.full_name.trim() &&
    form.email.trim() &&
    form.password.length >= 6 &&
    !!location &&
    (form.role !== "provider" || form.category_id);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit || submitting) return;

    setSubmitting(true);
    try {
      await base44.auth.register({
        full_name: form.full_name,
        email: form.email,
        password: form.password,
        role: form.role,
        city: place?.city || "",
        district: place?.district || "",
        category_id: form.role === "provider" ? form.category_id : undefined,
        latitude: location?.latitude ?? null,
        longitude: location?.longitude ?? null,
      });

      await checkUserAuth();
      toast({ title: "Hesabın oluşturuldu" });
      navigate(form.role === "provider" ? "/provider" : "/seeker");
    } catch {
      toast({ title: "Kayıt oluşturulamadı", description: "E-posta zaten kullanılıyor olabilir.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto min-h-[100dvh] w-full max-w-lg px-4 py-6">
      <button onClick={() => navigate("/login")} className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Geri
      </button>

      <h1 className="mb-1 text-xl font-bold">Hesap oluştur</h1>
      <p className="mb-6 text-sm text-muted-foreground">Birkaç adımda başla</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label>Nasıl katılmak istersin?</Label>
          <div className="mt-1.5">
            <RoleSelector value={form.role} onChange={(v) => set("role", v)} />
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-border p-4">
          <div>
            <Label htmlFor="full_name">Ad soyad</Label>
            <Input
              id="full_name"
              value={form.full_name}
              onChange={(e) => set("full_name", e.target.value)}
              placeholder="Adın soyadın"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="email">E-posta</Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="ornek@eposta.com"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="password">Şifre</Label>
            <Input
              id="password"
              type="password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="En az 6 karakter"
              className="mt-1.5"
            />
          </div>

          {form.role === "provider" && (
            <CategorySelect value={form.category_id} onChange={(v) => set("category_id", v)} />
          )}

          <div className="rounded-xl bg-secondary/60 p-3 text-xs">
            {locating || locationStatus === "requesting" ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                <span>Konumun alınıyor…</span>
              </div>
            ) : location ? (
              <div className="flex items-start gap-2 text-foreground">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" />
                <span>
                  Konumun alındı{place?.city ? ` — ${place.district ? place.district + ", " : ""}${place.city}` : ""}.
                  Sana en yakın {form.role === "provider" ? "talepleri" : "ustaları"} bu sayede gösterebileceğiz.
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-destructive">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>Devam edebilmek için konum iznine ihtiyacımız var.</span>
                </div>
                <Button type="button" size="sm" variant="outline" onClick={detectLocation}>
                  <MapPin className="mr-1.5 h-3.5 w-3.5" /> Konumu paylaş
                </Button>
              </div>
            )}
          </div>
        </div>

        <Button type="submit" disabled={!canSubmit || submitting} className="w-full" size="lg">
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Hesap oluştur"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Zaten hesabın var mı?{" "}
          <button type="button" onClick={() => navigate("/login")} className="font-medium text-primary">
            Giriş yap
          </button>
        </p>
      </form>
    </div>
  );
}
