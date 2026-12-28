# Piyano: çalışma kılavuzu

Dijital piyano öğrenen ve çalışan biri için tek sayfalık web uygulaması. Yayın: https://tusnotasi.github.io/piyano-calisma/ (GitHub Pages, `main` dalı). Neyin yapıldığı ve sırada ne olduğu `ROADMAP.md` içindedir; işe başlamadan önce onu oku.

## Amaç

Uygulama bir araç değil, iyi bir piyano hocası gibi davranır: seviyeyi bilir, sıradaki yeri söyler, takılınca yardım eder, oturdukça yardımı geri çeker.

- Hedef kullanıcı orta düzey eser çalan, teoriyi sıfırdan öğrenen, dijital piyanosu olan biridir. Çoğu zaman piyanonun başında değildir; telefonda parmakla çalışır. Telefon ve tablet (Safari) önce gelir.
- **Kullanıcı çizgiyi kovalamaz, çizgi onu bekler.** Süreyi kullanıcının ilk notası başlatır. Sabit tempo ancak kullanıcı isterse vardır. Yeni özellikler bu ilkeyi bozmaz.
- Gerçek piyano sesi, basılı nota görünümü, zıplamayan çizgi, sade ve özenli ekran.

## Geliştirme ilkeleri ("iyileştirip geliştirmeye devam et" denince)

* Yalnızca mevcut hataları düzeltmekle yetinme. Yaratıcı düşün, yeni özellikler geliştir ve uygulamanın potansiyelini artır.
* Kendini küçük değişikliklerle sınırlandırma. Gerçekten faydalı olacaksa kapsamlı mimari, işlevsel ve görsel değişiklikler gerçekleştir.
* Kullanıcının henüz düşünmediği ancak faydalanabileceği yenilikleri keşfet ve uygula.
* Uygulamayı sıradan bir yazılım değil, kendi alanında profesyonel ve üstün nitelikli bir ürün haline getirmeyi hedefle.
* Kullanıcı deneyimini, otomasyonu, performansı, güvenliği, doğruluğu ve tasarım kalitesini birlikte geliştir.
* Önceki geliştirmeleri dikkate al; aynı işleri tekrar ederek kullanım hakkını tüketme.
* Anlamlı fayda sağlamayan kod değişikliklerinden ve gereksiz karmaşıklıktan kaçın.
* Kapsamlı değişikliklerden çekinme ancak çalışan özellikleri ve mevcut kullanıcı verilerini koru. Gerektiğinde geri dönüş noktası oluştur.
* Veri kaybı, ek ücret, önemli güvenlik riski veya geri döndürülemez işlem söz konusu olmadıkça sürekli onay istemeden inisiyatif al.
* Yaptığın geliştirmeleri test et, sonuçlarını doğrula ve mümkün olduğunda tespit ettiğin hataları kendiliğinden gider.
* Projeye uygun bir gelişim yol haritası oluştur ve `ROADMAP.md` dosyasında güncel tut.
* Token tüketiminde verimli ol ancak tasarruf etmek uğruna önemli analizlerden, yeniliklerden ve kalite kontrollerinden vazgeçme.
* Her geliştirme turunun sonunda gerçekleştirilen iyileştirmeleri, test sonuçlarını ve sonraki geliştirme fırsatlarını kısaca bildir.

Bu talimatlar projenin kendine özgü ihtiyaçlarına göre uygulanır. Amaç yalnızca verilen komutları yerine getirmek değil, uygulamayı proaktif olarak geliştirmek ve ulaşabileceği en yüksek kalite seviyesine taşımaktır.

Bu projede bunun anlamı:

- Bir tur, `ROADMAP.md`'deki en değerli işi baştan sona bitirir. Art arda birkaç tur yalnız ekran rötuşu yapılmaz; öğretmeye, müziğe ya da güvenilirliğe geçilir.
- Kullanıcıdan gelen sorun ve ekran görüntüsü her şeyin önündedir. Şikâyetin ilkesini bul, aynı kusuru uygulamanın öbür yerlerinde de ara.
- İddia ölçüyle gelir: "bütün eserlerde", "kaç nota", "kaç milisaniye". Ölçülmeyen şey ölçülmüş gibi yazılmaz.

## Proje kuralları

- **Dil:** Arayüz, kod açıklamaları, commit mesajları, belgeler ve kullanıcıya yanıtlar Türkçe. Terim kullanılırsa kısaca açıklanır.
- **Yayım:** Doğrudan `main` dalına, pull request açılmadan. Ardından Pages derlemesinin başarıyla bittiği doğrulanır.
- **Gizlilik:** Depo herkese açıktır. Kullanıcının adı, e-postası, kişisel bilgisi, geçici yollar ve anahtarlar koda, commit'e, belgeye, bağlantıya girmez. Kullanıcı verisi yalnız cihazda kalır; uygulama hiçbir yere veri göndermez.
- **Telif:** Yalnız kamu malı ya da açık lisanslı nota eklenir, kaynağı ve lisansı README'ye yazılır. Telifli eser (River Flows in You, Interstellar gibi) uygulamaya girmez; kullanıcı kendi dosyasını açabilir. Yeni nota, olabiliyorsa ikinci bir kaynakla nota nota karşılaştırılır.
- **Bağımlılık yok:** Kitaplık, derleme adımı, dış sunucu, ücretli hizmet eklenmez.
- **Kayıtlar:** `localStorage` anahtarları `piyano-calisma-1` (ve `-yedek`, `-gun`, `-bozuk`), notalar `piyano-calisma-1-nota`. Alan adı değiştirilmez, anlamı değişen alana yeni ad verilir, eski kayıt açılabilmelidir. İkinci kopya IndexedDB'dedir (`piyano-kasa`). Yeni alan eklenince cihaz taşıma (`mvPack` ve karşılığı) ile yedek birleştirme (`ksKat`) da güncellenir.
- **Kapanış mesajı:** Kısa, dürüst, Türkçe. Ne yenilendi, nasıl kullanılır, nasıl sınandı, ne sınanmadı (gerçek telefon ve piyano burada yoktur, ses duyulmaz), bir öneri, sıradaki fırsatlar, bağlantı ve "şerit çıkınca **Yenile**".

## Mimari

Her şey `index.html` içindedir (yaklaşık 2 MB): stil, gövde, eser verisi (`<script id="tamlar">` içinde tek satır JSON), tek bir `<script>{…}</script>` bloğu. Yanında ses kayıtları (`piyano/`), yazı tipleri (`yazi/`), servis çalışanı (`sw.js`), sürüm bildirimi (`surum.json`), simgeler. Kod bölümleri `// ----` başlıklarıyla ayrılır; `grep -n "^// ----" index.html` haritayı verir. Veri satırı çok uzundur: dosyayı bütün okuma, `grep -n` ve satır aralığıyla bak.

Bilinmesi gerekenler:

- `cur()` bütün eser, `act()` seçili bölüm ve el. `F={hand,a,b}` seçim, `S` süren çalış (`mode`: step, run, serbest, hear, rec, quiz, pedal), `L` öğretme, `tmp` alıştırma, `T` günlük program, `DR` ders ya da hazırlık kartı, `D` kayıtlı her şey.
- Adımların zamanı (`s.t`) ızgara vuruşudur. Gerçek süre için hep `gz(x,t)`, tersi `zg`. Ölçü değişen ve eksik ölçülü eserlerde ikisi farklıdır.
- Tuşun adı `nnX` ve `spell` ile notadaki yazılıştan alınır; `N[p%12]` ile ad yazılmaz.
- Çalma kipleri: `kipOf()` b (bekler, varsayılan), s (izler), m (metronom).
- Ekran klavyesi `#elk` (elkKur, elkYer, elkCiz), küçük klavye `#keys`, ders klavyesi `#dk`.
- Öğrenme izi `x.og`: el ve ölçü başına 0–3. İpucu gecikmesi, İlerleme ve "Sıradaki" buradan beslenir.
- Tekrar belleği `x.mg`: ölçü başına [son gün, aralık basamağı, geçen sefer unutuldu mu]. Program ve "Unutmadan" turu ortak kullanır.
- `sw.js`: sayfa sürümlü kopyada (`piyano-N`), piyano sesleri kalıcı kopyada (`piyano-ses-1`); ses dosyalarının içeriği değişirse bu sayı artırılır.
- Uygulama iPhone'da ana ekrandan tam ekran da kullanılıyor: yeni üst, yan ve alt kenar öğeleri `env(safe-area-inset-*)` hesaba katmalı (`sinama/ozellik/guvenli-alan.js`).
- İki kullanım: piyanonun başında iPad (kabloyla bağlı dijital piyano), dışarıda ve piyanosuz telefon. İkisi ayrı ayrı değerlendirilmeli.
- Uygulama iPad'e kabloyla bağlı dijital piyanoyla da kullanılıyor. iPhone ve iPad'de Web MIDI yoktur; kablo yerine mikrofon kullanılır. Sınamalardaki tarayıcıda MIDI bulunduğu için o hâl `delete Navigator.prototype.requestMIDIAccess` ile denenir.
- Hoparlöre giden her ses `hop()` düğümünden geçmeli (sessiz çalışma bunu kısar).
- Nota okuma kaydı `D.nr`: anahtar ve perde başına [kaç kez, ms, hata ağırlığı, yazım, karışan perde, kaç kez].
- Bütün parçaları gezen hesap ana akışı tutmaz; dilimlere bölünür (`tkBul`), yavaşlatılmış işlemciyle ölçülür.
- Aynı adla ikinci bir `function` öncekini sessizce ezer; `sinama/denetle.py` yakalar.
- Safari yalnız `-webkit-` ön ekli `user-select` tanır. Dokunma olayını engellemek sesi ve `click`i bozabilir.
- Yan çevrilmiş telefon `max-height:520px`, telefon `max-width:600px` kurallarıyla ayrılır.

## Çalışma akışı

1. `ROADMAP.md`'yi ve gerekiyorsa son commit'leri oku. Geri dönüş noktası her sürümün `main`'deki commit'idir; büyük değişikliğe temiz ve gönderilmiş bir `main` ile başla, son sağlam commit'i `ROADMAP.md`'ye yaz (etiket göndermeye izin verilmeyebilir).
2. Değişikliği yap. Uzun satırlarda tam metin eşleştirip sayısını denetleyen küçük bir Python betiği güvenlidir.
3. Yeni davranış için `sinama/ozellik/` altına sınama yaz, 390 px telefon, yan telefon ve tablet görüntüsüne bak.
4. Sına (sınamalar `CIKTI` klasörüne yazar, varsayılan sistem geçici klasörü):
   - `python3 sinama/denetle.py` sözdizimi, çakışan ad, sürüm tutarlılığı, gizlilik
   - `node sinama/kos.js ozellik` ve `node sinama/kos.js temel` (uzunsa `--parca 1/3`; tek sınama için ad parçası: `node sinama/kos.js ozellik sonen`)
   - Çizim, klavye, ad ya da kart değiştiyse `node sinama/kos.js tarama`: 189 eserin tamamı
   - Dokunma, liste, satır ya da düğme stili değiştiyse `python3 sinama/safari.py` (Safari motoru) ve `node sinama/kos.js tarama her-dugme`. Chromium tek başına yetmez: 127'deki düzeltme orada geçmiş, Safari motorunda hata sürmüştü (130).
   - Davranış bilerek değiştiyse sınama güncellenir; geçsin diye gevşetilmez.
5. `python3 arac/surum.py "Kısa not"` sürümü üç yerde yükseltir. Yalnız belge ya da sınama değiştiyse sürüm yükseltilmez.
6. `ROADMAP.md`'yi güncelle, commit'le, `main`'e gönder, Pages sonucunu doğrula.

Geri dönüş: `git revert` ile yeni commit; geçmiş yeniden yazılmaz. Kullanıcıya geri giden sürümde de numara yükseltilir, yoksa cihazlar güncellemeyi görmez.
