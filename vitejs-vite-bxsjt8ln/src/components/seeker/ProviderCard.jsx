import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Star, Wallet, Images } from "lucide-react";
import { formatDistance } from "@/lib/distance";
import ContactProviderDialog from "@/components/seeker/ContactProviderDialog";

export default function ProviderCard({ provider, seeker, distanceKm }) {
  return (
    <div className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <Avatar className="h-12 w-12">
          <AvatarImage src={provider.avatar_url} />
          <AvatarFallback className="bg-primary/10 text-primary">
            {provider.full_name?.[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{provider.full_name}</p>
          <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 shrink-0" />
            <span>{provider.district ? `${provider.district}, ` : ""}{provider.city}</span>
            <span>·</span>
            <span className="font-medium text-primary">{formatDistance(distanceKm)}</span>
          </div>
          <div className="mt-0.5 flex items-center gap-2 text-xs">
            <span className="flex items-center gap-0.5 text-amber-600">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              4.8
            </span>
            {provider.hourly_rate ? (
              <span className="flex items-center gap-0.5 text-muted-foreground">
                <Wallet className="h-3 w-3" /> {provider.hourly_rate}₺/sa
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {provider.bio && <p className="text-sm text-muted-foreground">{provider.bio}</p>}

      {provider.skills?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {provider.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {provider.portfolio?.length > 0 && (
        <div className="flex gap-1.5 overflow-x-auto">
          {provider.portfolio.slice(0, 4).map((item) => (
            <img
              key={item.id}
              src={item.image_url}
              alt={item.title || "Portföy"}
              className="h-14 w-14 shrink-0 rounded-lg border border-border object-cover"
            />
          ))}
          {provider.portfolio.length > 4 && (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-xs text-muted-foreground">
              <Images className="mr-1 h-3 w-3" /> +{provider.portfolio.length - 4}
            </div>
          )}
        </div>
      )}

      <ContactProviderDialog provider={provider} seeker={seeker} />
    </div>
  );
}
