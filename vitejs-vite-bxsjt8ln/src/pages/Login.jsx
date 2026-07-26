import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// base44 importunu şimdilik devre dışı bırakıyoruz (kullanmayacağız)
// import { base44 } from "@/api/base44Client"; 
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Wrench } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  // checkUserAuth yerine kendi yazdığımız login fonksiyonunu çekiyoruz
  const { login } = useAuth(); 
  const { toast } = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || !form.email.trim() || !form.password) return;

    setSubmitting(true);
    
    // Gerçek bir veritabanı yerine Demo hesapları manuel olarak kontrol ediyoruz
    setTimeout(() => {
      if (form.email === "demo@demo.com" && form.password === "demo123") {
        // Arayan girişi
        login({ email: form.email, role: "seeker", name: "Demo Arayan" });
        toast({ title: "Giriş yapıldı" });
        navigate("/seeker");
      } else if (form.email === "mehmet@demo.com" && form.password === "demo123") {
        // Usta girişi
        login({ email: form.email, role: "provider", name: "Usta Mehmet" });
        toast({ title: "Giriş yapıldı" });
        navigate("/provider");
      } else {
        // Hatalı giriş
        toast({ title: "E-posta veya şifre hatalı", variant: "destructive" });
      }
      setSubmitting(false);
    }, 800); // Gerçekçi bir giriş efekti için 800ms bekletiyoruz
  };

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-lg flex-col justify-center px-4 py-8">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <Wrench className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold">UstaBul</h1>
        <p className="mt-1 text-sm text-muted-foreground">Yakınındaki ustaları keşfet</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-3 rounded-2xl border border-border p-4">
          <div>
            <Label htmlFor="email">E-posta</Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="ornek@eposta.com"
              className="mt-1.5"
              autoComplete="email"
            />
          </div>
          <div>
            <Label htmlFor="password">Şifre</Label>
            <Input
              id="password"
              type="password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="Şifren"
              className="mt-1.5"
              autoComplete="current-password"
            />
          </div>
        </div>

        <Button type="submit" disabled={submitting} className="w-full" size="lg">
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Giriş yap"}
        </Button>

        <div className="rounded-xl bg-secondary/60 p-3 text-xs text-muted-foreground">
          <p className="font-medium text-foreground">Demo hesaplar:</p>
          <p className="mt-1">Arayan: demo@demo.com / demo123</p>
          <p>Usta: mehmet@demo.com / demo123</p>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Hesabın yok mu?{" "}
          <button type="button" onClick={() => navigate("/register")} className="font-medium text-primary">
            Hesap oluştur
          </button>
        </p>
      </form>
    </div>
  );
}