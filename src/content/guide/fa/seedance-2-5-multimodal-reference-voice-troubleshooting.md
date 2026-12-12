---
title: "راهنمای Seedance 2.5: سینتکس @Image1، ثبات صدا و وضوح متن"
appendBrandToTitle: false
description: "آموزش عملی Seedance 2.5/2.0: ۵۰ مرجع (@Image1/@Video1/@Audio1)، ثبات صدای کاراکتر، رفع تاری متن در 480p و فرمول‌های Edit و Extend."
pubDate: "2026-12-12"
lastModified: "2026-12-12"
heroImage: "https://img.seedance22.com/aiweb/seedance2-260812-1.png"
author: "Seedance Team"
---

کیفیت حرفه‌ای در **Seedance 2.5 و 2.0** به سه مهارت وابسته است: اتصال دقیق **`@Image1 / @Video1 / @Audio1`**، حفظ **ثبات صدای کاراکتر** و جلوگیری از **تار شدن متن و لیبل‌ها**.

![راهنمای Seedance 2.5: سینتکس @Image1، ثبات صدا و وضوح متن](https://img.seedance22.com/aiweb/seedance2-260812-1.png)

<div style="text-align:center; margin: 1.75rem 0;">
  <a href="https://app.seedance22.com/fa/generate/video-tools/seedance/?model=seedance-2.5&utm_source=seedance22&utm_medium=seo&utm_campaign=fa_guide_detail&utm_content=article_body" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding: 0.95rem 2.2rem; background: #111827; color: #fff; font-weight: 800; font-size: 1rem; border-radius: 9999px; text-decoration: none;">تمرین در استودیو Seedance 2.5 →</a>
</div>

## 1. محدودیت ۵۰ مرجع و قواعد @Tag

نسخه ۲.۵ تا **۵۰ فایل مرجع** می‌پذیرد: ۰ تا ۳۰ تصویر (≤30MB)، ۰ تا ۱۰ ویدیو (≤200MB) و ۰ تا ۱۰ صدا (≤15MB). نقش هر تگ را در دو جمله اول پرامپت مشخص کنید.

| Type | Seedance 2.5 Limit | Max Size | Tag |
| :--- | :--- | :--- | :--- |
| Images | 0–30 | ≤ 30 MB | `@Image1`–`@Image30` |
| Videos | 0–10 | ≤ 200 MB (2–30s) | `@Video1`–`@Video10` |
| Audio | 0–10 | ≤ 15 MB (2–30s) | `@Audio1`–`@Audio10` |

## 2. ثبات صدا، بیان احساسی و جلوگیری از تداخل گفتار

نمونه صوتی `@Audio1` یکنواخت، احساسات اجرا را کم می‌کند. از فایل ۶ تا ۱۲ ثانیه‌ای تمیز با لحن طبیعی در تمام پلان‌ها استفاده کنید و دیالوگ هر ۱۰ ثانیه را زیر ۲۰ کلمه نگه دارید.

## 3. رفع تاری متن در 480p و لوگوهای محصول

متن ریز در 480p یا حرکت سریع دوربین تار می‌شود. خروجی را روی **1080p (2.5 Pro)** بگذارید، عکس واضح روبه‌رو را به‌عنوان `@Image1` بدهید و متن صحنه را کوتاه نگه دارید.

## 4. الگوهای ویرایش موضعی (Edit) و امتداد (Extend)

از **Edit** برای تغییر لباس یا شیء داخل `@Video1` بدون تغییر دوربین و از **Extend** برای ادامه روان از فریم آخر استفاده کنید.

```text
Edit @Video1: replace the actor's jacket with the coat from @Image1. Keep exact motion, face, background, camera pan, and original ambient audio.

Extend @Video1 by 12s from the final frame. Keep @Image1 identity, @Audio1 voice timbre, sunset lighting, and 24fps pacing.
```

## 5. جدول سریع عیب‌یابی

| Issue | Fix |
| :--- | :--- |
| Voice drift | Reuse one 6–12s `@Audio1` clip across every shot |
| Flat emotion | Supply an expressive `@Audio1` sample + explicit pause/tone cues |
| Swallowed words | Keep ≤ 20–25 words per 10s; separate speakers with `[0-5s]` beats |
| Blurry 480p text | Render in **1080p Pro**, attach sharp `@Image1`, use slow dolly-in |

همچنین بخوانید: [مقایسه Seedance 2.5 با 2.0: قیمت و مدل‌ها](/fa/blog/seedance-2-5-vs-2-0-pricing-comparison-guide/).

<div style="text-align:center; margin: 2rem 0;">
  <a href="https://app.seedance22.com/fa/generate/video-tools/seedance/?model=seedance-2.5&utm_source=seedance22&utm_medium=seo&utm_campaign=fa_guide_detail&utm_content=article_body" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding: 0.95rem 2.2rem; background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: #111827; font-weight: 900; font-size: 1rem; border-radius: 9999px; text-decoration: none;">تمرین در استودیو Seedance 2.5 →</a>
</div>
