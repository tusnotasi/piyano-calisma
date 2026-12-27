# Yol haritası

Son güncelleme: sürüm 91. Her geliştirme turunda güncellenir: biten iş "Yapılanlar"a taşınır, öncelikler yeniden tartılır.

Son sağlam sürüm: 90, commit `6e6f19e` (91'den önceki hâl).

## Bugünkü durum

**Güçlü yanlar:** 189 eser, 48 ders, basılı nota düzeyinde çizim, bekleyen ve ritmi gösteren çizgi, ölçü ölçü öğrenme izi, günlük program, piyanosuz çalışma kartları, parmak boyu ekran klavyesi, kendi notanı açma, çevrimdışı kullanım. Veri cihazdan çıkmaz.

**Zayıf yanlar:**

| Konu | Durum | Etkisi |
|---|---|---|
| Gerçek cihaz | Sınamalar sanal telefonda; ses hiç dinlenmedi, gerçek piyanoyla ölçülmedi | Kullanıcının ilk gördüğü sorunlar kaçabilir ("Vur"da ilk nota gibi) |
| Kayıtların ömrü | Cihazda iki kopya var (91). Safari sekmesinde ikisi birden silinebilir; buna karşı yalnız kullanıcının aldığı yedek ve ana ekrana ekleme korur | Uzun aradan sonra kayıp olasılığı |
| Hız geçişi | "Notaları biliyor"dan "hızında çalıyor"a giden otomatik yol yok | Parça öğreniliyor ama bitmiyor |
| Kendini duyma | "Seni beklerim"de çaldığını sonradan dinleyemiyor | Kulakla düzeltme eksik |
| Kod yapısı | Tek dosya, 460 işlev, 134 medya kuralı, 228 `!important` | Büyük değişiklik giderek pahalılaşıyor |
| Sınama açığı | Dosya açma, mikrofon benzetimi ve Safari çekirdeği depodaki sınamalarda yok | Bu alanlarda gerileme geç görülür |

## Sıradaki işler

Sıra, faydanın emeğe oranına göredir.

1. **Hız yolu.** Ölçüler "rahatça" okunur olunca hedef hıza kendiliğinden giden merdiven: küçük adımlar, takılınca geri inme, yalnız zorlanan ölçüyü ayrı hızlandırma, sonunda bütün parçayı hedefte çalma.
2. **Kendini dinle.** Her çalışı (ekran, kablo) nota olarak sakla; "sen" ve "örnek" art arda ya da üst üste dinlenebilsin, farkın olduğu ölçü gösterilsin. İlk ve son çalış karşılaştırması parça bitince armağan olsun.
3. **Tekrar takvimi.** Öğrenilen bölümler unutulmadan önce kendiliğinden günün kartlarına girsin; piyanosuz günde telefonda iki dakikalık yoklama.
4. **Notayı tanıma hızı.** Okuma hatalarından kişisel alıştırma: karıştırılan notalar, o günkü eserin aralıkları ve ritim kalıpları.
5. **Yeni orta düzey eserler.** Kamu malı, ikinci kaynakla doğrulanmış; seviyeler arasındaki boşluğu dolduranlar öncelikli.
6. **Doğaçlama ve eşlik.** Öğrenilen akorlarla küçük ezgi kurma; uygulama eşlik eder.

## Teknik işler

- Kaynağı modüllere ayırıp tek dosyayı üreten bağımsız, kitaplıksız bir birleştirme adımı. Önce davranışı değiştirmeyen taşıma, bütün taramalar bire bir aynı kalmalı.
- Stil sadeleştirme: ekran sınıfları tek yerde, `!important` sayısı turdan tura azalmalı.
- İçerik güvenliği kuralı (CSP) ve açılan dosya ile aktarma bağlantısı için bozuk girdi sınaması.
- Depoya eklenecek sınamalar: Safari çekirdeği, dosya açma ve düzeltme, sentetik sesle mikrofon, ekran görüntüsü karşılaştırma.
- Erişilebilirlik: ekran okuyucuyla temel akış, renkten bağımsız işaretler.

## Kullanıcıdan beklenenler

- "Vur" egzersizinde ilk nota artık yakalanıyor mu (sürüm 87)?
- Ekrandan çalarken ezgi ve eşlik dengesi kulağa nasıl geliyor (sürüm 82)?
- Kablolu piyanoyla ilk uzun çalışma: gecikme, kaçan nota, pedal.

## Yapılanlar

Ayrıntı commit geçmişinde. Aynı iş yeniden yapılmasın diye ana başlıklar:

- **Öğretme:** 48 ders, sözlük, hoca notu, "Bu parçayı öğret", "Bu yeri çöz", günlük program, eserine hazırlan, sönen ipucu (81), öğrenme izi ve "Sıradaki" (84), kart hızları (88).
- **Çalma:** Seni beklerim (75), cümle molası (76), beklerken dinle ve öbür el eşliği (77), süzülen çizgi (83), ilk notayla başlama (87, 89), keyifle çal, serbest çal, pedal çalış, ezgi yaz, akorlardan eşlik.
- **Ekran:** nota sayfası, parmak boyu klavye (80), yan telefon düzeni (85, 86), logo ve ana sayfa (78), seçim menüsünün engellenmesi (79).
- **Ses:** gerçek piyano kayıtları, kendi pedalı ve ezgi dengesi (82).
- **Doğruluk:** nota ve akor adları bütün eserlerde denetlendi (90), 1746 hazırlık kartı tarandı (90).
- **Güvenilirlik:** ikinci kopya (kasa), kendiliğinden kurtarma, birleştirerek yükleme ve geri alma, yedek hatırlatma, sorun özeti (91).
- **Altyapı:** sınamalar, sürüm aracı ve bu belgeler depoya alındı (90 sonrası).
