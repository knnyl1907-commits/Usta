import React, { useEffect, useMemo, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Inbox } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import RequestCard from "@/components/provider/RequestCard";
import { haversineDistanceKm } from "@/lib/distance";

export default function ProviderDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actingId, setActingId] = useState(null);

  const loadContacts = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      // Sadece bu provider'a gelen VE kendi hizmet kategorisiyle eşleşen
      // talepler getiriliyor. category_id filtresi store seviyesinde
      // uygulanıyor; client tarafında da ekstra güvenlik amaçlı tekrar
      // süzülüyor (ör. provider kategorisini sonradan değiştirdiyse).
      const list = await base44.entities.Contact.filter({
        provider_id: user.id,
        category_id: user.category_id,
      });
      const scoped = (list || []).filter(
        (c) => !user?.category_id || c.category_id === user.category_id
      );
      setContacts(scoped);
    } catch {
      toast({ title: "Talepler yüklenemedi", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, user?.category_id]);

  const sortedContacts = useMemo(() => {
    const withDistance = contacts.map((c) => ({
      contact: c,
      distanceKm: haversineDistanceKm(user?.latitude, user?.longitude, c.seeker_latitude, c.seeker_longitude),
    }));
    return withDistance.sort((a, b) => {
      if (a.distanceKm === null) return 1;
      if (b.distanceKm === null) return -1;
      return a.distanceKm - b.distanceKm;
    });
  }, [contacts, user?.latitude, user?.longitude]);

  const pendingCount = contacts.filter((c) => c.status === "pending").length;

  const updateStatus = async (contactId, status) => {
    setActingId(contactId);
    try {
      await base44.entities.Contact.update(contactId, { status });
      setContacts((prev) => prev.map((c) => (c.id === contactId ? { ...c, status } : c)));
      toast({ title: status === "accepted" ? "Talep kabul edildi" : "Talep reddedildi" });
    } catch {
      toast({ title: "İşlem yapılamadı", variant: "destructive" });
    } finally {
      setActingId(null);
    }
  };

  if (loading) {
    return (
      <MobileLayout title="Talepler">
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout title="Talepler">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Gelen talepler</h2>
          <p className="text-xs text-muted-foreground">
            Hizmet alanınla eşleşen, sana en yakın taleplerden başlıyoruz
          </p>
        </div>
        {pendingCount > 0 && (
          <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
            {pendingCount} yeni
          </span>
        )}
      </div>

      {sortedContacts.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-border p-8 text-center">
          <Inbox className="h-6 w-6 text-muted-foreground" />
          <p className="text-sm font-medium">Şu anda bekleyen bir talep yok</p>
          <p className="text-xs text-muted-foreground">
            Hizmet alanınla eşleşen yeni bir talep geldiğinde burada göreceksin.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedContacts.map(({ contact, distanceKm }) => (
            <RequestCard
              key={contact.id}
              contact={contact}
              distanceKm={distanceKm}
              actionLoading={actingId === contact.id}
              onAccept={(id) => updateStatus(id, "accepted")}
              onDecline={(id) => updateStatus(id, "declined")}
            />
          ))}
        </div>
      )}
    </MobileLayout>
  );
}
