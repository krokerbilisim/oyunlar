# Oyunlar — Bilişim Dersliği Oyun Alanı

Bu depo, tarayıcıda oynanan yirmi beş oyunun yayınlanmış (statik) sürümünü ve kategori filtreli giriş sayfasını içerir.

## Oyunlar

| Oyun | Kategori | Tarz | Açıklama |
| --- | --- | --- | --- |
| **Matematik Yarışı** (`matematik-yarisi/`) | Zeka & Strateji · Arcade | 4 seçenekli matematik sorularıyla 10 adımlık pist yarışı (3 zorluk, düello, günlük) | Her soruda 4 seçenekten doğru cevabı seç; **her doğru cevap koşucunu 1 adım ileri taşır**, ilk 10 adıma ulaşan yarışı bitirir. Rakip zamana karşı koşar: **Kolay 7 sn**, **Orta 5,5 sn**, **Zor 4,2 sn**’de bir adım atar. **Zorluklar:** ⚡ Kolay (toplama/çıkarma, 1–30), 🔥 Orta (toplama, çıkarma, çarpma, bölme; 2–9 ve 2 basamaklılar), 🧠 Zor (çarpma/bölme 3–12, işlem önceliği `a×b+c`, `c+a×b`, `(a+b)×c`, eksik sayı `?×b=p`, `?+b=s`, 3 basamaklı çıkarma). **Yıldız:** bitirdiğinde rakip **≤ 5 adımdaysa 3★**, ≤ 8 adımdaysa 2★, 9 adımdaysa 1★ (zorluk başına 3, toplam 9★); en iyi süre kaydedilir, daha yavaş tekrar rekoru düşürmez. **👥 Düello:** aynı cihazda 2 kişi sırayla cevaplar; doğru +1 adım, yanlışta sıra karşıya geçer, **ilk 8 doğru adıma** ulaşan kazanır (galibiyetler kaydedilir). **📅 Günün Yarışı:** her gün tarihe göre yeni 10 soru (Orta üretici, deterministik), Orta tempolu rakip (5,5 sn/adım); günün en iyi süresi ve yıldızı saklanır. WebAudio sesleri (doğru çift ton, adım, red, başlangıç, fanfar), sarsılma + bildirimler, sonuç penceresi (3★/2★/1★, YENİ REKOR, konfeti; kayıpta “RAKİP ÖNDE BİTİRDİ!”), yeniden başlatma, reklamsız, çevrimdışı, mobil + masaüstü. **Kontroller:** doğru seçeneğe dokun/tıkla (klavye **1–4**), **Enter** sonuçta yeniden başlatır, **Esc** menü, **M** ses. 122/122 Playwright testi, 27/27 yerleşim ölçümü. |
| **Refleks Arenası** (`refleks/`) | Zeka & Strateji · Arcade | Reaksiyon testi (ms), hedef avı (1→16), Günün Refleksi | **⚡ Reaksiyon Testi:** kırmızıda bekle, **yeşil yanınca** dokun; 5 turun ortalaması ölçülür (erken dokunuş “Çok erken!” sayılır, tur yeniden başlar). **Yıldız:** ortalama ≤ 250 ms → 3★, ≤ 340 ms → 2★, üstü 1★. **🎯 Hedef Avı:** 4×4 tahtada 1’den 16’ya sayıları sırayla bul; süre ilk dokunuşta başlar, her yanlış dokunuş **+0,5 sn** ceza. **Yıldız:** ≤ 9 sn → 3★, ≤ 13 sn → 2★, üstü 1★. **📅 Günün Refleksi:** 5 turluk reaksiyon testi — bekleme süreleri tarihe göre tohumlanır (900–3200 ms, gün boyu herkes için aynı); günün en iyi ortalaması, yıldızı ve süresi saklanır. En iyi reaksiyon ve hedef dereceleri (toplam 6★) + günlük rekor kaydı; daha zayıf tekrar rekoru/yıldızı düşürmez. WebAudio sesleri (yeşil uyarı, doğru, red, fanfar), bildirimler, sarsılma, sonuç penceresi (3★/2★/1★, YENİ REKOR, konfeti), yeniden başlatma, reklamsız, çevrimdışı, mobil + masaüstü. **Kontroller:** alana dokun/tıkla (veya Enter/Boşluk), hedef hücrelerine dokun; Esc menü, M ses. 103/103 Playwright testi, 30/30 yerleşim ölçümü. |
| **Hanoi Kulesi** (`hanoi/`) | Zeka & Strateji · Arcade | Klasik disk taşıma bulmacası (3 direk, 3–8 disk, 18 kule) | Üç direk ve farklı boylarda **3–8 disk**; hedef tüm diskleri hedef direğe taşımak. Tek seferde yalnızca **en üstteki bir disk** oynatılır ve **büyük disk küçüğün üstüne konmaz**. **Modlar:** 🏰 **18 kule** (3–8 disk, her boydan 3 kule: SOL→SAĞ, ORTA→SAĞ, SOL→ORTA; sırayla açılır), ♾️ **Serbest mod** (3–8 disk, sınırsız tekrar, boyut başına en iyi hamle/süre), 📅 her gün tarihe göre karışan 5 diskli **Günün Kulesi** (hedef sağ direk, günün en iyi hamlesi/süresi). **En az hamle:** 2^disk − 1 (3 disk → 7, 4 → 15, 5 → 31, 6 → 63, 7 → 127, 8 → 255). **Yıldız:** tam çözüm 3★, en azın %50 fazlasına kadar (ceil 1,5×) 2★, ötesi 1★ (toplam 54 yıldız); daha zayıf tekrar yıldızı/rekoru düşürmez. **İpucu:** bulunduğun dizilimden hedefe giden en kısa yolun ilk hamlesini vurgular (kalan en az hamle de canlı gösterilir). **Kontroller:** diski olan direğe dokun/tıkla, sonra hedef direğe dokun; diski sürükle-bırak; klavye 1/2/3 (A/S/D) direk seç, Z geri al, H ipucu, R baştan, P/Esc duraklat, M ses. WebAudio sesleri (seç, bırak, red, kazan), sarsılma + bildirimler, yarım kalan kuleyi otomatik kaydetme + DEVAM ET, duraklatma, reklamsız, çevrimdışı, mobil + masaüstü. 110/110 Playwright testi, 33/33 yerleşim ölçümü. |
| **Mangala** (`mangala/`) | Zeka & Strateji · Arcade · 2 Kişilik | Geleneksel Türk mangalası (12 çukur, 48 taş, 2 kale) | Kendi çukurundaki **tüm taşları** al, saat yönünün tersine (soldan sağa → kendi kalen → rakibin çukurları sağdan sola; rakip kalesi atlanır) **birer birer dağıt**. Son taş **kendi kalene** düşerse yeniden oyna; **kendi boş çukuruna** düşer ve karşı çukur doluysa ikisini de kalene topla (**içerik**). Sırası gelenin çukurları boşalınca oyun biter, kalan taşlar sahiplerinin kalesine gider; **kalede çok taşı olan kazanır**. **Modlar:** 🤖 Bilgisayara karşı **Kolay / Orta / Zor** (Zor: alfa-beta minimax, 6 yarı-hamle; Orta 3; Kolay 1 + rastgelelik), 👥 aynı cihazda **2 kişilik**, 📅 her gün tarihe göre karışan 4–7 taşlı özel dizilimle **Günün Mangalası** (rakip Zor, günün en iyi skoru). **Yıldız:** galibiyet 1★, 26+ taş 2★, 32+ taş 3★ (zorluk başına 3, toplam 9 yıldız); en iyi kale, galibiyet/oyun sayısı, günlük rekorlar kaydedilir. **Kontroller:** çukuruna dokun/tıkla; P/Esc duraklat, R baştan, Z geri al, M ses. Taş dağıtım izi animasyonu, içerik/kale geri bildirimi, bildirimler, WebAudio sesleri (taş, içerik, kale, fanfar), yarım kalan oyunu otomatik kaydetme + DEVAM ET, duraklatma, kurallar penceresi, reklamsız, çevrimdışı, mobil + masaüstü. 92/92 Playwright testi, 24/24 yerleşim ölçümü. |
| **15 Bulmaca** (`15-bulmaca/`) | Zeka & Strateji · Arcade | Kayan taş bulmacası (24 bölüm · 3×3/4×4/5×5 · günlük) | Boş kareye komşu taşa **dokun/tıkla, kaydır (swipe)** ya da ok tuşlarını kullan; taşları kaydırarak **1’den başlayarak** sırala (boş kare en sağ altta). **24 bölüm:** 1–8 → 3×3 (karıştırma 6→20, hedef 15→36), 9–16 → 4×4 (22→50, hedef 41→83), 17–24 → 5×5 (36→78, hedef 64→127). **Yıldız:** hamle ≤ hedef → 3★, hedef×1,6’ya kadar → 2★, ötesi → 1★ (toplam **72 yıldız**); bölüm başına en iyi hamle/süre kaydedilir. 📅 **Günün Bulmacası:** tarihe göre karıştırılan 4×4 (34 karıştırma), gün boyu herkes için aynı; günün en iyi hamle/süresi saklanır. ♾️ **Serbest mod:** 3×3 (18), 4×4 (36), 5×5 (60 karıştırma) sınırsız yeni dizilim, boyut başına ayrı rekor. **Kontroller:** dokun/tıkla, kaydırma, ok tuşları / WASD, ekran pedi ▲ ◀ ▼ ▶; Z geri al, R baştan, H hedef numaraları, P/Esc duraklat, M ses. Geri Al, Baştan, Hedef Numaraları katmanı, duraklatma, süre/hamle sayacı, yarım kalan oyunu otomatik kaydetme + DEVAM ET, WebAudio sesleri, reklamsız, çevrimdışı, mobil + masaüstü. 91/91 Playwright testi, 33/33 yerleşim ölçümü. |
| **Balon Patlatma** (`balon-patlatma/`) | Arcade · Aksiyon | 2D nişan & balon patlatma (12 bölüm, 3 tema) | Gökyüzünde yükselen renkli balonlara **nişan al, dokun/tıkla ve patlat**: alttaki nişancı dart fırlatır. **12 bölüm, 3 tema:** 🌤️ Gündüz (1–4), 🌇 Gün Batımı (5–8), 🌙 Yıldızlı Gece (9–12); hedef 8 → 20 balon. **Renk puanları:** mavi 10, yeşil 15, sarı 20, pembe 25, mor 30. **Kombo:** 1,6 sn içinde ardışık patlatmalar çarpanı ×1,25 adımlarla ×5’e kadar büyütür. 🌟 **Altın balon** +1 can (en fazla 3) ve 75 puan; 💣 **bomba** patlarsa ya da normal balon üstten kaçarsa −1 can. **3 can**; bölüm sonunda kalan cana göre **1–3 yıldız** + bonus (can × 100) ve bölüm başına en iyi puan (toplam 36 yıldız). **Kontroller:** doğrudan balona tıkla/dokun; ← → / A D nişancıyı kaydırır, Boşluk yukarı atar; P/Esc duraklat, R baştan, M ses; mobilde dokunmatik. Canvas 2D gökyüzü (bulutlar, güneş/ay, yıldızlar, tepeler), parçacık patlamaları, süzülen ip ve ışıltılar, WebAudio sesleri (atış, patlama, altın, bomba, fanfar), otomatik kayıt (`oyun-balon-patlatma.state.v1`), duraklatma, reklamsız, çevrimdışı, mobil + masaüstü. 59/59 Playwright testi, 24/24 yerleşim ölçümü. |
| **Neon Ralli** (`neon-ralli/`) | Yarış · 3D | 3D yağmurlu dağ yarışı (Three.js) | Fırtınalı dağ geçidinde **4 araçlık sprint**: 3 rakip (KIZIL, MAVİ ŞİMŞEK, KARA KURT) + sen; **3 pist** — 🌆 Alacakaranlık Geçidi (1,5 km, gün batımı sağanağı), 🌩️ Gece Fırtınası (1,7 km, şimşekli neon mavisi/pembe), 🌄 Şafak Seli (1,9 km, sel gibi yağmur) ve **3 zorluk** (Kolay/Normal/Zor; rakip hızı + çizgi ustalığı). **Gerçek zamanlı WebGL görseller:** prosedürel gökyüzü shader'ı (fırtına bulutları + gün batımı), ıslak asfalt (PBR clearcoat + su birikintisi pürüzlülük haritası + PMREM ortam yansımaları), kayalık kanyon duvarları (vertex renkli, flat-shaded), sırtlarda çam ormanı (InstancedMesh), parlayan **neon kemer kapılar + yan çerçeveler + bariyer rayları**, viraj okları, START/FİNİŞ takları, hacimsel far huzmeleri, stop lambası yansıma izleri, **yağmur çizgileri** (2 katman LineSegments, hıza göre eğilir), lastik su sıçraması (parçacık), şimşek çakmaları, **HDR + UnrealBloom + hareket bulanıklığı + kromatik sapma + vinyet + film greni** (EffectComposer, HalfFloat). **Oynanış:** otomatik gaz, ← → / A D direksiyon, ↓ / S fren, Boşluk drift (daha çevik), rüzgâr gölgesi (öndeki aracın arkasında +%7,5 son hız), bariyer çarpması (hız kaybı + sarsıntı), araç teması (yanal itme), 3–2–1–GO geri sayımı, canlı sıra (1.–4.) ve hız (km/s) HUD'ı, ilerleme çubuğu, süre, en iyi sıra/süre kaydı (pist × zorluk), zafer sayacı, duraklatma, dokunmatik ◀ ▶ / 💨 drift / 🛑 fren düğmeleri, WebAudio sesleri (motor, yağmur, şimşek, çarpışma, fanfar). Reklamsız, çevrimdışı, mobil + masaüstü. 78/78 Playwright testi (fizik, HUD, girdi, 3 pist, 3 zorluk, mobil, WebGL tuval örneklemesi), 12/12 yerleşim ölçümü. |
| **Labirent** (`labirent/`) | Zeka & Strateji · Arcade | Prosedürel labirent (30 bölüm, 3 dünya) | Her bölümde yeniden üretilen labirentte 🏠 başlangıçtan 🏁 çıkışa ulaş: **7×7 → 19×19** büyüyen **30 bölüm**, üç dünya (🌿 Bahçe 1–10, 🕳️ Mağara 11–20, 🌌 Uzay 21–30). Her bölümün **3★ hedef süresi** var (en kısa yol × 520 ms + 2 sn); hedefi aşınca 2★, çok aşınca 1★. **💡 Yol Göster** (bölüm başına 1 hak) çıkışa giden altın patikayı 2,8 sn gösterir ve kazanılacak yıldızı bir azaltır. **⏸️ Duraklat** (P / Esc / sekme gizlenince) süreyi durdurur, **🔄 Baştan** (R) bölümü sıfırlar; yarım kalan bölüm otomatik kaydedilir ve menüdeki **DEVAM ET** ile sürer. Ok tuşları / WASD, labirent üzerinde kaydırma, ekran yön tuşları (D-pad); ziyaret izi, anlık potansiyel yıldız, en iyi süreler, rekor rozeti, konfeti ve WebAudio sesleri (M). Reklamsız, çevrimdışı, mobil + masaüstü. 66/66 Playwright testi, 96 yerleşim ölçümü (30 bölüm × 3 görünüm). |
| **XOX: Üç Taş** (`xox/`) | Zeka & Strateji · 2 Kişilik | Üç taş (3×3) + yapay zekâ | 3×3 tahtada sırayla boş kareye **X** ya da **O** koy; yatay, dikey veya çapraz **üçlüyü** ilk kuran turu kazanır. **Bilgisayara karşı 3 seviye:** Kolay (rastgele oynar, hata yapar), Orta (kazanır ve bloklar, bazen şaşırır), Zor (**minimax** + alfa-beta: her hamleyi hesaplar, en iyi sonuç beraberlik). **Aynı cihazda 2 kişilik düello** (X başlar, her yeni turda başlayan taraf değişir). **↶ Geri Al** (YZ modunda AI + oyuncu hamlesini birlikte geri alır), **🔄 Yeni Tur**, **⏸️ Duraklat** (P / Esc / sekme gizlenince), tur, hamle ve süre sayaçları, kazanan üçlüde altın ışıltı, **otomatik kayıt / DEVAM ET**, seviye başına G / M / B istatistikleri ve galibiyet serisi; WebAudio sesleri (M), klavye (1–9, ok tuşları + Enter, Z, P, R, M) + dokunmatik; reklamsız, çevrimdışı. 92/92 Playwright testi (motor + arayüz + kalıcılık), 60 yerleşim ölçümü. |
| **Dama** (`dama/`) | Zeka & Strateji · 2 Kişilik | Klasik dama (8×8) + yapay zekâ | Klasik dama: 12’şer taş, çapraz ilerleme, **zorunlu yeme**, tek hamlede zincirleme **çoklu yiyiş**, son sırada **uçan dama** (uzaktaki taşı atlar) ve terfi. **Bilgisayara karşı 3 seviye:** Kolay (2 yarım hamle + rastgelelik), Orta (4 yarım hamle), Zor (yinelemeli derinleşme, 8 yarım hamleye kadar, 750 ms); alfa-beta + sessiz arama. **Aynı cihazda 2 kişilik düello** (1. Oyuncu Beyaz, 2. Oyuncu Kırmızı). Yasal hedefler yeşil nokta, yeme hedefleri kırmızı halka + `×2` rozeti; seçili taş, son hamle ve oynanabilir taş vurguları; **↶ Geri Al** (YZ modunda son turu, 2 kişilikte son hamleyi), **⏸️ Duraklat** (P / Esc / sekme gizlenince), süre, hamle ve yenen taş sayaçları, **otomatik kayıt / DEVAM ET**, seviye başına G/M/B istatistikleri; 30 tur kuralıyla beraberlik; WebAudio sesleri (M), ok tuşları + Enter + Z / P / M, dokunmatik; reklamsız, çevrimdışı. 100/100 Playwright testi (motor + masaüstü + mobil), 63 yerleşim ölçümü. |
| **Sudoku: Sayı Yerleştirme** (`sudoku/`) | Zeka & Strateji · Eğitici | Mantık & sayı bulmacası (4 zorluk, sınırsız) | Her satır, sütun ve 3×3 kutuda 1’den 9’a rakamlar bir kez yer almalı. **4 zorluk:** Kolay (40 ipucu), Orta (~33), Zor (~28), Uzman (~25); her bulmaca MRV geri izlemeli üretici + tek çözüm doğrulamasıyla anında üretilir, sınırsız bulmaca. **✏️ Not modu** (karelere küçük aday rakamlar; aynı rakama tekrar basmak adayı siler), **💡 İpucu ×3** (seçili boş kareyi doğru rakamla doldurur, yeşil parlar; seçili kare verilen/boş değilse rastgele boş kare), **↶ Geri Al** (son 60 hamle; hata sayacı düşmez), **Sil** (⌫), yanlış rakamlar kırmızı kare + **hata sayacı**, süre, **⏸️ Duraklat** (P / Esc; tahta gizlenir, süre işlemez). Seçili kareye göre satır/sütun/kutu vurgusu, aynı rakamların işaretlenmesi, rakam tuşlarında kalan sayı rozetleri; yarım oyun otomatik kaydedilir (DEVAM ET), zorluk başına en iyi süre / en iyi hata / çözüm sayısı. Ses efektleri (M), klavye + dokunmatik, mobil uyumlu, reklamsız, çevrimdışı. 60/60 Playwright testi + 45 yerleşim ölçümü. |
| **Hafıza Kartları: Eşini Bul 2.0** (`hafiza-kartlari/`) | Zeka & Strateji · Eğitici | Hafıza & eşleştirme · 3 mod | **Bölümler (15):** 9 tema; 6 → 18 çift (4 → 6 kolon; mobilde ≤430px’te 5–6 kolon 4 kolona düşer); 1–9 keşif, **10–15 ustalık** (🌪️ rüzgâr). **Mekanikler:** ⭐ altın çiftler (+40 puan; Zamana Karşı’da +2 sn), 🔥 kombo (peş peşe eşleşmede puan 10 × kombo, en çok ×5; yanlışta sıfırlanır), 🔍 İpucu ×2 (eş olan iki kartı 1,3 sn gösterir, H) ve 🔀 Karıştır ×1 (kapalı kartların yerini değiştirir, S); 10. bölümden sonra her 3–4 yanlışta 🌪️ rüzgâr iki kartın yerini değiştirir. Süre + hamle + puan; 1–3 yıldız (3★ ≤ 1,6×çift, 2★ ≤ 2,4×çift), toplam **45 yıldız**; bölüm/ders başına en iyi hamle, süre, yıldız (`oyun-hafiza-kartlari.state.v1`). **⚡ Zamana Karşı:** 60 sn, 4×4 (8 çift, 1 altın çift); eşleşme +2 sn (altın +4 sn), tablo temizleme +25 puan & +15 sn & yeni tablo; süre bitince skor, en iyi skor/tablo/oynama kaydı; ≤10 sn’de acil uyarı. **📚 Ders Modu:** 5 dersten rastgele 6 kavram ↔ karşılık çifti (12 metin kartı, 3 kolon; toplam **70 kavram çifti**), eşleşince açıklama notu; kombo & güçlendirmeler geçerli. Tema renkli tahtalar, 3D kart çevirme, uçan puan/kombo yazıları, WebAudio ses efektleri + hafif müzik (M / N / 🎵🔊 düğmeleri), sekmeli menü, mobil uyumlu; reklamsız, çevrimdışı. 77/77 Playwright testi + 126 yerleşim/metin sığma ölçümü. |
| **Bil ve Fethet: Ada Seferi** (`bil-fethet/`) | Zeka & Strateji · Eğitici | Sınav-fetih stratejisi + karşılıklı düello | **Tek başına:** Soruları doğru yanıtla, komşu topraklara saldır, 20 topraklık adayı fethet. 5 ders × 16 = **80 özgün soru** (Bilişim, Matematik, Fen Bilimleri, Türkçe, Sosyal Bilgiler), 5 bölgeli ada haritası (SVG), 4 rakip beylik (Ejder, Şahin, Kurt, Aslan) + 7 tarafsız toprak. Her saldırıda 3 soru; **her soru için 20 saniyelik geri sayım** (süre dolarsa yanlış sayılır) + canlı **sefer süresi** sayacı (⏱️ dk:sn). Hedefin kalkanı (1–3) kadar doğru → fetih (+puan), yetersiz → 1 can kaybı; her turda rakipler tarafsız topraklara yayılır. 3 can, 1–3 yıldız, zafer/yenilgi ekranı (süre dahil), otomatik kayıt (`oyun-bil-fethet.state.v1`). **Karşılıklı Düello (2 kişi, aynı cihaz):** Oyuncu 1 Veri Kalesi’nden (2 toprak), Oyuncu 2 Başkent Tepesi’nden (2 toprak) başlar, 16 tarafsız; sırayla komşu topraklara saldırılır (kaleler 2, diğerleri 1 kalkan), başarısız saldırıda can gitmez sıra değişir; rakibi tamamen silen ya da 20 toprağa ulaşan kazanır. WebAudio ses, klavye (1–4/A–D, Enter, M, Esc) + dokunmatik; reklamsız, çevrimdışı. 64/64 Playwright testi + 30 yerleşim ölçümü. |
| **Resfebe** (`resfebe/`) | Zeka & Strateji · Kelime | Resimli kelime bulmaca (resfebe) + Sonsuz Mod + Online | Yazılı harflerin arasına karışan **resimleri** okuyup kelimeyi bul: ❄️ + DEŞ = KARDEŞ, ✋ + MA = ELMA, K + 🌋 + YE = KLAVYE. **v3 (26 Aralık 2026):** 10 kategori × 20 = **200 resfebe** — Bilişim, Günlük Yaşam, Mutfak & Lezzet, Doğa & Hayvanlar, Meslekler, **Ustalar: Ters Okuma** (↺), **Sayılar** (1 = bir, 100 = yüz…), **Çoklu Resim** (2+ resim), yeni **Ustalar: Karışık** (ters + sayı + “?” + çoklu resim bir arada: GÖKKUŞAĞI, DENİZ KAPLUMBAĞASI, YÜZBAŞI, TARAK…) ve yeni **💬 Deyimler & Atasözleri** (ELİ AÇIK, GÖZÜ KARA, SU AKAR YOLUNU BULUR, AĞAÇ YAŞKEN EĞİLİR…). **Daha zor:** “?” kartı önce en az 3 harfli parçayı gizler; Sonsuz Mod’da “?” oranı ilk turda %60, sonra %82/%94, 2. turdan itibaren bazı bölümlerde **çift “?”**; şaşırtmaca harfler 1. bölümden itibaren eklenir (her 5 bölümde +1, en fazla +6); zorluk kademelerinde de çift “?” var. **Sonsuz Mod:** **321 tariflik** havuzdan (200 kategori + 65 ekstra + 56 ders) deterministik sınırsız bölüm. **Online Düello (1v1):** oda kodu / `?oda=KOD` / hızlı eşleş; aynı 6 resfebe, ilk çözen 10 ikinci 6 puan; Pi’de kendi WebSocket oda sunucusu (`oda.kerimhoca.com.tr`), yedek PeerJS. **🎲 Karışık Resfebe** (321 tariflik havuz, ~%62 “?”), **🏆 Zorluk Kademeleri** (Demir→Usta, 6 kademe), **📚 Ders paketleri** (Matematik 12, Fen 11, Türkçe 10, Sosyal 7, İngilizce 16). Reklamsız, çevrimdışı çalışır; 181/181 Playwright testi, 600 yerleşim ölçümü (200 × 3 görünüm). |
| **Mayın Tarlası** (`mayin-tarlasi/`) | Zeka & Strateji · Arcade | 2D mayın temizleme bulmacası | Mayınlara basmadan tarlayı temizle: 3 zorluk (9×9/10, 12×12/25, 14×14/45), ilk tıklama güvenli, bayrak/chord, en iyi süreler, ipuçları; reklamsız. |
| **2048** (`2048/`) | Zeka & Strateji · Arcade | 4×4 sayı birleştirme bulmacası | Küpleri kaydır, aynı sayıları birleştir, 2048’e ulaş; “Devam Et” ile 4096+ hedefle. Ok tuşları / WASD / dokunmatik kaydırma + ekran yön tuşları, 10 adım geri al, skor + rekor, otomatik kayıt, 2048 kutlaması. Reklamsız. |
| **Küp Dünyası** (`kup-dunyasi/`) | Yapı & Yaratıcılık · 3D | 3D voxel küp atölyesi (yaratıcı mod) | 20×20 adada 15 renkli, prosedürel piksel dokulu küple (çim, toprak, taş, kum, su, planka, kütük, yaprak, tuğla, cam, altın, kar, mor, pembe, turuncu) kendi dünyanı inşa et: küp koy, kır, boya; fareyle/parmakla döndür ve yakınlaş. Kırılan küplerden parçacıklar uçar, yapraklar saydam deliklidir. Geri al/ileri al, 9 kat yükseklik, otomatik kayıt, 145 küplük başlangıç dünyası (kütük köşeli ev, camlar, kiremit çatı, gölet, üç ağaç). Reklamsız. |
| **Satranç** (`satranc/`) | Zeka & Strateji · 2 Kişilik | Satranç (bilgisayara karşı 3 zorluk + aynı cihazda 2 kişi) | Tam satranç kuralları: rok, en passant, terfi, şah mat, pat, 50 hamle ve üç kez tekrar. Alfa-beta budamalı negamax yapay zekâ (Kolay/Orta/Zor), Türkçe hamle notasyonu, geri al, tahtayı çevir, istatistikler. Reklamsız. |
| **Kelime Çarkı** (`kelime-carki/`) | Kelime · Zeka & Strateji | Harf çarkı + çapraz bulmaca | Çarktaki harflere dokunup kelimeyi yaz, çapraz bulmacayı doldur. 4 temada 24 bölüm, her bölümde 4 hedef + 2–3 bonus kelime, 3 ipucu hakkı ve toplam 72 yıldız. Fare, klavye veya dokunmatik; reklamsız. |
| **Çiz Bakalım** (`https://cizim.kerimhoca.com.tr/`) | Çok Oyunculu · Zeka & Strateji | Çok oyunculu çizim & tahmin (2–12 oyuncu) | Öğretmen oda açar, öğrenciler ad + 4 haneli kodla katılır. Sırayla çiz, doğru tahmin eden puan kazansın. 5 kelime kategorisi, serbest sohbet yok, reklamsız. Yerel ağda AIO sunucusu (Node) + online Pi sunucusu. |
| **Tuzak Kaçışı 2D** (`tuzak-2d/`) | Aksiyon · Macera · Arcade | 2D kostümlü koşu (tek dokunuşla zıpla) | Zıpla, her bölümdeki 3 yıldızı topla; zıplayan dikenlerden, gökten düşen bloklardan, testerelerden ve çukurlardan kaç. **Adil tuzaklar:** her denemede aynı yer ve zamanlama (rastgelelik yok); zıplayan diken 340 px öteden ünlem + kırmızı halka ile 0.40 sn uyarır, düşen blok 460 px öteden sabit gecikmeyle düşer, testere salınımı sabittir; engeller arası mesafe zıplama mesafesiyle birlikte büyür. 24 bölüm, 8 farklı dünya teması, mini harita ve yıldızlarla açılan 8 kostüm. Reklamsız. |
| **Sınıf Koşusu** (`sinif-kosusu/`) | Aksiyon · 3D · Zeka & Strateji | 3D kalabalık koşusu (kapı yarışı) | Doğru kapıları seç (+ / × / − / ÷), öğrenci ekibini büyüt, Kalem’den Projeksiyon’a silahını yükselt ve Büyük Soru’yu yen. 12 bölüm, okul ve bölük temaları, reklamsız. |
| **Tuzak Kaçışı** (`tuzak-kacisi/`) | Macera · 3D | 3D / 2.5D, bölüm bölümlü koşu-kaçış | Tam koşarken rastgele çıkan diken, tavan bloğu, testere, ok, çöken köprü ve ters kontrol tuzaklarından kaç; 24 bölüm + Sonsuz Kule. |
| **Trafik Efsanesi** (`trafik-efsanesi/`) | Yarış · 3D | 3D sonsuz otoban yarışı | Gün batımı sahil otobanında trafiğin arasından süzül; kil payı geçiş, nitro, seri/çarpan ve rekor. |
| **Kelime Avı** (`kelime-avi/`) | Kelime · Zeka & Strateji | 2D kelime bulmaca | Harflerin arasına gizlenmiş kelimeleri bul; 4 kategori, 24 bölüm, yıldızlar ve ipucu. Sürükle ya da iki harfe dokun. |

Hepsi **ücretsizdir**; Çiz Bakalım dışındaki on beş oyun statik dosyalardan oluşur (kurulum gerektirmez) ve mobil + masaüstü uyumludur. Rekorlar, yıldızlar ve ilerleme tarayıcının `localStorage` alanında saklanır; sunucuya hesap verisi gönderilmez.

Giriş sayfasındaki kategori çipleri oyun kartlarının `data-cats` özniteliğinden otomatik üretilir. Yeni bir oyun eklerken kartın `data-cats` değerine kategori anahtarlarını yazmak yeterlidir (ör. `data-cats="kelime zeka"`).

## Kontroller

**Matematik Yarışı**

- **Amaç:** 10 adımlık pistte 10 doğru cevaba ulaşmak. Her soruda 4 seçenek vardır; **doğru cevap koşucunu 1 adım ileri taşır**, yanlış cevap adım kazandırmaz (0,48 sn kilit + doğrusu yeşil gösterilir) ve zaman kaybettirir.
- **Rakip:** Zamana karşı koşar — **Kolay’da 7 sn**, **Orta’da 5,5 sn**, **Zor’da 4,2 sn**’de bir adım atar (10 adım = 70 / 55 / 42 sn). Rakip 10 adıma senden önce ulaşırsa yarışı kaybedersin; “Baştan” ya da “Tekrar Dene” ile yeniden dene.
- **Zorluklar:** ⚡ **Kolay:** toplama ve çıkarma (1–30). 🔥 **Orta:** toplama/çıkarma (2 basamaklı), çarpma ve bölme (2–9). 🧠 **Zor:** çarpma/bölme (3–12), işlem önceliği (`a × b + c`, `c + a × b`, `(a + b) × c`), eksik sayı (`? × b = p`, `? + b = s`), 3 basamaklı çıkarma.
- **Yıldız:** Bitirdiğin anda rakip **≤ 5 adımdaysa 3★**, ≤ 8 adımdaysa 2★, 9 adımdaysa 1★. Zorluk başına 3, toplam **9 yıldız**; en iyi süre kaydedilir, daha yavaş tekrar rekoru/yıldızı düşürmez.
- **👥 Düello (2 kişi, aynı cihaz):** Oyuncular sırayla cevaplar. Doğru cevap +1 adım (0,3 sn sonra sıra karşıya geçer); yanlışta adım gelmez ve sıra karşıya geçer. **İlk 8 doğru adıma** ulaşan kazanır; galibiyetler “Oyuncu 1 — Oyuncu 2” olarak kaydedilir.
- **📅 Günün Yarışı:** Her gün tarihe göre üretilen 10 soru (Orta üretici, deterministik — herkes aynı soruları görür) ve Orta tempolu rakip (5,5 sn/adım). Günün en iyi süresi, yıldızı ve tamamlandı bilgisi saklanır; aynı gün daha hızlı bitirirsen rekor kırılır.
- **Kontroller:** Doğru seçeneğe **dokun/tıkla**; klavye **1 / 2 / 3 / 4**, **Enter** (sonuç penceresinde yeniden başlat), **Esc** (menü), **M** (ses).
- **Kayıt:** `oyun-matematik-yarisi.state.v1` (`best`, `duelWins`, `dailyBests`, `dailyDone`, `muted`), `oyun-matematik-yarisi.settings.v1` (`{ muted }`). Test kancası: `window.__matematik`.

**Refleks Arenası**

- **⚡ Reaksiyon Testi:** Alanda **“BEKLE…”** yazarken bekle; **“TIKLA!”** yazdığı an dokun. Süre yeşile döndüğü andan dokunuşuna kadar ölçülür; 5 turun **ortalaması** alınır. BEKLE… sırasında erken dokunursan **“Çok erken!”** olur, o tur sayılmaz ve ~1 sn sonra yeniden başlar.
- **Reaksiyon yıldızları:** ortalama **≤ 250 ms → 3★**, ≤ 340 ms → 2★, üstü 1★. En iyi ortalama ve yıldız kaydedilir; daha yavaş tekrar rekoru düşürmez.
- **🎯 Hedef Avı:** 4×4 tahtada **1’den 16’ya** sayılara sırayla dokun. Süre ilk dokunuşta başlar; her yanlış dokunuş **+0,5 sn** ceza ekler, doğru hedefe dokununca hücre söner. **≤ 9 sn → 3★**, ≤ 13 sn → 2★, üstü 1★; en iyi süre kaydedilir.
- **📅 Günün Refleksi:** 5 turluk reaksiyon testi; bekleme süreleri (900–3200 ms) tarih tohumuyla belirlenir, gün boyu herkes için aynıdır. Günün en iyi ortalaması, yıldızı ve süresi saklanır; aynı gün tekrar deneyip rekoru kırabilirsin.
- **Kontroller:** Alana **dokun/tıkla** (klavye: **Enter / Boşluk**), hedef hücrelerine dokun; **Esc** menüye döner, **M** sesi açar/kapatır, **Enter** sonuç penceresini kapatıp yeniden başlatır.
- **Kayıt:** `oyun-refleks.state.v1` (`reaction`, `hedef`, `dailyBests`, `dailyDone`, `muted`), `oyun-refleks.settings.v1` (`{ muted }`). Test kancası: `window.__refleks`.

**Hanoi Kulesi**

- **Amaç:** 3 direk (SOL / ORTA / SAĞ) ve farklı boylarda 3–8 disk. Baştaki dizilimdeki tüm diskleri hedef direğe taşı.
- **Kural:** Tek seferde yalnızca bir direğin **en üstteki** diski taşınır; **büyük disk küçüğün üstüne konmaz**. Her dizilim geçerlidir, çıkmaz sokak yoktur.
- **En az hamle:** 2^disk − 1 (3 → 7, 4 → 15, 5 → 31, 6 → 63, 7 → 127, 8 → 255). Başlangıç hep klasik dizilimdir; kuleler hedef yönüyle çeşitlenir (SOL→SAĞ, ORTA→SAĞ, SOL→ORTA).
- **Yıldız:** tam çözüm (en az hamle) **3★**, en azın %50 fazlasına kadar (ceil 1,5×: 3 diskte 11, 4 diskte 23…) **2★**, ötesi **1★**. 18 kule × 3 = 54 yıldız; kuleler sırayla açılır, daha zayıf tekrar yıldızı ve rekoru düşürmez.
- **Serbest mod:** 3–8 disk, hedef sağ direk, sınırsız tekrar; her boyut için en iyi hamle sayısı ve süre kaydedilir (yıldız yok).
- **Günün Kulesi:** 5 disk, tarihe göre karışık dizilim (gün boyu herkes için aynı, deterministik), hedef sağ direk; günün en iyi hamlesi, yıldızı ve süresi saklanır.
- **İpucu:** 💡 İpucu / **H**, bulunduğun dizilimden hedefe giden en kısa yolun ilk hamlesini iki direği vurgulayarak gösterir; kalan en az hamle çipte canlı güncellenir.
- **Kontroller:** Diski olan direğe **dokun/tıkla**, sonra hedef direğe dokun; ya da diski **sürükle-bırak**. Klavye: **1 / 2 / 3** (veya A / S / D) direk seç, **Z** geri al, **H** ipucu, **R** baştan, **P / Esc** duraklat, **M** ses.
- **Kayıt:** `oyun-hanoi.state.v1` (`stars`, `best`, `freeBests`, `dailyBests`, `dailyDone`, `unlocked`, `lastLevel`, `session`, `muted`), `oyun-hanoi.settings.v1` (`{ muted }`). Test kancası: `window.__hanoi`.

**Mangala**

- **Amaç:** 12 çukurda 48 taş (her çukurda 4) + iki kale. Kendi çukurlarındaki taşları dağıtarak kalende en çok taşı toplayan kazanır; eşitlikte berabere.
- **Dağıtım:** Seçtiğin çukurdaki tüm taşları al, saat yönünün tersine sıradaki çukurlara birer birer bırak (senin sıran: 1→6, kendi kalen, rakibin 7→12 çukurları, onun kalesi atlanır). Rakibin kalesine taş düşmez.
- **Kale (ekstra sıra):** Son taş kendi kalene düşerse aynı oyuncu yeniden oynar.
- **İçerik:** Son taş kendi **boş** çukuruna düşer ve tam karşısındaki rakibin çukurunda taş varsa, son taş + karşı çukur kalene gider.
- **Oyunun sonu:** Sırası gelen oyuncunun tüm çukurları boşsa oyun biter; kalan taşlar sahiplerinin kalesine konur. Kalesinde çok taş olan kazanır.
- **Zorluk & yıldız:** Kolay (rastgele + açgözlü), Orta (3 yarı-hamle minimax), Zor (6 yarı-hamle alfa-beta minimax + değerlendirme). Galibiyet 1★, 26+ taş 2★, 32+ taş 3★ (toplam 9 yıldız); daha zayıf tekrar rekoru/yıldızı düşürmez.
- **Günün Mangalası:** Tarihe göre karıştırılan 4–7 taşlı 4×4 dizilim (toplam 48), gün boyu herkes için aynı; rakip Zor, günün en iyi taş sayısı kaydedilir.
- **Kontroller:** Kendi çukuruna **dokun/tıkla**; **P / Esc** duraklat, **R** baştan, **Z** geri al, **M** ses.
- **Kayıt:** `oyun-mangala.state.v1` (`stars`, `bestStones`, `wins`, `played`, `stats`, `dailyBests`, `dailyDone`, `session`, `muted`, `lastDiff`), `oyun-mangala.settings.v1` (`{ muted }`). Test kancası: `window.__mangala`.

**15 Bulmaca**

- **Amaç:** Taşları kaydırarak 1’den başlayarak (soldan sağa, yukarıdan aşağıya) sırala; boş kare en sağ altta kalsın. Yalnızca boş kareye komşu taşlar kayar.
- **Kontroller:** Taşa **dokun/tıkla**, tahtada **kaydır (swipe)**, **ok tuşları / WASD** (taşı o yöne kaydırır) veya ekrandaki **▲ ◀ ▼ ▶** düğmeleri. **Z** geri al, **R** baştan, **H** hedef numaraları, **P / Esc** duraklat, **M** ses.
- **Bölümler (24):** 1–8 → 3×3 (karıştırma 6→20, hedef 15→36), 9–16 → 4×4 (22→50, hedef 41→83), 17–24 → 5×5 (36→78, hedef 64→127). Yıldız: hamle ≤ hedef → **3★**, hedef×1,6’ya kadar → **2★**, ötesi → **1★** (toplam 72 yıldız). Daha zayıf tekrar oynama rekoru ve yıldızı düşürmez.
- **Günün Bulmacası:** Tarihe göre karıştırılan 4×4 (34 karıştırma); gün boyu herkes için aynı. Bugünün en iyi hamle/süresi saklanır, ertesi gün yeni dizilim gelir.
- **Serbest mod:** 3×3 (18), 4×4 (36), 5×5 (60 karıştırma) sınırsız yeni dizilim; her boyut için ayrı en iyi hamle ve süre tutulur.
- **Kayıt:** `oyun-15-bulmaca.state.v1` (yıldızlar, rekorlar, serbest/günlük dereceleri, yarım kalan oturum `session`, ses ve hedef numarası ayarı), `oyun-15-bulmaca.settings.v1` (`{ muted, helpNums }`). Yalnızca bu cihazda saklanır. Test kancası: `window.__bulmaca15`.

**Balon Patlatma**

- **Amaç:** Her bölümde hedef sayıda balonu (1. bölüm 8 → 12. bölüm 20) patlat; ekranın üstünden kaçmalarına izin verme. 3 canın var; kalan can bölüm sonundaki yıldızı belirler (3 can = 3★, 2 can = 2★, 1 can = 1★) ve can × 100 bonus puan verir.
- **Kontroller:** Balona **tıkla/dokun** — alttaki nişancı o yöne dart fırlatır. Klavyede **← → / A D** nişancıyı kaydırır, **Boşluk** yukarı dart atar, **P / Esc** duraklat, **R** baştan, **M** ses.
- **Puan & kombo:** mavi 10, yeşil 15, sarı 20, pembe 25, mor 30 puan. 1,6 sn içinde ardışık patlatma kombo çarpanını ×1,25 → ×1,5 → … → ×5’e çıkarır; ara verirsen sıfırlanır.
- **Özel balonlar:** 🌟 **Altın balon** +1 can (en fazla 3) ve 75 puan (çarpanlı); 💣 **bomba** patlarsa −1 can ve sarsıntı/flaş. Normal balon üstten kaçarsa da −1 can; kaçan bomba zarar vermez.
- **Bölümler & temalar:** 1–4 🌤️ Gündüz, 5–8 🌇 Gün Batımı, 9–12 🌙 Yıldızlı Gece. Bölüm ilerledikçe hedef, balon hızı ve bomba oranı artar, balon çıkış aralığı kısalır (1–2. bölümde bomba yok).
- **Kayıt:** `oyun-balon-patlatma.state.v1` (`unlocked`, `stars`, `best`, `lastLevel`, `muted`), `oyun-balon-patlatma.settings.v1` (`{ muted }`). Daha zayıf tekrar oynama rekoru ve yıldızı düşürmez. Test kancası: `window.__balon`.

**Neon Ralli**

- **Amaç:** 4 araçlık sprintte (sen + 3 rakip) en önde bitirip **1.** olmak. Yarış 3–2–1–GO geri sayımıyla başlar; oyuncu gridin arkasından (4.) başlar.
- **Kontroller:** Gaz otomatiktir. **← → / A D** direksiyon, **↓ / S** fren, **Boşluk** drift (direksiyon %42 daha çevik, son hız hafif düşer), **P / Esc** duraklat, **R** baştan, **M** ses. Mobilde ◀ ▶ direksiyon, 💨 drift ve 🛑 fren düğmelerine basılı tutulur.
- **Fizik:** En yüksek hız ~202 km/s (56 m/s); öndeki aracın 4–17 m arkasında aynı şeritteysen **rüzgâr gölgesi** son hızı +%7,5 artırır. Bariyerlere çarpmak hızı %10 düşürür, sürtünmek yavaşlatır; rakiplerle temas yanal itme ve hafif yavaşlama yapar. Virajlarda direksiyonu bırakırsan yol seni dışa taşırır.
- **Pistler:** 🌆 **Alacakaranlık Geçidi** 1,5 km (gün batımı + sağanak), 🌩️ **Gece Fırtınası** 1,7 km (sık şimşek, mavi/pembe neon), 🌄 **Şafak Seli** 1,9 km (en uzun, kuvvetli yağmur). Her pistin kendi paleti, sis yoğunluğu, neon renkleri, kemer sayısı (12/14/15) ve yol geometrisi vardır.
- **Zorluk:** 🟢 Kolay / 🟡 Normal / 🔴 Zor; rakiplerin son hızı (46–56 m/s), ivmesi ve lastik bandı (rubber-band) değişir. En iyi sıra ve süre pist × zorluk başına kaydedilir; daha kötü sonuç rekoru düşürmez.
- **Kayıt:** `oyun-neon-ralli.state.v1` (seçili pist/zorluk, sessiz, `best[pist][zorluk] = { place, timeMs }`), `oyun-neon-ralli.settings.v1` (`{ muted, difficulty, stage }`). Yalnızca bu cihazda saklanır. Test kancası: `window.__neonRalli`.
- **Grafik notu:** Three.js 0.184, `EffectComposer` (HalfFloat, MSAA yalnızca masaüstünde) → `UnrealBloomPass` → `OutputPass` → özel son işlem (radyal hareket bulanıklığı, kromatik sapma, vinyet, film greni, şimşek flaşı). Mobil/düşük çekirdekli cihazlarda “low” kalite: DPR 1,2, bloom %64, gölge yok, daha az su sıçraması.

**Labirent**

- **Amaç:** 🏠 başlangıçtan (sol üst) 🏁 çıkışa (en uzak hücre) giden yolu bul. Her bölüm tohumundan deterministik üretilen kusursuz bir labirenttir (recursive backtracker); aynı bölüm her zaman aynı labirenti verir.
- **Bölümler:** 30 bölüm; boyut her 3 bölümde bir büyür: 1–3 → 7×7, 4–6 → 9×9, 7–9 → 11×11, 10–12 → 13×13, 13–15 → 15×15, 16–18 → 17×17, 19–30 → 19×19. Dünyalar: 🌿 Bahçe (1–10), 🕳️ Mağara (11–20), 🌌 Uzay (21–30). Bölümler sırayla açılır; çözülen bölüm tekrar oynanabilir, rekor düşmez.
- **Yıldız:** Her bölümün 3★ hedef süresi = en kısa yol (hamle) × 520 ms + 2000 ms; 2★ sınırı bunun 1,75 katıdır. Süre hedefi tutarsa 3★, 2★ sınırını tutarsa 2★, daha uzunsa 1★. **💡 Yol Göster** kullanıldıysa kazanılacak yıldız bir azalır (en az 1★). Yıldızlar ve en iyi süre yalnızca yükselir.
- **Düğmeler:** **💡 Yol Göster** (H; bölüm başına 1 hak, çıkışa giden yolu 2,8 sn altın noktalarla gösterir), **🔄 Baştan** (R), **⏸️ Duraklat / ▶ Devam** (P / Esc; süre durur), **← Bölümler** (oyun kaydedilir).
- **Kontroller:** Ok tuşları veya WASD (basılı tutunca tekrarlar), labirent üzerinde kaydırma (swipe), ekran yön tuşları (D-pad). Duvara çarpmak hamle sayılmaz.
- **Kayıt:** `oyun-labirent.state.v1` (ilerleme, yıldızlar, en iyi süreler, yarım kalan bölüm, ses), `oyun-labirent.progress.v1` (ilerleme kopyası), `oyun-labirent.settings.v1` (`{ muted }`). Yalnızca bu cihazda saklanır.

**XOX: Üç Taş**

- **Amaç:** 3×3 tahtada sırayla boş kareye işaretini koy; yatay, dikey ya da çapraz **üçlüyü** ilk kuran turu kazanır. Tahta dolarsa berabere biter.
- **Seviyeler (bilgisayara karşı):** Oyuncu her zaman **X** ile başlar. **Kolay:** %75 rastgele, %25 en iyi hamle. **Orta:** %62 en iyi hamle (minimax), %38 rastgele. **Zor:** her zaman en iyi hamle — kazanır, bloklar, çatal kurar; en iyi sonucun beraberliktir.
- **2 kişilik:** Aynı cihazda sırayla; X başlar, **her yeni turda başlayan taraf değişir**. Skor X galibiyetleri – O galibiyetleri olarak tutulur.
- **Düğmeler:** **↶ Geri Al** (YZ modunda son AI + oyuncu hamlesini, 2 kişilikte son hamleyi geri alır; oyun bitince pasif), **🔄 Yeni Tur** (tahtayı temizler, süreyi sıfırlar, turu artırır), **⏸️ Duraklat** (P / Esc / sekme gizlenince; tahta bulanıklaşır, süre durur), **🏠 Menü** (oyun kaydedilir, menüde **DEVAM ET** görünür).
- **Klavye:** `1–9` kareye oyna (sol üstten sağa doğru), ok tuşları odaktaki kareyi gezdirir, `Enter` / `Boşluk` odaktaki kareye oynar, `Z` geri al, `R` yeni tur, `P` / `Esc` duraklat / devam et, `M` ses. Sonuç ekranında `Enter` yeni turu başlatır.
- **Kayıt:** `oyun-xox.state.v1` (seviye başına galibiyet / mağlubiyet / beraberlik, 2 kişilik X–O skoru, galibiyet serisi, yarım kalan oyun, tur, süre, ses tercihi). Yalnızca bu cihazda saklanır.

**Dama**

- **Amaç:** 8×8 tahtada 12’şer taşla oyna; rakibin taşlarını yiyip hamlesiz bırak. Taşlar çapraz **öne** bir kare gider; **yeme zorunludur**, komşu karedeki rakip taşın arkası boşsa atlanır (geriye doğru da yenebilir). Aynı hamlede art arda birkaç taş yenebilir (**çoklu yiyiş**); taşın son durağı kırmızı halkalı hedeflerden birine dokunularak seçilir. Son sıraya ulaşan taş **dama** olur; dama çaprazda istediği kadar uzağa gider ve aradaki boş kareler üzerinden uzaktaki taşı atlar (yeme yine zorunlu).
- **Seçim / hamle:** Önce kendi taşına, sonra yeşil noktalı (sessiz) ya da kırmızı halkalı (yeme) hedefe dokun. Yeme varsa yalnızca yeme hedefleri görünür, diğer taşlar uyarı verir. `×2`, `×3` rozeti o hedefin kaç taş yediğini gösterir. Yenen taşlar hamle bitince kalkar.
- **Seviyeler:** Bilgisayara karşı Kolay / Orta / Zor; 2 kişilik modda sıra 1. Oyuncu (Beyaz) → 2. Oyuncu (Kırmızı) şeklindedir. **↶ Geri Al** YZ modunda son turu, 2 kişilikte son hamleyi geri alır; **⏸️ Duraklat** (P / Esc; sekme gizlenince otomatik) tahtayı gizler ve süreyi durdurur. Beraberlik: 30 tur boyunca taş yenmez ve taş ilerlemezse.
- **Klavye:** Ok tuşları imleci gezdirir, `Enter` / `Boşluk` seçer veya oynar; `Z` geri al, `P` duraklat, `Esc` duraklat / menü, `M` ses. Sonuç penceresinde `Enter` yeni oyunu başlatır.
- **Kayıt:** `oyun-dama.state.v1` (seviye başına galibiyet / mağlubiyet / beraberlik / oynanan, yarım kalan oyun, ses tercihi). Yalnızca bu cihazda saklanır.

**Sudoku: Sayı Yerleştirme**

- **Amaç:** 9×9 tahtayı öyle doldur ki her satır, sütun ve 3×3 kutuda 1–9 rakamları bir kez yer alsın. Zorluklar: Kolay (40 ipucu), Orta (~33), Zor (~28), Uzman (~25); her bulmaca tek çözümlüdür. Menüdeki **DEVAM ET** yarım kalan oyunu sürdürür; zorluk kartında en iyi süre ve çözüm sayısı görünür.
- **Fare/dokunmatik:** Önce boş bir kareye, sonra sağdaki rakam tuşuna dokun (ya da klavyeden yaz). **Sil** (⌫) seçili karedeki rakamı/notu temizler. **✏️ Not** modunda rakamlar kareye küçük aday olarak yazılır; aynı rakama tekrar basmak adayı siler. **💡 İpucu** (oyun başına 3 hak) seçili boş kareyi doğru rakamla doldurur; **↶ Geri Al** son hamleyi geri alır.
- **Klavye:** `1–9` rakam yaz, ok tuşları kareler arasında gez, `Backspace` / `0` sil, `N` not modu, `H` ipucu, `Z` geri al, `P` / `Esc` duraklat, `M` ses, `Enter` duraklatılmışken devam et / sonuç ekranında yeni bulmaca. Verilen rakamlar değiştirilemez; yanlış rakam hata sayacına yazılır (geri alınca düşmez).
- **Kayıt:** `oyun-sudoku.state.v1` (zorluk başına en iyi süre, en iyi hata, oynanan/çözülen, yarım kalan oyun, ses tercihi). Yalnızca bu cihazda saklanır.

**Hafıza Kartları: Eşini Bul 2.0**

- **Bölümler (15):** 1–9 keşif, 10–15 ustalık (🌪️ rüzgâr). Her bölümde 1–3 altın çift (⭐) vardır; 10+ bölümlerde her 3–4 yanlışta rüzgâr iki kartın yerini değiştirir. Kart çevir: eşleşme **10 × kombo** puan (kombo en çok ×5), altın çift **+40** puan; yanlışta kombo sıfırlanır. 🔍 İpucu (**H**, 2 jeton) eş olan iki kartı 1,3 sn gösterir; 🔀 Karıştır (**S**, 1 jeton) kapalı kartların yerini değiştirir. Yıldız: 3★ ≤ 1,6×çift, 2★ ≤ 2,4×çift hamle. Sonuç: SONRAKİ BÖLÜM / TEKRAR OYNA / ANA MENÜ.
- **⚡ Zamana Karşı:** Menüde Zamana Karşı sekmesi → BAŞLAT. 60 sn; her eşleşme +2 sn (altın çift +4 sn), tabloyu temizleyince +15 sn ve +25 puan, yeni tablo gelir; ≤10 sn’de acil uyarı. Süre bitince skor, en iyi skor/tablo kaydı. TEKRAR OYNA / ANA MENÜ.
- **📚 Ders Modu:** Menüde Ders Modu sekmesi → ders seç. Kavramı karşılığıyla eşleştir (70 kavram çifti); kombo ve güçlendirmeler geçerli; SONRAKİ TUR aynı dersten yeni 6 çift getirir.
- Klavye: H ipucu, S karıştır, M ses efektleri, N müzik, Esc menü; kartlar Tab/Enter ile de çevrilebilir. Telefon: karta dokun. Kayıt: `oyun-hafiza-kartlari.state.v1`.

**Bil ve Fethet: Ada Seferi**

- **Tek başına:** Başkentinden başlayıp komşu toprakları sırayla fethetmek; 20 toprağın hepsi senin olunca zafer. Her soru için 20 saniye geri sayım vardır; süre dolarsa soru yanlış sayılır. Sefer süresi ⏱️ dk:sn olarak işler ve sonuç ekranında yazar. Toprakların dersi (bölgesi) ve kalkan sayısı (tarafsız 1, rakip 2, Başkent Tepesi 3) vardır. Saldırıda 3 soru gelir; kalkan sayısı kadar doğru yanıtlarsan toprak senin olur (+kalkan×10, 3 doğruda +5 puan), aksi hâlde 1 can kaybedersin (3 can). Her turda 4 rakip beylik tarafsız topraklara yayılır. Kalan cana göre 1–3 yıldız. İlerleme `oyun-bil-fethet.state.v1` içinde saklanır; menüde DEVAM ET / YENİ SEFER görünür.
- **Karşılıklı Düello (2 kişi, aynı cihaz):** Menüdeki “⚔️ KARŞILIKLI DÜELLO (2 KİŞİ)” düğmesi. Oyuncu 1 (👑) Veri Kalesi + Devre Ovası’ndan, Oyuncu 2 (🔥) Başkent Tepesi + İpek Yolu’ndan başlar; 16 toprak tarafsız, kaleler 2 diğerleri 1 kalkan. Sırayla komşu topraklara saldırılır (her saldırıda 3 soru, 20 sn); başarısız saldırıda can gitmez, sıra rakibe geçer. Rakibin tüm topraklarını alan (ya da 20 toprağa ulaşan) kazanır; YENİ DÜELLO ile rövanş.
- Klavye: 1–4 veya A–D ile cevap, Enter ile sonraki soru/özet, M ses, Esc savaştan/menüye dönüş. Telefon: toprağa ve seçeneğe dokun. Harita mobilde yatay kaydırılabilir.

**Resfebe (resimli kelime bulmaca + Sonsuz Mod)**

- Amaç: Resfebenin parçalarını sırayla oku — yazılı harfler/heceler, **resimler** (resmin Türkçe adı), **sayı kartları** (rakamın Türkçe okunuşu: 1 = bir, 3 = üç, 5 = beş, 8 = sekiz, 40 = kırk, 100 = yüz, 1000 = bin…) ve **“?” bilinmeyen kartı** — birleştirip gizli kelimeyi bul. Örnek: `K` + `🌋 (lav)` + `YE` = **KLAVYE**; `❄️ (kar)` + `DEŞ` = **KARDEŞ**; `☀️ (güneş)` + `👓 (gözlük)` + `Ü` = **GÜNEŞ GÖZLÜĞÜ**; `100` + `EY` = **YÜZEY**; `1` + `?` = **BİRAZ**.
- **↺ işareti (Ustalar: Ters Okuma):** Resim baş aşağı döner ve adı tersten okunur (`🐎 at` → “ta”: `↺AT + VAN = TAVAN`, `↺KAR + ET = RAKET`, `↺BAL + İRENT = LABİRENT`); yazı ters yazılır (`KOL` → “LOK”: `↺KOL + ? = LOKANTA`).
- **Kategoriler (20’şer):** 💻 Bilişim, 🏠 Günlük Yaşam, 🍽️ Mutfak & Lezzet, 🌿 Doğa & Hayvanlar, 🛠️ Meslekler, 🔄 Ustalar: Ters Okuma, 🔢 Ustalar: Sayılar, 🖼️ Ustalar: Çoklu Resim (hepsi 2+ resimli), 🧩 **Ustalar: Karışık** (ters okuma + sayı kartı + “?” + çoklu resim bir arada; 20 yeni bulmaca) ve 💬 **Deyimler & Atasözleri** (20 yeni bulmaca: ELİ AÇIK, GÖZÜ KARA, SU AKAR YOLUNU BULUR…). Toplam **200 bulmaca, 600 yıldız**. Ardışık bulmacalarda aynı resim kullanılmaz.
- **Sonsuz Mod (♾️) — v3’te daha zor:** Menüdeki “Sonsuz Mod” kartı sınırsız bölüm başlatır. Bölümler **321 tarifin** (200 kategori + 65 ekstra + 56 ders) her turda deterministik karıştırılmasıyla üretilir: aynı bölüm numarası her zaman aynı bulmacayı verir; ardışık bölümlerde aynı resim yoktur. Her bölümde bir parça “?” kartına dönüşebilir (olasılık: 1. tur %60, 2. tur %82, sonrası %94); “?” önce **okunuşu en az 3 harf olan** parçalar arasından seçilir (daha çok harf gizler). 2. turdan itibaren 3+ parçalı bulmacalarda ikinci bir parça daha “?” olabilir (%32 / %55; taban bulmacasında zaten “?” varsa sonuç çift “?” olur). Harf bankasına 1. bölümden itibaren +1 şaşırtmaca eklenir ve her 5 bölümde bir artar (en fazla +6). Çözülen bölüm sayısı ve yıldızlar `oyun-resfebe.progress.v1` içindeki `endless` alanında saklanır; menüde “En yüksek: N. bölüm” görünür.
- Fare/dokunmatik: Harf bankasındaki taşa dokun → en soldaki boş kutuya gider. Dolu bir kutuya dokununca harf bankaya döner (ipucuyla açılan kilitli kutu hariç). `⌫ SİL` son harfi geri alır, `🔀 KARIŞTIR` bankayı yeniden dizer, `💡 İPUCU` (bölüm başına 2 hak) görünen parçalardan sıradaki boş kutuya doğru harfi kilitler; **bilinmeyen “?” bölgesine ait harfleri asla açmaz** (orası oyuncuya aittir).
- Klavye: Harfleri yaz (Türkçe karakterler dahil), `Backspace` son harfi sil, `Enter` dolu cevabı kontrol et, `M` ses, `Esc` bölümlere/menüye dön. Cevap dolunca otomatik kontrol edilir; yanlışsa son harf bankaya döner.
- Yıldız: Hiç ipucu almadan ve yanlış denemeden çözersen 3 yıldız; her ipucu veya yanlış deneme yıldızı bir azaltır (en az 1). Kategorilerde **600 yıldız** + Sonsuz Mod’da sınırsız yıldız. Bölümler sırayla açılır; çözülen bölüm tekrar oynanıp yıldızı yükseltilebilir, rekor düşmez.
- **🎲 Karışık Resfebe:** Menüdeki 🎲 Karışık Resfebe kartı → her turda rastgele tohumla 20 resfebe (321 tariflik havuz, ardışık aynı resim yok, ~%62 “?” kartı, seviye ilerledikçe +şaşırtmaca: 1. resfebeden itibaren +1, her 5 resfebede +1, en fazla +6). Tur tamamlanınca “🎲 YENİ TUR” yeni bir sıra üretir; ilerleme `progress.mixed = { unlocked, stars, seed }` içinde saklanır. Kart üzerinde “DEVAM: n. RESFEBE” / “YENİ TUR” görünür.
- **⚔️ Online Düello (1v1):** Menüdeki “Online Düello” kartı → **Oda Kur** (4 karakterli oda kodu; bağlantıyı kopyala / `?oda=KOD` ile doğrudan katıl), **Odaya Katıl** (kod gir) veya **Hızlı Eşleş** (rastgele rakip). Maçta iki oyuncuya da aynı 6 resfebe gelir (ardışık aynı resim yok, ~%55 “?” kartı). Her turu **ilk çözen 10**, ikinci çözen **6 puan** alır; yanlışta son harf bankaya döner, ipucu yoktur. Skor çubuğu “SEN · TUR x / 6 · RAKİP” canlı güncellenir; maç sonunda KAZANDIN/KAYBETTİN/BERABERE penceresi ve **Rövanş** vardır. **Kendi oda sunucumuz (Pi 4):** Online Düello artık önce `wss://oda.kerimhoca.com.tr/ws` adresine bağlanır (Pi 4’te `resfebe-oda` systemd servisi, bağımlılıksız Node 18 WebSocket sunucusu: oda kodu, hızlı eşleşme kuyruğu, otoriter puanlama, rövanş, 60 sn’lik yeniden bağlanma penceresi). Sunucuya ulaşılamazsa otomatik olarak PeerJS + WebRTC yedeğine düşer. Lobide “🟢 Oda sunucusu bağlı” / “🟡 yedek eşleşme” göstergesi vardır. Sunucu hesabı, reklam, kalıcı veri yoktur. Online mod internet gerektirir; tek oyunculu modlar çevrimdışıdır.
- Kayıt: `oyun-resfebe.progress.v1` (kategori yıldızları + `endless: { unlocked, stars }`), `oyun-resfebe.settings.v1` (ses). İlerleme yalnızca tarayıcıda saklanır.

**Mayın Tarlası**

- Amaç: Mayınlara basmadan bütün güvenli kareleri aç. Zorluklar: Kolay 9×9 · 10 mayın, Orta 12×12 · 25 mayın, Zor 14×14 · 45 mayın.
- Fare/dokunmatik: **KAZ** modunda gizli kareye tıkla/dokun (açılmış sayıya tıklamak, komşu bayrak sayısı o sayıya eşitse çevresini açar — chord). **BAYRAK** modunda gizli kareye tıkla/dokun. Her modda sağ tık bayrak koyar/kaldırır.
- Klavye: Ok tuşları kareler arasında gezinir, `F` bayrak koyar/kaldırır, `Enter` / `Boşluk` seçili kareyi açar, `M` ses, `Esc` menü/onay kapatır.
- İlk tıklama her zaman güvenlidir: mayınlar ilk açılıştan sonra yerleşir; ilk kare ve 8 komşusu mayınsız olur. Süre ilk açılışta başlar. Yanlış bayraklar kaybedince ❌ ile gösterilir.
- Kayıt: `oyun-mayin.state.v1` (tahta, süre, zorluk), `oyun-mayin.best.v1` (zorluk başına en iyi süre), `oyun-mayin.stats.v1` (oynanan/kazanılan), `oyun-mayin.settings.v1` (zorluk, ses). Yarım kalan oyun yenilemede “Devam Et” ile sürer.

**2048**

- Klavye: `↑ ↓ ← →` veya `W A S D` kaydır, `Z` son hamleyi geri al, `M` ses, `Esc` menü. Telefon/tablet: tahtada parmağınla kaydır veya ekrandaki yön tuşlarına dokun (ekran okuyucu için `aria-label`’lı düğmeler).
- Kurallar: Klasik 2048 — aynı değerli iki küp çarpışınca birleşir ve toplamı skora eklenir; bir küp hamlede yalnızca bir kez birleşir (ör. `2 2 4` sola → `4 4`). Geçerli her hamleden sonra boş bir kareye %90 2, %10 4 doğar. Tahta dolar ve komşu eşit küp kalmazsa oyun biter.
- Hedef: 2048 küpüne ilk ulaşıldığında konfetili “Tebrikler!” penceresi açılır; “Devam Et” ile 4096, 8192… hedeflenebilir. “Yeni Oyun” hamle yapılmışsa onay ister.
- Geri al: son 10 hamle (tahta, skor, hamle sayısı, 2048 durumu) geri alınabilir; oyun sonu veya 2048 penceresinden de geri dönülebilir. Rekor düşmez.
- Kayıt: `oyun-2048.state.v1` (tahta + skor + hamle + 2048 durumu + son 10 geri alma), `oyun-2048.best.v1`, `oyun-2048.stats.v1` (oynanan, 2048 sayısı, en iyi küp), `oyun-2048.settings.v1` (ses). Yarım kalan oyun yenilemede “Devam Et” ile sürer; biten oyun “OYUNA BAŞLA” ile yeni tahta açar.

**Küp Dünyası**

- Fare: Sol tık = seçili küpten ekle (tıkladığın yüzün komşu karesine), sağ tık = küpü kır, sol tık + sürükle = kamerayı döndür, tekerlek = yakınlaş/uzaklaş. Boşlukta hayalet küp hedefi gösterir.
- Dokunmatik: Tek dokunuş = seçili araçla işlem yap, parmakla sürükle = kamerayı döndür, iki parmakla = yakınlaş/uzaklaş. Sağ tık olmadığından kırmak için **KIR** aracını seç.
- Araçlar: `YERLEŞTİR` (1), `KIR` (2), `BOYA` (3). Palet: 15 küp (Çimen, Toprak, Taş, Kum, Su, Ahşap, Yaprak, Tuğla, Cam, Altın, Kar, Mor, Pembe, Turuncu, Kütük).
- Klavye: `1/2/3` araç, `Z` geri al, `Y` ileri al, `R` kamera sıfırla, `M` ses, `Esc` menü. Düğmeler: geri al, ileri al, kamera sıfırla, ses, menü, `+` / `−` zoom.
- Dünya: zemin katmanı (20×20 çimen/kum/su göleti, 400 kare) sabittir; üstteki 1–9. katmanlara küp koyulur. Başlangıç dünyası 145 küplük kütük köşeli ev, camlar, kademeli kiremit çatı, baca, gölet, üç ağaç ve çiçeklerden oluşur. Menüden **Başlangıç Dünyası** yüklenebilir veya **İnşaatı Temizle** ile tüm inşa edilen küpler kaldırılır (zemin kalır). Sabit zemin tip başına tek `InstancedMesh` (3 çizim çağrısı) olarak çizilir; yavaş karelerde piksel oranı otomatik düşer (uyarlanabilir çözünürlük 1 → 0.6).
- Kayıt: her düzenlemeden sonra `kup-dunyasi.world.v1` anahtarına otomatik kaydedilir; araç/palet/ses ayarları `kup-dunyasi.settings.v1` içinde tutulur. Sayfa yenilense bile ada ve ilerleme korunur.

**Satranç**

- Fare/dokunmatik: Önce kendi taşına, sonra yeşil noktalı hedef kareye dokun. Turuncu halka = taş yakalama, altın kare = seçili taş, sarı kareler = son hamle. Piyon son sıraya ulaşınca terfi penceresinden Vezir / Kale / Fil / At seçilir.
- Menü: **Bilgisayara Karşı** (Kolay = 1 yarı hamle + gürültü, Orta = 2, Zor = 4 yarı hamle + sessizlik araması) veya **Aynı Cihazda 2 Kişi**; taş rengi Beyaz/Siyah seçilebilir. 2 kişide beyaz altta başlar, tahta istenirse çevrilir.
- Düğmeler: `GERİ AL` (AI modunda son iki hamleyi, 2 kişide son hamleyi alır; oyun bittiyse sonucu geri açar), `YENİ OYUN`, tahtayı çevir, ses (`M`), ana menü. `Esc` terfi penceresini kapatır / oyun sonu ekranından menüye döner.
- Kurallar: şah çekme, şah mat, pat, kısa/uzun rok (şah tehdit altındayken veya geçiş karesi tehditliyken yasak), en passant, terfi, 50 hamle kuralı, yetersiz materyal ve üç kez tekrar berabere.
- İstatistikler (galibiyet/beraberlik/yenilgi) ve ayarlar `satranc.settings.v1` / `satranc.stats.v1` anahtarlarıyla tarayıcıda saklanır.

**Kelime Çarkı**

- Fare/dokunmatik: Çarktaki harflere sırayla dokun; kelime tamamlanınca bulmacaya yerleşir. `GERİ` son harfi siler, `KARIŞTIR` çarkı yeniden dizer.
- Klavye: Harfleri yaz (Türkçe karakterler dahil), `Backspace` son harfi sil, `P` / `Esc` mola, `M` ses, `Enter` sonraki bölüm.
- Bonus kelimeler: Aynı harflerle bulmaca dışında kelime türet; bulunan bonuslar yıldızı silmez. `İPUCU` en kısa kalan hedef kelimeyi açar ve 1 yıldız siler (bölüm başına 3 hak).
- İlerleme `kelime-carki.progress.v1` anahtarıyla tarayıcıda saklanır; bölüm 1'den 24'e sırayla açılır.

**Çiz Bakalım (çok oyunculu)**

- Canlı (online): `https://cizim.kerimhoca.com.tr/` — Pi üzerindeki Node oda sunucusu (systemd: `ciz-bakalim`, port 8095, Cloudflare Tunnel).
- Yerel sınıf sunucusu: `ciz-bakalim/local-package/` (veya `paylasim/ciz-bakalim-yerel-sunucu.zip`) → öğretmen AIO'sunda `baslat.bat` / `baslat.sh`; öğrenciler `http://<öğretmen-IP>:8080` adresini açar (Veyon ile tek tık). Ayrıntı: `OKUBENI.md`.
- Akış: oda oluştur → 4 haneli kod → katıl → ayarlar (2–6 tur, 45–90 sn, 5 kategori) → başlat. Çizen 3 kelimeden seçer, 12 sn içinde seçmezse otomatik atanır; doğru tahmin eden erken + çok puan alır, çizen de puan kazanır. Yanlış tahminler yayınlanmaz, serbest sohbet yoktur.

**Tuzak Kaçışı 2D**

- Klavye: `Boşluk` / `↑` / `W` zıpla, `P` / `Esc` mola, `M` ses, `R` bölümü baştan al, `Enter` sonraki bölüm.
- Dokunmatik: Ekrana dokun (tek dokunuş zıplar).
- Menüden **Harita** (24 bölümlük mini harita) ve **Kostümler** (8 kostüm, toplam yıldızla açılır) ekranlarına geçilir.
- Tuzaklar adildir ve her denemede birebir aynıdır: bazı dikenler zemin plakasındaki kırmızı ışıktan ve yaklaşınca beliren **ünlem + kırmızı halka + çatlak** uyarısından (0.40 sn) sonra yukarı çıkar (popup); gökten düşen bloklar (drop) hedef halkası ve okla işaretlenir, sabit gecikmeyle düşer; testerelerin salınımı sabittir. Uyarılar oyuncu varmadan tamamlanır, tuzak asla oyuncunun altında belirmez.

**Sınıf Koşusu / Bölük Koşusu**

- Klavye: `A` / `D` veya `←` / `→` yönlendir, `P` / `Esc` mola, `M` ses, `R` bölümü baştan al, `Enter` sonraki bölüm / tekrar dene.
- Dokunmatik: Parmağını ekranda sağa-sola sürükle.
- Menüde **Sınıf** ve **Bölük** temaları arasında geçiş yapılabilir (aynı oynanış, farklı görünüm ve silah adları).

**Tuzak Kaçışı**

- Klavye: `A` / `D` veya `←` / `→` koş, `W` / `↑` / `Boşluk` zıpla (basılı tut = daha yükseğe), `S` / `↓` kay, `P` / `Esc` mola, `R` bölümü baştan al, `M` ses.
- Dokunmatik: `◀` `▶`, `ZIPLA`, `KAY`.
- Gamepad: sol çubuk / D-pad, `A` zıpla, `B`/`X` kay.

**Trafik Efsanesi**

- Klavye: `A` / `D` veya `←` / `→` direksiyon, `W` / `↑` gaz, `S` / `↓` fren, `Boşluk` / `Shift` nitro, `P` / `Esc` mola, `R` yeniden başla, `M` ses.
- Dokunmatik: `◀` `▶`, `FREN`, `NİTRO`.

**Kelime Avı**

- Fare/dokunmatik: Harfleri sürükle ya da ilk ve son harfe tıkla/dokun.
- Klavye: `P` / `Esc` mola, `M` ses, `R` bölümü baştan al, `Enter` sonraki bölüm.

## Reklam omurgası (`ads.json` / `ads.js`)

Oyunlardaki reklam/sponsor gösterimi tek bir yapılandırma dosyasından yönetilir:

- `ads.json` içindeki `enabled` varsayılan olarak `false`'tur; hiçbir reklam gösterilmez. AdSense incelemesi onaylandıktan sonra `true` yapılır, `adsense.interstitialSlot` / `rewardedSlot` alanlarına birim kimlikleri yazılır.
- `interstitial.everyLevels`: kaç bölümde/sıfırlamada/başlatmada bir reklam gösterileceği (Kelime Avı, Kelime Çarkı, Satranç, Küp Dünyası, 2048 ve Mayın Tarlası'nda varsayılan 3). Mayın Tarlası'nda her 3. yeni oyun başlatmada (oyun 3, 6, 9…) tetiklenir. Kelime Çarkı'nda "Sonraki Bölüm" geçişinde, Satranç'ta tamamlanan 3. oyundan sonra "Tekrar Oyna"ya basınca, Küp Dünyası'nda her 3. "Başlangıç Dünyası / İnşaatı Temizle" onayında, 2048'de her 3. yeni oyun başlatmada (oyun 3, 6, 9…) tetiklenir.
- `rewarded`: isteğe bağlı ödüllü reklam (günlük sınır, saniye).
- Reklam yüklenemez veya engellenirse oyun otomatik devam eder; ödüllü reklamda erken kapatma ödül vermez.
- Önizleme: sayfa adresine `?reklam=1` eklenince sponsor kartıyla reklam katmanı açılır; `?reklam=0` kapatır.

## Teknik

- Oyunlar Vite ve TypeScript ile geliştirildi; 3D oyunlar Three.js, 2D oyunlar Canvas 2D / DOM kullanır. Tüm modeller, dokular, shader'lar, parçacıklar ve sesler kodla (prosedürel) üretildi.
- Bu depodaki `trafik-efsanesi/` ve `tuzak-kacisi/` klasörleri oyunların derlenmiş statik çıktılarıdır (`dist/`), GitHub Pages ve herhangi bir statik web sunucusunda (nginx, Apache, Caddy, Raspberry Pi) doğrudan çalışır.
- Yollar göreli (`./`) olduğu için hem alan adı kökünde hem alt klasörde çalışır.

## Kendi sunucunda yayınlama (ör. Raspberry Pi)

```bash
# Örnek: nginx/Apache kök dizini /var/www/html ise
sudo mkdir -p /var/www/html/oyunlar
sudo cp -r 15-bulmaca 2048 bil-fethet dama hafiza-kartlari kelime-avi kelime-carki kup-dunyasi hanoi mangala matematik-yarisi mayin-tarlasi refleks resfebe satranc sinif-kosusu sudoku tuzak-2d tuzak-kacisi trafik-efsanesi balon-patlatma labirent neon-ralli xox index.html ads.json assets /var/www/html/oyunlar/
# Tarayıcıda: http://<sunucu-adresi>/oyunlar/
```

## Lisans / içerik

Oyun kodu ve görseller bu proje için üretilmiştir. Yazı tipleri: Paytone One (gösterim; tam Türkçe karakter desteği) ve Nunito (metin) — SIL Open Font License. Not: önceki Lilita One yazı tipinde Ğ/ğ/İ/Ş/ş glifleri yoktu; Türkçe karakterlerin başka fonttan gelip bozuk görünmemesi için tüm oyunlarda ve hub’da Paytone One’a geçildi.
