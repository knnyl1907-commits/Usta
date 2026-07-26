// Seçilen görseli canvas üzerinden yeniden boyutlandırıp base64 data URL'e
// çevirir. Backend olmadığı için görseller localStorage'da (mockStore) veri
// olarak tutuluyor; bu yüzden localStorage kotasını zorlamamak için görseller
// küçültülüp JPEG kalitesi düşürülerek sıkıştırılıyor.
export function fileToCompressedDataUrl(file, { maxWidth = 800, quality = 0.75 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith("image/")) {
      reject(new Error("Geçersiz dosya türü"));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Dosya okunamadı"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Görsel yüklenemedi"));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
