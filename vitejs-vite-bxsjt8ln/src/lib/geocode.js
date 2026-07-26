// Tarayıcı konumundan (latitude/longitude) şehir ve ilçe bilgisini otomatik
// olarak çözer. Kullanıcıdan artık manuel şehir/ilçe seçimi istenmiyor;
// bu bilgi yalnızca kart ve profil ekranlarında gösterim amaçlı kullanılıyor.
// Asıl eşleştirme/sıralama mantığı her zaman latitude/longitude ve
// haversineDistanceKm üzerinden çalışmaya devam ediyor.
export async function reverseGeocode(latitude, longitude) {
  if (latitude === null || latitude === undefined || longitude === null || longitude === undefined) {
    return null;
  }
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=14&accept-language=tr`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data?.address || {};
    const city = addr.province || addr.state || addr.city || addr.county || null;
    const district =
      addr.town || addr.district || addr.suburb || addr.municipality || addr.county || null;
    return { city, district };
  } catch {
    // Ağ hatası ya da API kısıtlaması durumunda sessizce null dön;
    // konum verisi (lat/lon) zaten kayıt için yeterli, city/district sadece kozmetik.
    return null;
  }
}
