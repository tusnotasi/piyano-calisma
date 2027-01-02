# Yol haritası

Son güncelleme: sürüm 158. Her geliştirme turunda güncellenir: biten iş "Yapılanlar"a taşınır, öncelikler yeniden tartılır.

Son sağlam sürüm: 157, commit `f3492b5` (158'den önceki hâl).

## Bugünkü durum

**Güçlü yanlar:** 197 eser, 48 ders, basılı nota düzeyinde çizim, bekleyen ve ritmi gösteren çizgi, ölçü ölçü öğrenme izi, günlük program, piyanosuz çalışma kartları, parmak boyu ekran klavyesi, kendi notanı açma, çevrimdışı kullanım. Veri cihazdan çıkmaz.

**Zayıf yanlar:**

| Konu | Durum | Etkisi |
|---|---|---|
| Gerçek cihaz | Sınamalar sanal telefonda; ses hiç dinlenmedi, gerçek piyanoyla ölçülmedi | Kullanıcının ilk gördüğü sorunlar kaçabilir ("Vur"da ilk nota gibi) |
| Kayıtların ömrü | Cihazda iki kopya var (91). Safari sekmesinde ikisi birden silinebilir; buna karşı yalnız kullanıcının aldığı yedek ve ana ekrana ekleme korur | Uzun aradan sonra kayıp olasılığı |
| Ekran kalabalığı | 91–95 ile Bugün ve Çal'a birçok kart eklendi; 96'da Bugün'ün tepesine tek iş kartı kondu, 97'de Çal'da seyrek araçlar kapandı. Çalıştıkların listesi ve Ayarlar hâlâ aynı sayfada | Yeni kullanıcı ne yapacağını seçemeyebilir |
| Kod yapısı | Tek dosya, 460 işlev, 134 medya kuralı, 228 `!important` | Büyük değişiklik giderek pahalılaşıyor |
| Sınama açığı | Dosya açma, mikrofon benzetimi ve Safari çekirdeği depodaki sınamalarda yok | Bu alanlarda gerileme geç görülür |

## Sıradaki işler

Sıra, faydanın emeğe oranına göredir.

0. **Telefonda, dışarıda, piyanosuz çalışma.** Sessiz kip (109), hızlı tur (114) ve derslerdeki sesli soruların sessizde ele alınması (122) yapıldı.
1. **Doğaçlamayı derinleştirme.** Parçanın istenen bölümünün akorlarını seç. (Kaydı nota olarak görme 156'da, görevler ve ritim kalıbı 157'de yapıldı.)
2. **Yeni orta düzey eserler.** Önce kütüphanede Türkçe adıyla var mı bakılır. Kamu malı, ikinci kaynakla doğrulanmış; seviyeler arasındaki boşluğu dolduranlar öncelikli.

**Hız (işlemci 4 kat yavaşlatılmış taklitte, 104).** Sekmeler 30-150 ms, açılışta menü ~1 sn. Büyük eser açmak ~0,5 sn: kalan yük nota çizimi ve akor çözümlemesi.

## Mikrofon doğruluğu (115'te ölçüldü, uygulamanın kendi piyano sesleriyle)

iPad Safari'de Web MIDI yok; piyano başında tanıma mikrofonla. Ölçüm sanaldır, gerçek dijital piyano ve oda ile doğrulanmadı.

| Durum (akorda) | 114 | 115 |
|---|---|---|
| Yarım ses yanlışın "doğru" sayılması (canlı benzetim) | 4/24 | 1/24 |
| Yalnız üst nota basınca ilerleme (sol el atlandı) | %50 dolayı | ilk basışta geçmez, eksik söylenir |
| Doğru çalışın ilk basışta geçmesi (pedallı, zorlu) | ~%83 | ~%77, ikinci basışta hepsi |

Denendi, kazanç yok (124, sanal ölçüm): aranan notada eşiği düşürmek, ağırlığını artırmak, temel ses ve komşu koşullarını gevşetmek, uyumlu bastırmayı azaltmak, açıklanan güç eşiği. Aynı deneme yinelenmesin. Sırada: tek nota eksik kalan iki notalık akorlar (zayıf üst ses hiç algılanmayabiliyor); gerçek cihaz kaydıyla eşiklerin doğrulanması.

## Teknik işler

- Kaynağı modüllere ayırıp tek dosyayı üreten bağımsız, kitaplıksız bir birleştirme adımı. Önce davranışı değiştirmeyen taşıma, bütün taramalar bire bir aynı kalmalı.
- Stil sadeleştirme: ekran sınıfları tek yerde, `!important` sayısı turdan tura azalmalı.
- İçerik güvenliği kuralı (CSP) ve açılan dosya ile aktarma bağlantısı için bozuk girdi sınaması.
- Depoya eklenecek sınamalar: Safari çekirdeği, dosya açma ve düzeltme, sentetik sesle mikrofon, ekran görüntüsü karşılaştırma.
- Erişilebilirlik: ekran okuyucuyla temel akış, renkten bağımsız işaretler.

## Kullanıcıdan beklenenler

- Hız yolunun adımları nasıl geliyor: çok mu sık, çok mu küçük (sürüm 92)?
- "Vur" egzersizinde ilk nota artık yakalanıyor mu (sürüm 87)?
- Ekrandan çalarken ezgi ve eşlik dengesi kulağa nasıl geliyor (sürüm 82)?
- Kablolu piyanoyla ilk uzun çalışma: gecikme, kaçan nota, pedal.

## Yapılanlar

Ayrıntı commit geçmişinde. Aynı iş yeniden yapılmasın diye ana başlıklar:

- **Öğretme:** nota merceği (135: notaya dokun, "Bu ne?"; 136: her elin tuşları ve "sen bas"; 139: notanın akordaki yeri ve akorun tondaki işi, akor belirsizse (`e=0`) rol söylenmez; 140: "Ölçüye bak" (tekrar, kaydırılmış tekrar, el desenleri) seçim çubuğunda ve mercekte; kesin olmayan desen söylenmez; 141: yanlış tuş işaretle ilgiliyse nedeni ve sonda unutulan işaretin özeti (`isaretNeden`, `sinama/tarama/isaret-nedeni.js`); `sinama/tarama/nota-mercegi.js` her adımı tarar), besteci tanıtımı (136, `BES`: yeni besteci eklenince oraya da yaz; yalnız emin olunan bilgi), 48 ders, sözlük, hoca notu, "Bu parçayı öğret", "Bu yeri çöz", günlük program, eserine hazırlan, sönen ipucu (81), öğrenme izi ve "Sıradaki" (84), kart hızları (88), hız yolu: beklerken kendiliğinden artan hız, ölçü ölçü hız, bölümden bütüne (92), kendini dinle: her bekleyen çalışın kaydı, ölçü ölçü tempo, ilk ve son çalış (93), "Unutmadan": bütün parçalardan günlük kısa tekrar turu (94), nota okuma: süre ve karışan notalar, "Bana göre" alıştırma, İlerleme'de porte kartları (95). "Ritim vur → Parçandan": çalışılan eserin ölçülerinin ritmi (101). Tam ekran iPhone güvenli alanı (saat çubuğu, çentik, alt çizgi) ve eski kısa eserlerde 6/8, 9/8, 12/8 yazımı (102). Dosya açma 162 gerçek MusicXML/MIDI ile bağımsız okuyucuya karşı ölçüldü (161 birebir, 1 eserde %2 eksik), bozuk ve kötü niyetli dosya ve yedek denendi (103). Açılış donması yarıya indi, ritim, doğaçlama ve nota alıştırmaları sıradaki pasajı izliyor, parmak hesabı bitince ekran klavyesindeki işaretin kaybolması düzeldi (104). Arama bilinen öbür adları tanıyor (Träumerei, Pathétique, Moonlight…); açılan eser "Şimdi ne çalalım"da öneriliyor (105). Web MIDI olmayan iPhone ve iPad'de "Piyanoyu bağla" nedenini ve yolları söylüyor (106). Dinlenen ses girişinin adı görünüyor, kablo takılıp çıkınca yeni girişe geçiliyor; "Seni beklerim" sanal piyanistle uçtan uca sınanıyor: temiz koşulda takılma yok, gürültülü odada 30 adımda 1 (107). Tablet ve bilgisayarda çalarken sade görünüm: nota büyük, Bitir/Dinle/Geç altta sabit (108). Telefonda "Sessiz çalışıyorum": ses çıkmaz, duymayı gerektiren işler kalkar (109). Görsel düzen: telefonda Çal üst alanı tek sıra, Bugün'de eser adı bir kez ve yedek hatırlatması programın altında, parça listesinde zorluk yazının altında (110). Bekleyen çizgide sona gelince sonuç kartı (doğruluk, yıldız, ilerleyen ölçü, sıradaki), çalarken seri sayacı ve doğru notada ışıma (111). Schumann Gençler İçin Albüm'den 7 parça ve Field Nokturn No. 5 (128); her nota kaynağın MIDI'siyle karşılaştırıldı. Eser ekleme akışı: Mutopia `.ly` → `dinle.ily` ile döküm → dönüştürücü → `tamlar` + zorluk tablosu + Popüler + README künyesi. Unutma: minör eserde `mn:1` (yoksa hoca notu majör der), öğüt için `ho`, yavaşlayan bölüm (`gn`) için `gnm` (129) (araçlar depoda değil, oturumun geçici klasöründe). Gerçek telefondan bildirilen hata: listelerde yazı dışına dokunmak çalışmıyordu (basılıyken küçülen düğmenin satır katmanı daralıyordu); `satir-dokunma` sınaması korur. Satırı kaplayan yeni düğmeye basılıyken dönüşüm verilmez (127). Serbest alıştırma kartları küçültüldü, kartın her yeri başlatır (126). Atölyeye "Gam ve ton" bölümü (adımlar, donanım, tonun akorları), çaldığın eserin tonu ve akorları (125). Kuramda sıradaki adaylar: aralık adları, ölçü sayısı ve nota süreleri aynı dokunarak-deneme biçimiyle. Akor atölyesi: adın nereden geldiğini tuşlarda sayarak gösterir, basılan tuşları tanır, kurdurur; alıştırmalardan, derslerden ve notadaki akor açıklamasından açılır (124). Kullanıcı akor adlarının mantığını anlamadığını söyledi: kuram anlatımında önce "neden", örnek ve dokunarak deneme. Gerçek cihaz koşulları: çalışma süresinde 15 sn'den uzun ara sayılmaz, hızlı tur arka planda durur, kart yalnız ekran dönünce kapanır; serbest çalışta uzun aradan sonra notaların duyulmaması düzeltildi (123). Sessizde duyma sorusu: "Sesi aç" ya da "Soruyu atla"; yedek birleştirmede favori, rekor ve rozet kaybı düzeltildi (122). Alıştırmalarda belirgin doğru/yanlış, seri ve tur sonu kartı; eser kartında "Çalışmaya başla" altta sabit (121). Sonuç kartı açıkken ilk notayı çalmak yeniden başlatır ya da sıradaki yere geçirir; iPad'e uzanmak gerekmez (120). İlerleme'de son 14 günün dakika grafiği (hedef çizgisi, geçen haftayla karşılaştırma) ve Otomatik/Açık/Koyu görünüm seçimi (119). Karşılamada günlük hedef halkası (10–30 dk) ve gün serisi; serbest alıştırmalar simgeli kartlar (118). Favoriler (kalp, raf, cihaz aktarımında) ve parçaları art arda dinleten küçük çalar (117). Dersler açılır bölüm kartlarıyla bir yol; ders ve bölüm bitince, rekor kırınca konfeti; yeni rozet bildirimi (116). Mikrofonla akorda eksik nota söylenir ve bir basış daha beklenir; ilgisiz vuruştaki sahte benzerlikler sayılmaz (115). Bugün'de "Hızlı tur": 1 ya da 3 dakikalık piyanosuz karışık oyun (nota, tuş, akor, süre, işaret), seri ve rekor (114). Metronomla çalışta da sonuç kartı ve İlerleme'de dokuz rozet; metronomla geçen süre de çalışma sayılır (113). Çal sayfasında başlıklı paneller; tablet ve bilgisayarda "Başla" altta sabit (112). Bugün'de tek "Şimdi ne çalalım?" kartı, telefonda katlı plan ve küçük bant (96), Çal'da seyrek araçlar "Diğer araçlar" altında (97), doğaçlama: akor döngüleri ya da çalışılan parçanın akorları üstünde serbest ezgi, güçlü vuruş geri bildirimi, kaydı dinleme (98), yankı (kulaktan tekrar, adım adım uzar) ve soru-cevap (99). Güncellemede sesler artık silinmiyor, ana ekrana eklemeden önce yedek uyarısı, kalıcı depolama isteği (100). Bir yıllık veri 325 KB ölçüldü.
- **Çalma:** Seni beklerim (75), cümle molası (76), beklerken dinle ve öbür el eşliği (77), süzülen çizgi (83), ilk notayla başlama (87, 89), keyifle çal, serbest çal, pedal çalış, ezgi yaz, akorlardan eşlik.
- **Ekran:** nota sayfası, parmak boyu klavye (80), yan telefon düzeni (85, 86), logo ve ana sayfa (78), seçim menüsünün engellenmesi (79).
- **Ses:** gerçek piyano kayıtları, kendi pedalı ve ezgi dengesi (82).
- **Doğruluk:** nota ve akor adları bütün eserlerde denetlendi (90), 1746 hazırlık kartı tarandı (90).
- **Güvenilirlik:** ikinci kopya (kasa), kendiliğinden kurtarma, birleştirerek yükleme ve geri alma, yedek hatırlatma, sorun özeti (91).
- **Altyapı:** sınamalar, sürüm aracı ve bu belgeler depoya alındı (90 sonrası).

## Ölçülüp karar verilenler (131)
- Safari motorunda her ekrandaki her düğmeye gerçek dokunuş (telefon ve tablet, ~1500 dokunuş): sorun yok. Düğme stili değişmeden yinelenmesin.
- Dışarıdan veri: aktarma bağlantısı ve nota dosyası tuzak denemesinden temiz geçti; elle değiştirilmiş yedekteki iki alan süzüldü (`suz`, `sinama/ozellik/kayit-guvenligi.js`).
- İçerik güvenlik kuralı (CSP) eklenmedi: ses dinleme `blob:` adresinden yüklenir, Safari'de mikrofonu bozma riski buradan sınanamıyor; uygulamada dış kaynak yok.
- Açılış hızı (işlemci 4 kat yavaş): boyama ~0,3 sn, hazır ~0,6 sn; 40 kayıtlı parçayla ~1,2 sn. Şimdilik iş gerektirmiyor.
- Tablette mikrofon açıkken çalma görünümü `odak` sınıfıdır, mikrofon kapalıyken ekran klavyeli `elk`: görsel sınamada ikisine de bak (137). Kullanıcı iPad'i piyanoda **yan** tutuyor (138'de söyledi): görsel denetimde önce yan tableti (1080×810) kullan.
- 142: yan tablette "Seni izlerim" de `odak` görünümünde. Yan tutuşta atölye, hızlı tur, ritim pedleri ve metronom denetlendi, sorun yok. Yedek hatırlatması yeterli bulundu (Apple'da 2 çalışma günü, sonra her 4; "Sonra" erteler).
- 143: Bugün'de "Neler yapabilirsin?" (`#neler`, `nelerAc`). Kullanıcıya görünen yeni bir özellik eklenince oraya bir satır eklemeyi düşün; 5-6 satırı geçirme.
- 144: "Yolculuk" (oyun hissi; kullanıcı "sen karar ver" dedi, deneme sürümü). `yolPlan/yolHal/yolBasla/yolBitti`, kayıt `D.yol[ad][durak]=0..3`. Kilit yalnız bölümler arası; yıldız temiz çalışa, hıza değil. Geri bildirim gelmeden büyütme (harita süsü, puan, ritim oyunu ekleme).
- 145: mikrofon aynı sesi bir anda iki kez bildirince ikincisi sıradaki adıma yanlış yazılıyordu (`sinama/ozellik/mikrofon-cift.js`). Yolculuk durakları örnek sesle ölçüldü (Gymnopédie, Gnossienne, Menuet, Arabesk, Für Elise: kusursuz çalışa 3 yıldız). "Çınlayan sesi yok say" kuralı gerekmedi, ekleme. Gymnopédie'de kalın sesin üstündeki akor bazen ikinci basışta duyuluyor (algılayıcı; değiştirilmedi).
- Taşıma: kullanıcı depoyu gizli istiyor. Cloudflare hazırlığı depoda (`wrangler.jsonc`, `.assetsignore`, `_headers`); kullanıcı GitHub iznini verdi, uygulamayı oluşturmayı sonraya bıraktı. Depo, yeni adres doğrulanmadan gizlenmemeli.
- 146: 20 yeni eser (Schumann Op. 68 No. 3–7 ve 11–14, Bach küçük prelüdler BWV 933–943; Mutopia, CC BY-SA 4.0), kaynağın MIDI'siyle nota nota uyuşuyor. Zorluk tahminle değil `zorla()` hesabıyla. Parçalar'da "Setler" rafı (`SETLER`, `setCiz`, `sinama/ozellik/setler.js`). BWV 926 kütüphanede zaten vardı: yeni eser eklemeden önce `tamlar` içinde BWV/opus numarasını ara.
- 147: Sözlük altı konuya ayrıldı (`SZK`, `sozListe`); sesi olan terim listeden ▶ ile dinlenir (`szDuy`), 107 terimin 90'ında ses var. Yeni terim eklerken `SZK`'da bir konuya yaz (`sinama/ozellik/sozluk.js` denetler). Ders başlıkları iki bağımsız sütun (açılınca boşluk kalmaz).
- 148: parça kartında "Bu notada karşına çıkacaklar" (`imBul`, `IMLER`, `sinama/ozellik/isaretler.js`): işaret, geçtiği ölçüler, o ölçüyü dinle/çalış. Yalnız veride yazılı olan gösterilir; nokta ve üçleme dizgiden (`ntOf().E`) okunur. Dikkat: notasyon kaydındaki `p` pedal değil arpejdir ([porte, zaman]).
- 149 (kullanıcının gerçek cihazından hata): iPad USB kabloyla bağlıyken Safari tuşları okuyamıyor, mikrofon kapalıyken çalışma sessizce ekran tuşlarını bekliyordu. Kullanıcı KABLODAN okunmasını istiyor (kalıcı istek). Yapılan: tablette `#giris` uyarısı (seçim `D.giris`), Safari'de `kabloAnlat` adımları (MIDIWeb Browser, App Store id6757226617, iPadOS 17.6+, adres kayıtlarla kopyalanır), Web MIDI'li tarayıcıda kendiliğinden bağlanma, piyano görününce mikrofon kapanır (`sinama/ozellik/giris.js`). Piyano SoundMae, USB-B kablo + USB-C dönüştürücü. DOĞRULANMADI: MIDIWeb Browser'ın bu piyanoyla çalışması. Olmazsa sıradaki yol: Swift Playgrounds ile CoreMIDI köprülü küçük bir uygulama (WKWebView).
- 150: kablo yolu sağlamlaştırıldı: MIDI davul kanalı (10) tuş sayılmaz, 30 ms içinde aynı tuş bir kez sayılır (çift kanal/giriş), bağlanınca `#mdt` onayı ve ilk tuşta "Duyuyorum" (`sinama/ozellik/kablo-midi.js`). Hepsi sahte MIDI ile sınandı; gerçek piyano ve MIDIWeb Browser hâlâ doğrulanmadı.
- 151: Bugün yatay tablette (≥1000px) iki sütun (`.bgs`/`.today` ızgarası), programın "Başla"sı adım listesinin üstünde; "Bugünün işareti" kartı (`gblCiz`, `#gbl`): çalışılan eserden bir işaret, o ölçünün sesi, oradan çal; yoksa sözlükten sesli terim (`sinama/ozellik/bugun.js`).
- 152: Hanon 1-5 (`HN5`, kalıptan üretilir; kalıp ve parmaklar basılı notanın taramasından okundu, RH C4 / LH C3 yani kitaptan bir oktav yukarıda), "Isınma: Hanon" seti, akor adı gösterilmez, öneriye girmez (`sinama/ozellik/hanon.js`). 6-20 aynı yolla eklenebilir. Takvimde hedef yazısı sütunların üstüne alındı.
- 153: çalma anı karşılığı: doğru notada tuştan ışıltı (`isilti`, `#isk`), 5'ten sonra "art arda" sayacı (`#ard`), 10/25/50 kutlaması, eser rekoru `D.rek`; yanlış ve "Geç" sessizce sıfırlar; İlerleme'den kapatılır (`D.efk`), az hareket ayarında ışıltı yok (`sinama/ozellik/art-arda.js`). Yalnız "Seni beklerim" kipinde (yolculuk dahil). `D.rek` yedek birleştirme ve cihaz taşımada (`rekKat`). Kimlik çakışmasını `denetle.py` yakalar. Açık: 145-152'de README kaynakları atlanmıştı, bu sürümde tamamlandı; `D.giris` ve `D.efk` cihaza özel, taşınmaz.
- 154: şelale görünümü (`yagCiz`, `#yag`, `D.selale`; `sinama/ozellik/selale.js`): yalnız piyano başındaki odak düzeninde (kablo ya da mikrofon, tablet), "Seni beklerim"de; yer ve parmak ekran klavyesinden okunur, nota alanı kaydığından tuval `scrollLeft` ile sabitlenir. 153'teki ikinci sayaç kaldırıldı: üst üste sayacı zaten `ktSeriYaz` ile vardı; 10/25/50 büyümesi, ışıltı ve rekor ona bağlandı. Yeni bir gösterge eklemeden önce `ktSeriYaz`, `parla`, `kutla` gibi var olanları ara. Açık: şelale metronom kipinde yok.
- 155: Dersler'de "Müzik zaman şeridi" (`DONEM`, `zmCiz`, `#zmn`; `sinama/ozellik/zaman.js`): besteciler dönem dönem, ortak 1640-1950 ekseninde, dönemin çalınışı ve sesli örneği, bestecinin parçalarına geçiş. Bilgi `BES`'ten; tarihi olmayan Türk bestecileri çubuksuz. Yeni besteci eklenince `DONEM.kim` listesine yaz. Dönem renkleri renk körlüğü denetiminden geçti. Şelale metronom kipinde de çalışır.
- 156: doğaçlama durunca çalınanın resmi (`jmResim`: akor notası yeşil, geçiş pembe) ve "Notaya dök ve sakla" (`jmDok`): ezgi sağ elde, döngünün akorları sol elde, `midNota` ile basılı notaya; Notalarım'a kaydedilir (`t[16].jam`). En yakın sekizliğe yuvarlar, en çok 32 ölçü (`sinama/ozellik/notaya-dok.js`). Açık: gerçek çalışta yuvarlamanın ne kadar doğru durduğu bilinmiyor.
- 157: doğaçlama görevleri (`GOREV`, `gvOlc`, `D.dog`; `sinama/ozellik/gorev.js`): kök, yalnız akor notası, uzun-kısa-kısa, cümle tekrarı, komşudan akora; durunca kayıttan 1-3 yıldız. Yalnız serbest kipte, en az dört ölçü. Yıldız yedek birleştirme ve taşımada (`gvKat`). Dikkat: açılışta kayıt temizlerken çağrılan işlevler `const` olamaz (sınama yakaladı). Açık: ölçütlerin gerçek çalışta ne kadar adil olduğu bilinmiyor.
- 158: Bugün'ün tepesinde beş kısayol kutusu (`kkCiz`, `#kesf`; `sinama/ozellik/kisayol.js`): ısınma (sıradaki Hanon), doğaçlama (sıradaki görev), hızlı tur, günün bestecisi (zaman şeridinde açılır), setler. 145-157'de eklenenler sayfa dibinde kalıyordu. Yeni özellik eklerken yeni kart yerine önce kutuya bağlanıp bağlanamayacağına bak. Dikkat: yeni üst düzey ad vermeden önce `grep`; `denetle.py` çıktısının tamamını oku (çakışan `const` sözdizimi hatası olarak üst satırda yazılır). Açık: kullanıcı hangi özellikleri kullandığını henüz söylemedi.
