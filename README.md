# Oyunlar — Tarayıcıda 3D Eğlence

Bu depo, tarayıcıda oynanan iki 3D WebGL oyununun yayınlanmış (statik) sürümünü ve giriş sayfasını içerir.

## Oyunlar

| Oyun | Tarz | Açıklama |
| --- | --- | --- |
| **Tuzak Kaçışı** (`tuzak-kacisi/`) | 3D / 2.5D, bölüm bölümlü koşu-kaçış | Tam koşarken rastgele çıkan diken, tavan bloğu, testere, ok, çöken köprü ve ters kontrol tuzaklarından kaç; 24 bölüm + Sonsuz Kule. |
| **Trafik Efsanesi** (`trafik-efsanesi/`) | 3D sonsuz otoban yarışı | Gün batımı sahil otobanında trafiğin arasından süzül; kil payı geçiş, nitro, seri/çarpan ve rekor. |

İkisi de **kurulum gerektirmez**, **ücretsizdir** ve **mobil + masaüstü** uyumludur. Rekorlar ve ilerleme tarayıcının `localStorage` alanında saklanır; sunucuya hesap verisi gönderilmez.

## Kontroller

**Tuzak Kaçışı**

- Klavye: `A` / `D` veya `←` / `→` koş, `W` / `↑` / `Boşluk` zıpla (basılı tut = daha yükseğe), `S` / `↓` kay, `P` / `Esc` mola, `R` bölümü baştan al, `M` ses.
- Dokunmatik: `◀` `▶`, `ZIPLA`, `KAY`.
- Gamepad: sol çubuk / D-pad, `A` zıpla, `B`/`X` kay.

**Trafik Efsanesi**

- Klavye: `A` / `D` veya `←` / `→` direksiyon, `W` / `↑` gaz, `S` / `↓` fren, `Boşluk` / `Shift` nitro, `P` / `Esc` mola, `R` yeniden başla, `M` ses.
- Dokunmatik: `◀` `▶`, `FREN`, `NİTRO`.

## Teknik

- Oyunlar Three.js, Vite ve TypeScript ile geliştirildi; tüm 3D modeller, dokular, shader'lar, parçacıklar ve sesler kodla (prosedürel) üretildi.
- Bu depodaki `trafik-efsanesi/` ve `tuzak-kacisi/` klasörleri oyunların derlenmiş statik çıktılarıdır (`dist/`), GitHub Pages ve herhangi bir statik web sunucusunda (nginx, Apache, Caddy, Raspberry Pi) doğrudan çalışır.
- Yollar göreli (`./`) olduğu için hem alan adı kökünde hem alt klasörde çalışır.

## Kendi sunucunda yayınlama (ör. Raspberry Pi)

```bash
# Örnek: nginx/Apache kök dizini /var/www/html ise
sudo mkdir -p /var/www/html/oyunlar
sudo cp -r tuzak-kacisi trafik-efsanesi index.html assets /var/www/html/oyunlar/
# Tarayıcıda: http://<sunucu-adresi>/oyunlar/
```

## Lisans / içerik

Oyun kodu ve görseller bu proje için üretilmiştir. Yazı tipleri: Lilita One ve Nunito (SIL Open Font License).
