import { SEEDANCE25_HOME_CORE_BODIES, type Seedance25CoreBody } from './seedance25HomeCoreLocales';
import { SEEDANCE25_HOME_LONGTAIL_RTL_INDIC } from './seedance25HomeLongtailRtlIndic';
import { SEEDANCE25_HOME_LONGTAIL_EU } from './seedance25HomeLongtailEu';

const ALL_HOME_LOCALIZED_BODIES: Record<string, Seedance25CoreBody> = {
  ...SEEDANCE25_HOME_CORE_BODIES,
  ...SEEDANCE25_HOME_LONGTAIL_RTL_INDIC,
  ...SEEDANCE25_HOME_LONGTAIL_EU,
};

export interface ModelVariant {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  specs: string[];
  bestFor: string;
}

export interface SpecRow {
  dimension: string;
  v25Flagship: string;
  v25Fast: string;
  v20Classic: string;
}

export interface PromptTemplate {
  category: string;
  title: string;
  prompt: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Seedance25HomePack {
  promptBox: {
    label: string;
    placeholder: string;
    button: string;
    presets: Array<{ label: string; prompt: string }>;
  };
  modelsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    bestForLabel: string;
    models: ModelVariant[];
  };
  specsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    headers: [string, string, string, string];
    rows: SpecRow[];
  };
  promptsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    copyLabel: string;
    copiedLabel: string;
    tryLabel: string;
    templates: PromptTemplate[];
  };
  guidesHub: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allGuides: string;
    allBlogs: string;
    readMore: string;
  };
  faqTitle: string;
  faqs: FaqItem[];
  showcaseVideos: Array<{ name: string; description: string }>;
}

const enPack: Seedance25HomePack = {
  promptBox: {
    label: 'Try a Seedance 2.5 Prompt',
    placeholder: 'Describe a 30s cinematic shot, camera move, or @Image1 / @Video1 reference workflow...',
    button: 'Generate in Seedance 2.5',
    presets: [
      {
        label: '30s Commercial Ad',
        prompt: '30s luxury coffee commercial, 1080p 24fps. @Image1 studio bottle on dark basalt. 0-10s macro slow push-in as espresso crema pours; 10-20s orbit shot with warm rim lighting; 20-30s pull back to hero packshot with crisp ambient pour SFX.',
      },
      {
        label: 'Vertical Micro-Drama',
        prompt: '9:16 vertical drama scene, 20s single shot. @Image1 female lead in rain-lit neon alley turns toward @Image2 detective; natural dialogue lip-sync, subtle handheld push-in, consistent facial identity and wet trench coat texture.',
      },
      {
        label: '@Image1 + @Video1 R2V',
        prompt: 'Use character appearance from @Image1 and camera choreography from @Video1. Keep clothing, lighting continuity, and natural physics across the full 24s tracking shot with synchronized footsteps and city ambience.',
      },
      {
        label: 'In-Place Edit & Extend',
        prompt: 'Edit @Video1: replace the red jacket with a matte charcoal blazer while keeping the actor pose, background crowd, and camera pan untouched, then extend 10 seconds as the actor walks into a sunlit glass lobby.',
      },
    ],
  },
  modelsSection: {
    eyebrow: 'Seedance 2.5 Model Family',
    title: 'Choose the Right Seedance 2.5 Model for Every Workflow',
    subtitle: 'Developed by ByteDance (Jimeng / Dreamina / Volcano Engine), the Seedance 2.5 series spans flagship 30-second mastering, high-speed pre-visualization, lightweight batch drafts, and Seedance 2.0 compatibility.',
    cta: 'Launch Seedance 2.5',
    bestForLabel: 'Best for',
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Flagship · 30s · 50 Refs',
        tagline: 'Full-fidelity flagship tier for cinema-grade storytelling, complex multi-character consistency, and precision local editing.',
        specs: [
          '4–30s continuous single-shot generation',
          'Up to 50 multimodal references (30 images + 10 videos + 10 audio)',
          'Native 1080p / 24fps & 4K mastering workflows',
          'In-place local Edit, temporal Extend & 3D/green-screen R2V',
        ],
        bestFor: 'Commercial ads, short dramas, film pre-vis, final client delivery',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Fast)',
        badge: '2× Faster · Low Latency',
        tagline: 'Speed-optimized 2.5 tier delivering roughly 2× faster turnaround and lower per-second cost while preserving 30s audio-video sync.',
        specs: [
          '4–30s continuous clips with native co-generated audio',
          'Up to 20 multimodal references (10 images + 5 videos + 5 audio)',
          '480p / 720p fast preview & storyboard output',
          'Built for high-frequency iteration and prompt testing',
        ],
        bestFor: 'Rapid storyboarding, A/B prompt iteration, high-volume social drafts',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Budget · High Volume',
        tagline: 'Lightweight economic variant tuned for cost-efficient short clips, rapid concept checks, and automated batch pipelines.',
        specs: [
          'Low token cost per second at 480p / 720p',
          'Streamlined text-to-video & image-to-video inputs',
          'Fast queue turnaround for daily content batches',
          'Ideal draft step before upgrading hero shots to 2.5 Pro',
        ],
        bestFor: 'Daily social clips, rapid ideation, budget-conscious batch runs',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Classic)',
        badge: 'Stable · 15s · 12 Refs',
        tagline: 'Proven previous-generation model widely used across Jimeng and Dreamina workflows for concise 4–15s cinematic shots.',
        specs: [
          '4–15s generation with smooth camera physics',
          'Up to 12 reference assets with @Image / @Video syntax',
          '720p / 1080p output with native audio synchronization',
          'Predictable prompting for legacy Seedance 2.0 templates',
        ],
        bestFor: 'Short UGC clips, existing 2.0 prompt templates, quick single scenes',
      },
    ],
  },
  specsSection: {
    eyebrow: 'Specifications & Version Comparison',
    title: 'Seedance 2.5 vs. Seedance 2.0: Technical Breakdown',
    subtitle: 'Side-by-side comparison of duration, multimodal asset capacity, resolution, editing controls, and native audio across the Seedance lineup.',
    headers: ['Capability', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0 Classic'],
    rows: [
      {
        dimension: 'Single-Shot Duration',
        v25Flagship: '4–30 seconds continuous pass + clip extension',
        v25Fast: '4–30s (Flash) / short rapid drafts (Lite)',
        v20Classic: '4–15 seconds per generation',
      },
      {
        dimension: 'Multimodal References',
        v25Flagship: 'Up to 50 assets (0–30 images ≤30MB, 0–10 videos ≤200MB, 0–10 audio ≤15MB)',
        v25Fast: 'Up to 20 assets (Flash: 10 img + 5 vid + 5 audio) / streamlined (Lite)',
        v20Classic: 'Up to 12 multimodal references',
      },
      {
        dimension: 'Resolution & Output',
        v25Flagship: 'Native 1080p (24fps), 4K mastering support, MP4/MOV',
        v25Fast: '480p / 720p fast preview output',
        v20Classic: '720p / 1080p standard output',
      },
      {
        dimension: 'Edit & Extend Control',
        v25Flagship: 'In-place regional Edit (swap object/wardrobe/audio) + seamless Extend',
        v25Fast: 'Fast draft regeneration & extension',
        v20Classic: 'Full-clip regeneration; limited local edits',
      },
      {
        dimension: 'Native Audio & Lip-Sync',
        v25Flagship: '10+ languages dialogue lip-sync, SFX, ambience & audio-only reference',
        v25Fast: 'Co-generated synchronized audio',
        v20Classic: 'Standard native audio generation',
      },
      {
        dimension: 'Prompt & Motion Control',
        v25Flagship: '@Image1 / @Video1 / @Audio1 syntax + 3D white-box & green-screen R2V',
        v25Fast: '@reference syntax + fast camera control',
        v20Classic: 'First/last frame + basic R2V syntax',
      },
    ],
  },
  promptsSection: {
    eyebrow: 'Ready-to-Run 2.5 Templates',
    title: 'Seedance 2.5 Multimodal Prompt Examples',
    subtitle: 'Copy proven @Image1 / @Video1 / @Audio1 prompt structures built for 30-second continuity, local edits, and multi-language audio sync.',
    copyLabel: 'Copy Prompt',
    copiedLabel: 'Copied',
    tryLabel: 'Run in 2.5 Studio',
    templates: [
      {
        category: '30s Commercial',
        title: 'Three-Act Product Film (Single Take)',
        prompt: '30s cinematic skincare commercial, 16:9 1080p. @Image1 frosted glass serum bottle on wet marble. [0-10s] Macro dolly-in as water droplets glide down the bottle. [10-20s] Smooth 180-degree arc revealing sunlit botanical shadows. [20-30s] Slow pull-back to clean packshot; crisp water drop SFX and soft minimalist piano.',
      },
      {
        category: 'Vertical Micro-Drama',
        title: 'Two-Character Rain Dialogue (9:16)',
        prompt: '9:16 vertical 20s drama clip. @Image1 woman in beige trench coat and @Image2 man under neon awning. Handheld medium shot pushes slowly into close-up. Natural expressive lip-sync, consistent faces and wardrobe, heavy rain ambience and distant city traffic.',
      },
      {
        category: '50-Asset Consistency',
        title: 'Multi-Reference Scene & Wardrobe Lock',
        prompt: 'Bind hero identity to @Image1, outfit details to @Image2, cafe interior to @Image3, and camera glide to @Video1. 25s continuous tracking shot following the character from street entrance to window table with stable lighting and natural cloth physics.',
      },
      {
        category: 'In-Place Clip Edit',
        title: 'Swap Subject Wardrobe Without Re-shooting',
        prompt: 'Edit @Video1: replace the protagonist white hoodie with the tailored emerald coat from @Image1. Preserve exact body motion, facial expressions, background pedestrians, camera dolly speed, and original ambient audio track.',
      },
      {
        category: 'Clip Extension',
        title: 'Seamless 15s Narrative Continuation',
        prompt: 'Extend @Video1 by 15 seconds from the final frame. Keep the exact character face, warm sunset rim light, and 35mm film grain as she steps onto the rooftop ledge and looks over the skyline; wind ambience swells gently.',
      },
      {
        category: 'Audio-Driven Lip-Sync',
        title: 'Audio-First Rhythm & Voice Matching',
        prompt: 'Drive facial animation, head turns, and cut pacing directly from @Audio1 voiceover. @Image1 presenter sits in a warm podcast studio with soft key light, 24fps shallow depth of field, natural blinks and hand gestures synchronized to every beat.',
      },
    ],
  },
  guidesHub: {
    eyebrow: 'Verified Guides & Tutorials',
    title: 'Master Seedance 2.5 & 2.0 Workflows',
    subtitle: 'Go deeper with our tested prompt manuals, camera movement formulas, voice consistency playbooks, and official platform access guides.',
    allGuides: 'Browse All Guides',
    allBlogs: 'Read All Articles',
    readMore: 'Read Guide',
  },
  faqTitle: 'Seedance 2.5 Frequently Asked Questions',
  faqs: [
    {
      q: 'What is ByteDance Seedance 2.5 (Jimeng / Dreamina)?',
      a: 'Seedance 2.5 is ByteDance’s flagship multimodal AI audio-video generation model powering Jimeng, Dreamina, Volcano Engine, and integrated creative studios. It generates continuous single-shot videos up to 30 seconds in native 1080p with synchronized dialogue, sound effects, and up to 50 multimodal reference inputs.',
    },
    {
      q: 'What are the key differences between Seedance 2.5 and Seedance 2.0?',
      a: 'Seedance 2.5 doubles maximum single-pass clip length from 15 seconds to 30 seconds, expands multimodal reference capacity from 12 to up to 50 assets (30 images, 10 videos, 10 audio clips), introduces in-place regional editing and seamless clip extension, and significantly improves lighting realism, micro-expressions, and multi-language lip-sync.',
    },
    {
      q: 'How do Seedance 2.5 Pro, Flash (Fast), and Lite (Mini) differ?',
      a: 'Seedance 2.5 / 2.5 Pro is the full flagship tier (native 1080p/4K mastering, up to 50 references, full local editing). Seedance 2.5 Flash (Fast) runs roughly 2× faster at lower cost with 480p/720p output and up to 20 references for storyboarding. Seedance 2.5 Lite (Mini) is tuned for high-volume budget drafts before upgrading hero shots to Pro.',
    },
    {
      q: 'How do the 50 multimodal references and @Image1 / @Video1 syntax work?',
      a: 'In Seedance 2.5 you can attach up to 30 images (≤30MB each), 10 videos (≤200MB each), and 10 audio files (≤15MB each), up to 50 total assets. Reference them directly in your prompt using tags like @Image1 for character identity, @Video1 for camera motion, and @Audio1 for voice or pacing.',
    },
    {
      q: 'What is the difference between in-place Edit and clip Extend in Seedance 2.5?',
      a: 'In-place Edit modifies a specific element inside an existing clip—such as swapping clothing, replacing a product, or changing background music—while keeping motion and framing intact. Clip Extend appends new continuous footage before or after an existing video while preserving character identity, lighting, and rhythm.',
    },
    {
      q: 'What resolutions, aspect ratios, and languages does Seedance 2.5 support?',
      a: 'Seedance 2.5 outputs 480p, 720p, and native 1080p at 24fps (with 4K mastering options on supported studios) in 16:9, 9:16, 1:1, 4:3, and 3:4 ratios. Its native audio engine supports synchronized speech and lip-sync across 10+ major languages including English, Chinese, Japanese, Korean, Spanish, and French.',
    },
    {
      q: 'Can I try Seedance 2.5 online for free?',
      a: 'Yes. You can launch Seedance 2.5 directly in the web workspace via our Start / Generate buttons to test text-to-video, image-to-video, and multimodal reference workflows without installing local GPU hardware.',
    },
    {
      q: 'Does Seedance 2.5 still work with Seedance 2.0 prompts?',
      a: 'Yes. Existing Seedance 2.0 prompt structures—including timeline beats, camera directives, and @reference tags—remain compatible in Seedance 2.5 and benefit from longer 30-second continuity and stronger character and voice consistency.',
    },
  ],
  showcaseVideos: [
    { name: 'Seedance 2.5 Cinematic Motion Demo 1', description: 'Multimodal AI video showcase generated with Seedance camera movement and native physics.' },
    { name: 'Seedance 2.5 Character & Lighting Demo 2', description: 'Consistent character portrait and cinematic lighting transition rendered by Seedance.' },
    { name: 'Seedance 2.5 Action & Storytelling Demo 3', description: 'Dynamic multi-beat scene continuity demonstrating Seedance director-level control.' },
    { name: 'Seedance 2.5 Commercial Visual Demo 4', description: 'High-fidelity product and atmosphere showcase for AI commercial video production.' },
  ],
};

const zhCnPack: Seedance25HomePack = {
  promptBox: {
    label: '直接试跑 Seedance 2.5 提示词',
    placeholder: '输入 30 秒电影级分镜、运镜指令或 @Image1 / @Video1 多模态参考提示词…',
    button: '用 Seedance 2.5 立即生成',
    presets: [
      {
        label: '30 秒商业广告',
        prompt: '30 秒高端咖啡商业广告，16:9 原生 1080p 24fps。@Image1 磨砂咖啡瓶置于深色玄武岩台面。[0-10秒] 微距缓慢推镜，浓缩咖啡油脂倾泻流淌；[10-20秒] 180 度环绕运镜配合暖色轮廓光；[20-30秒] 缓拉定格产品主视觉，同步倾倒水声与极简环境音效。',
      },
      {
        label: '竖屏微短剧',
        prompt: '9:16 竖屏微短剧，20 秒一镜到底。雨夜霓虹小巷中，@Image1 女主转身看向 @Image2 男主，手持镜头缓慢推进特写；人物五官与风衣质感全程稳定，自然中文对白口型同步与真实雨声环境音。',
      },
      {
        label: '@Image1 + @Video1 参考',
        prompt: '锁定 @Image1 的角色五官与穿搭，完全复刻 @Video1 的电影级运镜轨迹与节奏，输出 24 秒连续跟拍镜头，保持光线连贯、自然布料物理与同步脚步声。',
      },
      {
        label: '原位编辑与延长',
        prompt: '基于 @Video1 原位局部编辑：将主角身上的白色卫衣替换为 @Image1 中的炭黑色西装外套，保持人物动作、路人和镜头移动不变，并向后无缝延长 10 秒步入阳光玻璃大厅。',
      },
    ],
  },
  modelsSection: {
    eyebrow: 'Seedance 2.5 多模型矩阵',
    title: '全面解析 Seedance 2.5 系列模型：按场景精准选型',
    subtitle: '由字节跳动推出（即梦 AI / Dreamina / 火山引擎同源），Seedance 2.5 家族覆盖 30 秒旗舰成片、2 倍极速预演、轻量批量草稿与 2.0 经典兼容四大档位。',
    cta: '进入 Seedance 2.5 工作台',
    bestForLabel: '适用场景',
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro（旗舰电影版）',
        badge: '旗舰 · 30秒 · 50参考',
        tagline: '全能力旗舰档位，专为长镜头叙事、多角色一致性锁定与工业级商业成片打造。',
        specs: [
          '单次直出 4–30 秒原生连续单镜头，告别生硬拼接',
          '最多 50 个全模态参考（30 张图 + 10 段视频 + 10 段音频）',
          '原生 1080p / 24fps 输出，支持高阶 4K 成片工作流',
          '支持片段原位局部编辑（Edit）、时序延长（Extend）及 3D 白模/绿幕 R2V',
        ],
        bestFor: '品牌 TVC 广告、竖屏微短剧精修、影视预演与最终商业交付',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash / Fast（极速版）',
        badge: '2 倍提速 · 低延迟',
        tagline: '针对抽卡与高频迭代优化的极速档位，生成速度约提升 2 倍、单秒成本显著降低，依然保留 30 秒音画同步。',
        specs: [
          '支持 4–30 秒连续生成与原生音画同步',
          '最多 20 个多模态参考（10 张图 + 5 段视频 + 5 段音频）',
          '输出 480p / 720p 快速样片与分镜预览',
          '适合先低成本验证运镜与提示词，再切 2.5 Pro 出高清成片',
        ],
        bestFor: '批量分镜抽卡、故事板预演、A/B 提示词测试与社媒快速出稿',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite / Mini（轻量高性价比版）',
        badge: '高性价比 · 批量生成',
        tagline: '轻量化经济档位，主打低成本、快排队，面向高频社媒素材与大批量概念验证。',
        specs: [
          '480p / 720p 经济级单秒消耗，大幅降低试错预算',
          '精简文生视频与图生视频输入，上手门槛极低',
          '队列响应快，适合高并发自动化工作流',
          '与 2.5 Pro 共用同一套提示词结构，随时无缝升级画质',
        ],
        bestFor: '社媒日更短视频、电商测款素材、低预算高频试错',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0（经典兼容版）',
        badge: '经典稳定 · 15秒 · 12参考',
        tagline: '即梦与创作者社区广泛验证的前代经典模型，适合 4–15 秒短镜头与存量 2.0 提示词模板。',
        specs: [
          '4–15 秒高稳定短片直出，物理运动自然',
          '支持最多 12 个参考素材与 @图片/@视频 语法',
          '支持 720p / 1080p 画质与基础原生音效同步',
          '完全兼容存量即梦 Seedance 2.0 教程与分镜公式',
        ],
        bestFor: '轻量化 UGC 短镜头、经典 2.0 模板复用与单镜头素材补充',
      },
    ],
  },
  specsSection: {
    eyebrow: '技术规格与版本对比',
    title: 'Seedance 2.5 vs. Seedance 2.0 核心参数全景对照',
    subtitle: '从单镜头时长、50 个全模态参考具体文件上限、原生分辨率到局部编辑与音画同步，一眼看清升级幅度与选型差异。',
    headers: ['核心能力维度', 'Seedance 2.5 / Pro（旗舰）', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0（经典）'],
    rows: [
      {
        dimension: '单次生成时长',
        v25Flagship: '标准 4–30 秒原生单镜头 + 支持时序无缝延长',
        v25Fast: '4–30 秒（Flash）/ 轻量化短片段（Lite）',
        v20Classic: '4–15 秒单次生成',
      },
      {
        dimension: '多模态参考上限',
        v25Flagship: '最多 50 个（0–30 张图 ≤30MB、0–10 段视频 ≤200MB、0–10 段音频 ≤15MB）',
        v25Fast: '最多 20 个（Flash：10 图 + 5 视频 + 5 音频）/ 精简输入（Lite）',
        v20Classic: '最多 12 个多模态参考素材',
      },
      {
        dimension: '分辨率与帧率',
        v25Flagship: '原生 1080p / 24fps，支持 4K 工业级交付，输出 MP4/MOV',
        v25Fast: '480p / 720p 高速样片预览',
        v20Classic: '720p / 1080p 标准输出',
      },
      {
        dimension: '片段编辑与延长',
        v25Flagship: '支持原位局部编辑（换装/换商品/换配乐不重跑全片）+ 前后无缝延长',
        v25Fast: '支持快速重生成与草稿延长',
        v20Classic: '仅支持整段重生成，局部修改受限',
      },
      {
        dimension: '原生音频与口型',
        v25Flagship: '支持 10+ 种语言精准对白口型同步、环境音效与纯音频驱动节奏',
        v25Fast: '支持同步原生音频生成',
        v20Classic: '基础原生音效与人声同步',
      },
      {
        dimension: '参考语法与动作控帧',
        v25Flagship: '@Image1 / @Video1 / @Audio1 精准指向 + 3D 白模/绿幕动作参考 R2V',
        v25Fast: '@参考语法 + 快捷运镜控制',
        v20Classic: '首尾帧 + 基础 R2V 动作参考',
      },
    ],
  },
  promptsSection: {
    eyebrow: '可直接复制的 2.5 提示词',
    title: 'Seedance 2.5 多模态与 @参考语法实战模板',
    subtitle: '精选 6 大高频生产场景（30 秒广告、竖屏短剧、50 素材锁一致性、局部编辑、片段延长、纯音频对口型），一键复制或直接带入工作台试跑。',
    copyLabel: '复制提示词',
    copiedLabel: '已复制',
    tryLabel: '去 2.5 工作台试跑',
    templates: [
      {
        category: '30 秒商业广告',
        title: '三段式产品大片（一镜到底）',
        prompt: '30 秒高端护肤品商业广告，16:9 原生 1080p。@Image1 磨砂玻璃精华瓶放在湿润大理石台面。[0-10秒] 微距缓慢推镜，水珠沿瓶身滑落。[10-20秒] 丝滑 180 度环绕运镜，阳光透过植物叶片投下斑驳光影。[20-30秒] 缓拉定格品牌主视觉，搭配清脆水滴声与柔和极简钢琴声。',
      },
      {
        category: '竖屏微短剧',
        title: '双人雨夜对白（9:16 口型同步）',
        prompt: '9:16 竖屏 20 秒微短剧单镜头。@Image1 身穿卡其色风衣的女主与 @Image2 男主站在霓虹雨棚下。手持中景缓慢推进至特写；自然中文情绪对白与精准口型同步，全程锁定两人五官与服装细节，叠加真实雨声与远处车流环境音。',
      },
      {
        category: '多参考锁一致性',
        title: '人物 + 服装 + 场景 + 运镜联合锁定',
        prompt: '角色脸部绑定 @Image1，服装细节绑定 @Image2，咖啡馆室内场景绑定 @Image3，镜头运动轨迹复刻 @Video1。生成 25 秒连续跟拍镜头，记录主角从推门进入至落座窗边全过程，保持暖调光影连贯与自然衣料物理动态。',
      },
      {
        category: '片段原位编辑',
        title: '不重拍整片，精准局部换装',
        prompt: '对 @Video1 进行原位局部编辑：将主角身上的白色连帽卫衣替换为 @Image1 中的祖母绿剪裁大衣。严格保留原有肢体动作、面部微表情、背景行人、推轨速度以及原始环境音轨。',
      },
      {
        category: '片段无缝延长',
        title: '承接尾帧续写 15 秒剧情',
        prompt: '从 @Video1 最后一帧向后无缝延长 15 秒。严格延续主角五官、日落暖色轮廓光与 35mm 胶片颗粒质感：主角缓步走到天台栏杆边眺望城市天际线，微风吹动发丝，背景风声与城市氛围音渐强。',
      },
      {
        category: '纯音频驱动',
        title: '口播音频直驱口型与剪辑节奏',
        prompt: '完全以 @Audio1 旁白人声驱动面部口型、微表情、转头与镜头呼吸节奏。@Image1 主播坐在暖光播客演播室内，24fps 浅景深，自然眨眼与手势动作精准卡点每一句重音。',
      },
    ],
  },
  guidesHub: {
    eyebrow: '深度实操教程中心',
    title: '系统掌握即梦 Seedance 2.5 与 2.0 实战技巧',
    subtitle: '直达本站访问量最高与 AI 搜索引擎高频引用的核心手册，覆盖提示词公式、运镜控制、多镜头音色一致性与最新入口指南。',
    allGuides: '查看全部使用手册',
    allBlogs: '浏览全部深度文章',
    readMore: '阅读全文',
  },
  faqTitle: 'Seedance 2.5 常见问题解答',
  faqs: [
    {
      q: '字节跳动 / 即梦 Seedance 2.5 是什么？',
      a: 'Seedance 2.5 是字节跳动推出的新一代旗舰级多模态音视频生成模型，广泛服务于即梦 AI、Dreamina、火山引擎及在线创意工作台。它支持单次生成最长 30 秒原生 1080p 有声视频，并可联合输入最多 50 个图、视、音参考素材。',
    },
    {
      q: 'Seedance 2.5 和 Seedance 2.0 有哪些核心区别？',
      a: '相较于 Seedance 2.0，2.5 将单次连续生成时长从 15 秒翻倍至 30 秒，多模态参考素材上限从 12 个大幅扩展至 50 个（最多 30 图 + 10 视频 + 10 音频），新增片段原位局部编辑（Edit）与无缝延长（Extend），并在光影真实感、微表情和多语言口型同步上显著提升。',
    },
    {
      q: 'Seedance 2.5 Pro、Flash（极速版）和 Lite（轻量版）怎么选？',
      a: '追求最高画质（原生 1080p/4K）、50 个参考素材与局部精修选 Seedance 2.5 / 2.5 Pro；需要约 2 倍速度快速抽卡分镜、480p/720p 预览且控制在 20 个参考内选 Seedance 2.5 Flash；高频社媒日更与低成本批量测试选 Seedance 2.5 Lite，跑通提示词后再切 Pro 出成片最省成本。',
    },
    {
      q: '50 个参考素材有哪些具体限制？@Image1 / @Video1 怎么写？',
      a: 'Seedance 2.5 单次最多支持 50 个参考素材：图片 0–30 张（单张 ≤30MB）、视频 0–10 段（单段 ≤200MB）、音频 0–10 段（单段 ≤15MB）。在提示词中直接用 @Image1 指定角色或商品外观、用 @Video1 复刻运镜或动作、用 @Audio1 锁定音色与节奏即可。',
    },
    {
      q: 'Seedance 2.5 的「原位编辑」和「片段延长」有什么区别？',
      a: '原位编辑（Edit）是在不改变整段视频镜头运动与其余画面元素的前提下，精准修改局部内容（例如换装、替换商品、更换背景配乐）；片段延长（Extend）则是在现有视频的开头或结尾继续续写连贯画面，保持人物、光影和节奏一致。',
    },
    {
      q: 'Seedance 2.5 支持哪些分辨率、画幅和语言口型？',
      a: '支持 480p、720p、原生 1080p（24fps）及高阶 4K 交付流程，覆盖 16:9、9:16、1:1、4:3、3:4 等主流画幅；原生音频引擎支持中文、英文、日语、韩语、西语、法语等 10+ 种语言的自然对白口型同步与环境音效。',
    },
    {
      q: '如何在国内或海外在线免费体验 Seedance 2.5？',
      a: '点击本页任意「立即生成 / 进入 Seedance 2.5 工作台」按钮即可直接打开网页端在线体验，无需本地显卡部署；同时也支持通过即梦 AI（国内）、Dreamina（海外）及火山引擎等官方渠道调用。',
    },
    {
      q: '之前写的即梦 Seedance 2.0 提示词还能在 2.5 里用吗？',
      a: '完全兼容。原有的时间轴分镜、导演运镜词与 @参考语法在 Seedance 2.5 中不仅能直接沿用，还能获得更稳定的 30 秒长镜头连贯性与多镜头音色一致性。',
    },
  ],
  showcaseVideos: [
    { name: 'Seedance 2.5 电影级运镜实拍演示 1', description: '展示 Seedance 多模态 AI 视频生成的真实物理动态与流畅运镜控制。' },
    { name: 'Seedance 2.5 人物光影一致性演示 2', description: '展示 Seedance 在复杂光影下的人物五官与服饰一致性表现。' },
    { name: 'Seedance 2.5 多节奏叙事镜头演示 3', description: '展示 Seedance 导演级分镜调度与连续动作表现力。' },
    { name: 'Seedance 2.5 商业视觉质感演示 4', description: '展示 Seedance 面向商业广告与影视级画质的渲染能力。' },
  ],
};

const zhTwPack: Seedance25HomePack = {
  promptBox: {
    label: '直接試跑 Seedance 2.5 提示詞',
    placeholder: '輸入 30 秒電影級分鏡、運鏡指令或 @Image1 / @Video1 多模態參考提示詞…',
    button: '用 Seedance 2.5 立即生成',
    presets: [
      {
        label: '30 秒商業廣告',
        prompt: '30 秒高端咖啡商業廣告，16:9 原生 1080p 24fps。@Image1 霧面玻璃瓶置於深色玄武岩桌面。[0-10秒] 微距緩推鏡頭，濃縮咖啡油脂傾瀉流淌；[10-20秒] 180 度環繞運鏡搭配暖色輪廓光；[20-30秒] 緩拉定格主視覺與真實傾倒音效。',
      },
      {
        label: '直式微短劇',
        prompt: '9:16 直式微短劇，20 秒一鏡到底。雨夜霓虹小巷中，@Image1 女主角轉身看向 @Image2 男主角，手持鏡頭緩慢推進特寫；人物五官與風衣質感全程穩定，自然對白口型同步與真實雨聲環境音。',
      },
      {
        label: '@Image1 + @Video1 參考',
        prompt: '鎖定 @Image1 的角色外觀與穿搭，復刻 @Video1 的電影級運鏡軌跡與節奏，輸出 24 秒連續跟拍鏡頭，維持光線連貫與同步腳步聲。',
      },
      {
        label: '原位編輯與延長',
        prompt: '基於 @Video1 原位局部編輯：將主角白色帽 T 替換為 @Image1 的炭黑西裝外套，保持動作、背景路人與運鏡不變，並向後無縫延長 10 秒步入陽光玻璃大廳。',
      },
    ],
  },
  modelsSection: {
    eyebrow: 'Seedance 2.5 多模型矩陣',
    title: '全面解析 Seedance 2.5 系列模型：依創作需求精準選型',
    subtitle: '由字節跳動推出（即夢 AI / Dreamina / 火山引擎同源），Seedance 2.5 涵蓋 30 秒旗艦成片、2 倍極速預演、輕量批量草稿與 2.0 經典相容四大版本。',
    cta: '前往 Seedance 2.5 工作台',
    bestForLabel: '適用場景',
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro（旗艦電影版）',
        badge: '旗艦 · 30秒 · 50參考',
        tagline: '全能力旗艦檔位，專為長鏡頭敘事、多角色一致性鎖定與商業級成片打造。',
        specs: [
          '單次直出 4–30 秒原生連續單鏡頭',
          '最多 50 個全模態參考（30 圖 + 10 影片 + 10 音訊）',
          '原生 1080p / 24fps，支援進階 4K 交付流程',
          '支援原位局部編輯（Edit）、時序延長（Extend）與 3D/綠幕 R2V',
        ],
        bestFor: '品牌廣告、直式微短劇精修、影視預演與商業交付',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash / Fast（極速版）',
        badge: '2 倍提速 · 低延遲',
        tagline: '專為快速抽卡與高頻迭代優化的極速版本，生成速度約提升 2 倍、單秒成本更低。',
        specs: [
          '支援 4–30 秒連續生成與原生音畫同步',
          '最多 20 個多模態參考（10 圖 + 5 影片 + 5 音訊）',
          '輸出 480p / 720p 快速樣片與分鏡預覽',
          '先低成本驗證運鏡與提示詞，再切 Pro 出高畫質成片',
        ],
        bestFor: '批量分鏡抽卡、故事板預演與社群快速出稿',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite / Mini（輕量高性價比版）',
        badge: '高性價比 · 批量生成',
        tagline: '輕量化經濟檔位，主打低算力消耗與快速排隊，適合高頻社群短片與概念驗證。',
        specs: [
          '480p / 720p 經濟級消耗，降低大量測試預算',
          '精簡文生影片與圖生影片輸入流程',
          '回應快速，適合每日高頻批量創作',
          '與 2.5 Pro 共用提示詞語法，隨時無縫升級畫質',
        ],
        bestFor: '社群日更短影音、電商測款與輕量批量工作流',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0（經典相容版）',
        badge: '經典穩定 · 15秒 · 12參考',
        tagline: '經即夢與創作者社群廣泛驗證的經典版本，適合 4–15 秒短鏡頭與既有 2.0 提示詞模板。',
        specs: [
          '4–15 秒高穩定短片生成與自然運鏡物理',
          '最多 12 個參考素材與 @圖片/@影片 語法',
          '支援 720p / 1080p 輸出與原生音效同步',
          '完全相容既有即夢 Seedance 2.0 教學公式',
        ],
        bestFor: '輕量 UGC 短片、既有 2.0 模板沿用與快速單鏡頭製作',
      },
    ],
  },
  specsSection: {
    eyebrow: '技術規格與版本比較',
    title: 'Seedance 2.5 vs. Seedance 2.0 核心規格完整對照',
    subtitle: '從單鏡頭時長、50 個多模態參考上限、解析度到局部編輯與原生音訊，一次掌握各版本差異。',
    headers: ['核心維度', 'Seedance 2.5 / Pro（旗艦）', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0（經典）'],
    rows: [
      { dimension: '單次生成時長', v25Flagship: '標準 4–30 秒原生單鏡頭 + 無縫延長', v25Fast: '4–30 秒（Flash）/ 輕量短片（Lite）', v20Classic: '4–15 秒單次生成' },
      { dimension: '多模態參考上限', v25Flagship: '最多 50 個（0–30 圖 ≤30MB、0–10 影片 ≤200MB、0–10 音訊 ≤15MB）', v25Fast: '最多 20 個（Flash）/ 精簡輸入（Lite）', v20Classic: '最多 12 個多模態素材' },
      { dimension: '解析度與輸出', v25Flagship: '原生 1080p / 24fps，支援 4K 交付，MP4/MOV', v25Fast: '480p / 720p 快速樣片', v20Classic: '720p / 1080p 標準輸出' },
      { dimension: '編輯與延長控制', v25Flagship: '支援原位局部編輯（換裝/換商品/換音樂）+ 前後無縫延長', v25Fast: '快速重生成與草稿延長', v20Classic: '整段重生成，局部修改受限' },
      { dimension: '原生音訊與口型', v25Flagship: '10+ 種語言對白口型同步、音效與純音訊參考', v25Fast: '同步原生音訊生成', v20Classic: '基礎原生音效同步' },
      { dimension: '參考語法與運鏡', v25Flagship: '@Image1 / @Video1 / @Audio1 + 3D 白模/綠幕 R2V', v25Fast: '@參考語法 + 快捷運鏡', v20Classic: '首尾幀 + 基礎 R2V' },
    ],
  },
  promptsSection: {
    eyebrow: '即拷即用 2.5 範本',
    title: 'Seedance 2.5 多模態與 @參考語法實戰提示詞',
    subtitle: '精選 6 大高頻創作場景，支援一鍵複製或直接帶入 Seedance 2.5 網頁工作台生成。',
    copyLabel: '複製提示詞',
    copiedLabel: '已複製',
    tryLabel: '前往 2.5 工作台試跑',
    templates: zhCnPack.promptsSection.templates.map((item) => ({
      category: item.category
        .replace('秒商业广告', '秒商業廣告')
        .replace('竖屏微短剧', '直式微短劇')
        .replace('多参考锁一致性', '多參考鎖一致性')
        .replace('片段原位编辑', '片段原位編輯')
        .replace('片段无缝延长', '片段無縫延長')
        .replace('纯音频驱动', '純音訊驅動'),
      title: item.title
        .replace('三段式产品大片（一镜到底）', '三段式產品大片（一鏡到底）')
        .replace('双人雨夜对白（9:16 口型同步）', '雙人雨夜對白（9:16 口型同步）')
        .replace('人物 + 服装 + 场景 + 运镜联合锁定', '人物 + 服裝 + 場景 + 運鏡聯合鎖定')
        .replace('不重拍整片，精准局部换装', '不重拍整片，精準局部換裝')
        .replace('承接尾帧续写 15 秒剧情', '承接尾幀續寫 15 秒劇情')
        .replace('口播音频直驱口型与剪辑节奏', '口播音訊直驅口型與剪輯節奏'),
      prompt: item.prompt,
    })),
  },
  guidesHub: {
    eyebrow: '實戰教學中心',
    title: '系統掌握即夢 Seedance 2.5 與 2.0 核心手冊',
    subtitle: '精選本站高人氣提示詞手冊、運鏡公式、多鏡頭音色一致性教學與最新入口整理。',
    allGuides: '瀏覽全部使用手冊',
    allBlogs: '閱讀全部文章',
    readMore: '閱讀全文',
  },
  faqTitle: 'Seedance 2.5 常見問題解答',
  faqs: [
    {
      q: '字節跳動 / 即夢 Seedance 2.5 是什麼？',
      a: 'Seedance 2.5 是字節跳動推出的旗艦級多模態影音生成模型，支援單次直出最長 30 秒原生 1080p 有聲影片，並可一次接收最多 50 個圖片、影片與音訊參考素材。',
    },
    {
      q: 'Seedance 2.5 與 Seedance 2.0 的主要差異是什麼？',
      a: 'Seedance 2.5 將單次連拍時長由 15 秒翻倍至 30 秒，參考素材上限由 12 個提升至 50 個，新增原位局部編輯（Edit）與片段無縫延長（Extend），在光影、表情與多語口型同步上也全面升級。',
    },
    {
      q: 'Seedance 2.5 Pro、Flash 與 Lite 要怎麼選？',
      a: '商業成片與高一致性鎖定選 Seedance 2.5 / Pro；需要 2 倍速度快速抽卡與 480p/720p 分鏡預演選 Flash；日常大量社群素材與低預算測試選 Lite。',
    },
    {
      q: '50 個多模態參考素材的限制與 @Image1 語法怎麼用？',
      a: '單次最多可上傳 30 張圖（≤30MB）、10 段影片（≤200MB）與 10 段音訊（≤15MB），合計最多 50 個素材；在提示詞中以 @Image1、@Video1、@Audio1 精準指定角色、運鏡或聲音參考。',
    },
    {
      q: '原位編輯（Edit）與片段延長（Extend）有什麼不同？',
      a: '原位編輯針對既有影片的局部物件、服裝或背景配樂進行精準修改而不重拍全片；片段延長則在既有影片前後續寫連貫鏡頭，維持角色與光線一致。',
    },
    {
      q: 'Seedance 2.5 支援電腦版網頁免費試用嗎？',
      a: '支援。點擊本頁按鈕即可在瀏覽器直接開啟 Seedance 2.5 網頁工作台進行免費試用，無需下載安裝或本地高階顯卡。',
    },
  ],
  showcaseVideos: [
    { name: 'Seedance 2.5 電影級運鏡實拍展示 1', description: '展示 Seedance 多模態 AI 影片生成的真實物理動態與流暢運鏡。' },
    { name: 'Seedance 2.5 人物光影一致性展示 2', description: '展示 Seedance 在複雜光影下的人物五官與服裝一致性。' },
    { name: 'Seedance 2.5 連續敘事鏡頭展示 3', description: '展示 Seedance 導演級分鏡調度與自然動作表現。' },
    { name: 'Seedance 2.5 商業視覺質感展示 4', description: '展示 Seedance 商業廣告與影視級畫質渲染效果。' },
  ],
};

// Concise native UI + model/FAQ localization overlays for all remaining 21 locales
type LocaleOverlay = {
  promptLabel: string;
  promptPlaceholder: string;
  promptBtn: string;
  modelsEyebrow: string;
  modelsTitle: string;
  modelsSub: string;
  modelsCta: string;
  bestForLabel: string;
  specsEyebrow: string;
  specsTitle: string;
  specsSub: string;
  headers: [string, string, string, string];
  promptsEyebrow: string;
  promptsTitle: string;
  promptsSub: string;
  copyLabel: string;
  copiedLabel: string;
  tryLabel: string;
  guidesEyebrow: string;
  guidesTitle: string;
  guidesSub: string;
  allGuides: string;
  allBlogs: string;
  readMore: string;
  faqTitle: string;
  faqs: FaqItem[];
};

const overlays: Record<string, LocaleOverlay> = {
  es: {
    promptLabel: 'Prueba un prompt de Seedance 2.5',
    promptPlaceholder: 'Describe una escena cinematográfica de 30 s o referencias @Image1 / @Video1...',
    promptBtn: 'Generar con Seedance 2.5',
    modelsEyebrow: 'Familia de Modelos Seedance 2.5',
    modelsTitle: 'Elige el Modelo Seedance 2.5 Ideal para tu Flujo',
    modelsSub: 'Desarrollado por ByteDance (Dreamina / Jimeng), Seedance 2.5 ofrece generación insignia de 30 segundos, vista previa rápida Flash, borradores Lite y compatibilidad con 2.0.',
    modelsCta: 'Abrir Seedance 2.5',
    bestForLabel: 'Ideal para',
    specsEyebrow: 'Especificaciones y Comparativa',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0: Comparativa Técnica',
    specsSub: 'Compara duración de 30 s, hasta 50 referencias multimodales, resolución 1080p, edición localizada y audio nativo.',
    headers: ['Capacidad', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0 Clásico'],
    promptsEyebrow: 'Plantillas Listas 2.5',
    promptsTitle: 'Ejemplos de Prompts Multimodales para Seedance 2.5',
    promptsSub: 'Copia estructuras probadas con @Image1 / @Video1 / @Audio1 para anuncios de 30 s, edición local y extensión de clips.',
    copyLabel: 'Copiar prompt',
    copiedLabel: 'Copiado',
    tryLabel: 'Probar en 2.5',
    guidesEyebrow: 'Guías y Tutoriales Verificados',
    guidesTitle: 'Domina los Flujos de Seedance 2.5 y 2.0',
    guidesSub: 'Explora nuestros manuales de uso, fórmulas de cámara, consistencia de voz y guías prácticas en español.',
    allGuides: 'Ver Todas las Guías',
    allBlogs: 'Ver Todos los Artículos',
    readMore: 'Leer guía',
    faqTitle: 'Preguntas Frecuentes sobre Seedance 2.5',
    faqs: [
      { q: '¿Qué es Seedance 2.5 de ByteDance?', a: 'Seedance 2.5 es el modelo insignia multimodal de video y audio IA de ByteDance capaz de generar clips continuos de hasta 30 segundos en 1080p nativo con hasta 50 referencias.' },
      { q: '¿Qué diferencia a Seedance 2.5 de Seedance 2.0?', a: 'Duplica la duración máxima de 15 s a 30 s, amplía las referencias de 12 a 50 activos (30 imágenes, 10 videos, 10 audios), añade edición localizada y extensión fluida de clips.' },
      { q: '¿Cómo elegir entre Seedance 2.5 Pro, Flash y Lite?', a: 'Usa 2.5 Pro para entregas finales 1080p/4K y 50 referencias; Flash (2× más rápido, 480p/720p, hasta 20 referencias) para storyboards; y Lite para borradores económicos en volumen.' },
      { q: '¿Puedo probar Seedance 2.5 gratis online?', a: 'Sí, puedes abrir el espacio web de Seedance 2.5 directamente desde cualquier botón de esta página sin instalar hardware local.' },
    ],
  },
  fr: {
    promptLabel: 'Testez un prompt Seedance 2.5',
    promptPlaceholder: 'Décrivez une scène cinéma de 30 s, un mouvement caméra ou @Image1 / @Video1...',
    promptBtn: 'Générer avec Seedance 2.5',
    modelsEyebrow: 'Gamme de Modèles Seedance 2.5',
    modelsTitle: 'Choisissez le Modèle Seedance 2.5 Adapté à Votre Projet',
    modelsSub: 'Développé par ByteDance (Dreamina / Jimeng), Seedance 2.5 couvre la production 30 s 1080p, les brouillons rapides Flash, les lots Lite et la compatibilité 2.0.',
    modelsCta: 'Lancer Seedance 2.5',
    bestForLabel: 'Idéal pour',
    specsEyebrow: 'Spécifications & Comparatif',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0 : Tableau Technique',
    specsSub: 'Comparez la durée 30 s, les 50 références multimodales, le 1080p natif, l’édition locale et la synchro labiale.',
    headers: ['Capacité', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0 Classique'],
    promptsEyebrow: 'Modèles Prêts 2.5',
    promptsTitle: 'Exemples de Prompts Multimodaux Seedance 2.5',
    promptsSub: 'Copiez des prompts éprouvés avec @Image1 / @Video1 / @Audio1 pour plans de 30 s, édition ciblée et extension vidéo.',
    copyLabel: 'Copier le prompt',
    copiedLabel: 'Copié',
    tryLabel: 'Essayer dans 2.5',
    guidesEyebrow: 'Guides & Tutoriels Vérifiés',
    guidesTitle: 'Maîtrisez Seedance 2.5 et 2.0',
    guidesSub: 'Accédez à nos manuels de prompts, contrôles caméra, cohérence vocale et guides pratiques en français.',
    allGuides: 'Voir Tous les Guides',
    allBlogs: 'Voir Tous les Articles',
    readMore: 'Lire le guide',
    faqTitle: 'FAQ Seedance 2.5',
    faqs: [
      { q: 'Qu’est-ce que Seedance 2.5 de ByteDance ?', a: 'Seedance 2.5 est le modèle vidéo-audio multimodal phare de ByteDance : plans continus jusqu’à 30 s en 1080p natif, jusqu’à 50 références et édition locale.' },
      { q: 'Quelles différences entre Seedance 2.5 et Seedance 2.0 ?', a: 'Seedance 2.5 double la durée de 15 s à 30 s, étend les références de 12 à 50 fichiers (30 images, 10 vidéos, 10 audios) et ajoute l’édition locale ainsi que l’extension fluide.' },
      { q: 'Comment choisir entre Seedance 2.5 Pro, Flash et Lite ?', a: 'Choisissez 2.5 Pro pour le rendu final 1080p/4K et 50 références, Flash (2× plus rapide en 480p/720p) pour le storyboarding, et Lite pour les tests économiques en volume.' },
      { q: 'Peut-on essayer Seedance 2.5 gratuitement en ligne ?', a: 'Oui, cliquez sur le bouton Générer pour ouvrir directement l’atelier web Seedance 2.5 sans installation locale.' },
    ],
  },
  ru: {
    promptLabel: 'Проверьте промпт в Seedance 2.5',
    promptPlaceholder: 'Опишите 30-секундную сцену, движение камеры или референсы @Image1 / @Video1...',
    promptBtn: 'Создать в Seedance 2.5',
    modelsEyebrow: 'Линейка моделей Seedance 2.5',
    modelsTitle: 'Выберите версию Seedance 2.5 под вашу задачу',
    modelsSub: 'Серия Seedance 2.5 от ByteDance (Dreamina / Jimeng) включает флагман 30 сек / 50 референсов, ускоренный Flash, экономичный Lite и классический 2.0.',
    modelsCta: 'Открыть Seedance 2.5',
    bestForLabel: 'Лучше всего для',
    specsEyebrow: 'Характеристики и сравнение',
    specsTitle: 'Seedance 2.5 против Seedance 2.0: таблица параметров',
    specsSub: 'Сравните длительность 30 сек, лимит до 50 мультимодальных референсов, 1080p, локальное редактирование и синхронизацию звука.',
    headers: ['Параметр', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Готовые шаблоны 2.5',
    promptsTitle: 'Примеры мультимодальных промптов Seedance 2.5',
    promptsSub: 'Копируйте рабочие формулы с @Image1 / @Video1 / @Audio1 для 30-секундных роликов, замены деталей и продления сцен.',
    copyLabel: 'Копировать',
    copiedLabel: 'Скопировано',
    tryLabel: 'Запустить в 2.5',
    guidesEyebrow: 'Проверенные гайды',
    guidesTitle: 'Освойте Seedance 2.5 и 2.0 на практике',
    guidesSub: 'Руководства по промптам, движению камеры, стабильности голоса и официальному доступу на русском языке.',
    allGuides: 'Все руководства',
    allBlogs: 'Все статьи',
    readMore: 'Читать гайд',
    faqTitle: 'Частые вопросы о Seedance 2.5',
    faqs: [
      { q: 'Что такое Seedance 2.5 от ByteDance?', a: 'Seedance 2.5 — флагманская мультимодальная модель генерации видео и звука от ByteDance: ролики до 30 секунд в нативном 1080p, до 50 референсов и точечное редактирование.' },
      { q: 'Чем Seedance 2.5 отличается от Seedance 2.0?', a: 'Увеличена длина кадра с 15 до 30 секунд, расширен лимит референсов с 12 до 50 (30 фото, 10 видео, 10 аудио), добавлены локальное редактирование и бесшовное продление клипов.' },
      { q: 'Как выбрать между Seedance 2.5 Pro, Flash и Lite?', a: '2.5 Pro — для финального рендера 1080p/4K и 50 референсов; Flash (в 2 раза быстрее, 480p/720p, до 20 референсов) — для раскадровки; Lite — для бюджетных массовых черновиков.' },
      { q: 'Можно ли попробовать Seedance 2.5 бесплатно онлайн?', a: 'Здесь можно бесплатно подготовить описание движения. После входа в студию проверьте баланс и стоимость выбранной длительности. Для генерации могут понадобиться платные кредиты.' },
    ],
  },
  th: {
    promptLabel: 'ลองเขียน Prompt สำหรับ Seedance 2.5',
    promptPlaceholder: 'อธิบายฉากวิดีโอ 30 วินาที มุมกล้อง หรือคำสั่งอ้างอิง @Image1 / @Video1...',
    promptBtn: 'สร้างด้วย Seedance 2.5',
    modelsEyebrow: 'ตระกูลโมเดล Seedance 2.5',
    modelsTitle: 'เลือกโมเดล Seedance 2.5 ให้เหมาะกับงานของคุณ',
    modelsSub: 'พัฒนาโดย ByteDance (Jimeng / Dreamina) ครอบคลุมรุ่นเรือธง 30 วินาที 50 ไฟล์อ้างอิง รุ่นเร็ว Flash รุ่นประหยัด Lite และรุ่น 2.0',
    modelsCta: 'เปิดใช้งาน Seedance 2.5',
    bestForLabel: 'เหมาะสำหรับ',
    specsEyebrow: 'สเปกและการเปรียบเทียบ',
    specsTitle: 'เปรียบเทียบ Seedance 2.5 กับ Seedance 2.0',
    specsSub: 'เทียบความยาว 30 วินาที ไฟล์อ้างอิงสูงสุด 50 รายการ ความละเอียด 1080p การแก้ไขเฉพาะจุด และเสียงพากย์หลายภาษา',
    headers: ['ความสามารถ', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'เทมเพลตพร้อมใช้ 2.5',
    promptsTitle: 'ตัวอย่าง Prompt มัลติโมดัลสำหรับ Seedance 2.5',
    promptsSub: 'คัดลอกสูตร @Image1 / @Video1 / @Audio1 สำหรับโฆษณา 30 วินาที ละครสั้นแนวตั้ง และการแก้ไขต่อความยาวคลิป',
    copyLabel: 'คัดลอก Prompt',
    copiedLabel: 'คัดลอกแล้ว',
    tryLabel: 'ลองในสตูดิโอ 2.5',
    guidesEyebrow: 'คู่มือใช้งานจริง',
    guidesTitle: 'เรียนรู้การใช้ Seedance 2.5 และ 2.0 แบบเจาะลึก',
    guidesSub: 'รวมคู่มือเขียน Prompt การคุมมุมกล้อง ความต่อเนื่องของเสียงตัวละคร และช่องทางใช้งาน',
    allGuides: 'ดูคู่มือทั้งหมด',
    allBlogs: 'อ่านบทความทั้งหมด',
    readMore: 'อ่านคู่มือ',
    faqTitle: 'คำถามที่พบบ่อยเกี่ยวกับ Seedance 2.5',
    faqs: [
      { q: 'Seedance 2.5 ของ ByteDance คืออะไร?', a: 'Seedance 2.5 คือโมเดลสร้างวิดีโอพร้อมเสียงรุ่นเรือธงจาก ByteDance ที่สร้างคลิปต่อเนื่องได้นานสุด 30 วินาทีที่ 1080p และรองรับไฟล์อ้างอิงสูงสุด 50 ไฟล์' },
      { q: 'Seedance 2.5 ต่างจาก 2.0 อย่างไร?', a: 'เพิ่มความยาวจาก 15 เป็น 30 วินาที เพิ่มไฟล์อ้างอิงจาก 12 เป็น 50 ไฟล์ พร้อมฟีเจอร์แก้ไขเฉพาะจุด (Edit) และต่อความยาวคลิป (Extend)' },
      { q: 'เลือกใช้ 2.5 Pro, Flash และ Lite ต่างกันอย่างไร?', a: 'Pro เหมาะกับงานไฟนอล 1080p/4K และ 50 ไฟล์อ้างอิง; Flash เร็วกว่า ~2 เท่าที่ 480p/720p สำหรับทำสตอรี่บอร์ด; Lite ประหยัดงบสำหรับร่างคลิปจำนวนมาก' },
      { q: 'ทดลองใช้ Seedance 2.5 ออนไลน์ฟรีได้ไหม?', a: 'เตรียมพรอมต์ในหน้านี้ได้ฟรี หลังเข้าสู่ระบบ ให้เลือกรุ่นและความยาวคลิป แล้วเทียบเครดิตที่ต้องใช้กับยอดคงเหลือก่อนยืนยัน อาจต้องซื้อเครดิตเพิ่ม' },
    ],
  },
  vi: {
    promptLabel: 'Thử nhập prompt Seedance 2.5',
    promptPlaceholder: 'Mô tả cảnh quay 30 giây, chuyển động camera hoặc cú pháp @Image1 / @Video1...',
    promptBtn: 'Tạo với Seedance 2.5',
    modelsEyebrow: 'Hệ Sinh Thái Mô Hình Seedance 2.5',
    modelsTitle: 'Chọn Phiên Bản Seedance 2.5 Phù Hợp Quy Trình',
    modelsSub: 'Phát triển bởi ByteDance (Jimeng / Dreamina), dòng Seedance 2.5 gồm bản flagship 30 giây 50 tài liệu tham chiếu, bản nhanh Flash, bản tiết kiệm Lite và 2.0.',
    modelsCta: 'Mở Seedance 2.5',
    bestForLabel: 'Phù hợp nhất cho',
    specsEyebrow: 'Thông Số & So Sánh',
    specsTitle: 'So Sánh Seedance 2.5 và Seedance 2.0 Chi Tiết',
    specsSub: 'Đối chiếu thời lượng 30 giây, tối đa 50 tệp tham chiếu đa phương thức, 1080p gốc, chỉnh sửa cục bộ và đồng bộ giọng nói.',
    headers: ['Tính năng', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Mẫu Prompt 2.5 Sẵn Dùng',
    promptsTitle: 'Mẫu Prompt Đa Phương Thức Seedance 2.5',
    promptsSub: 'Sao chép công thức @Image1 / @Video1 / @Audio1 cho quảng cáo 30 giây, phim ngắn dọc và chỉnh sửa từng vùng.',
    copyLabel: 'Sao chép',
    copiedLabel: 'Đã sao chép',
    tryLabel: 'Chạy thử bản 2.5',
    guidesEyebrow: 'Hướng Dẫn Thực Chiến',
    guidesTitle: 'Làm Chủ Quy Trình Seedance 2.5 & 2.0',
    guidesSub: 'Tổng hợp cẩm nang prompt, điều khiển camera, giữ giọng nói ổn định và hướng dẫn sử dụng chi tiết bằng tiếng Việt.',
    allGuides: 'Xem Tất Cả Hướng Dẫn',
    allBlogs: 'Đọc Tất Cả Bài Viết',
    readMore: 'Xem hướng dẫn',
    faqTitle: 'Câu Hỏi Thường Gặp Về Seedance 2.5',
    faqs: [
      { q: 'Seedance 2.5 của ByteDance là gì?', a: 'Seedance 2.5 là mô hình tạo video kèm âm thanh đa phương thức hàng đầu của ByteDance, hỗ trợ clip liền mạch tới 30 giây 1080p gốc và tối đa 50 tệp tham chiếu.' },
      { q: 'Seedance 2.5 khác gì Seedance 2.0?', a: 'Tăng gấp đôi thời lượng từ 15 giây lên 30 giây, nâng giới hạn tham chiếu từ 12 lên 50 tệp, bổ sung chỉnh sửa cục bộ (Edit) và nối dài clip mượt mà (Extend).' },
      { q: 'Nên chọn Seedance 2.5 Pro, Flash hay Lite?', a: 'Dùng 2.5 Pro cho thành phẩm 1080p/4K và 50 tham chiếu; Flash (nhanh gấp ~2 lần, 480p/720p) cho phác thảo storyboard; Lite để tạo hàng loạt tiết kiệm chi phí.' },
      { q: 'Có thể dùng thử Seedance 2.5 miễn phí online không?', a: 'Bạn có thể soạn mô tả chuyển động miễn phí tại đây. Sau khi đăng nhập, hãy kiểm tra số dư và chi phí cho từng lần tạo. Bạn có thể cần mua thêm tín dụng.' },
    ],
  },
  ko: {
    promptLabel: 'Seedance 2.5 프롬프트 바로 테스트',
    promptPlaceholder: '30초 시네마틱 샷, 카메라 무빙 또는 @Image1 / @Video1 참조 프롬프트를 입력하세요...',
    promptBtn: 'Seedance 2.5로 생성',
    modelsEyebrow: 'Seedance 2.5 모델 라인업',
    modelsTitle: '작업 목적에 맞는 Seedance 2.5 모델 선택',
    modelsSub: 'ByteDance(지멍 / Dreamina)가 개발한 Seedance 2.5 시리즈는 30초·50개 참조 플래그십 Pro, 2배 빠른 Flash, 경량 Lite 및 2.0 호환 모델을 제공합니다.',
    modelsCta: 'Seedance 2.5 실행',
    bestForLabel: '추천 용도',
    specsEyebrow: '기술 사양 및 버전 비교',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0 핵심 스펙 비교',
    specsSub: '30초 단일 컷, 최대 50개 멀티모달 참조, 네이티브 1080p, 부분 편집/연장, 다국어 립싱크 성능을 한눈에 비교하세요.',
    headers: ['항목', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: '실전 2.5 프롬프트 템플릿',
    promptsTitle: 'Seedance 2.5 멀티모달 프롬프트 예시',
    promptsSub: '30초 광고, 세로 숏드라마, @Image1/@Video1 일관성, 부분 편집용 프롬프트를 복사하거나 바로 실행해 보세요.',
    copyLabel: '프롬프트 복사',
    copiedLabel: '복사됨',
    tryLabel: '2.5 스튜디오에서 실행',
    guidesEyebrow: '검증된 실전 가이드',
    guidesTitle: 'Seedance 2.5 & 2.0 마스터 가이드',
    guidesSub: '프롬프트 매뉴얼, 카메라 연출 공식, 다중 컷 음성 일관성 노하우와 최신 가이드를 확인하세요.',
    allGuides: '모든 가이드 보기',
    allBlogs: '모든 블로그 보기',
    readMore: '가이드 읽기',
    faqTitle: 'Seedance 2.5 자주 묻는 질문',
    faqs: [
      { q: 'ByteDance Seedance 2.5는 어떤 모델인가요?', a: 'Seedance 2.5는 최대 30초 네이티브 1080p 유성 영상과 최대 50개의 이미지·영상·오디오 멀티모달 참조를 지원하는 ByteDance의 플래그십 AI 영상 모델입니다.' },
      { q: 'Seedance 2.5와 2.0의 핵심 차이는 무엇인가요?', a: '단일 생성 길이가 15초에서 30초로 2배 늘어나고, 참조 한도가 12개에서 50개로 확대되었으며, 제자리 부분 편집(Edit)과 매끄러운 클립 연장(Extend)이 추가되었습니다.' },
      { q: '2.5 Pro, Flash, Lite는 어떻게 선택하나요?', a: '최종 1080p/4K 마스터링과 50개 참조는 Pro, 약 2배 빠른 스토리보드·시안은 Flash(480p/720p, 20개 참조), 대량 저비용 초안은 Lite가 적합합니다.' },
      { q: 'Seedance 2.5를 온라인에서 무료로 체험할 수 있나요?', a: '네, 페이지의 생성 버튼을 눌러 로컬 설치 없이 웹 워크스페이스에서 바로 Seedance 2.5를 테스트할 수 있습니다.' },
    ],
  },
  ja: {
    promptLabel: 'Seedance 2.5 プロンプトを今すぐ試す',
    promptPlaceholder: '30秒のシネマティック映像、カメラワーク、または @Image1 / @Video1 参照を入力...',
    promptBtn: 'Seedance 2.5で生成',
    modelsEyebrow: 'Seedance 2.5 モデルラインナップ',
    modelsTitle: '用途に合わせて選べる Seedance 2.5 シリーズ',
    modelsSub: 'ByteDance（即夢 / Dreamina）開発の Seedance 2.5 は、30秒・50素材対応のフラッグシップ Pro、2倍高速な Flash、軽量 Lite、2.0 互換まで幅広く展開しています。',
    modelsCta: 'Seedance 2.5を起動',
    bestForLabel: 'おすすめの用途',
    specsEyebrow: '仕様・バージョン比較',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0 技術スペック比較',
    specsSub: '最大30秒生成、50個のマルチモーダル参照上限、ネイティブ1080p、部分編集・延長、多言語リップシンクを一覧比較。',
    headers: ['機能・仕様', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'すぐ使える 2.5 テンプレート',
    promptsTitle: 'Seedance 2.5 マルチモーダル・プロンプト実例',
    promptsSub: '@Image1 / @Video1 / @Audio1 を使った30秒CM・縦型ショートドラマ・部分編集プロンプトをワンクリックコピー。',
    copyLabel: 'コピー',
    copiedLabel: 'コピー済み',
    tryLabel: '2.5で試す',
    guidesEyebrow: '実践ガイド・チュートリアル',
    guidesTitle: 'Seedance 2.5 & 2.0 実践マニュアル',
    guidesSub: 'プロンプト辞典、カメラワーク公式、複数カットの音声一貫性テクニックを詳しく解説しています。',
    allGuides: 'すべてのガイドを見る',
    allBlogs: 'すべての記事を見る',
    readMore: 'ガイドを読む',
    faqTitle: 'Seedance 2.5 よくある質問',
    faqs: [
      { q: 'ByteDance Seedance 2.5 とは何ですか？', a: 'Seedance 2.5 は最大30秒のネイティブ1080p音声付き動画と、最大50個の画像・動画・音声参照に対応する ByteDance の最新フラッグシップAI動画モデルです。' },
      { q: 'Seedance 2.5 と 2.0 の主な違いは？', a: '最大尺が15秒から30秒へ倍増し、参照上限が12個から50個へ拡大。さらに既存クリップの部分編集（Edit）やシームレス延長（Extend）に対応しました。' },
      { q: '2.5 Pro・Flash・Lite はどう使い分けるべきですか？', a: '商用仕上げと50素材ロックには Pro、約2倍速の絵コンテ試作には Flash（480p/720p・20素材）、低コスト大量生成には Lite が最適です。' },
      { q: 'Seedance 2.5 はオンラインで無料体験できますか？', a: 'はい。ページ内のボタンからローカル環境不要で Web ワークスペースを開き、すぐに試用できます。' },
    ],
  },
  de: {
    promptLabel: 'Seedance 2.5 Prompt direkt testen',
    promptPlaceholder: 'Beschreibe eine 30s-Filmszene, Kamerafahrt oder @Image1 / @Video1 Referenzen...',
    promptBtn: 'Mit Seedance 2.5 generieren',
    modelsEyebrow: 'Seedance 2.5 Modellfamilie',
    modelsTitle: 'Das richtige Seedance 2.5 Modell für jeden Workflow',
    modelsSub: 'Entwickelt von ByteDance (Dreamina / Jimeng): Flaggschiff für 30s & 50 Referenzen, schnelles Flash-Storyboarding, leichtes Lite und 2.0-Kompatibilität.',
    modelsCta: 'Seedance 2.5 starten',
    bestForLabel: 'Ideal für',
    specsEyebrow: 'Spezifikationen & Vergleich',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0 im Technik-Vergleich',
    specsSub: 'Vergleiche 30s-Laufzeit, bis zu 50 multimodale Referenzen, natives 1080p, lokales Editing und Lippensynchronität.',
    headers: ['Funktion', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Fertige 2.5 Vorlagen',
    promptsTitle: 'Seedance 2.5 Multimodale Prompt-Beispiele',
    promptsSub: 'Kopiere bewährte @Image1 / @Video1 / @Audio1 Vorlagen für 30s-Werbespots, lokale Edits und Clip-Verlängerungen.',
    copyLabel: 'Prompt kopieren',
    copiedLabel: 'Kopiert',
    tryLabel: 'In 2.5 testen',
    guidesEyebrow: 'Praxis-Anleitungen',
    guidesTitle: 'Seedance 2.5 & 2.0 Workflows meistern',
    guidesSub: 'Entdecke Prompt-Handbücher, Kamerabewegungs-Formeln und Tipps für konsistente Stimmen auf Deutsch.',
    allGuides: 'Alle Guides ansehen',
    allBlogs: 'Alle Artikel lesen',
    readMore: 'Guide lesen',
    faqTitle: 'Häufige Fragen zu Seedance 2.5',
    faqs: [
      { q: 'Was ist ByteDance Seedance 2.5?', a: 'Seedance 2.5 ist ByteDances Flaggschiff-KI-Videomodell mit bis zu 30 Sekunden Einzelclips in nativem 1080p, 50 multimodalen Referenzen und lokalem Editing.' },
      { q: 'Was ist neu in Seedance 2.5 gegenüber 2.0?', a: 'Verdopplung der Cliplänge von 15s auf 30s, Erweiterung von 12 auf 50 Referenzen sowie gezieltes In-Place-Editing und nahtlose Clip-Verlängerung.' },
      { q: 'Wann nutzt man 2.5 Pro, Flash oder Lite?', a: 'Pro für 1080p/4K-Finale & 50 Referenzen, Flash (ca. 2× schneller, 480p/720p) für Storyboards und Lite für kostengünstige Serienentwürfe.' },
      { q: 'Kann ich Seedance 2.5 online kostenlos testen?', a: 'Ja, starte den Web-Workspace direkt über den Button ohne lokale GPU-Installation.' },
    ],
  },
  pt: {
    promptLabel: 'Teste um prompt do Seedance 2.5',
    promptPlaceholder: 'Descreva uma cena de 30s, movimento de câmera ou referências @Image1 / @Video1...',
    promptBtn: 'Gerar no Seedance 2.5',
    modelsEyebrow: 'Família de Modelos Seedance 2.5',
    modelsTitle: 'Escolha o Modelo Seedance 2.5 Certo para Seu Projeto',
    modelsSub: 'Criado pela ByteDance (Dreamina / Jimeng), o Seedance 2.5 reúne geração flagship de 30s e 50 referências, prévia rápida Flash, versão Lite e 2.0.',
    modelsCta: 'Abrir Seedance 2.5',
    bestForLabel: 'Ideal para',
    specsEyebrow: 'Especificações e Comparativo',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0: Comparação Técnica',
    specsSub: 'Compare duração de 30s, até 50 referências multimodais, 1080p nativo, edição localizada e áudio sincronizado.',
    headers: ['Recurso', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Modelos Prontos 2.5',
    promptsTitle: 'Exemplos de Prompts Multimodais Seedance 2.5',
    promptsSub: 'Copie estruturas com @Image1 / @Video1 / @Audio1 para comerciais de 30s, edição local e extensão de cenas.',
    copyLabel: 'Copiar prompt',
    copiedLabel: 'Copiado',
    tryLabel: 'Testar no 2.5',
    guidesEyebrow: 'Guias e Tutoriais',
    guidesTitle: 'Domine os Fluxos do Seedance 2.5 e 2.0',
    guidesSub: 'Acesse manuais de prompts, fórmulas de câmera e consistência de voz em português.',
    allGuides: 'Ver Todos os Guias',
    allBlogs: 'Ver Todos os Artigos',
    readMore: 'Ler guia',
    faqTitle: 'Perguntas Frequentes sobre Seedance 2.5',
    faqs: [
      { q: 'O que é o Seedance 2.5 da ByteDance?', a: 'É o modelo multimodal de vídeo e áudio IA da ByteDance que gera clipes contínuos de até 30 segundos em 1080p nativo com até 50 referências.' },
      { q: 'Qual a diferença entre Seedance 2.5 e 2.0?', a: 'Dobra a duração de 15s para 30s, amplia referências de 12 para 50 ativos e adiciona edição localizada e extensão contínua de vídeo.' },
      { q: 'Como escolher entre 2.5 Pro, Flash e Lite?', a: 'Use Pro para entrega final 1080p/4K e 50 referências, Flash (2× mais rápido, 480p/720p) para storyboards e Lite para rascunhos econômicos.' },
      { q: 'Posso testar o Seedance 2.5 grátis online?', a: 'Sim, clique no botão Gerar para abrir o estúdio web diretamente sem precisar de GPU local.' },
    ],
  },
  it: {
    promptLabel: 'Prova un prompt Seedance 2.5',
    promptPlaceholder: 'Descrivi una scena da 30s, movimento camera o riferimenti @Image1 / @Video1...',
    promptBtn: 'Genera con Seedance 2.5',
    modelsEyebrow: 'Gamma Modelli Seedance 2.5',
    modelsTitle: 'Scegli il Modello Seedance 2.5 Giusto per il Tuo Flusso',
    modelsSub: 'Sviluppato da ByteDance (Dreamina / Jimeng), Seedance 2.5 copre clip flagship da 30s con 50 riferimenti, bozze rapide Flash, Lite economico e 2.0.',
    modelsCta: 'Apri Seedance 2.5',
    bestForLabel: 'Ideale per',
    specsEyebrow: 'Specifiche e Confronto',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0: Confronto Tecnico',
    specsSub: 'Confronta durata di 30s, fino a 50 riferimenti multimodali, 1080p nativo, editing locale e audio sincronizzato.',
    headers: ['Funzionalità', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Template Pronti 2.5',
    promptsTitle: 'Esempi di Prompt Multimodali Seedance 2.5',
    promptsSub: 'Copia prompt testati con @Image1 / @Video1 / @Audio1 per spot da 30s, modifiche locali ed estensione clip.',
    copyLabel: 'Copia prompt',
    copiedLabel: 'Copiato',
    tryLabel: 'Prova su 2.5',
    guidesEyebrow: 'Guide e Tutorial',
    guidesTitle: 'Padroneggia Seedance 2.5 e 2.0',
    guidesSub: 'Consulta manuali d’uso, controllo camera e coerenza vocale in italiano.',
    allGuides: 'Tutte le Guide',
    allBlogs: 'Tutti gli Articoli',
    readMore: 'Leggi guida',
    faqTitle: 'Domande Frequenti su Seedance 2.5',
    faqs: [
      { q: 'Cos’è Seedance 2.5 di ByteDance?', a: 'È il modello AI video-audio multimodale di punta di ByteDance: clip continui fino a 30s in 1080p nativo, fino a 50 riferimenti ed editing locale.' },
      { q: 'Cosa cambia tra Seedance 2.5 e 2.0?', a: 'Raddoppia la durata da 15s a 30s, porta i riferimenti da 12 a 50 asset e introduce editing mirato ed estensione fluida delle clip.' },
      { q: 'Come scegliere tra 2.5 Pro, Flash e Lite?', a: 'Pro per consegne finali 1080p/4K e 50 riferimenti, Flash (2× più veloce a 480p/720p) per storyboard e Lite per bozze rapide a basso costo.' },
      { q: 'Posso provare Seedance 2.5 gratis online?', a: 'Sì, apri direttamente l’area web Seedance 2.5 dai pulsanti di questa pagina senza installare software locale.' },
    ],
  },
  ar: {
    promptLabel: 'جرّب أمر Seedance 2.5 الآن',
    promptPlaceholder: 'صف مشهداً سينمائياً لمدة 30 ثانية أو حركة كاميرا أو مرجع @Image1 / @Video1...',
    promptBtn: 'أنشئ عبر Seedance 2.5',
    modelsEyebrow: 'عائلة نماذج Seedance 2.5',
    modelsTitle: 'اختر نموذج Seedance 2.5 المناسب لكل مشروع',
    modelsSub: 'مقارنة شاملة بين 2.5 Pro (حتى 30 ثانية و50 مرجعاً) و2.5 Flash السريع و2.5 Lite الاقتصادي وSeedance 2.0 الكلاسيكي.',
    modelsCta: 'افتح استوديو 2.5',
    bestForLabel: 'الأنسب لـ',
    specsEyebrow: 'المواصفات والمقارنة',
    specsTitle: 'مقارنة Seedance 2.5 مقابل Seedance 2.0',
    specsSub: 'قارن بين مدة 30 ثانية، حتى 50 مرجعاً متعدد الوسائط، دقة 1080p الأصلية، التعديل الموضعي والصوت المتزامن.',
    headers: ['الميزة', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'قوالب أوامر 2.5 جاهزة',
    promptsTitle: 'أمثلة أوامر @Image1 / @Video1 في Seedance 2.5',
    promptsSub: 'انسخ أوامر مجربة للإعلانات والقصص القصيرة والتعديل الموضعي وتمديد اللقطات.',
    copyLabel: 'نسخ الأمر',
    copiedLabel: 'تم النسخ',
    tryLabel: 'جرّب في 2.5',
    guidesEyebrow: 'الأدلة والشروحات',
    guidesTitle: 'أتقن استخدام Seedance 2.5 و2.0',
    guidesSub: 'أدلة عملية لصياغة الأوامر، تحريك الكاميرا، وثبات صوت الشخصيات بالعربية.',
    allGuides: 'جميع الأدلة',
    allBlogs: 'جميع المقالات',
    readMore: 'اقرأ الدليل',
    faqTitle: 'الأسئلة الشائعة حول Seedance 2.5',
    faqs: [
      { q: 'ما هو Seedance 2.5 من ByteDance؟', a: 'نموذج توليد الفيديو والصوت متعدد الوسائط الرائد من ByteDance: لقطات متصلة حتى 30 ثانية بدقة 1080p وحتى 50 مرجعاً مع التعديل الموضعي.' },
      { q: 'ما الفرق بين Seedance 2.5 و2.0؟', a: 'يضاعف المدة من 15 إلى 30 ثانية، ويرفع المراجع من 12 إلى 50 أصلاً، ويضيف التعديل الموضعي (Edit) والتمديد السلس (Extend).' },
      { q: 'كيف أختار بين Pro وFlash وLite؟', a: 'Pro للنسخ النهائية بدقة 1080p/4K و50 مرجعاً، وFlash السريع لمسودات المشاهد، وLite للاختبارات اليومية الاقتصادية.' },
      { q: 'هل يمكن تجربة Seedance 2.5 مجاناً أونلاين؟', a: 'نعم، افتح استوديو الويب مباشرة من أزرار هذه الصفحة دون تثبيت أي برنامج.' },
    ],
  },
  fa: {
    promptLabel: 'تست فوری پرامپت Seedance 2.5',
    promptPlaceholder: 'صحنه سینمایی ۳۰ ثانیه‌ای، حرکت دوربین یا مرجع @Image1 / @Video1 را توصیف کنید...',
    promptBtn: 'ساخت با Seedance 2.5',
    modelsEyebrow: 'خانواده مدل‌های Seedance 2.5',
    modelsTitle: 'مدل مناسب Seedance 2.5 را برای هر پروژه انتخاب کنید',
    modelsSub: 'مقایسه 2.5 Pro (۳۰ ثانیه و ۵۰ فایل مرجع)، 2.5 Flash پرسرعت، 2.5 Lite اقتصادی و Seedance 2.0.',
    modelsCta: 'ورود به استودیو 2.5',
    bestForLabel: 'مناسب برای',
    specsEyebrow: 'مشخصات و مقایسه',
    specsTitle: 'مقایسه فنی Seedance 2.5 در برابر Seedance 2.0',
    specsSub: 'مقایسه زمان ۳۰ ثانیه، سقف ۵۰ فایل چندوجهی، 1080p بومی، ویرایش موضعی و صدای همگام.',
    headers: ['ویژگی', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'قالب‌های آماده 2.5',
    promptsTitle: 'نمونه پرامپت‌های چندوجهی Seedance 2.5',
    promptsSub: 'پرامپت‌های آزموده‌شده با @Image1 / @Video1 / @Audio1 را کپی کرده یا مستقیم اجرا کنید.',
    copyLabel: 'کپی پرامپت',
    copiedLabel: 'کپی شد',
    tryLabel: 'اجرا در 2.5',
    guidesEyebrow: 'راهنماها و آموزش‌ها',
    guidesTitle: 'تسلط بر Seedance 2.5 و 2.0',
    guidesSub: 'آموزش‌های کاربردی پرامپت‌نویسی، حرکت دوربین و ثبات صدا به زبان فارسی.',
    allGuides: 'همه راهنماها',
    allBlogs: 'همه مقالات',
    readMore: 'مطالعه راهنما',
    faqTitle: 'پرسش‌های متداول درباره Seedance 2.5',
    faqs: [
      { q: 'Seedance 2.5 بایت‌دنس چیست؟', a: 'مدل پرچم‌دار تولید ویدیو و صدای چندوجهی با خروجی ۳۰ ثانیه 1080p، حداکثر ۵۰ فایل مرجع و ویرایش موضعی.' },
      { q: 'تفاوت اصلی Seedance 2.5 و 2.0 چیست؟', a: 'افزایش زمان از ۱۵ به ۳۰ ثانیه، افزایش مراجع از ۱۲ به ۵۰ فایل و افزودن ویرایش موضعی (Edit) و امتداد ویدیو (Extend).' },
      { q: 'چطور بین Pro، Flash و Lite انتخاب کنیم؟', a: 'Pro برای خروجی نهایی تجاری، Flash با سرعت ۲ برابر برای تست و Lite برای ایده‌پردازی کم‌هزینه.' },
      { q: 'آیا امکان تست رایگان آنلاین Seedance 2.5 وجود دارد؟', a: 'بله، مستقیماً از طریق مرورگر بدون نیاز به نصب یا کارت گرافیک محلی قابل اجراست.' },
    ],
  },
  hi: {
    promptLabel: 'Seedance 2.5 प्रॉम्प्ट अभी आज़माएँ',
    promptPlaceholder: '30 सेकंड का सिनेमैटिक सीन, कैमरा मूवमेंट या @Image1 / @Video1 रेफरेंस लिखें...',
    promptBtn: 'Seedance 2.5 में बनाएँ',
    modelsEyebrow: 'Seedance 2.5 मॉडल परिवार',
    modelsTitle: 'हर वर्कफ़्लो के लिए सही Seedance 2.5 मॉडल चुनें',
    modelsSub: '2.5 Pro (30 सेकंड, 50 रेफरेंस), 2× तेज़ 2.5 Flash, किफ़ायती 2.5 Lite और क्लासिक 2.0 की तुलना।',
    modelsCta: '2.5 स्टूडियो खोलें',
    bestForLabel: 'सर्वोत्तम उपयोग',
    specsEyebrow: 'तकनीकी तुलना',
    specsTitle: 'Seedance 2.5 बनाम Seedance 2.0 स्पेसिफिकेशन',
    specsSub: '30s अवधि, 50 मल्टीमोडल एसेट्स, नेटिव 1080p, लोकल Edit और ऑडियो-वीडियो सिंक की सीधी तुलना।',
    headers: ['फ़ीचर', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'तैयार 2.5 प्रॉम्प्ट्स',
    promptsTitle: 'Seedance 2.5 मल्टीमोडल प्रॉम्प्ट उदाहरण',
    promptsSub: '30s विज्ञापन, शॉर्ट ड्रामा, लोकल Edit और Extend के लिए @Image1 / @Video1 टेम्पलेट कॉपी करें।',
    copyLabel: 'प्रॉम्प्ट कॉपी करें',
    copiedLabel: 'कॉपी हो गया',
    tryLabel: '2.5 में चलाएँ',
    guidesEyebrow: 'गाइड और ट्यूटोरियल',
    guidesTitle: 'Seedance 2.5 और 2.0 में महारत हासिल करें',
    guidesSub: 'हिंदी में प्रॉम्प्ट मैनुअल, कैमरा मूवमेंट टिप्स और वॉइस कंसिस्टेंसी गाइड पढ़ें।',
    allGuides: 'सभी गाइड्स',
    allBlogs: 'सभी लेख',
    readMore: 'गाइड पढ़ें',
    faqTitle: 'Seedance 2.5 सामान्य प्रश्न (FAQ)',
    faqs: [
      { q: 'ByteDance का Seedance 2.5 क्या है?', a: 'यह ByteDance का प्रमुख मल्टीमोडल ऑडियो-वीडियो AI मॉडल है जो 30s नेटिव 1080p वीडियो, 50 रेफरेंस और लोकल एडिट सपोर्ट करता है।' },
      { q: 'Seedance 2.5 और 2.0 में क्या अंतर है?', a: '2.5 में क्लिप अवधि 15s से बढ़कर 30s, रेफरेंस 12 से 50 हो गए हैं और इन-प्लेस Edit व Extend जुड़े हैं।' },
      { q: '2.5 Pro, Flash और Lite में से क्या चुनें?', a: 'अंतिम 1080p/4K आउटपुट के लिए Pro, तेज़ ड्राफ्ट के लिए 2× फ़ास्ट Flash और लो-कॉस्ट टेस्टिंग के लिए Lite।' },
      { q: 'क्या Seedance 2.5 को ऑनलाइन फ़्री आज़मा सकते हैं?', a: 'हाँ, बिना किसी डाउनलोड के सीधे ब्राउज़र में वेब स्टूडियो खोलकर शुरू करें।' },
    ],
  },
  id: {
    promptLabel: 'Coba Prompt Seedance 2.5',
    promptPlaceholder: 'Deskripsikan adegan sinematik 30 detik, gerak kamera, atau referensi @Image1 / @Video1...',
    promptBtn: 'Buat di Seedance 2.5',
    modelsEyebrow: 'Keluarga Model Seedance 2.5',
    modelsTitle: 'Pilih Model Seedance 2.5 Terbaik untuk Setiap Alur Kerja',
    modelsSub: 'Bandingkan 2.5 Pro (30 detik, 50 referensi), 2.5 Flash 2× lebih cepat, 2.5 Lite hemat, dan 2.0 klasik.',
    modelsCta: 'Buka Studio 2.5',
    bestForLabel: 'Cocok untuk',
    specsEyebrow: 'Spesifikasi & Perbandingan',
    specsTitle: 'Perbandingan Teknis Seedance 2.5 vs. Seedance 2.0',
    specsSub: 'Bandingkan durasi 30 detik, hingga 50 aset multimodal, 1080p native, edit lokal, dan audio sinkron.',
    headers: ['Fitur', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Template Siap Pakai 2.5',
    promptsTitle: 'Contoh Prompt Multimodal Seedance 2.5',
    promptsSub: 'Salin prompt teruji dengan @Image1 / @Video1 / @Audio1 untuk iklan 30s, edit lokal, dan extend.',
    copyLabel: 'Salin Prompt',
    copiedLabel: 'Tersalin',
    tryLabel: 'Coba di 2.5',
    guidesEyebrow: 'Panduan & Tutorial',
    guidesTitle: 'Kuasai Seedance 2.5 dan 2.0',
    guidesSub: 'Pelajari manual prompt, kontrol kamera, dan konsistensi suara dalam Bahasa Indonesia.',
    allGuides: 'Semua Panduan',
    allBlogs: 'Semua Artikel',
    readMore: 'Baca panduan',
    faqTitle: 'Pertanyaan Umum tentang Seedance 2.5',
    faqs: [
      { q: 'Apa itu Seedance 2.5 dari ByteDance?', a: 'Model AI audio-video multimodal unggulan ByteDance dengan durasi hingga 30s 1080p, 50 referensi, serta edit lokal.' },
      { q: 'Apa perbedaan Seedance 2.5 dan 2.0?', a: 'Durasi naik dua kali lipat dari 15s ke 30s, batas referensi naik dari 12 ke 50 aset, plus fitur Edit dan Extend.' },
      { q: 'Bagaimana memilih antara 2.5 Pro, Flash, dan Lite?', a: 'Pro untuk master 1080p/4K, Flash (2× lebih cepat) untuk storyboard, dan Lite untuk draf hemat biaya.' },
      { q: 'Bisakah mencoba Seedance 2.5 gratis online?', a: 'Menyusun dan menyalin naskah 30 detik di sini gratis. Setelah masuk ke studio, cek saldo, durasi yang tersedia, dan biaya tiap klip. Kamu mungkin perlu membeli kredit untuk membuat video.' },
    ],
  },
  ms: {
    promptLabel: 'Cuba Prompt Seedance 2.5',
    promptPlaceholder: 'Terangkan babak sinematik 30s, gerakan kamera atau rujukan @Image1 / @Video1...',
    promptBtn: 'Jana dalam Seedance 2.5',
    modelsEyebrow: 'Keluarga Model Seedance 2.5',
    modelsTitle: 'Pilih Model Seedance 2.5 yang Tepat untuk Setiap Tugasan',
    modelsSub: 'Bandingkan 2.5 Pro (30 saat, 50 rujukan), 2.5 Flash 2× lebih pantas, 2.5 Lite jimat dan 2.0 klasik.',
    modelsCta: 'Buka Studio 2.5',
    bestForLabel: 'Terbaik untuk',
    specsEyebrow: 'Spesifikasi & Perbandingan',
    specsTitle: 'Perbandingan Teknikal Seedance 2.5 vs. Seedance 2.0',
    specsSub: 'Bandingkan tempoh 30 saat, sehingga 50 aset multimodal, 1080p asli, suntingan setempat dan audio segerak.',
    headers: ['Ciri', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Templat Sedia Guna 2.5',
    promptsTitle: 'Contoh Prompt Multimodal Seedance 2.5',
    promptsSub: 'Salin prompt teruji dengan @Image1 / @Video1 / @Audio1 untuk iklan 30s, Edit dan Extend.',
    copyLabel: 'Salin Prompt',
    copiedLabel: 'Disalin',
    tryLabel: 'Cuba di 2.5',
    guidesEyebrow: 'Panduan & Tutorial',
    guidesTitle: 'Kuasai Seedance 2.5 dan 2.0',
    guidesSub: 'Rujuk manual prompt, teknik kamera dan konsistensi suara dalam Bahasa Melayu.',
    allGuides: 'Semua Panduan',
    allBlogs: 'Semua Artikel',
    readMore: 'Baca panduan',
    faqTitle: 'Soalan Lazim Seedance 2.5',
    faqs: [
      { q: 'Apakah Seedance 2.5 oleh ByteDance?', a: 'Model AI video-audio multimodal utama ByteDance dengan klip sehingga 30s 1080p, 50 rujukan dan suntingan setempat.' },
      { q: 'Apakah perbezaan Seedance 2.5 berbanding 2.0?', a: 'Tempoh berganda daripada 15s kepada 30s, rujukan meningkat daripada 12 kepada 50 aset serta ciri Edit dan Extend.' },
      { q: 'Bagaimana memilih antara Pro, Flash dan Lite?', a: 'Pro untuk hasil akhir 1080p/4K, Flash (2× lebih pantas) untuk prapratonton dan Lite untuk draf bajet rendah.' },
      { q: 'Bolehkah cuba Seedance 2.5 secara percuma dalam talian?', a: 'Ya, lancarkan studio web terus di pelayar anda tanpa muat turun.' },
    ],
  },
  nl: {
    promptLabel: 'Probeer een Seedance 2.5 Prompt',
    promptPlaceholder: 'Beschrijf een filmisch shot van 30s, camerabeweging of @Image1 / @Video1 referentie...',
    promptBtn: 'Genereer in Seedance 2.5',
    modelsEyebrow: 'Seedance 2.5 Modelfamilie',
    modelsTitle: 'Kies het Juiste Seedance 2.5 Model voor Elke Workflow',
    modelsSub: 'Vergelijk 2.5 Pro (30s, 50 referenties), 2× snellere 2.5 Flash, voordelige 2.5 Lite en Seedance 2.0.',
    modelsCta: 'Open 2.5 Studio',
    bestForLabel: 'Ideaal voor',
    specsEyebrow: 'Specificaties & Vergelijking',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0 Technische Vergelijking',
    specsSub: 'Vergelijk 30s-duur, tot 50 multimodale assets, native 1080p, lokale Edit en synchrone audio.',
    headers: ['Functie', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Direct Bruikbare 2.5 Sjablonen',
    promptsTitle: 'Seedance 2.5 Multimodale Prompt-Voorbeelden',
    promptsSub: 'Kopieer geteste @Image1 / @Video1 / @Audio1 prompts voor 30s-reclames, Edit en Extend.',
    copyLabel: 'Prompt kopiëren',
    copiedLabel: 'Gekopieerd',
    tryLabel: 'Test in 2.5',
    guidesEyebrow: 'Gidsen & Tutorials',
    guidesTitle: 'Word Expert in Seedance 2.5 & 2.0',
    guidesSub: 'Lees Nederlandse handleidingen voor prompts, cameravoering en stemconsistentie.',
    allGuides: 'Alle Gidsen',
    allBlogs: 'Alle Artikelen',
    readMore: 'Lees gids',
    faqTitle: 'Veelgestelde Vragen over Seedance 2.5',
    faqs: [
      { q: 'Wat is ByteDance Seedance 2.5?', a: 'Het multimodale AI video-audio topmodel van ByteDance met 30s native 1080p clips, tot 50 referenties en lokale bewerking.' },
      { q: 'Wat is het verschil tussen Seedance 2.5 en 2.0?', a: 'Verdubbelt de lengte van 15s naar 30s, verhoogt referenties van 12 naar 50 assets en voegt Edit en Extend toe.' },
      { q: 'Hoe kies ik tussen 2.5 Pro, Flash en Lite?', a: 'Pro voor eindlevering in 1080p/4K, Flash (2× sneller) voor storyboards en Lite voor snelle concepten.' },
      { q: 'Kan ik Seedance 2.5 gratis online testen?', a: 'Ja, open de webstudio direct in je browser zonder lokale installatie.' },
    ],
  },
  pl: {
    promptLabel: 'Wypróbuj Prompt Seedance 2.5',
    promptPlaceholder: 'Opisz 30-sekundowe ujęcie filmowe, ruch kamery lub referencję @Image1 / @Video1...',
    promptBtn: 'Generuj w Seedance 2.5',
    modelsEyebrow: 'Rodzina Modeli Seedance 2.5',
    modelsTitle: 'Wybierz Właściwy Model Seedance 2.5 do Każdego Projektu',
    modelsSub: 'Porównaj 2.5 Pro (30s, 50 referencji), 2× szybszy 2.5 Flash, oszczędny 2.5 Lite oraz Seedance 2.0.',
    modelsCta: 'Otwórz Studio 2.5',
    bestForLabel: 'Najlepszy do',
    specsEyebrow: 'Specyfikacja i Porównanie',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0 — Porównanie Techniczne',
    specsSub: 'Porównaj 30s czas trwania, do 50 zasobów multimodalnych, natywne 1080p, lokalny Edit i zsynchronizowane audio.',
    headers: ['Funkcja', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Gotowe Szablony 2.5',
    promptsTitle: 'Przykłady Promptów Multimodalnych Seedance 2.5',
    promptsSub: 'Kopiuj sprawdzone prompty z @Image1 / @Video1 / @Audio1 do reklam 30s, lokalnego Edit i Extend.',
    copyLabel: 'Kopiuj prompt',
    copiedLabel: 'Skopiowano',
    tryLabel: 'Uruchom w 2.5',
    guidesEyebrow: 'Poradniki i Instrukcje',
    guidesTitle: 'Opanuj Seedance 2.5 i 2.0',
    guidesSub: 'Polskie poradniki dotyczące promptów, pracy kamery oraz spójności głosu.',
    allGuides: 'Wszystkie Poradniki',
    allBlogs: 'Wszystkie Artykuły',
    readMore: 'Czytaj poradnik',
    faqTitle: 'Najczęstsze Pytania o Seedance 2.5',
    faqs: [
      { q: 'Czym jest Seedance 2.5 od ByteDance?', a: 'Flagowy multimodalny model wideo-audio AI oferujący klipy do 30s w 1080p, do 50 referencji i lokalną edycję.' },
      { q: 'Co odróżnia Seedance 2.5 od 2.0?', a: 'Podwaja długość z 15s do 30s, zwiększa limit referencji z 12 do 50 zasobów i dodaje Edit oraz Extend.' },
      { q: 'Jak wybrać między 2.5 Pro, Flash i Lite?', a: 'Pro do finalnych renderów 1080p/4K, Flash (2× szybszy) do prób i Lite do tanich wersji roboczych.' },
      { q: 'Czy mogę przetestować Seedance 2.5 za darmo online?', a: 'Tak, uruchom studio webowe bezpośrednio w przeglądarce bez pobierania plików.' },
    ],
  },
  tr: {
    promptLabel: 'Seedance 2.5 İstemi Dene',
    promptPlaceholder: '30 saniyelik sinematik sahne, kamera hareketi veya @Image1 / @Video1 referansı yazın...',
    promptBtn: 'Seedance 2.5 ile Üret',
    modelsEyebrow: 'Seedance 2.5 Model Ailesi',
    modelsTitle: 'Her İş Akışı İçin Doğru Seedance 2.5 Modelini Seçin',
    modelsSub: '2.5 Pro (30 sn, 50 referans), 2× hızlı 2.5 Flash, ekonomik 2.5 Lite ve Seedance 2.0 karşılaştırması.',
    modelsCta: '2.5 Stüdyosunu Aç',
    bestForLabel: 'En uygun kullanım',
    specsEyebrow: 'Özellikler ve Karşılaştırma',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0 Teknik Karşılaştırma',
    specsSub: '30 sn süre, 50 çok modlu referans, yerel 1080p, yerinde Edit ve senkronize ses farklarını görün.',
    headers: ['Özellik', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Hazır 2.5 Şablonları',
    promptsTitle: 'Seedance 2.5 Çok Modlu İstem Örnekleri',
    promptsSub: '30 sn reklamlar, yerel Edit ve Extend için test edilmiş @Image1 / @Video1 / @Audio1 istemlerini kopyalayın.',
    copyLabel: 'İstemi Kopyala',
    copiedLabel: 'Kopyalandı',
    tryLabel: '2.5’te Dene',
    guidesEyebrow: 'Rehberler ve Eğitimler',
    guidesTitle: 'Seedance 2.5 ve 2.0’da Ustalaşın',
    guidesSub: 'Türkçe istem kılavuzları, kamera hareketleri ve ses tutarlılığı rehberleri.',
    allGuides: 'Tüm Rehberler',
    allBlogs: 'Tüm Makaleler',
    readMore: 'Rehberi oku',
    faqTitle: 'Seedance 2.5 Sık Sorulan Sorular',
    faqs: [
      { q: 'ByteDance Seedance 2.5 nedir?', a: '30 sn yerel 1080p klipler, 50 adede kadar referans ve yerinde düzenleme sunan amiral gemisi çok modlu video-ses AI modelidir.' },
      { q: 'Seedance 2.5 ile 2.0 arasındaki farklar nelerdir?', a: 'Süreyi 15 saniyeden 30 saniyeye, referans sınırını 12’den 50 varlığa çıkarır ve Edit ile Extend ekler.' },
      { q: '2.5 Pro, Flash ve Lite arasında nasıl seçim yapılır?', a: 'Final 1080p/4K için Pro, 2× hızlı taslaklar için Flash, düşük maliyetli toplu testler için Lite seçin.' },
      { q: 'Seedance 2.5’i ücretsiz online deneyebilir miyim?', a: 'Evet, kurulum gerekmeden doğrudan tarayıcınızdan web stüdyosunu açıp deneyebilirsiniz.' },
    ],
  },
  sv: {
    promptLabel: 'Testa en Seedance 2.5-Prompt',
    promptPlaceholder: 'Beskriv ett filmiskt 30s-klipp, kamerarörelse eller @Image1 / @Video1-referens...',
    promptBtn: 'Generera i Seedance 2.5',
    modelsEyebrow: 'Seedance 2.5-Modellfamiljen',
    modelsTitle: 'Välj Rätt Seedance 2.5-Modell för Varje Arbetsflöde',
    modelsSub: 'Jämför 2.5 Pro (30s, 50 referenser), 2× snabbare 2.5 Flash, prisvärda 2.5 Lite och Seedance 2.0.',
    modelsCta: 'Öppna 2.5 Studio',
    bestForLabel: 'Bäst för',
    specsEyebrow: 'Specifikation & Jämförelse',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0 Teknisk Jämförelse',
    specsSub: 'Jämför 30s längd, upp till 50 multimodala filer, native 1080p, lokal Edit och synkat ljud.',
    headers: ['Funktion', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Färdiga 2.5-Mallar',
    promptsTitle: 'Seedance 2.5 Multimodala Promptexempel',
    promptsSub: 'Kopiera testade @Image1 / @Video1 / @Audio1-prompter för 30s-reklam, Edit och Extend.',
    copyLabel: 'Kopiera prompt',
    copiedLabel: 'Kopierad',
    tryLabel: 'Kör i 2.5',
    guidesEyebrow: 'Guider & Handböcker',
    guidesTitle: 'Bemästra Seedance 2.5 & 2.0',
    guidesSub: 'Svenska guider för promptteknik, kamerarörelser och konsekventa röster.',
    allGuides: 'Alla Guider',
    allBlogs: 'Alla Artiklar',
    readMore: 'Läs guide',
    faqTitle: 'Vanliga Frågor om Seedance 2.5',
    faqs: [
      { q: 'Vad är ByteDance Seedance 2.5?', a: 'ByteDances flaggskeppsmodell för multimodal AI-video och ljud med upp till 30s 1080p-klipp, 50 referenser och lokal redigering.' },
      { q: 'Vad skiljer Seedance 2.5 från 2.0?', a: 'Fördubblar längden från 15s till 30s, utökar referenser från 12 till 50 filer samt lägger till Edit och Extend.' },
      { q: 'Hur väljer jag mellan 2.5 Pro, Flash och Lite?', a: 'Pro för slutleverans i 1080p/4K, Flash (2× snabbare) för utkast och Lite för snabba idétester.' },
      { q: 'Kan jag testa Seedance 2.5 gratis online?', a: 'Ja, öppna webbstudion direkt i webbläsaren utan nedladdning.' },
    ],
  },
  uk: {
    promptLabel: 'Спробуйте Промпт Seedance 2.5',
    promptPlaceholder: 'Опишіть 30-секундний кінокадр, рух камери або референс @Image1 / @Video1...',
    promptBtn: 'Згенерувати в Seedance 2.5',
    modelsEyebrow: 'Сімейство Моделей Seedance 2.5',
    modelsTitle: 'Оберіть Потрібну Модель Seedance 2.5 для Кожної Задачі',
    modelsSub: 'Порівняйте 2.5 Pro (30с, 50 референсів), 2× швидший 2.5 Flash, економний 2.5 Lite та Seedance 2.0.',
    modelsCta: 'Відкрити Studio 2.5',
    bestForLabel: 'Найкраще для',
    specsEyebrow: 'Характеристики та Порівняння',
    specsTitle: 'Seedance 2.5 проти Seedance 2.0 — Технічне Порівняння',
    specsSub: 'Порівняйте тривалість 30с, до 50 мультимодальних файлів, нативне 1080p, локальний Edit та синхронний звук.',
    headers: ['Параметр', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Готові Шаблони 2.5',
    promptsTitle: 'Приклади Мультимодальних Промптів Seedance 2.5',
    promptsSub: 'Копіюйте перевірені промпти з @Image1 / @Video1 / @Audio1 для 30с роликів, Edit та Extend.',
    copyLabel: 'Копіювати промпт',
    copiedLabel: 'Скопійовано',
    tryLabel: 'Запустити в 2.5',
    guidesEyebrow: 'Гайди та Уроки',
    guidesTitle: 'Опануйте Seedance 2.5 та 2.0',
    guidesSub: 'Українські посібники з промптів, руху камери та стабільності голосу.',
    allGuides: 'Усі гайди',
    allBlogs: 'Усі статті',
    readMore: 'Читати гайд',
    faqTitle: 'Часті Запитання про Seedance 2.5',
    faqs: [
      { q: 'Що таке Seedance 2.5 від ByteDance?', a: 'Флагманська мультимодальна ШІ-модель відео та аудіо з кліпами до 30с у 1080p, до 50 референсів та локальним редагуванням.' },
      { q: 'Чим Seedance 2.5 відрізняється від 2.0?', a: 'Подвоює довжину з 15с до 30с, розширює ліміт референсів із 12 до 50 файлів і додає Edit та Extend.' },
      { q: 'Як обрати між 2.5 Pro, Flash і Lite?', a: 'Pro для фінального 1080p/4K, Flash (у 2× швидший) для чернеток, Lite для економних масових тестів.' },
      { q: 'Чи можна спробувати Seedance 2.5 безкоштовно онлайн?', a: 'Так, відкрийте веб-студію прямо у браузері без встановлення програм.' },
    ],
  },
  ro: {
    promptLabel: 'Încearcă un Prompt Seedance 2.5',
    promptPlaceholder: 'Descrie un cadru cinematic de 30s, mișcarea camerei sau o referință @Image1 / @Video1...',
    promptBtn: 'Generează în Seedance 2.5',
    modelsEyebrow: 'Familia de Modele Seedance 2.5',
    modelsTitle: 'Alege Modelul Seedance 2.5 Potrivit pentru Fiecare Flux',
    modelsSub: 'Compară 2.5 Pro (30s, 50 referințe), 2.5 Flash de 2× mai rapid, 2.5 Lite economic și Seedance 2.0.',
    modelsCta: 'Deschide Studio 2.5',
    bestForLabel: 'Ideal pentru',
    specsEyebrow: 'Specificații și Comparație',
    specsTitle: 'Seedance 2.5 vs. Seedance 2.0 — Comparație Tehnică',
    specsSub: 'Compară durata de 30s, până la 50 fișiere multimodale, 1080p nativ, Edit local și audio sincronizat.',
    headers: ['Funcție', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
    promptsEyebrow: 'Șabloane Gata 2.5',
    promptsTitle: 'Exemple de Prompturi Multimodale Seedance 2.5',
    promptsSub: 'Copiază prompturi testate cu @Image1 / @Video1 / @Audio1 pentru reclame 30s, Edit și Extend.',
    copyLabel: 'Copiază promptul',
    copiedLabel: 'Copiat',
    tryLabel: 'Testează în 2.5',
    guidesEyebrow: 'Ghiduri și Tutoriale',
    guidesTitle: 'Stăpânește Seedance 2.5 și 2.0',
    guidesSub: 'Ghiduri practice în română pentru prompturi, controlul camerei și consecvența vocii.',
    allGuides: 'Toate Ghidurile',
    allBlogs: 'Toate Articolele',
    readMore: 'Citește ghidul',
    faqTitle: 'Întrebări Frecvente despre Seedance 2.5',
    faqs: [
      { q: 'Ce este Seedance 2.5 de la ByteDance?', a: 'Modelul AI video-audio multimodal de top cu clipuri continue de 30s în 1080p, până la 50 referințe și editare locală.' },
      { q: 'Ce diferențiază Seedance 2.5 de 2.0?', a: 'Dublează durata de la 15s la 30s, crește referințele de la 12 la 50 de fișiere și adaugă Edit și Extend.' },
      { q: 'Cum aleg între 2.5 Pro, Flash și Lite?', a: 'Pro pentru livrabile finale 1080p/4K, Flash (de 2× mai rapid) pentru ciorne și Lite pentru teste economice.' },
      { q: 'Pot testa Seedance 2.5 gratuit online?', a: 'Da, deschide studioul web direct în browser fără descărcări sau GPU local.' },
    ],
  },
};

function mergeOverlay(lang: string, overlay: LocaleOverlay): Seedance25HomePack {
  const coreBody: Seedance25CoreBody | undefined = ALL_HOME_LOCALIZED_BODIES[lang];
  return {
    promptBox: {
      label: overlay.promptLabel,
      placeholder: overlay.promptPlaceholder,
      button: overlay.promptBtn,
      presets: coreBody?.presets ?? enPack.promptBox.presets,
    },
    modelsSection: {
      eyebrow: overlay.modelsEyebrow,
      title: overlay.modelsTitle,
      subtitle: overlay.modelsSub,
      cta: overlay.modelsCta,
      bestForLabel: overlay.bestForLabel,
      models: coreBody?.models ?? enPack.modelsSection.models,
    },
    specsSection: {
      eyebrow: overlay.specsEyebrow,
      title: overlay.specsTitle,
      subtitle: overlay.specsSub,
      headers: overlay.headers,
      rows: coreBody?.rows ?? enPack.specsSection.rows,
    },
    promptsSection: {
      eyebrow: overlay.promptsEyebrow,
      title: overlay.promptsTitle,
      subtitle: overlay.promptsSub,
      copyLabel: overlay.copyLabel,
      copiedLabel: overlay.copiedLabel,
      tryLabel: overlay.tryLabel,
      templates: coreBody?.templates ?? enPack.promptsSection.templates,
    },
    guidesHub: {
      eyebrow: overlay.guidesEyebrow,
      title: overlay.guidesTitle,
      subtitle: overlay.guidesSub,
      allGuides: overlay.allGuides,
      allBlogs: overlay.allBlogs,
      readMore: overlay.readMore,
    },
    faqTitle: overlay.faqTitle,
    faqs: overlay.faqs,
    showcaseVideos: coreBody?.showcaseVideos ?? enPack.showcaseVideos,
  };
}

export function getSeedance25HomePack(lang: string): Seedance25HomePack {
  if (lang === 'zh-cn') return zhCnPack;
  if (lang === 'zh-tw') return zhTwPack;
  if (lang in overlays) return mergeOverlay(lang, overlays[lang]);
  return enPack;
}
