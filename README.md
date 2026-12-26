# Piyano çalışma

Dijital piyanoya MIDI ile bağlanan, çalışı dinleyip nota, ritim ve dokunuş geri bildirimi veren tek sayfalık çalışma aracı.

Kabloyla bağlantı için Web MIDI destekleyen bir tarayıcı gerekir; öbürlerinde mikrofon ya da ekrandaki tuşlar kullanılır. Kayıtlar yalnızca kullanılan cihazda durur.

## Dersler

Sıfırdan başlayan 47 kısa ders: klavye, nota okuma, ritim, gamlar ve tonlar, akorlar, anlatım, eser çözme. Metinler, örnekler ve sorular bu uygulama için yazıldı. Derslerde gösterilen kısa alıntılar uygulamadaki tam eserlerden gelir.

## Akor adları

Notanın üstündeki akor adlarını uygulama kendi çıkarır: her vuruştaki notalara en iyi uyan akoru, değişim bedelini de hesaba katarak arar (Viterbi). Yöntemin ayarı, uzman çözümlemesi yayımlanmış 16 eserle karşılaştırılarak yapıldı; bu çözümlemeler ([DCML](https://github.com/DCMLab)) depoda ya da uygulamada yer almaz. Uygulamanın emin olmadığı akorlar soluk yazılır.

## Ses

`piyano/` klasöründeki kayıtlar: Salamander Grand Piano, Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Dosyalar [@audio-samples/piano-velocity8](https://www.npmjs.com/package/@audio-samples/piano-velocity8) paketinden alındı; kısaltıldı, ses düzeyi ayarlandı ve MP3'e çevrildi.

## Notalar

Uygulamada “tam eser” olarak geçen parçaların notaları [Mutopia Project](https://www.mutopiaproject.org/) arşivindeki kamu malı ve CC0 dizgilerden alındı. Şunların dizgisi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ile paylaşılmıştır: Schumann Op. 15 No. 2, 3, 4, 6 (Ying-Chun Liu); Mendelssohn Op. 19 No. 6, Liszt S. 172 No. 1 ve No. 4 (Ryan Prince). Dizgiler uygulamanın nota biçimine çevrildi. Diğer parçalar bu uygulama için yazılmış kısa ya da sadeleştirilmiş düzenlemelerdir.
