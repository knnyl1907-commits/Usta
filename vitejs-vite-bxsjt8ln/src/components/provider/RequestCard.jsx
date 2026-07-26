import React from "react";
import { Button } from "@/components/ui/button";
import { MapPin, MessageSquare, Check, X, Loader2 } from "lucide-react";
import { formatDistance } from "@/lib/distance";

const STATUS_LABEL = {
  pending: "Yeni talep",
  accepted: "Kabul edildi",
  declined: "Reddedildi",
  closed: "Tamamlandı",
};

export default function RequestCard({ contact, distanceKm, onAccept, onDecline, actionLoading }) {
  const isPending = contact.status === "pending";
  const statusColor =
    contact.status === "accepted" ? "text-green-600"
    : contact.status === "declined" ? "text-destructive"
    : "text-primary";

  return (
    <div className="space-y-2 rounded-2xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold">{contact.seeker_full_name}</p>
          <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span>{contact.seeker_district ? `${contact.seeker_district}, ` : ""}{contact.seeker_city}</span>
            <span>·</span>
            <span className="font-medium text-primary">{formatDistance(distanceKm)}</span>
          </div>
        </div>
        <span className={`shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium ${statusColor}`}>
          {STATUS_LABEL[contact.status] ?? contact.status}
        </span>
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-secondary/60 p-3 text-sm">
        <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <p>{contact.message}</p>
      </div>

      {isPending && (
        <div className="flex gap-2 pt-1">
          <Button size="sm" className="flex-1" disabled={actionLoading} onClick={() => onAccept(contact.id)}>
            {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Check className="mr-1 h-3.5 w-3.5" /> Kabul et</>}
          </Button>
          <Button size="sm" variant="outline" className="flex-1" disabled={actionLoading} onClick={() => onDecline(contact.id)}>
            <X className="mr-1 h-3.5 w-3.5" /> Reddet
          </Button>
        </div>
      )}
    </div>
  );
}
