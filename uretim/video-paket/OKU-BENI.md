# Sabah Tai Chi: video üretim paketi

Bu pakette 14 hareketin her biri için kadın ve erkek eğitmen klasörleri var. Toplam 28 klip üretilecek.

## Klasörlerde ne var

Her hareket klasöründe (ör. `kadin/08-gokyuzu/`) şunlar bulunur:

| Dosya | Ne işe yarar |
|---|---|
| `ilk_3x4.jpg`, `son_3x4.jpg` | Başlangıç ve bitiş kareleri, orijinal 3:4 oranında (900×1200) |
| `ilk_9x16.jpg`, `son_9x16.jpg` | Aynı kareler dikey 9:16 oranında (1080×1920). Üst ve alt kısımlara stüdyo arka planı uzatıldı |
| `prompt_flow.txt` | Flow için prompt (başlangıç ve bitiş karesiyle kullanılır) |
| `prompt_grok.txt` | Grok için prompt (yalnızca başlangıç karesiyle kullanılır) |

Video modelleri dikey videoda genelde 9:16 istiyor. Bu yüzden **9x16 karelerini kullan**. 3x4 kareler, aracın 3:4 kabul etmesi durumu için yedek.

## İki klip türü var

**Döngü (loop):** İlk ve son kare aynı görsel. Klip bir tam nefeste hareketi yapıp başladığı poza geri döner. Bu klipler: 01 Wuji, 02 Boyun, 03 Omuz, 04 Kalça, 05 Diz, 06 Gövde, 09 Okçu, 11 Bulut elleri, 12 Yele, 14 Kapanış.

**Gidiş (pingpong):** Klip Wuji duruşundan hareketin son pozuna gider. Uygulama bu klibi nefes alırken ileri, nefes verirken geri oynatır. Bu klipler: 07 Başlangıç, 08 Gökyüzü, 10 Gök-yer, 13 Horoz.

Hangi klibin hangi türde olduğu `manifest.json` dosyasında da yazıyor.

## Flow'da üretim

1. Kareden video üretme modunu seç; başlangıç ve bitiş karesi verilebilen mod.
2. Başlangıç karesine `ilk_9x16.jpg`, bitiş karesine `son_9x16.jpg` dosyasını yükle. Döngü kliplerinde ikisi aynı görsel.
3. `prompt_flow.txt` içeriğini olduğu gibi yapıştır.
4. Dikey 9:16 formatını seç ve sesi kapat.

## Grok'ta üretim

1. Görselden video üretme özelliğine `ilk_9x16.jpg` dosyasını yükle.
2. `prompt_grok.txt` içeriğini yapıştır.
3. Grok'ta bitiş karesi verilemiyorsa son poz biraz kayabilir. Döngü kliplerinde, klibin başladığı poza yakın bittiğini kontrol et.

## Önce tek bir deneme yap

Hepsine girişmeden önce **kadin/08-gokyuzu** ile deneme yap; en net hareket bu. Sonra bir de **kadin/11-bulut** dene, çünkü döngü klibi. Döngüde ilk ve son kare aynı olduğu için model az hareket üretebilir. Öyle olursa:

- Prompt'un başına "Large, clearly visible movement." ekle.
- Ya da bitiş karesini boş bırakıp sadece başlangıç karesiyle üret.

## Klipleri kontrol ederken

- Yüz, saç ve kıyafet baştan sona aynı mı?
- Kamera sabit mi? Zoom ya da kayma olmamalı.
- Eller ve parmaklar bozulmuyor mu?
- Hareket doğru mu? Dizler hafif bükük olmalı ve ayak parmaklarının önüne geçmemeli.
- Döngü kliplerinde son kare ilk kareyle uyuşuyor mu?

## Dosya adları

Klipleri şu adlarla kaydedip bana yükle:

`kadin_01.mp4` … `kadin_14.mp4` ve `erkek_01.mp4` … `erkek_14.mp4`

Uzunluk ve hız önemli değil. Kırpma, döngü ayarı, nefes senkronu ve uygulama için sıkıştırma işini ben yapacağım.

## Haklar hakkında not

Uygulamayı ileride ücretli yayınlayacaksan Canva, Flow ve Grok çıktılarının ticari kullanım şartlarını yayından önce kontrol et.
