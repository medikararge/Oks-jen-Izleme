// ================= İZLEME SAYFASI AYARLARI =================
// EMQX Cloud Serverless panelindeki (Overview) bilgileri aşağıya yazın.
// Sayfa tarayıcıdan bağlandığı için WebSocket (TLS) adresi kullanılır: wss://<adres>:8084/mqtt
window.AYARLAR = {
  sunucu:    "wss://k1f8ff31.aka.eu-central-1.emqxsl.com:8084/mqtt",
  kullanici: "izleme",          // EMQX'te sayfa için açtığınız kullanıcı
  sifre:     "Sk*medikar*?2023!",
  konuOneki: "medikar/oksijen", // ESP32'deki ile aynı olmalı
  baslik:    "OKSİJEN SANTRALİ İZLEME"
};
// Belirli bir hastanenin sadece kendi santralini görmesi için adres sonuna ?santral=<kod> ekleyin.
// Örnek: https://.../index.html?santral=mersin-sehir
