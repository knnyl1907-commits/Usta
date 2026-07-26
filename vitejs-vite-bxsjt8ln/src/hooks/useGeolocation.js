import { useState, useCallback } from "react";

export function useGeolocation() {
  const [coords, setCoords] = useState(null);
  const [status, setStatus] = useState("idle");

  const requestLocation = useCallback(() => {
    return new Promise((resolve) => {
      if (!("geolocation" in navigator)) {
        setStatus("unsupported");
        resolve(null);
        return;
      }
      setStatus("requesting");
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const next = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          };
          setCoords(next);
          setStatus("granted");
          resolve(next);
        },
        () => {
          setStatus("denied");
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
      );
    });
  }, []);

  return { coords, status, requestLocation };
}
