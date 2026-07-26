import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from "@/components/ui/dialog";

export default function ContactProviderDialog({ provider, seeker }) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const canSend = message.trim().length > 0 && !sending;

  const handleSend = async () => {
    if (!canSend) return;
    setSending(true);
    try {
      await base44.entities.Contact.create({
        seeker_id: seeker.id,
        provider_id: provider.id,
        category_id: provider.category_id,
        message: message.trim(),
        seeker_full_name: seeker.full_name,
        seeker_city: seeker.city,
        seeker_district: seeker.district,
        seeker_latitude: seeker.latitude ?? null,
        seeker_longitude: seeker.longitude ?? null,
        status: "pending",
      });
      toast({ title: "Talebin iletildi" });
      setMessage("");
      setOpen(false);
    } catch {
      toast({ title: "Talep gönderilemedi", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="w-full">İletişime geç</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{provider.full_name}'e talep gönder</DialogTitle>
        </DialogHeader>
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder="İhtiyacını kısaca anlat..."
        />
        <DialogFooter>
          <Button onClick={handleSend} disabled={!canSend} className="w-full">
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Gönder"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
