# Piyano çalışma

Dijital piyanoya MIDI ile bağlanan, çalışı dinleyip nota, ritim ve dokunuş geri bildirimi veren tek sayfalık çalışma aracı.

Kabloyla bağlantı için Web MIDI destekleyen bir tarayıcı gerekir; öbürlerinde mikrofon ya da ekrandaki tuşlar kullanılır. Kayıtlar yalnızca kullanılan cihazda durur.

## Dersler

Sıfırdan başlayan 48 kısa ders: klavye, nota okuma, ritim, gamlar ve tonlar, akorlar, anlatım, eser çözme. Metinler, örnekler ve sorular bu uygulama için yazıldı. Derslerde gösterilen kısa alıntılar uygulamadaki tam eserlerden gelir.

## Akor adları

Notanın üstündeki akor adlarını uygulama kendi çıkarır: her vuruştaki notalara en iyi uyan akoru, değişim bedelini de hesaba katarak arar (Viterbi). Yöntemin ayarı, uzman çözümlemesi yayımlanmış 16 eserle karşılaştırılarak yapıldı; bu çözümlemeler ([DCML](https://github.com/DCMLab)) depoda ya da uygulamada yer almaz. Uygulamanın emin olmadığı akorlar soluk yazılır.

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

## Ses

`piyano/` klasöründeki kayıtlar: Salamander Grand Piano, Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Dosyalar [@audio-samples/piano-velocity8](https://www.npmjs.com/package/@audio-samples/piano-velocity8) paketinden alındı; kısaltıldı, ses düzeyi ayarlandı ve MP3'e çevrildi.

## Notalar

Uygulamada “tam eser” olarak geçen parçaların notaları [Mutopia Project](https://www.mutopiaproject.org/) arşivindeki kamu malı ve CC0 dizgilerden alındı. Şunların dizgisi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ile paylaşılmıştır: Schumann Op. 15 No. 2, 3, 4, 6 (Ying-Chun Liu); Mendelssohn Op. 19 No. 6, Liszt S. 172 No. 1 ve No. 4 (Ryan Prince). Dizgiler uygulamanın nota biçimine çevrildi. Diğer parçalar bu uygulama için yazılmış kısa ya da sadeleştirilmiş düzenlemelerdir.
