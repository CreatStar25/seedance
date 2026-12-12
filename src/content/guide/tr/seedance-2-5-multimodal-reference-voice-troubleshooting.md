---
title: "Seedance 2.5: @Image1 Sözdizimi, Ses Tutarlılığı & Net Metin"
appendBrandToTitle: false
description: "Seedance 2.5/2.0 rehberi: 50 referans (@Image1/@Video1/@Audio1), tutarlı karakter sesi, 480p bulanık metin çözümü ve Edit vs Extend şablonları."
pubDate: "2026-12-12"
lastModified: "2026-12-12"
heroImage: "https://img.seedance22.com/aiweb/seedance2-260812-1.png"
author: "Seedance Team"
---

**Seedance 2.5 ve 2.0**’da profesyonel sonuç üç beceriye bağlıdır: net **`@Image1 / @Video1 / @Audio1`** eşleştirmesi, sahneler arası **ses tutarlılığı** ve **net ekran metinleri**.

![Seedance 2.5: @Image1 Sözdizimi, Ses Tutarlılığı & Net Metin](https://img.seedance22.com/aiweb/seedance2-260812-1.png)

<div style="text-align:center; margin: 1.75rem 0;">
  <a href="https://app.seedance22.com/tr/generate/video-tools/seedance/?model=seedance-2.5&utm_source=seedance22&utm_medium=seo&utm_campaign=tr_guide_detail&utm_content=article_body" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding: 0.95rem 2.2rem; background: #111827; color: #fff; font-weight: 800; font-size: 1rem; border-radius: 9999px; text-decoration: none;">Seedance 2.5 Studio’da Uygula →</a>
</div>

## 1. 50 Referans Limiti ve @Tag Sözdizimi

Seedance 2.5 tek seferde **50 dosyaya** kadar destekler: 0–30 görsel (≤30MB), 0–10 video (≤200MB) ve 0–10 ses (≤15MB). Her etiketin görevini ilk iki cümlede belirtin.

| Type | Seedance 2.5 Limit | Max Size | Tag |
| :--- | :--- | :--- | :--- |
| Images | 0–30 | ≤ 30 MB | `@Image1`–`@Image30` |
| Videos | 0–10 | ≤ 200 MB (2–30s) | `@Video1`–`@Video10` |
| Audio | 0–10 | ≤ 15 MB (2–30s) | `@Audio1`–`@Audio10` |

## 2. Ses Tutarlılığı, Duygu Aralığı ve Net Telaffuz

Tekdüze bir `@Audio1` klibi duygusal performansı kısıtlar. Tüm sahnelerde aynı 6–12 saniyelik doğal ve temiz ses örneğini kullanın, 10 saniyede ~20 kelimeyi aşmayın.

## 3. 480p Bulanık Metin ve Ürün Etiketi Çözümü

Küçük yazılar 480p’de ve hızlı kamera dönüşlerinde bulanıklaşır. **1080p (2.5 Pro)** kullanın, net bir ön `@Image1` ekleyin ve ekrandaki metni ≤5 kelimeyle sınırlayın.

## 4. Yerinde Düzenleme (Edit) ve Uzatma (Extend) Formülleri

`@Video1` içindeki kıyafet veya ürünü kamerayı bozmadan değiştirmek için **Edit**, son kareden devam etmek için **Extend** kullanın.

```text
Edit @Video1: replace the actor's jacket with the coat from @Image1. Keep exact motion, face, background, camera pan, and original ambient audio.

Extend @Video1 by 12s from the final frame. Keep @Image1 identity, @Audio1 voice timbre, sunset lighting, and 24fps pacing.
```

## 5. Hızlı Sorun Giderme Tablosu

| Issue | Fix |
| :--- | :--- |
| Voice drift | Reuse one 6–12s `@Audio1` clip across every shot |
| Flat emotion | Supply an expressive `@Audio1` sample + explicit pause/tone cues |
| Swallowed words | Keep ≤ 20–25 words per 10s; separate speakers with `[0-5s]` beats |
| Blurry 480p text | Render in **1080p Pro**, attach sharp `@Image1`, use slow dolly-in |

Ayrıca inceleyin: [Seedance 2.5 vs 2.0: Fiyat, Modeller ve Ücretsiz Deneme](/tr/blog/seedance-2-5-vs-2-0-pricing-comparison-guide/).

<div style="text-align:center; margin: 2rem 0;">
  <a href="https://app.seedance22.com/tr/generate/video-tools/seedance/?model=seedance-2.5&utm_source=seedance22&utm_medium=seo&utm_campaign=tr_guide_detail&utm_content=article_body" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding: 0.95rem 2.2rem; background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: #111827; font-weight: 900; font-size: 1rem; border-radius: 9999px; text-decoration: none;">Seedance 2.5 Studio’da Uygula →</a>
</div>
