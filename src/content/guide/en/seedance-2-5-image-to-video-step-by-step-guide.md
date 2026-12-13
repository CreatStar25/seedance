---
title: "Seedance 2.5 Image to Video Guide: 30 Refs & Keyframes"
appendBrandToTitle: false
description: "Step-by-step Seedance 2.5 Image to Video tutorial: animate stills, map up to 30 @Image references, prevent warped product text, and save credits via Flash→Pro."
pubDate: 2026-12-13
lastModified: 2026-12-13
author: "Seedance22 Editorial"
image: "/images/guides/seedance-2-5-image-to-video-step-by-step-guide-cover.jpg"
---

Turning a still photo into a smooth **1080p cinematic clip** with zero face drift or melted product labels has less to do with poetic adjectives and more to do with **clear `@Image` role assignment** and **disciplined camera motion**. Follow this 3-step guide to master **Seedance 2.5 Image to Video**.

<figure>
  <img src="/images/guides/charts/seedance-2-5-image-to-video-step-by-step-guide-step1.svg" alt="Seedance 2.5 Image to Video @Image1 to @Image30 binding workflow diagram" loading="lazy" />
  <figcaption>Step 1: Assign explicit roles to each @Image reference to stop identity drift and style bleeding.</figcaption>
</figure>

## Step 1: Prepare High-Signal Reference Assets

Before opening [Seedance 2.5 Image to Video Studio](https://app.seedance22.com/en/generate/video-tools/seedance/?model=seedance-2.5&utm_source=seedance22&utm_medium=seo&utm_campaign=en_guide_detail&utm_content=seedance-2-5-image-to-video-step-by-step-guide), check your source photos against this table:

| Asset Role | Recommended Input | Avoid |
| :--- | :--- | :--- |
| **Character Anchor (`@Image1`/`@Image2`)** | Clean front photo + 3/4 view, even lighting | Heavy backlighting, sunglasses, extreme crop |
| **Product Packshot (`@Image3`)** | Sharp front label shot, readable typography | Wide-angle distortion or blown-out glare |
| **Scene / Mood (`@Image4`)** | Cohesive lighting & color palette | Packing 10 conflicting style images at once |
| **First / Last Frame** | Matching aspect ratios (both 16:9 or 9:16) | Mixing landscape start with vertical end |

## Step 2: Copy-Ready Prompt Templates

Seedance 2.5 Pro supports up to **30 `@Image` references** (≤30MB each) inside its 50-asset multimodal limit. Explicitly map every image inside your prompt:

### Template 1: Portrait Animation (Single Photo)
```text
Keep @Image1 facial identity, hair, and outfit strictly locked. She turns gently toward the window, blinks naturally with a subtle smile as warm afternoon sunlight shifts across her hair, slow 35mm dolly-in, 1080p shallow depth of field.
```

### Template 2: E-Commerce Product Spin (Text-Safe)
```text
Preserve exact bottle geometry and all front printed typography from @Image1. Place on damp dark slate with soft studio rim lighting, slow 30-degree arc orbit, zero whip pans or motion blur.
```

### Template 3: Multi-Reference R2V (Face + Outfit + Scene)
```text
Use face identity from @Image1, beige trench coat from @Image2, and rainy neon street backdrop from @Image3. Smooth medium handheld tracking shot with synchronized footsteps and soft rain ambience.
```

## Step 3: Save 40–70% Credits with Flash → Pro

<figure>
  <img src="/images/guides/charts/seedance-2-5-image-to-video-step-by-step-guide-step2.svg" alt="Two-stage Flash to Pro Seedance 2.5 workflow diagram" loading="lazy" />
  <figcaption>Step 2: Validate framing and motion in a 5–8s 2.5 Flash draft before committing to a full 2.5 Pro 1080p render.</figcaption>
</figure>

1. **Draft in 2.5 Flash (5–8s, 480p/720p)** to verify camera direction and physics at lower cost.
2. **Adjust one variable at a time** (trim conflicting images or slow down camera speed).
3. **Render final 15–30s masters in 2.5 Pro 1080p**; fix single-prop tweaks with local `Edit` instead of re-rolling.

## FAQ

**Why does small text on my product bottle warp?**
Upload a sharp front-facing packshot as `@Image1`, render in **2.5 Pro 1080p**, limit camera moves to a slow push-in or 30° arc, and explicitly prompt "preserve exact printed label text".

**How many reference images can I upload?**
Up to 30 `@Image` assets in Seedance 2.5 Pro (within the 50-asset total limit) and up to 10 in 2.5 Flash.

## Related Tools & Guides
- [Seedance 2.5 Image to Video Landing Page](/tools/image-to-video/)
- [Seedance 2.5 Free Online Access Guide](/tools/free-online/)
- [Seedance 2.5 Multimodal @Syntax & Voice Guide](/guide/seedance-2-5-multimodal-reference-voice-troubleshooting/)
