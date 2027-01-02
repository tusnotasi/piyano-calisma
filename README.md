# Piyano çalışma

Dijital piyanoya MIDI ile bağlanan, çalışı dinleyip nota, ritim ve dokunuş geri bildirimi veren tek sayfalık çalışma aracı.

Kabloyla bağlantı için Web MIDI destekleyen bir tarayıcı gerekir (iPad’de Safari desteklemez; “MIDIWeb Browser” gibi ayrı bir tarayıcı gerekir, o uygulama burada sınanmadı); öbürlerinde mikrofon ya da ekrandaki tuşlar kullanılır. Kayıtlar yalnızca kullanılan cihazda durur.

## Dersler

Sıfırdan başlayan 48 kısa ders: klavye, nota okuma, ritim, gamlar ve tonlar, akorlar, anlatım, eser çözme. Metinler, örnekler ve sorular bu uygulama için yazıldı. Derslerde gösterilen kısa alıntılar uygulamadaki tam eserlerden gelir.

Dersler sayfasındaki **Müzik zaman şeridi** uygulamadaki bestecileri Barok’tan 20. yüzyıla dönem dönem gösterir; her dönemin nasıl çalındığı ve kısa bir sesli örneği vardır.

## Popüler eserler

Parçalar sekmesinde Popüler, Setler (koleksiyonlar), Hepsi, Notalarım ve Favoriler rafları vardır. Popüler rafındaki 53 eser elle seçildi: Ay Işığı Sonatı’nın üç bölümü, Chopin noktürnleri ve valsleri, Satie’nin Gnossienne’leri, Liszt’in Aşk Rüyası ve La Campanella’sı, Türkiye’den sevilen ezgiler. Sıralama resmî bir listeden gelmez. Bestecisi yaşayan ya da hakları süren parçaların (River Flows in You, Nuvole Bianche, Interstellar gibi) notaları telifli olduğu için burada yer almaz; uygulama onların yerine hazırlık olacak kamu malı eserleri gösterir.

## Kendi notanı aç

MusicXML (`.musicxml`, `.xml`, `.mxl`) ve MIDI dosyaları cihazda okunur, hiçbir yere gönderilmez ve yalnız o tarayıcıda saklanır. Açılan eser öbürleri gibi çalışılır. Okuyucu, 21 gerçek dosyada bağımsız yazılmış ikinci bir okuyucuyla karşılaştırıldı. PDF ve fotoğraf okunmaz; nota tarama uygulamasıyla MusicXML’e çevrilmiş dosya açılır. Birden çok dosya seçilirse ad sırasıyla uç uca eklenir.

MIDI dosyasında yalnız hangi tuşun ne zaman basıldığı yazar; eller, nota değerleri, sesler, anahtarlar, eksik ölçü ve nota adları uygulamada hesaplanır. Notadan üretilmiş 75 gerçek MIDI dosyasında okunan notaların %99’u doğru ele, %94’ü basılı notadaki değerle, %97’si aynı adla yazıldı; eksik ölçü 75 dosyanın 63’ünde doğru bulundu, açarken değiştirilebilir. Eller dosyada ayrı değilse (118 eserde denendi) notaların yaklaşık %93’ü doğru ele düştü. Metronomsuz çalınmış kayıtlar notaya çevrilmez.

Taranan notada yanlış olabileceği için uygulama göze çarpan ölçüleri gösterir: tutmayan süre, boşluk, çakışan ses, uzağa sıçrayan nota, benzerinden tek notayla ayrılan ölçü. Notaya dokunup doğru tuşa basınca nota değişir; ölçü başka bir ölçüden kopyalanabilir. Uygulamadaki eserlere bilerek eklenen yaklaşık 3200 yanlışın yarıdan biraz fazlası bulundu (eksik akorda onda yedi, kaymış tek notada onda üç); düzgün notada ölçülerin yaklaşık %6’sı boşuna gösterildi. Gerçek tarama çıktısıyla denenmedi, dinleyerek kontrol gerekir.

## Değişen ölçüler

Eser içinde ölçü değişebilir (4/4, 2/4, 3/4 gibi), kadanslar daha uzun ölçülere yayılabilir. Çizim, metronom vurgusu, çalma çizgisi ve değerlendirme aynı zaman çizelgesini kullanır; kısa ölçü satırda da kısalığı kadar yer tutar.

## Akor adları

Notanın üstündeki akor adlarını uygulama kendi çıkarır: her vuruştaki notalara en iyi uyan akoru, değişim bedelini de hesaba katarak arar (Viterbi). Yöntemin ayarı, uzman çözümlemesi yayımlanmış 16 eserle karşılaştırılarak yapıldı; bu çözümlemeler ([DCML](https://github.com/DCMLab)) depoda ya da uygulamada yer almaz. Uygulamanın emin olmadığı akorlar soluk yazılır.

## Logo

İşaret hem P harfi hem de içi boş bir ikilik notadır: sap, nota başının en sol noktasından teğet iner. İçindeki kırmızı, sıradaki notanın yanışıdır. `simge.svg` ana kaynaktır; `simge-180.png` iPhone ve iPad, `simge-maske.png` Android ana ekranı, `paylas.png` bağlantı önizlemesi içindir.

## Parmak boyu klavye

Telefonda ve tablette, piyano ya da mikrofon bağlı değilken çalmaya başlayınca ekran bir çalgıya dönüşür. Her elin kendi klavyesi vardır, tuşlar hiçbir eserde 40 pikselden dar değildir. Klavye müziğin gittiği yere kayar; tek klavyeye sığmayan geniş akorlarda kalan notaları izler. Ekran yan çevrilince iki klavye yan yana gelir. Piyano bağlanınca büyük nota görünümüne dönülür.

## Çalma kipleri

- **Seni beklerim** (varsayılan): çizgi sıradaki notada durur, doğru nota çalınınca ilerler. Takılınca notanın yeri tarif edilir ve sesi çalınır. Sonunda en çok aranan ölçü söylenir; yarıda bırakılan yer hatırlanır.
- **Seni izlerim**: çalan kendi hızında gider, çizgi onu izler.
- **Metronom**: sabit hız; parça oturduktan sonra, isteyene.

Tablette piyano başındayken (kablo ya da mikrofon) **Şelale görünümü** seçilebilir: notalar ekran klavyesinin üstüne çubuk olarak iner ve çalınana kadar çizgide bekler.

Kip her eser için ayrı hatırlanır. Günlük program, öğretme ve çözme adımları da seçilen kipte yürür.

## Kapaklar ve eksik ölçü

Her eserin kapağı kendi ilk notalarından çizilir: yatay eksen zaman, dikey eksen yükseklik; açık renk sağ el, koyu renk sol el. Zemin rengi dönemden gelir. Eksik ölçüyle başlayan 40 eserde baştaki sus kaldırıldı; notaların birbirine göre zamanı değişmedi.

## Akorlardan eşlik

Parçalar → Notalarım’da yazılan akor dizisinden (La m Fa Do Sol, Am F C G, ölçü çizgili ya da sözlü akor sayfası) iki elin notası üretilir. On bir tarz var: uzun akorlardan on altılık arpeje, dördü yalnız sol el. Sağ eldeki akorlar en az hareketle birbirine bağlanır; ton, ses adları ve pedal akorlardan çıkar. Uygulama şarkı akoru içermez; yazılan akorlar cihazda kalır.

“Ezgi yaz”da sol eli uygulama çalar, sağ elle çalınan ezgi notaya dökülür; bir bölüm seçiliyse yalnız orası yeniden yazılır. Uygulamadaki 106 eserin ezgisiyle ve yapay zamanlama sapmasıyla (35 ms) ölçüldü: dakikada 60 vuruşta notaların yaklaşık %99’u, 90 vuruşta %94’ü doğru yere yazıldı. Gerçek bir çalıcıyla ölçülmedi.

## Pedal

Pedalın nerede basılıp nerede değişeceği notadan hesaplanır: karışan sesler, yeni gelen bas, akor değişimi ve pedalsız kopacak sesler birlikte tartılıp en uygun bölünme aranır. Ayarı, pedal işareti basılmış 11 eserle ([Chopin ilk baskıları](https://github.com/pl-wnifc/humdrum-chopin-first-editions) dahil) yapıldı; bu eserlerde basılı pedal başlarının ortalama yaklaşık %86’sı bulundu. Ayarda ayrı tutulan eserlerde ortalama yaklaşık %69’du. Pedalda tek doğru yoktur. Bach ve çağdaşlarında pedalsız, klasik dönemde az pedalla çalma önerilir ve çizgi gösterilmez. “Pedal çalış”ta notaları uygulama çalar, yalnız ayak çalışılır; kabloyla çalarken gerçek pedalın zamanlaması da yorumlanır.

## Parmak önerisi

Basılı numarası olmayan notaların parmaklarını uygulama önerir: elin açıklığını, başparmak geçişini, siyah tuşları, yer değiştirmeyi ve sonraki notaları birlikte tartıp en rahat diziyi arar. Yöntemin ayarı, yayımlanmış parmak numarası bulunan 35 eserle ve okul gam parmaklarıyla karşılaştırılarak yapıldı. Ayar sırasında görmediği eserlerde önerilerin üçte ikiye yakını basılı numarayla aynı, onda dokuzundan fazlası en çok bir parmak farklı çıktı. Parmakta tek doğru yoktur: öneriler mavi, basılı numaralar gri, elle yazılanlar siyah görünür ve hepsi değiştirilebilir.

## Serbest çal

Metronomsuz çalışta uygulama çalanı izler: her notada olası bütün yerler yeniden tartılır (sıradaki nota, atlanan ya da yanlış nota, geri dönüp yeniden başlama; Viterbi). Bitince en olası yol üzerinden yanlış notalar, duraksamalar, geri dönüşler ve ölçü ölçü hız çıkarılır. Yanlış nota basan, duraksayan ve geri dönen sanal çalışlarla 140 eserde denendi: kusurların yaklaşık %99'u bulundu, doğru notaların binde birinden azı yanlış sanıldı. Mikrofon için piyano kayıtlarından üretilen yankılı ses kullanıldı: 51 eserde duyulan notaların yaklaşık %99'unda yer doğruydu. Gerçek piyanistle denenmedi. Aynı ezginin iki yerde geçtiği eserlerde ortadan başlanırsa ilk farklı notaya kadar öbür yeri gösterebilir.

## Eserine hazırlan

Piyano yokken, eserin sıradaki yerinden kartlar üretilir: dinle, notaları bul, ritmini iki pedde vur (doğru notaları uygulama çalar), çalan ölçüyü notadan seç, akoru tanı, değişik notayı duy, sonraki ölçüyü bul. Vuruşlar notalarla sıra bozulmadan eşlenir; sabit gecikme (hoparlör, kulaklık) ortanca farkla düşülür.

## Bugünün programı

Plan eserin o günkü hâlinden çıkar: ölçü ölçü hata oranı, bölümler, bölümlerin son yoklandığı gün, hız ve tekrar günü gelmiş eserler. Sıra bir piyano dersinin genel düzenidir: ısınma, dünkü yer, yeni yer, takılınan ölçü, araya başka iş, sonunda baştan çalmak. Oturan bir bölüm 1, 3, 7, 14 ve 30 gün sonra yeniden yoklanır. Düzenin öğrenmeye etkisi bu uygulamada ölçülmedi.

## Eserin haritası

Bölümler (A, B, A′) notadan çıkarılır: ölçüler nota, aktarım ve ezgi çizgisi bakımından karşılaştırılır, yinelenen kümelere ve çift çizgilere en uygun bölünme aranır. Biçimi bilinen 24 eserde bölüm başlarının yaklaşık %95'i doğru bulundu. Bölümün tonu yalnız belirgin olduğunda yazılır.

## Zor yerler

“Bu yeri çöz” çalışmaları (blok el yerleri, uzun–kısa ve kısa–uzun ritimler, kümeler, sondan başa, geçiş geçiş) seçilen ölçünün notalarından ve önerilen parmaklardan o anda üretilir. İlk ve son çalış karşılaştırılır.

## Geliştirme

Çalışma kuralları `CLAUDE.md`, plan `ROADMAP.md` içindedir. Sınamalar: `python3 sinama/denetle.py`, `node sinama/kos.js ozellik`, `node sinama/kos.js temel`, bütün eserler için `node sinama/kos.js tarama`. Playwright ve Chromium gerekir.

## Doğaçlama

**Görevler:** her turda tek hedef (kökten başla, yalnız akor notaları, uzun-kısa-kısa, cümleni tekrarla, komşudan akora); durdurunca kayıttan ölçülüp yıldız verilir.

Durdurunca çaldığın ezginin resmi çıkar (akorun kendi notaları yeşil, geçiş notaları pembe). **Notaya dök ve sakla** ezgini sağ elde, döngünün akorlarını sol elde basılı notaya çevirip Notalarım’a koyar; süreler en yakın sekizliğe yuvarlanır.

Bugün → Serbest alıştırma → Doğaçlama. Uygulama bir akor döngüsü (ya da çalıştığın parçanın ilk akorlarını) döner, sen üstüne ezgi kurarsın. **Yankı**: uygulama kısa bir ezgi çalar, aynısı tekrarlanır; iki doğruda ışıklar söner ve cümle uzar. **Soru-cevap**: uygulama sorar, kullanıcı kendi cevabını kurar. Akorun notaları tuşlarda yeşil gösterilir; bitince güçlü vuruşlarda kaç notanın akorun kendi notası olduğu söylenir ve kayıt geri dinlenebilir.

## Ritim

Bugün → Serbest alıştırma → Ritim vur. Hazır kalıpların yanında **Parçandan** seçeneği, çalışılan eserin birbirinden farklı ve en çok düşündüren dört ölçüsünün ritmini vurdurur.

## Ses

`piyano/` klasöründeki kayıtlar: Salamander Grand Piano, Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Dosyalar [@audio-samples/piano-velocity8](https://www.npmjs.com/package/@audio-samples/piano-velocity8) paketinden alındı; kısaltıldı, ses düzeyi ayarlandı ve MP3'e çevrildi.

## Notalar

Hanon’un “Usta Piyanist” kitabındaki (1873, kamu malı) ilk beş egzersiz uygulamada kalıptan üretilir ve kitaptakinden bir oktav yukarıda yazılır. Kalıplar ve parmak numaraları, [LibreAria/hanon](https://github.com/LibreAria/hanon) deposundaki basılı nota taramasından okundu; o deponun kodu ya da dosyaları kullanılmadı.

Uygulamada “tam eser” olarak geçen parçaların notalarının çoğu [Mutopia Project](https://www.mutopiaproject.org/) arşivindeki dizgilerden alındı. Eserlerin kendisi kamu malıdır; dizgilerin bir bölümü kamu malı ya da CC0, bir bölümü aşağıdaki lisanslarla paylaşılmıştır. Hepsi uygulamanın nota biçimine çevrildi; bazılarında dizgi yanlışları düzeltildi ve eller porteye göre yeniden ayrıldı.

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): Schumann Op. 15 No. 2, 3, 4, 6 (Ying-Chun Liu); Mendelssohn Op. 19 No. 6, Liszt S. 172 No. 1, No. 3 ve No. 4 (Ryan Prince).

[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): Satie Gnossienne No. 1 (Knute Snortum), No. 2 ve No. 3 (Frédéric Duperray); Beethoven Op. 27 No. 2, üç bölüm (Stewart Holmes); Chopin Op. 9 No. 1 ve Op. 72 No. 1 (Benjamin D. Esham), Op. 9 No. 2 (Renato Biolcati Rinaldi); Rahmaninov Op. 3 No. 2 (Petro Kostandy); Mozart K. 545, üç bölüm (Alejandro Sierra); Bach BWV 988 Arya (JD Erickson); Schumann Op. 68 No. 1, 2, 8, 9, 10, 16, 18 (Philippe Hézaine); Field Nokturn No. 5 (Alex Schreiber); Schumann Op. 68 No. 3–7 ve 11–14 (Philippe Hézaine); Bach Küçük Prelüdler BWV 933–943 (Hajo Dezelski). Bu eserlerin `index.html` içindeki nota verisi de aynı lisansla, CC BY-SA 4.0 ile paylaşılır.

Beş eserin (Chopin La minör Vals B. 150, Do♯ minör Nokturn Op. posth., Vals Op. 64 No. 2; Liszt Aşk Rüyası No. 3, La Campanella) notası, kendini kamu malı MusicXML arşivi olarak tanıtan [MuseTrainer library](https://github.com/musetrainer/library) deposundan alındı.

Yeni eserlerin çoğu ikinci bir kaynakla nota nota karşılaştırıldı: [Chopin ilk baskıları](https://github.com/pl-wnifc/humdrum-chopin-first-editions), Craig Sapp’in [Mozart](https://github.com/craigsapp/mozart-piano-sonatas) ve [Beethoven](https://github.com/craigsapp/beethoven-piano-sonatas) dosyaları, [DCML](https://github.com/DCMLab), [ASAP](https://github.com/fosfrancesco/asap-dataset). Bu kaynaklar yalnız denetim için kullanıldı, depoda ya da uygulamada yer almaz. Gnossienne No. 2 ve 3, La minör Vals, Teselli No. 3, Aşk Rüyası, Rahmaninov Prelüdü, Goldberg Aryası, Schumann Op. 68 parçaları ve Field Nokturnu için ikinci kaynak bulunamadı; bu son sekizinde çevirinin kendisi, dizginin ürettiği MIDI ile nota nota karşılaştırıldı.

Sarı Gelin, Üsküdar’a Gider İken, Kimseye Etmem Şikâyet, Fikrimin İnce Gülü, Hatırla Ey Peri, Bella Ciao ve orta düzey Kanon bu uygulama için yazılmış piyano düzenlemeleridir. Türk eserlerinin ezgileri [SymbTr](https://github.com/MTG/SymbTr) ile karşılaştırıldı; ezgiler halk ezgisi ya da hakları sona ermiş eserlerdir. Kalan parçalar da bu uygulama için yazılmış kısa ya da sadeleştirilmiş düzenlemelerdir.
