import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { useGeolocation } from "@/hooks/useGeolocation";
import { Button } from "@/components/ui/button";
import { Loader2, MapPin, LogOut, User, ChevronRight } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import { reverseGeocode } from "@/lib/geocode";

export default function Settings() {
  const { user, updateProfile, logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { requestLocation } = useGeolocation();
  const [updatingLocation, setUpdatingLocation] = useState(false);

  const handleUpdateLocation = async () => {
    setUpdatingLocation(true);
    try {
      const loc = await requestLocation();
      if (!loc) {
        toast({ title: "Konum alınamadı", variant: "destructive" });
        return;
      }
      const place = await reverseGeocode(loc.latitude, loc.longitude);
      await updateProfile({
        latitude: loc.latitude,
        longitude: loc.longitude,
        city: place?.city || user?.city || "",
        district: place?.district || user?.district || "",
      });
      toast({ title: "Konum güncellendi" });
    } finally {
      setUpdatingLocation(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <MobileLayout title="Ayarlar">
      <div className="mb-6 rounded-2xl border border-border p-4">
        <p className="text-xs text-muted-foreground">Hesap türü</p>
        <p className="font-semibold">{user?.role === "provider" ? "Hizmet Veren" : "Hizmet Arayan"}</p>
        <p className="mt-1 text-xs text-muted-foreground">{user?.email}</p>
        {(user?.city || user?.district) && (
          <p className="mt-1 text-xs text-muted-foreground">
            {user?.district ? `${user.district}, ` : ""}
            {user?.city}
          </p>
        )}
      </div>

      <button
        onClick={() => navigate("/profile")}
        className="mb-3 flex w-full items-center justify-between rounded-2xl border border-border p-4 text-left hover:bg-secondary"
      >
        <span className="flex items-center gap-2 text-sm font-medium">
          <User className="h-4 w-4 text-muted-foreground" /> Profili düzenle
        </span>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </button>

      <Button
        type="button"
        variant="outline"
        className="w-full"
        disabled={updatingLocation}
        onClick={handleUpdateLocation}
      >
        {updatingLocation ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <MapPin className="mr-2 h-4 w-4" />
        )}
        Konumu güncelle
      </Button>

      <Button variant="destructive" className="mt-6 w-full" onClick={handleLogout}>
        <LogOut className="mr-2 h-4 w-4" /> Çıkış yap
      </Button>
    </MobileLayout>
  );
}
