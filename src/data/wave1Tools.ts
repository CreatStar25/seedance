import {
  WAVE1_TOOL_SLUGS,
  type Wave1ToolSlug,
  type LocalizedToolMeta,
  type ToolNavLabels,
  getLocalizedToolMeta,
  getToolUiLabels,
} from './wave1ToolsMeta';
import { WAVE1_TOOLS_CORE_EUR } from './wave1ToolsCoreEur';
import { WAVE1_TOOLS_CORE_ASIA_RU } from './wave1ToolsCoreAsiaRu';
import { WAVE1_TOOLS_LONGTAIL_RTL_INDIC } from './wave1ToolsLongtailRtlIndic';
import { WAVE1_TOOLS_LONGTAIL_EU } from './wave1ToolsLongtailEu';

export { WAVE1_TOOL_SLUGS, type Wave1ToolSlug, getLocalizedToolMeta, getToolUiLabels };

export interface ToolBuilderMode {
  label: string;
  tag: string;
  prompt: string;
}

export interface ToolSpecRow {
  feature: string;
  pro25: string;
  flash25: string;
  v20: string;
}

export interface ToolStepItem {
  title: string;
  desc: string;
}

export interface ToolPromptItem {
  category: string;
  title: string;
  prompt: string;
}

export interface ToolPitfallItem {
  problem: string;
  cause: string;
  fix: string;
}

export interface ToolRelatedTarget {
  collection: 'guide' | 'blog';
  slug: string;
}

export interface ToolBodyPack {
  badge: string;
  highlights: string[];
  heroVisualImage: string;
  heroVisualAlt: string;
  builder: {
    placeholder: string;
    helperText: string;
    modes: ToolBuilderMode[];
  };
  specs: {
    title: string;
    subtitle: string;
    headers: [string, string, string, string];
    rows: ToolSpecRow[];
  };
  steps: {
    title: string;
    subtitle: string;
    items: ToolStepItem[];
  };
  prompts: {
    title: string;
    subtitle: string;
    items: ToolPromptItem[];
  };
  pitfalls: {
    title: string;
    subtitle: string;
    items: ToolPitfallItem[];
  };
  relatedTargets: ToolRelatedTarget[];
}

export interface Wave1ToolContent {
  slug: Wave1ToolSlug;
  meta: LocalizedToolMeta;
  ui: ToolNavLabels;
  body: ToolBodyPack;
}

const RELATED_TARGETS: Record<Wave1ToolSlug, ToolRelatedTarget[]> = {
  'image-to-video': [
    { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
    { collection: 'guide', slug: 'seedance-2-0-prompt-manual' },
    { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
  ],
  'video-editor': [
    { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
    { collection: 'blog', slug: 'seedance-2-5-launch-30s-50-assets-preview' },
    { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
  ],
  'ai-voice-lip-sync': [
    { collection: 'guide', slug: 'seedance2-multi-shot-voice-consistency' },
    { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
    { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
  ],
  'free-online': [
    { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
    { collection: 'blog', slug: 'seedance2-official-entry-guide' },
    { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
  ],
};

const TOOL_BODY_PACKS: Record<Wave1ToolSlug, Record<'en' | 'zh-cn' | 'zh-tw', ToolBodyPack>> = {
  'image-to-video': {
    en: {
      badge: 'Seedance 2.5 Image to Video & R2V',
      highlights: ['Up to 30 @Image References', 'First & Last Keyframe Lock', 'Native 1080p • 4–30s'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 Image to Video and 30-image multimodal reference workflow preview',
      builder: {
        placeholder: 'Describe camera motion, subject action, and @Image1 / @Image2 references...',
        helperText: 'Pick a preset below or customize your prompt — clicking launch carries your prompt directly into Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Portrait I2V',
            tag: 'Single Photo',
            prompt: 'Animate @Image1 with subtle hair breeze, natural eye blink, soft golden-hour rim lighting, slow 35mm push-in dolly shot, keep facial identity 100% locked, 1080p cinematic.',
          },
          {
            label: 'Product Showcase',
            tag: 'E-Commerce',
            prompt: 'Keep @Image1 perfume bottle geometry and front label lettering completely intact; slow 45-degree turntable orbit on wet black slate, sparkling mist particles, studio rim light.',
          },
          {
            label: 'First → Last Frame',
            tag: 'Keyframe Morph',
            prompt: 'Smooth continuous camera glide transitioning from @Image1 opening bedroom sunrise to @Image2 rooftop city twilight, seamless match-cut lighting shift, 12s fluid motion.',
          },
          {
            label: 'Multi-Asset R2V',
            tag: '30 @Image Lock',
            prompt: 'Character from @Image1 wearing outfit from @Image2 walks through rainy neon alley from @Image3 holding umbrella from @Image4, handheld tracking shot, natural footsteps audio.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Image to Video & Reference Specs',
        subtitle: 'Compare multimodal image limits, keyframe controls, and output fidelity across Seedance 2.5 Pro, 2.5 Flash, and 2.0.',
        headers: ['Capability', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Max Reference Images', pro25: 'Up to 30 @Image (≤30MB each)', flash25: 'Up to 10 @Image', v20: 'Up to 9 images' },
          { feature: 'Total Multimodal Assets', pro25: '50 assets (Image + Video + Audio)', flash25: 'Up to 12 assets', v20: 'Up to 12 assets' },
          { feature: 'Keyframe Control', pro25: 'First Frame + Last Frame + @Image Anchor', flash25: 'First / Last Frame', v20: 'First / Last Frame' },
          { feature: 'Single-Clip Duration', pro25: '4s – 30s continuous', flash25: '4s – 15s rapid draft', v20: '4s – 15s' },
          { feature: 'Native Output & Label Fidelity', pro25: '1080p / 2K (crisp product text)', flash25: '720p / 1080p fast preview', v20: '1080p standard' },
        ],
      },
      steps: {
        title: 'How to Animate Photos with Seedance 2.5 in 3 Steps',
        subtitle: 'Lock subject identity first, then direct camera physics with clean natural-language instructions.',
        items: [
          {
            title: 'Upload Clean Anchor Photos (@Image1–@Image30)',
            desc: 'Choose uncropped, well-lit front-facing portraits or high-resolution product packshots. Assign each role explicitly: @Image1 for character face, @Image2 for outfit, @Image3 for environment.',
          },
          {
            title: 'Specify Camera Motion & Physical Constraints',
            desc: 'State one clear camera move (slow push-in, locked tripod, gentle orbit) plus what must stay unchanged—such as packaging typography, facial structure, or fabric texture.',
          },
          {
            title: 'Draft in 2.5 Flash, Finalize in 2.5 Pro 1080p',
            desc: 'Validate composition and motion timing in fast low-cost 2.5 Flash first, then switch to 2.5 Pro 1080p for commercial-grade texture sharpness and long-shot stability.',
          },
        ],
      },
      prompts: {
        title: '4 Copy-Ready Image to Video Prompt Templates',
        subtitle: 'Tested @Image reference structures for portraits, e-commerce ads, storyboards, and seamless keyframe transitions.',
        items: [
          {
            category: 'Portrait Animation',
            title: 'Cinematic Portrait Breathing & Micro-Expression',
            prompt: 'Using @Image1 as the exact subject, she turns slowly toward the window as warm afternoon sunlight shifts across her face, gentle smile, fine strands of hair moving in soft breeze, shallow depth of field, 50mm lens slow dolly-in.',
          },
          {
            category: 'E-Commerce Ad',
            title: 'Zero-Distortion Product Hero Spin',
            prompt: 'Strict identity lock on @Image1 skincare bottle and all printed label text. Place on sunlit travertine stone with soft water ripples, slow 30-degree arc camera move, macro droplets catching rim light, luxury commercial tone.',
          },
          {
            category: 'Multi-Reference R2V',
            title: 'Character + Outfit + Scene Lock',
            prompt: 'Protagonist from @Image1 dressed in the trench coat from @Image2 walks briskly across the wet Tokyo crosswalk in @Image3 at night, reflections on asphalt, steady medium tracking shot, rain ambience audio.',
          },
          {
            category: 'First/Last Frame',
            title: 'Day-to-Night Architectural Transition',
            prompt: 'Seamless continuous timelapse and slow crane rise from @Image1 morning cafe terrace to @Image2 lantern-lit evening street, natural crowd motion blur, warm tungsten lights flickering on.',
          },
        ],
      },
      pitfalls: {
        title: 'Common Image-to-Video Pitfalls & Exact Fixes',
        subtitle: 'Solve face drift, warped logos, and chaotic camera shake before wasting credits.',
        items: [
          {
            problem: 'Product label text melts or turns garbled mid-shot',
            cause: 'Fast camera whip pans or low-resolution 480p drafts exceed legibility bandwidth.',
            fix: 'Switch to 2.5 Pro native 1080p, restrict camera speed to slow push-in or 30° arc, and explicitly prompt "preserve exact front typography on @Image1".',
          },
          {
            problem: 'Character face drifts after 10 seconds in multi-shot scenes',
            cause: 'Only a single profile or dark backlit image was provided.',
            fix: 'Supply 2–3 angles of the same face (@Image1 front, @Image2 3/4 view) and avoid extreme rapid head spins.',
          },
          {
            problem: 'Unwanted morphing between unrelated objects',
            cause: 'Over-packing 15+ conflicting style photos without telling the model which @Image owns which role.',
            fix: 'Map every uploaded file in plain syntax: "face from @Image1, jacket from @Image2, lighting from @Image3".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    'zh-cn': {
      badge: 'Seedance 2.5 图生视频 & 30 图参考',
      highlights: ['最多 30 张 @Image 参考图', '首尾帧精准控镜', '原生 1080p • 4–30 秒直出'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 图生视频与 30 张参考图多模态锁脸流程示意',
      builder: {
        placeholder: '输入运镜方式、主体动作与 @Image1 / @Image2 绑定说明...',
        helperText: '点选下方场景预设或自行微调提示词，点击右侧按钮将自动携带当前提示词直达 Seedance 2.5 工作台。',
        modes: [
          {
            label: '人像照片动起来',
            tag: '单图 I2V',
            prompt: '严格保持 @Image1 人物五官与发丝细节不变，微风轻拂发丝，人物自然眨眼并轻轻转头看向镜头微笑，午后暖色逆光，35mm 镜头缓慢推近，1080p 电影质感。',
          },
          {
            label: '电商商品不糊字',
            tag: '防文字变形',
            prompt: '严格保持 @Image1 护肤品瓶身外形与正面文字清晰不变形，置于微湿黑色岩石台面，镜头 30 度缓慢环绕特写，细腻水雾光斑，高级商业广告棚拍光影。',
          },
          {
            label: '首尾帧无缝转场',
            tag: '首尾帧',
            prompt: '镜头从 @Image1 清晨书桌咖啡杯平滑推拉衔接至 @Image2 夜晚霓虹窗景，光线自然由日光过渡到暖黄灯光，12 秒一镜到底流畅运动。',
          },
          {
            label: '多图锁人+服装+场景',
            tag: '30 图 R2V',
            prompt: '主角使用 @Image1 人物外貌，身穿 @Image2 米色风衣，行走在 @Image3 雨夜霓虹街角，手持 @Image4 透明雨伞，手持跟拍中景，附带真实雨声与脚步声。',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 图生视频与多图参考规格对照',
        subtitle: '直观对比 2.5 Pro、2.5 Flash/Lite 与 2.0 在参考图上限、首尾帧及文字还原能力上的核心差异。',
        headers: ['核心指标', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: '参考图片上限', pro25: '最多 30 张 @Image（单张 ≤30MB）', flash25: '最多 10 张 @Image', v20: '最多 9 张图片' },
          { feature: '全模态素材总上限', pro25: '50 个素材（图+视频+音频混编）', flash25: '最多 12 个素材', v20: '最多 12 个素材' },
          { feature: '首尾帧与角色锁定', pro25: '首帧 + 尾帧 + @Image 角色/商品锚点', flash25: '首尾帧 + 基础参考', v20: '首尾帧基础支持' },
          { feature: '单次连续时长', pro25: '4–30 秒连续输出', flash25: '4–15 秒极速出片', v20: '4–15 秒' },
          { feature: '分辨率与商品文字还原', pro25: '原生 1080p / 2K（包装小字清晰）', flash25: '720p / 1080p 快速草稿', v20: '1080p 标准清晰度' },
        ],
      },
      steps: {
        title: '3 步用 Seedance 2.5 把静态照片变成电影级视频',
        subtitle: '先用高质量原图锚定主体，再用清晰单一的运镜指令驱动物理动态。',
        items: [
          {
            title: '上传清晰参考图并明确 @Image 分工',
            desc: '优先选择正面、光线均匀、无严重遮挡的高清原图。用自然语言逐一指派：@Image1 定人物脸型、@Image2 定服装造型、@Image3 定场景环境。',
          },
          {
            title: '写明单一运镜与「禁止变化」的细节',
            desc: '每段只安排 1 个主运镜（缓推、固定机位或 30° 环绕），并在提示词中明确强调「保持 @Image1 包装文字/面部轮廓清晰不变」。',
          },
          {
            title: '2.5 Flash 极速试错，2.5 Pro 1080p 成片',
            desc: '先用低消耗的 2.5 Flash 验证构图与动作节奏，满意后再切到 2.5 Pro 渲染原生 1080p 商业终稿，省下高达 60–70% 算力积分。',
          },
        ],
      },
      prompts: {
        title: '4 组可直接复制的图生视频实战提示词',
        subtitle: '覆盖人像复活、电商产品展示、漫剧多图锁脸与首尾帧转场四大高频场景。',
        items: [
          {
            category: '人像复活',
            title: '电影感人像呼吸感与微表情',
            prompt: '严格基于 @Image1 人物形象，她缓缓抬头望向窗外，午后斜射阳光掠过脸颊，轻轻眨眼并露出自然微笑，发丝随微风轻动，50mm 浅景深缓慢推近。',
          },
          {
            category: '电商广告',
            title: '商品包装零畸变缓绕展示',
            prompt: '严格锁定 @Image1 瓶身结构与正面品牌文字不模糊。产品立于浅色洞石表面，水面泛起柔和波纹，镜头 30 度缓慢弧线移动，水珠反射暖金轮廓光，高级商业质感。',
          },
          {
            category: '多图 R2V',
            title: '跨场景人物+服装+背景一致性',
            prompt: '人物脸部锁定 @Image1，服装采用 @Image2 黑色机能外套，背景为 @Image3 赛博霓虹天台，镜头侧方跟拍人物走向栏杆远眺，雨滴与城市环境音同步生成。',
          },
          {
            category: '首尾帧转场',
            title: '日夜无缝穿梭一镜到底',
            prompt: '从 @Image1 清晨安静咖啡馆平滑推进并缓慢升镜，无缝过渡至 @Image2 华灯初上的夜间露台，行人自然流动，暖黄色串灯逐一亮起。',
          },
        ],
      },
      pitfalls: {
        title: '图生视频 3 大高频翻车点与精准解法',
        subtitle: '避开包装糊字、中途换脸和素材打架，显著提升首抽成功率。',
        items: [
          {
            problem: '电商产品瓶身文字扭曲或变成乱码',
            cause: '镜头旋转过快、甩镜幅度过大，或在 480p 低分辨率草稿下强行看小字。',
            fix: '切到 2.5 Pro 原生 1080p，运镜限制在缓推或 30° 小幅环绕，并显式写入「严格保持 @Image1 正面印刷文字清晰」。',
          },
          {
            problem: '超过 10 秒后人物五官轻微跑偏或换脸',
            cause: '只给了一张侧脸或强逆光照片，模型缺乏多角度三维先验。',
            fix: '同时上传同一人物的正面（@Image1）与 45° 侧面（@Image2）高清照，并避免 180° 剧烈甩头动作。',
          },
          {
            problem: '上传多张图后画面元素串色或乱拼',
            cause: '一次性堆入过多风格冲突的参考图，且提示词未说明每张 @Image 的具体职责。',
            fix: '精简到关键 3–6 张核心图，并用清晰句式逐一绑定：「人物看 @Image1、服装看 @Image2、色调参考 @Image3」。',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    'zh-tw': {
      badge: 'Seedance 2.5 圖生影片 & 30 圖參考',
      highlights: ['最多 30 張 @Image 參考圖', '首尾幀精準控鏡', '原生 1080p • 4–30 秒直出'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 圖生影片與 30 張參考圖多模態鎖臉流程示意',
      builder: {
        placeholder: '輸入運鏡方式、主體動作與 @Image1 / @Image2 綁定說明...',
        helperText: '點選下方預設範本或微調提示詞，點擊按鈕即可自動帶入提示詞前往 Seedance 2.5 工作台。',
        modes: [
          {
            label: '人像照片動起來',
            tag: '單圖 I2V',
            prompt: '嚴格維持 @Image1 人物五官與髮絲細節，微風輕拂髮絲，人物自然眨眼並微笑轉頭看向鏡頭，午後暖光逆光，35mm 鏡頭緩慢推近，1080p 電影質感。',
          },
          {
            label: '電商商品不糊字',
            tag: '防文字變形',
            prompt: '嚴格維持 @Image1 保養品瓶身與正面印刷文字清晰不變形，置於黑色岩石檯面，鏡頭 30 度緩慢環繞特寫，細膩水霧光斑，商業棚拍質感。',
          },
          {
            label: '首尾幀無縫轉場',
            tag: '首尾幀',
            prompt: '鏡頭由 @Image1 清晨咖啡桌平滑推進銜接至 @Image2 夜晚霓虹窗景，光線自然過渡，12 秒一鏡到底流暢運鏡。',
          },
          {
            label: '多圖鎖人+服裝+場景',
            tag: '30 圖 R2V',
            prompt: '主角採用 @Image1 外貌，身穿 @Image2 風衣，行走於 @Image3 雨夜霓虹街角並手持 @Image4 透明傘，手持跟拍中景搭配真實雨聲。',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 圖生影片與多圖參考規格對照',
        subtitle: '一眼看懂 2.5 Pro、2.5 Flash/Lite 與 2.0 在參考圖數量、首尾幀與文字還原上的差距。',
        headers: ['核心指標', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: '參考圖片上限', pro25: '最多 30 張 @Image（單張 ≤30MB）', flash25: '最多 10 張 @Image', v20: '最多 9 張圖片' },
          { feature: '全模態素材總上限', pro25: '50 個素材（圖+影片+音訊）', flash25: '最多 12 個素材', v20: '最多 12 個素材' },
          { feature: '首尾幀與主體鎖定', pro25: '首幀 + 尾幀 + @Image 錨點', flash25: '首尾幀 + 基礎參考', v20: '基礎首尾幀' },
          { feature: '單次連續時長', pro25: '4–30 秒連續輸出', flash25: '4–15 秒極速預演', v20: '4–15 秒' },
          { feature: '解析度與字體清晰度', pro25: '原生 1080p / 2K', flash25: '720p / 1080p 快速草稿', v20: '1080p 標準輸出' },
        ],
      },
      steps: {
        title: '3 步驟用 Seedance 2.5 將靜態照片轉為流暢影片',
        subtitle: '先用清晰素材錨定人物與商品，再以單一明確運鏡控制物理動態。',
        items: [
          { title: '上傳清晰參考圖並標註 @Image 角色', desc: '優先使用光線均勻的正面原圖，逐一指定 @Image1 臉部、@Image2 服裝、@Image3 場景。' },
          { title: '指定單一運鏡並鎖定不可變細節', desc: '每次僅安排 1 個主運鏡（緩推、固定或 30° 環繞），明確要求保留文字與臉部特徵。' },
          { title: '先以 2.5 Flash 試跑，再切 2.5 Pro 出終稿', desc: '用低成本 Flash 確認動作與構圖，確認後轉 2.5 Pro 1080p 輸出可省下大幅額度。' },
        ],
      },
      prompts: {
        title: '4 組即拷即用的圖生影片提示詞範本',
        subtitle: '涵蓋人像寫真、電商商品、多圖角色一致與首尾幀轉場。',
        items: [
          { category: '人像動畫', title: '電影感人像微表情與自然光影', prompt: '嚴格依據 @Image1 人物外觀，人物輕輕轉頭望向窗邊，午後暖陽拂過臉龐，自然眨眼微笑，50mm 淺景深緩推。' },
          { category: '電商展示', title: '包裝文字零變形商品特寫', prompt: '鎖定 @Image1 瓶身造型與所有正面字樣，置於洞石水面波紋之上，30 度緩慢弧線運鏡，柔和棚拍光暈。' },
          { category: '多圖 R2V', title: '跨鏡頭人物、服裝與場景鎖定', prompt: '臉部鎖定 @Image1，服裝採用 @Image2 機能外套，場景為 @Image3 霓虹天台，側方跟拍並同步生成雨聲環境音。' },
          { category: '首尾幀轉場', title: '日夜無縫一鏡到底', prompt: '由 @Image1 清晨咖啡座平滑升鏡並過渡至 @Image2 夜景街角，自然光影流轉。' },
        ],
      },
      pitfalls: {
        title: '圖生影片 3 大常見翻車與修正方案',
        subtitle: '避開文字糊掉、臉部跑偏與素材衝突。',
        items: [
          { problem: '商品瓶身文字扭曲模糊', cause: '鏡頭旋轉過快或於低解析度草稿檢視小字。', fix: '改用 2.5 Pro 原生 1080p，限制運鏡為緩推或 30° 緩繞並註明維持正面印刷文字。' },
          { problem: '長鏡頭後半段人臉跑偏', cause: '僅上傳單張側臉或強逆光圖。', fix: '同時提供正面 @Image1 與 45° 側臉 @Image2，避免劇烈甩頭。' },
          { problem: '多張參考圖互相干擾串色', cause: '未在提示詞明確切分每張圖的用途。', fix: '逐一綁定角色：「臉看 @Image1、服裝看 @Image2、背景看 @Image3」。' },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
  },

  'video-editor': {
    en: {
      badge: 'Seedance 2.5 Video Edit & Extend',
      highlights: ['In-Place Local Edit', 'Seamless Extend up to 30s', 'Camera & Lighting Preserved'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 AI Video Editor in-place edit and seamless clip extender preview',
      builder: {
        placeholder: 'Describe what to swap in @Video1 or how to extend the ending scene...',
        helperText: 'Select an Edit or Extend preset below, tweak the prompt, and jump straight into Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Swap Outfit / Prop',
            tag: 'In-Place Edit',
            prompt: 'Keep the exact camera movement, subject pose, and lighting of @Video1; replace only the subject’s jacket with the red leather jacket from @Image1, natural fabric creases.',
          },
          {
            label: 'Replace Background',
            tag: 'Scene Swap',
            prompt: 'Preserve the speaker’s exact motion, timing, and lip movement from @Video1; seamlessly replace the office backdrop with the sunlit minimalist studio in @Image1, matching rim light.',
          },
          {
            label: 'Seamless 30s Extend',
            tag: 'Video Extend',
            prompt: 'Seamlessly extend @Video1 from its final frame for 10 more seconds: the camera continues pulling back smoothly to reveal the bustling harbor at sunset, matching color grade and ambient ocean audio.',
          },
          {
            label: 'Re-Score & Add SFX',
            tag: 'Audio Edit',
            prompt: 'Keep all visuals of @Video1 unchanged; replace the soundtrack with @Audio1 upbeat lo-fi beat and add crisp espresso pour and café chatter sound effects synced to actions.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Video Edit & Extend Capabilities',
        subtitle: 'Why in-place editing and native clip extension replace costly full re-renders.',
        headers: ['Workflow', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'In-Place Local Edit', pro25: 'Swap wardrobe, objects, backdrop, or audio via @Video1', flash25: 'Fast local preview edits', v20: 'Limited re-render required' },
          { feature: 'Seamless Video Extend', pro25: 'Extend clips cleanly up to 30s total continuity', flash25: 'Extend up to 15s', v20: 'Basic frame chaining' },
          { feature: 'Motion / Camera Transfer', pro25: 'Up to 10 @Video motion & choreography refs', flash25: 'Up to 3 @Video refs', v20: 'Up to 3 @Video refs' },
          { feature: 'Lighting & Color Continuity', pro25: 'Auto-matched scene lighting & grain', flash25: 'Standard continuity', v20: 'Manual grading often needed' },
          { feature: 'Audio-Visual Re-Sync', pro25: 'Re-dub SFX / music without breaking lip-sync', flash25: 'Basic SFX sync', v20: 'Separate post-production' },
        ],
      },
      steps: {
        title: 'Edit or Extend Any Video Clip in 3 Steps',
        subtitle: 'Fix one detail instead of gambling on a brand-new generation from scratch.',
        items: [
          {
            title: 'Upload Your Base Clip as @Video1',
            desc: 'Import an existing Seedance generation or live-action footage (up to 15s source segment) as @Video1, plus any replacement asset as @Image1 or @Audio1.',
          },
          {
            title: 'Declare "Keep" vs. "Change" Explicitly',
            desc: 'Anchor stability first ("Keep exact camera path, face, and lighting from @Video1"), then name the single targeted change ("replace only the mug with @Image1").',
          },
          {
            title: 'Extend to 30s or Export Clean 1080p',
            desc: 'Once your edit looks locked, chain a seamless Extend pass from the final frame to finish the narrative beat without jump cuts or color shifts.',
          },
        ],
      },
      prompts: {
        title: '4 Copy-Ready Video Edit & Extend Prompts',
        subtitle: 'Proven structures for wardrobe swaps, product placement, scene extensions, and camera motion replication.',
        items: [
          {
            category: 'Wardrobe Swap',
            title: 'Change Clothing Without Breaking Motion',
            prompt: 'Keep the dancer’s body motion, face, studio lighting, and handheld camera path from @Video1 100% unchanged; swap only the hoodie to the silver metallic bomber jacket shown in @Image1.',
          },
          {
            category: 'Product Swap',
            title: 'Commercial Prop Replacement in Live Footage',
            prompt: 'Preserve every gesture and table reflection in @Video1; replace the blank white bottle held by the actor with the branded bottle from @Image1, keeping label readable and shadows realistic.',
          },
          {
            category: 'Seamless Extend',
            title: 'Continue Action Past the 15s Mark',
            prompt: 'Continue @Video1 smoothly from the last frame: the protagonist opens the heavy wooden door and steps onto a snowy mountain balcony while the camera follows over-the-shoulder, consistent film grain and cold wind audio.',
          },
          {
            category: 'Camera Transfer',
            title: 'Copy Pro Camera Choreography onto New Subject',
            prompt: 'Replicate the exact low-angle whip-pan and zoom-in rhythm of @Video1, but replace the subject and location with the sports car from @Image1 racing through the neon tunnel in @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Video Editing & Extending Pitfalls & Fixes',
        subtitle: 'Avoid jump-cuts, color-grade drift, and unintended background warping.',
        items: [
          {
            problem: 'The whole scene re-generates instead of editing one object',
            cause: 'Prompt only describes the new object without locking @Video1 camera and layout.',
            fix: 'Always open with "Keep camera movement, lighting, and background of @Video1 unchanged; change ONLY..."',
          },
          {
            problem: 'Visible seam or brightness pop when extending a clip',
            cause: 'Abrupt lighting or time-of-day shift requested right at the splice frame.',
            fix: 'Maintain identical lighting & lens focal length across the handoff beat, and let the camera glide continuously rather than cutting.',
          },
          {
            problem: 'Motion transfer looks stiff on a different body type',
            cause: 'Source @Video1 has heavy motion blur or occluded limbs.',
            fix: 'Use a clean, sharp @Video1 reference with unobstructed silhouettes and 1–2 primary actions.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    'zh-cn': {
      badge: 'Seedance 2.5 视频编辑 & 无缝续写',
      highlights: ['局部精准替换（Edit）', '尾帧无缝续写至 30s', '保留原运镜与光影'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 AI 视频编辑器局部修改与无缝续写流程示意',
      builder: {
        placeholder: '输入你想对 @Video1 局部修改的元素，或描述尾帧续写的后续剧情...',
        helperText: '选择下方 Edit 替换或 Extend 续写模板，一键携带提示词打开 Seedance 2.5 视频工作台。',
        modes: [
          {
            label: '局部换装 / 换道具',
            tag: 'In-Place Edit',
            prompt: '完全保留 @Video1 的镜头运动、人物动作、五官与现场打光，仅将主角身上的外套替换为 @Image1 中的酒红色皮夹克，衣褶随动作自然起伏。',
          },
          {
            label: '无痕替换场景背景',
            tag: '背景替换',
            prompt: '保持 @Video1 人物表情、手势与口型节奏不变，仅将杂乱的室内背景无缝替换为 @Image1 的极简落地窗日光影棚，人物边缘轮廓光自然匹配。',
          },
          {
            label: '尾帧无缝续写 30 秒',
            tag: 'Video Extend',
            prompt: '从 @Video1 最后一帧无缝续写 10 秒：镜头保持原有速度继续缓慢拉远，展现夕阳下的海港全景与飞过的海鸥，色调胶片颗粒与海风环境音完全连贯。',
          },
          {
            label: '保留画面重配音乐音效',
            tag: '音轨替换',
            prompt: '保持 @Video1 全部画面与剪辑节奏不变，将背景音乐替换为 @Audio1 的轻快节奏，并为倒咖啡与杯子碰撞动作补齐清脆拟真音效。',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 视频编辑（Edit）与续写（Extend）能力对比',
        subtitle: '局部改一处不用整条推倒重抽，大幅降低商业短片返工与抽卡成本。',
        headers: ['核心能力', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: '局部精准修改（Edit）', pro25: '支持换装、换道具、换背景、改音效（基于 @Video1）', flash25: '支持快速局部预览修改', v20: '通常需整段重新生成' },
          { feature: '尾帧无缝续写（Extend）', pro25: '自然续写至最长 30 秒，无跳帧色差', flash25: '支持快速续写至 15 秒', v20: '仅基础抽帧拼接' },
          { feature: '运镜与动作复刻', pro25: '最多 10 段 @Video 参考视频', flash25: '最多 3 段 @Video 参考', v20: '最多 3 段参考视频' },
          { feature: '光影与色调连贯性', pro25: '自动匹配原片曝光、阴影与胶片质感', flash25: '标准连贯度', v20: '续写段常需后期调色' },
          { feature: '音画重配同步', pro25: '替换 BGM/SFX 不破坏原人物口型', flash25: '基础音效对齐', v20: '需外部剪辑软件处理' },
        ],
      },
      steps: {
        title: '3 步完成 AI 视频局部修改与无缝续写',
        subtitle: '用「先锁保留项、再改单一目标」的写法，稳稳保住原视频的好运镜。',
        items: [
          {
            title: '导入原视频作为 @Video1（可配 @Image1 替换素材）',
            desc: '将已满意的 AI 成片或实拍短片设为 @Video1；若要换衣服、换商品或换背景，再上传目标参考图作为 @Image1。',
          },
          {
            title: '按「保留什么 + 只改什么」写指令',
            desc: '先声明「完全保留 @Video1 的机位运镜、人物动作和光线」，再只提出 1 项精准改动，避免模型顺带重绘整条画面。',
          },
          {
            title: '按需续写到 30 秒并输出 1080p 终稿',
            desc: '局部修改达标后，可直接基于尾帧执行 Extend 续写，补完剧情收尾与配乐淡出，实现一镜到底交付。',
          },
        ],
      },
      prompts: {
        title: '4 组高频视频编辑与续写实战模板',
        subtitle: '覆盖电商换品、短剧换装、长镜头续写和爆款运镜复刻。',
        items: [
          {
            category: '局部换装',
            title: '保动作换衣服（不闪屏）',
            prompt: '完全保持 @Video1 中舞者的肢体动作、表情、棚拍灯光与手持运镜不变，仅将上身卫衣替换为 @Image1 的银色金属质感夹克，保持自然反光与布料褶皱。',
          },
          {
            category: '商业换品',
            title: '实拍/AI 视频无痕植入商品',
            prompt: '保持 @Video1 主角手势、桌面反光和画面节奏完全不变，将主角手中无标白瓶替换为 @Image1 品牌瓶身，确保正面文字清晰、手指遮挡关系真实自然。',
          },
          {
            category: '无缝续写',
            title: '突破 15 秒继续推进剧情',
            prompt: '从 @Video1 尾帧无缝继续拍摄：主角推开厚重木门走出雪山木屋阳台，镜头过肩跟拍并缓缓上摇展示雪山全景，保持原有冷色调胶片感与风雪环境音。',
          },
          {
            category: '运镜复刻',
            title: '一键复制爆款视频运镜节奏',
            prompt: '精准复刻 @Video1 的低机位甩镜与急速推近节奏，将画面主体替换为 @Image1 的跑车，行驶在 @Image2 的雨夜霓虹隧道中，伴随引擎轰鸣音效。',
          },
        ],
      },
      pitfalls: {
        title: '视频编辑与续写 3 大避坑指南',
        subtitle: '解决「一改全乱」、「续写跳色」与「动作僵硬」问题。',
        items: [
          {
            problem: '只想换件衣服，结果背景和运镜全变了',
            cause: '提示词只写了新衣服，没有显式锁死 @Video1 的运镜和构图。',
            fix: '开头务必写「完全保留 @Video1 的镜头运动、人物脸部与背景布局，仅替换……」，每次只改 1 个维度。',
          },
          {
            problem: '续写衔接处出现明显闪烁或亮度跳变',
            cause: '在尾帧交接瞬间强行切换昼夜光影或大幅更换景别。',
            fix: '续写前 2 秒保持与原尾帧一致的光线方向和镜头运动惯性，再平滑过渡到新构图。',
          },
          {
            problem: '运镜/动作复刻后人物肢体略显僵硬',
            cause: '参考的 @Video1 运动模糊严重，或人物被遮挡、画面切换太碎。',
            fix: '挑选主体轮廓清晰、无剧烈闪切、动作连贯的单镜头视频作为 @Video1 参考。',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    'zh-tw': {
      badge: 'Seedance 2.5 影片編輯 & 無縫續寫',
      highlights: ['局部精準替換（Edit）', '尾幀無縫續寫至 30s', '保留原運鏡與光影'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 AI 影片編輯器局部修改與無縫續寫流程示意',
      builder: {
        placeholder: '輸入想對 @Video1 局部修改的元素，或描述尾幀續寫劇情...',
        helperText: '點選下方 Edit 或 Extend 範本，一鍵帶入提示詞前往 Seedance 2.5 工作台。',
        modes: [
          { label: '局部換裝 / 換道具', tag: 'In-Place Edit', prompt: '完整保留 @Video1 運鏡、動作與打光，僅將主角外套替換為 @Image1 酒紅皮夾克，布料皺褶自然。' },
          { label: '無痕替換背景', tag: '場景替換', prompt: '保持 @Video1 人物口型與動作不變，僅將背景無縫替換為 @Image1 極簡日光影棚並匹配邊緣光。' },
          { label: '尾幀無縫續寫 30 秒', tag: 'Video Extend', prompt: '自 @Video1 最後一幀無縫續寫 10 秒：鏡頭緩慢拉遠展現夕陽海港，色調與海風聲完全連貫。' },
          { label: '保留畫面重配音效', tag: '音軌編輯', prompt: '維持 @Video1 全部畫面不變，背景音替換為 @Audio1 並補齊清脆環境音效。' },
        ],
      },
      specs: {
        title: 'Seedance 2.5 影片編輯與續寫規格對照',
        subtitle: '只改需要調整的局部細節，不再整段推倒重抽。',
        headers: ['核心能力', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: '局部修改（Edit）', pro25: '換裝、換物件、換背景與重配音效', flash25: '快速局部預覽修改', v20: '多半需整段重抽' },
          { feature: '無縫續寫（Extend）', pro25: '連貫續寫至最長 30 秒', flash25: '快速續寫至 15 秒', v20: '基礎抽幀銜接' },
          { feature: '運鏡動作復刻', pro25: '最多 10 段 @Video 參考', flash25: '最多 3 段 @Video', v20: '最多 3 段參考' },
          { feature: '光影色調連貫', pro25: '自動對齊原片色調與曝光', flash25: '標準連貫度', v20: '常需後期調色' },
        ],
      },
      steps: {
        title: '3 步驟完成 AI 影片局部修改與續寫',
        subtitle: '先鎖定保留元素，再提出單一精準改動。',
        items: [
          { title: '匯入原影片作為 @Video1', desc: '上傳既有生成片或實拍片段作為 @Video1，並附上替換素材 @Image1。' },
          { title: '明確區分「保留項」與「修改項」', desc: '先宣告維持運鏡與人物五官，再指明單一替換目標。' },
          { title: '無縫續寫至 30 秒輸出 1080p', desc: '局部確認無誤後即可從尾幀續寫收尾，直接交付成片。' },
        ],
      },
      prompts: {
        title: '4 組即拷即用影片編輯與續寫提示詞',
        subtitle: '涵蓋換裝、換品、長鏡頭續寫與爆款運鏡複製。',
        items: [
          { category: '局部換裝', title: '保留動作只換外套', prompt: '保持 @Video1 舞者動作、表情與鏡頭移動不變，僅將上衣換為 @Image1 銀色外套。' },
          { category: '商業換品', title: '無痕替換手持商品', prompt: '維持 @Video1 手勢與桌面反光，將白瓶替換為 @Image1 品牌瓶身並保持標籤清晰。' },
          { category: '無縫續寫', title: '尾幀平滑接續雪山鏡頭', prompt: '由 @Video1 最後一幀平滑續拍主角推門步上陽台，過肩跟拍並維持一致冷色調與風聲。' },
          { category: '運鏡復刻', title: '複製低角度甩鏡節奏', prompt: '精準復刻 @Video1 低機位推近運鏡，將主體換為 @Image1 跑車行駛於 @Image2 霓虹隧道。' },
        ],
      },
      pitfalls: {
        title: '影片編輯與續寫 3 大避坑解法',
        subtitle: '杜絕一改全跑、銜接閃爍與動作僵硬。',
        items: [
          { problem: '改一個道具卻導致整段畫面重畫', cause: '未明確鎖死 @Video1 原構圖與運鏡。', fix: '開頭寫明「完整保留 @Video1 運鏡、光影與背景，僅修改……」。' },
          { problem: '續寫接縫處亮度跳變', cause: '在交接瞬間強行切換日夜或大幅切鏡。', fix: '前 2 秒維持原光線方向與運鏡慣性再平滑轉場。' },
          { problem: '動作復刻顯得生硬', cause: '參考片段過於模糊或遮擋嚴重。', fix: '選用輪廓清晰、單一主體的 @Video1 作為運鏡參考。' },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
  },

  'ai-voice-lip-sync': {
    en: {
      badge: 'Seedance 2.5 Native Audio & Lip-Sync',
      highlights: ['10+ Language Lip-Sync', 'Up to 10 @Audio Voice Locks', 'Dialogue + Foley SFX in 1 Pass'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 native AI audio generation, multilingual lip-sync, and @Audio voice lock preview',
      builder: {
        placeholder: 'Write exact spoken dialogue in quotes, tone, language, and @Audio1 voice reference...',
        helperText: 'Try a dialogue, dubbing, or beat-sync preset below and open directly in Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Spoken Dialogue',
            tag: 'Native Lip-Sync',
            prompt: 'Medium close-up of presenter from @Image1 in warm podcast studio. Speaking clearly in English using the voice tone of @Audio1: "Seedance 2.5 generates synced dialogue and cinema visuals in one pass." Subtle hand gestures, accurate lip-sync, crisp studio mic acoustics.',
          },
          {
            label: 'Multi-Shot Voice Lock',
            tag: 'Character Series',
            prompt: 'Two-shot narrative featuring hero @Image1 (voice locked to @Audio1) and mentor @Image2 (voice locked to @Audio2) talking inside a rain-streaked diner. Clear turn-taking dialogue, quiet jazz ambience, rain tapping on glass.',
          },
          {
            label: 'Beat-Synced Music Video',
            tag: '@Audio Rhythm',
            prompt: 'Fast-cut neon streetwear performance featuring @Image1 timed strictly to the drum drops and vocal cadence of @Audio1, dynamic gimbal push-ins on every snare hit, 1080p vivid contrast.',
          },
          {
            label: 'ASMR & Foley SFX',
            tag: 'Spatial Audio',
            prompt: 'Macro culinary shot of sizzling garlic butter poured over seared steak in cast-iron skillet, ultra-crisp binaural sizzle, knife chop acoustics, rising steam in dramatic overhead light, no background music.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Native Audio & Lip-Sync Specifications',
        subtitle: 'Joint audio-visual synthesis eliminates robotic post-dubbing across single clips and multi-shot dramas.',
        headers: ['Audio Capability', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Audio Reference Inputs', pro25: 'Up to 10 @Audio clips (voice, BGM, SFX)', flash25: 'Up to 3 @Audio clips', v20: 'Up to 3 audio files' },
          { feature: 'Lip-Sync Languages', pro25: '10+ languages & regional accents (EN/ZH/JA/KO/ES/FR...)', flash25: 'Major global languages', v20: 'Standard EN/ZH sync' },
          { feature: 'Multi-Shot Voice Consistency', pro25: 'Locks speaker timbre across scene cuts via @Audio1', flash25: 'Single-clip consistency', v20: 'Prone to timbre drift on cuts' },
          { feature: 'Dual-Channel Stereo & Foley', pro25: 'Dialogue + spatial SFX + BGM in one pass', flash25: 'Joint audio-video pass', v20: 'Basic joint audio' },
          { feature: 'Max Continuous Dialogue', pro25: 'Up to 30s uninterrupted delivery', flash25: 'Up to 15s', v20: 'Up to 15s' },
        ],
      },
      steps: {
        title: 'Create Perfectly Lip-Synced AI Videos in 3 Steps',
        subtitle: 'Combine clean vocal anchors with concise quoted lines for studio-grade mouth sync.',
        items: [
          {
            title: 'Upload Clean Vocal Reference (@Audio1)',
            desc: 'Provide a 5–10 second noise-free voice clip without loud background music so Seedance 2.5 locks pitch, cadence, and gender timbre accurately.',
          },
          {
            title: 'Wrap Exact Lines in Quotes & Pace Word Count',
            desc: 'Aim for ~2.5 words per second in English (or ~4 Chinese characters/sec). Put spoken lines inside quotes and specify delivery mood ("calm, warm, confident").',
          },
          {
            title: 'Frame the Mouth Clearly & Render in 1080p',
            desc: 'Use medium close-up or eye-level framing with unobstructed lips, and separate ambient SFX from dialogue so vocals stay crystal clear.',
          },
        ],
      },
      prompts: {
        title: '4 Copy-Ready Voice & Lip-Sync Prompt Templates',
        subtitle: 'Built for talking avatars, AI short dramas, multilingual ads, and rhythmic music edits.',
        items: [
          {
            category: 'Brand Spokesperson',
            title: 'Clean English Product Explainer with Lip-Sync',
            prompt: 'Eye-level medium close-up of spokesperson @Image1 in bright modern studio. Using voice timbre @Audio1, speaking warmly in English: "Meet the fastest way to turn product stills into studio commercials." Gentle nod, natural eye contact, clean lapel mic audio.',
          },
          {
            category: 'AI Short Drama',
            title: 'Two-Character Emotional Exchange',
            prompt: 'Over-the-shoulder reverse-angle dialogue inside a dimly lit subway car. Woman @Image1 (voice @Audio1) whispers urgently: "We only have one stop left." Man @Image2 replies quietly: "Then don’t look back." Subtle train rumble SFX.',
          },
          {
            category: 'Multilingual Localization',
            title: 'Japanese / Spanish Accent-Accurate Delivery',
            prompt: 'Warm cafe interview shot of chef @Image1 speaking naturally in Japanese with polite energetic tone, accurate jaw and lip articulation, soft ceramic cup clinks and distant espresso steam in background.',
          },
          {
            category: 'Beat-Sync MV',
            title: 'Audio-Driven Cuts & Choreography',
            prompt: 'Performance of singer @Image1 under volumetric stage spotlights synced tightly to @Audio1 vocals and bassline, camera dolly punch-in on chorus drop, crisp concert hall reverb.',
          },
        ],
      },
      pitfalls: {
        title: 'AI Voice & Lip-Sync Pitfalls & Proven Fixes',
        subtitle: 'Fix out-of-sync mouths, shifting speaker voices, and muddy BGM bleed.',
        items: [
          {
            problem: 'Speaker rushes words or cuts off mid-sentence',
            cause: 'Too many words crammed into an 8s or 10s generation window.',
            fix: 'Keep dialogue to ~20–25 English words per 10 seconds, or extend clip duration to 15–20 seconds so pacing breathes naturally.',
          },
          {
            problem: 'Character voice changes timbre in Shot 2',
            cause: 'Relying on text descriptions ("deep male voice") without an @Audio anchor.',
            fix: 'Bind the exact same clean 5–8s vocal sample as @Audio1 across every shot of that character.',
          },
          {
            problem: 'Music drowns out dialogue or triggers false mouth movement',
            cause: 'Uploading a voice sample mixed with loud BGM.',
            fix: 'Upload dry vocal-only audio as @Audio1, and keep background ambience explicitly "low-volume soft room tone".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    'zh-cn': {
      badge: 'Seedance 2.5 原生音频 & 多语种口型同步',
      highlights: ['10+ 语种与方言精准对口型', '最多 10 段 @Audio 音色锁定', '人声 + 环境 SFX 音画直出'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 原生 AI 音频、多语种对口型与角色音色锁定示意',
      builder: {
        placeholder: '用引号写明台词内容、语种、情绪语气及 @Audio1 音色参考...',
        helperText: '选择下方口播、短剧对白、卡点 MV 或拟音模板，一键带入 Seedance 2.5 工作台试跑。',
        modes: [
          {
            label: '口播 / 播客对口型',
            tag: '精准对口型',
            prompt: '中近景拍摄 @Image1 主播坐在暖色播客录影棚中，使用 @Audio1 的声音音色，自然流畅地用中文说：「Seedance 2.5 可以一次同步生成电影画面与精准对口型人声。」配自然手势，嘴型清晰对齐，棚录级人声。',
          },
          {
            label: '漫剧双人音色锁定',
            tag: '跨镜锁音',
            prompt: '雨夜深夜食堂双人对话镜头：主角 @Image1（绑定 @Audio1 沉稳男声）轻声说：「今晚别走了。」对面 @Image2（绑定 @Audio2 温柔女声）低头回应：「我已经订好票了。」伴随细雨敲窗与轻柔爵士背景音。',
          },
          {
            label: '音频驱动卡点 MV',
            tag: '@Audio 卡点',
            prompt: '潮流街舞主角 @Image1 在霓虹街头随 @Audio1 鼓点与人声节奏精准卡点起舞，每个重鼓点配合云台急推切换景别，1080p 高对比电影感。',
          },
          {
            label: 'ASMR 物理拟音',
            tag: '空间音效',
            prompt: '微距特写滚烫蒜香黄油淋在铁板牛排上的瞬间，极致清晰的滋滋声与切肉清脆音效，上方戏剧侧光照亮升腾热气，纯真实环境音无背景音乐。',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 原生音频、对口型与音色一致性规格',
        subtitle: '端到端音画联合生成，告别传统「先出无声视频、再手动对口型配音」的割裂感。',
        headers: ['音频核心能力', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: '音频参考素材上限', pro25: '最多 10 段 @Audio（人声/配乐/SFX）', flash25: '最多 3 段 @Audio', v20: '最多 3 段音频' },
          { feature: '多语种与方言口型同步', pro25: '支持中/英/日/韩/西/法等 10+ 语种及方言', flash25: '支持主流语种对口型', v20: '基础中英对口型' },
          { feature: '跨镜头角色音色一致性', pro25: '通过 @Audio1 稳定锁音，切镜不串声', flash25: '单镜头音色稳定', v20: '切镜易出现变声' },
          { feature: '立体声与物理拟音（Foley）', pro25: '台词 + 空间音效 + 氛围配乐一次直出', flash25: '音画同步快速出片', v20: '基础同步音效' },
          { feature: '单次连续台词时长', pro25: '最长 30 秒完整连续表达', flash25: '最长 15 秒', v20: '最长 15 秒' },
        ],
      },
      steps: {
        title: '3 步做出音画同步、切镜不变声的 AI 视频',
        subtitle: '干净的干声参考 + 合理台词字数 + 清晰正面嘴型机位，是对口型成功的黄金公式。',
        items: [
          {
            title: '准备 5–10 秒纯人声干声作为 @Audio1',
            desc: '尽量上传无强烈伴奏和背景杂音的清晰干声片段，方便 2.5 精准抽取音高、语速和咬字特征，多镜头持续复用同一段 @Audio1。',
          },
          {
            title: '用引号写台词并严控每秒字数',
            desc: '中文建议按每秒 3.5–4.5 字控制（10 秒镜头约 35–42 字），英文每秒约 2.5 词，并写明情绪语气（如「冷静克制、低声呢喃」）。',
          },
          {
            title: '采用中近景清晰构图并隔离背景噪音',
            desc: '确保人物面部光线均匀、唇部无遮挡，并在提示词末尾注明「环境音轻柔克制、突出清晰人声」，在 2.5 Pro 1080p 输出成片。',
          },
        ],
      },
      prompts: {
        title: '4 组高频音频与对口型实战提示词',
        subtitle: '直接套用于数字人口播、AI 短剧双人对话、出海多语种带货与卡点 MV。',
        items: [
          {
            category: '口播带货',
            title: '棚录级清晰中英文口播对口型',
            prompt: '平视中近景拍摄 @Image1 品牌主理人，在明亮极简工作室中以 @Audio1 温暖沉稳女声清晰说道：「不用绿幕和影棚，上传产品图就能直接生成电影级带货短片。」唇部咬字精准，轻柔手势，清晰领夹麦人声。',
          },
          {
            category: 'AI 短剧',
            title: '跨镜头双人情感对白不串音',
            prompt: '昏暗地铁车厢过肩反打对话。女主 @Image1（绑定 @Audio1 音色）压低声音急切说：「下一站就是最后机会了。」男主 @Image2（绑定 @Audio2 低沉音色）冷静回答：「别回头，跟着我。」伴随轻微地铁行驶低频轰鸣。',
          },
          {
            category: '出海多语种',
            title: '日语/西班牙语自然口音与下颌联动',
            prompt: '暖光咖啡馆访谈镜头，主厨 @Image1 用自然亲切的日语介绍手冲风味，唇齿开合与下颌动作精准同步，背景仅保留轻微陶瓷杯轻碰与远处蒸汽声。',
          },
          {
            category: '卡点 MV',
            title: '音乐鼓点驱动镜头推拉与舞步',
            prompt: '歌手 @Image1 在体积光舞台追光下演唱并精准对准 @Audio1 人声与贝斯鼓点，副歌爆发瞬间镜头急速推近，附带真实演出现场混响。',
          },
        ],
      },
      pitfalls: {
        title: 'AI 配音与对口型 3 大常见翻车及修复方案',
        subtitle: '一次根治语速爆表、切镜变声和嘴型乱动。',
        items: [
          {
            problem: '人物语速过快、吞字，或话没说完视频就截断',
            cause: '在 8–10 秒镜头里塞入了超过 60 字的长台词。',
            fix: '严格控制 10 秒内中文不超过 40 字；台词较长时直接拉长生成时长至 15–25 秒。',
          },
          {
            problem: '第二镜切机位后，同一角色声音突然变了',
            cause: '只用文字写「温柔女声」，未跨镜头复用同一音频参考。',
            fix: '为每个主要角色固定一段 5–8 秒纯干声样本，在所有分镜中统一绑定为 @Audio1 / @Audio2。',
          },
          {
            problem: '背景音乐太大盖过人声，或无台词时人物乱张嘴',
            cause: '参考音频混入了强 BGM，或画面里出现多余路人说话声。',
            fix: '使用纯人声干声作为 @Audio1；无人声镜头显式写明「人物闭口微笑、纯环境音效无对白」。',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    'zh-tw': {
      badge: 'Seedance 2.5 原生音訊 & 多語種對口型',
      highlights: ['10+ 語種精準對口型', '最多 10 段 @Audio 鎖音色', '人聲 + 環境 SFX 一次直出'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 原生 AI 音訊、多語種對口型與角色鎖音示意',
      builder: {
        placeholder: '用引號寫明台詞、語種、語氣與 @Audio1 音色參考...',
        helperText: '選擇下方範本即可帶入提示詞直達 Seedance 2.5 工作台實測音畫同步。',
        modes: [
          { label: '口播對口型', tag: '精準口型', prompt: '中近景拍攝 @Image1 主播於暖色錄音室，採用 @Audio1 音色自然說出：「Seedance 2.5 一次同步生成高畫質影片與精準對口型人聲。」' },
          { label: '短劇雙人鎖音', tag: '跨鏡鎖音', prompt: '雨夜食堂雙人對話：@Image1（鎖定 @Audio1）與 @Image2（鎖定 @Audio2）自然輪流對白，搭配細雨敲窗音效。' },
          { label: '音樂卡點 MV', tag: '@Audio 卡點', prompt: '主角 @Image1 隨 @Audio1 鼓點與人聲精準卡點舞動，重拍處鏡頭急推切換景別。' },
          { label: 'ASMR 物理擬音', tag: '空間音效', prompt: '微距特寫熱油淋在鐵板牛排，清脆滋滋聲與升騰蒸氣，純現場收音無配樂。' },
        ],
      },
      specs: {
        title: 'Seedance 2.5 原生音訊與對口型規格對照',
        subtitle: '端到端音畫聯合生成，擺脫生硬的後期配音感。',
        headers: ['音訊能力', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: '音訊參考上限', pro25: '最多 10 段 @Audio', flash25: '最多 3 段 @Audio', v20: '最多 3 段音訊' },
          { feature: '對口型支援語種', pro25: '10+ 語種與方言口音', flash25: '主流語種同步', v20: '基礎中英同步' },
          { feature: '跨鏡頭音色一致', pro25: '@Audio1 跨場次穩鎖音色', flash25: '單鏡頭穩定', v20: '切鏡易變聲' },
          { feature: '連續台詞時長', pro25: '最長 30 秒完整對話', flash25: '最長 15 秒', v20: '最長 15 秒' },
        ],
      },
      steps: {
        title: '3 步驟製作精準對口型 AI 影片',
        subtitle: '純人聲乾聲參考 + 合理語速 + 正面無遮擋構圖。',
        items: [
          { title: '上傳 5–10 秒純乾聲 @Audio1', desc: '避開強伴奏雜音，讓模型完整擷取角色音色並跨鏡頭重複引用。' },
          { title: '用引號包覆台詞並控制字數', desc: '10 秒鏡頭建議控制於 35–42 字內，同步標註情緒與語氣。' },
          { title: '使用中近景並於 2.5 Pro 輸出', desc: '保持唇部光線清晰並壓低背景環境音量，確保人聲乾淨通透。' },
        ],
      },
      prompts: {
        title: '4 組即拷即用配音與對口型提示詞',
        subtitle: '適用品牌口播、短劇對白、多語種出海與卡點剪輯。',
        items: [
          { category: '品牌口播', title: '棚錄質感自然口播', prompt: '平視中近景 @Image1 主理人以 @Audio1 溫潤聲線清晰講述產品亮點，咬字精準，乾淨領夾麥收音。' },
          { category: 'AI 短劇', title: '地鐵車廂雙人低聲對白', prompt: '昏暗地鐵過肩反打，@Image1（@Audio1）與 @Image2（@Audio2）輪流對話，背景微弱列車低頻聲。' },
          { category: '多語種出海', title: '日語自然訪談對口型', prompt: '咖啡館暖光訪談，主廚 @Image1 以親切日語介紹風味，唇齒動作與語氣自然同步。' },
          { category: '卡點 MV', title: '重鼓點推拉舞台表演', prompt: '歌手 @Image1 緊貼 @Audio1 人聲與鼓點演出，副歌急速推鏡並帶現場混響。' },
        ],
      },
      pitfalls: {
        title: '配音與對口型 3 大避坑解法',
        subtitle: '解決語速爆表、切鏡變聲與雜音干擾。',
        items: [
          { problem: '語速過快或尾句被截斷', cause: '單段台詞字數超出鏡頭時長。', fix: '10 秒內控制於 40 字以內，長對白請拉長至 15–25 秒。' },
          { problem: '下一鏡頭角色聲音改變', cause: '未固定引用同一個音訊參考。', fix: '跨場次統一綁定同一段純乾聲 @Audio1。' },
          { problem: '伴奏過大蓋過人聲', cause: '上傳含有大聲 BGM 的混音樣本。', fix: '僅上傳純人聲乾聲，並在提示詞要求環境音輕柔克制。' },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
  },

  'free-online': {
    en: {
      badge: 'Seedance 2.5 Free Online Web Studio',
      highlights: ['Zero Download / No GPU Needed', 'Starter Free Credits Online', 'Save 70% via Flash → Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 free online web studio access and model credit saving guide',
      builder: {
        placeholder: 'Enter your first test idea and launch Seedance 2.5 free in your browser...',
        helperText: 'Test any quick starter prompt below directly in the official web studio — no EXE download or local GPU required.',
        modes: [
          {
            label: 'Fast Draft (2.5 Flash)',
            tag: 'Low Credit Test',
            prompt: 'Golden hour aerial drone shot gliding over a misty coastal lighthouse, crashing waves, cinematic 16:9 color grade, gentle ocean wind sound.',
          },
          {
            label: 'Photo Test (I2V)',
            tag: 'Animate 1 Photo',
            prompt: 'Gently animate @Image1 with subtle natural wind motion, soft sunlight flicker, slow 5-second camera push-in, crisp 1080p texture.',
          },
          {
            label: 'Social Vertical (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'Vertical 9:16 macro coffee pour into iced glass on sunlit café counter, swirling milk clouds in slow motion, crisp ice clink ASMR audio.',
          },
          {
            label: 'Flagship Quality (Pro)',
            tag: 'Commercial 1080p',
            prompt: 'Cinematic 35mm tracking shot of a cybernetic violinist playing in a rain-drenched glass conservatory at night, volumetric blue-gold reflections, live violin solo audio.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Free Online Access & Model Tier Matrix',
        subtitle: 'Pick the right model tier for every stage of production to stretch free starter credits up to 3× further.',
        headers: ['Model Tier', 'Best Use Case', 'Relative Cost & Speed', 'Max Duration & Assets'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Rapid concept drafts & batch social ideation', flash25: 'Lowest credit burn • Fastest queue', v20: '4–10s • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Prompt iteration, camera & timing tests', flash25: '~40–60% cheaper than Pro • Very fast', v20: '4–15s • up to 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Final 1080p/2K delivery, 30s shots & complex R2V', flash25: 'Flagship quality • Highest fidelity', v20: '4–30s • 50 assets total' },
          { feature: 'Seedance 2.0 (Legacy)', pro25: 'Baseline 4–15s classic workflows', flash25: 'Standard cost', v20: '4–15s • 12 assets' },
        ],
      },
      steps: {
        title: 'Start Using Seedance 2.5 Online Free in 3 Steps',
        subtitle: 'Run full cloud GPU video generation directly in Chrome, Safari, or mobile browsers.',
        items: [
          {
            title: 'Open the Official Web Studio (No Download)',
            desc: 'Click any Seedance 2.5 button on this page to open the cloud web workspace directly. Avoid unofficial third-party EXE installers claiming to be desktop cracks.',
          },
          {
            title: 'Claim Starter Credits & Test in 2.5 Flash First',
            desc: 'Run your first 2–3 prompt variations in fast 2.5 Flash (or 2.5 Lite) at 5–8 seconds so you verify framing and physics with minimal credit spend.',
          },
          {
            title: 'Upgrade Winning Shots to 2.5 Pro 1080p',
            desc: 'Once your prompt and @Image anchors hit the exact shot you want, render the final master in Seedance 2.5 Pro for full 1080p sharpness and synced audio.',
          },
        ],
      },
      prompts: {
        title: '4 High-Success Starter Prompts for Your Free Credits',
        subtitle: 'Clean, reliable first-try prompts designed to produce great results without wasted rerolls.',
        items: [
          {
            category: 'First Test (Low Risk)',
            title: 'Scenic Drone Glide with Ambient Audio',
            prompt: 'Smooth aerial drone flight over autumn Kyoto temple rooftops at sunrise, drifting low mist, warm golden sunlight, subtle morning temple bell and breeze ambience, 1080p.',
          },
          {
            category: 'Product Demo',
            title: 'Minimalist Studio Bottle Reveal',
            prompt: 'Slow 30-degree arc camera around @Image1 frosted glass serum bottle on wet marble plinth, gentle caustics light reflection, crisp label legibility, calm minimalist soundscape.',
          },
          {
            category: 'Vertical Short',
            title: '9:16 Food & Beverage Slow-Motion Hook',
            prompt: 'Vertical 9:16 close-up of warm honey drizzling over stacked golden pancakes in bright morning sunlight, subtle steam rising, slow push-in, crisp kitchen foley.',
          },
          {
            category: 'Storytelling',
            title: 'Single-Take Character Entrance',
            prompt: 'Tracking medium shot following traveler @Image1 stepping off a vintage green train onto a foggy highland platform, suitcase wheels rolling on stone, distant train whistle audio.',
          },
        ],
      },
      pitfalls: {
        title: '3 Ways New Users Burn Free Credits (And How to Avoid Them)',
        subtitle: 'Stretch every trial credit into publishable 1080p clips.',
        items: [
          {
            problem: 'Generating 30-second Pro clips on the very first unverified prompt',
            cause: 'Long high-res renders cost multiples more if the base framing or camera direction is wrong.',
            fix: 'Always validate camera + composition with a 5–8s 2.5 Flash test before scaling to a 20–30s 2.5 Pro final.',
          },
          {
            problem: 'Downloading fake "Seedance 2.5 Free Cracked EXE / APK" files',
            cause: 'Malicious clone sites exploit "free download" searches.',
            fix: 'Seedance 2.5 runs 100% in the cloud via your browser — never install untrusted desktop executables.',
          },
          {
            problem: 'Re-rolling the whole video when only one prop or soundtrack is off',
            cause: 'Forgetting Seedance 2.5 supports native local Edit.',
            fix: 'Use Seedance 2.5 Video Edit on your @Video1 draft to swap only the broken detail at a fraction of the cost.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    'zh-cn': {
      badge: 'Seedance 2.5 免费在线网页版入口',
      highlights: ['免下载安装 / 无需本地显卡', '打开浏览器即享入门额度', 'Flash→Pro 省 70% 积分攻略'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 免费在线网页工作台入口与模型省钱选型攻略',
      builder: {
        placeholder: '输入你的第一条测试创意，点击直接打开 Seedance 2.5 在线工作台...',
        helperText: '选一条下方高成功率入门模板即可免折腾首抽，浏览器云端算力直跑，无需下载任何安装包。',
        modes: [
          {
            label: '极速低耗试跑（Flash）',
            tag: '省积分首测',
            prompt: '日落黄金时刻航拍镜头平滑掠过云雾缭绕的海边灯塔，海浪轻拍礁石，电影级 16:9 调色，伴随真实海风与浪涛声。',
          },
          {
            label: '单图复活体验（I2V）',
            tag: '照片动起来',
            prompt: '自然动画化 @Image1，微风轻拂衣角与发丝，柔和日光斑驳流动，镜头 5 秒缓慢推近，清晰 1080p 质感。',
          },
          {
            label: '竖屏爆款短视频（9:16）',
            tag: '抖音/小红书',
            prompt: '9:16 竖屏微距特写冰美式倒入透明玻璃杯，牛奶在阳光下缓慢晕染成云朵漩涡，慢动作镜头搭配清脆冰块碰撞 ASMR 音效。',
          },
          {
            label: '旗舰商业成片（Pro）',
            tag: '1080p 电影级',
            prompt: '35mm 电影跟拍镜头，雨夜透明玻璃温室中一位小提琴手专注演奏，蓝金体积光倒映在湿润玻璃上，同步生成悠扬小提琴独奏与雨声。',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 免费在线体验与各模型档位省钱对照',
        subtitle: '按制作阶段合理搭配 Lite / Flash / Pro，同等积分可多产出 2–3 倍可用成片。',
        headers: ['模型版本', '最适合的使用阶段', '积分消耗与生成速度', '时长与素材上限'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: '早期灵感探索、短视频批量测创意', flash25: '最低积分消耗 • 排队最快', v20: '4–10 秒 • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: '提示词调优、构图与运镜试错', flash25: '比 Pro 省约 40–60% • 极速出片', v20: '4–15 秒 • 最多 10 图' },
          { feature: 'Seedance 2.5 / Pro', pro25: '终稿 1080p/2K 交付、30 秒长镜头与多图锁脸', flash25: '旗舰画质与最强物理一致性', v20: '4–30 秒 • 50 全模态素材' },
          { feature: 'Seedance 2.0 经典版', pro25: '常规 4–15 秒基础镜头任务', flash25: '标准消耗', v20: '4–15 秒 • 12 素材' },
        ],
      },
      steps: {
        title: '3 步零门槛免费在线体验 Seedance 2.5',
        subtitle: '电脑 Chrome/Safari 或手机浏览器直接云端运行，彻底告别复杂环境配置。',
        items: [
          {
            title: '直接打开网页工作台（警惕假冒破解安装包）',
            desc: '点击本页任意入口按钮即可直达官方在线工作台。Seedance 2.5 全程在云端 GPU 运行，切勿轻信网上所谓「免费破解 EXE / APK 本地版」。',
          },
          {
            title: '用 2.5 Flash / Lite 低成本验证首轮提示词',
            desc: '刚拿到免费入门额度时，先跑 2–3 条 5–8 秒的 Flash 短草稿，确认构图、运镜和人物脸型无误，大幅降低试错成本。',
          },
          {
            title: '挑中最佳方案切 2.5 Pro 直出 1080p 成片',
            desc: '提示词与 @Image 素材定型后，再切至 Seedance 2.5 Pro 渲染原生 1080p 清晰度与同步音频，把每一份额度都花在成片刀刃上。',
          },
        ],
      },
      prompts: {
        title: '4 条「一次出好片」的免费额度入门提示词',
        subtitle: '结构清晰、物理稳定，适合新手第一次体验 Seedance 2.5 能力上限。',
        items: [
          {
            category: '低翻车首测',
            title: '晨雾古寺航拍（带自然环境音）',
            prompt: '平稳航拍镜头缓缓掠过清晨薄雾中的红叶古寺屋檐，金色朝阳洒在瓦片上，附带远处悠扬钟声与微风轻拂树叶声，1080p 电影质感。',
          },
          {
            category: '电商试水',
            title: '极简大理石护肤品展示',
            prompt: '严格保持 @Image1 磨砂玻璃精华瓶身与正面文字清晰，置于微湿大理石台面，镜头 30 度缓慢环绕，柔和焦散水波光影，极简舒缓氛围音。',
          },
          {
            category: '竖屏爆款',
            title: '9:16 美食蜂蜜淋面慢动作',
            prompt: '9:16 竖屏特写金黄蜂蜜缓缓淋在松软厚松饼上，晨光逆光照亮微弱热气，镜头缓慢推进，搭配细腻真实厨房拟音。',
          },
          {
            category: '叙事镜头',
            title: '一镜到底人物走出雾中站台',
            prompt: '中景跟拍旅人 @Image1 提着复古皮箱走下绿色老式火车，步入薄雾弥漫的山区站台，轮子滚过石板声与远处火车鸣笛声自然同步。',
          },
        ],
      },
      pitfalls: {
        title: '新手最容易白白浪费免费额度的 3 个坑',
        subtitle: '先看避坑清单再点生成，省下至少 60% 试错积分。',
        items: [
          {
            problem: '第一条未验证的提示词就直接拉满 30 秒 2.5 Pro',
            cause: '长时长旗舰渲染单次消耗高，若提示词构图有歧义等于直接打水漂。',
            fix: '养成「5–8 秒 Flash 测构图 → 定稿切 Pro 出长片」的两步习惯，整体可省 60–70% 额度。',
          },
          {
            problem: '误点第三方「Seedance 2.5 永久免费破解版下载」',
            cause: '恶意下载站借免费关键词捆绑木马或广告软件。',
            fix: 'Seedance 2.5 属于云端大模型，直接通过网页端登录使用最安全稳定，无需本地安装。',
          },
          {
            problem: '画面已经 90% 满意，只因一个小道具不满意就整条重抽',
            cause: '忽略了 2.5 原生支持视频局部编辑（Edit）。',
            fix: '把满意草稿作为 @Video1，直接用局部 Edit 指令替换那一个道具或音轨，稳定又省额度。',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    'zh-tw': {
      badge: 'Seedance 2.5 免費線上網頁版入口',
      highlights: ['免下載安裝 / 免本地顯卡', '瀏覽器開啟即享入門額度', 'Flash→Pro 省 70% 額度攻略'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 免費線上網頁工作台入口與省額度選型攻略',
      builder: {
        placeholder: '輸入第一條測試創意，點擊直接進入 Seedance 2.5 線上工作台...',
        helperText: '點選下方高成功率入門範本，免下載安裝即可於瀏覽器雲端實測。',
        modes: [
          { label: '極速低耗試跑（Flash）', tag: '省額度首測', prompt: '黃金日落時刻航拍平滑掠過雲霧海邊燈塔，海浪拍打礁石，16:9 電影色調配真實海風聲。' },
          { label: '單圖動畫體驗（I2V）', tag: '照片動起來', prompt: '自然動畫化 @Image1，微風輕拂髮絲，柔和光影流動，5 秒緩推 1080p 清晰質感。' },
          { label: '直式爆款短片（9:16）', tag: 'Reels/Shorts', prompt: '9:16 直式微距冰美式倒入玻璃杯，牛奶緩慢暈染漩渦，搭配清脆冰塊 ASMR 音效。' },
          { label: '旗艦商業成片（Pro）', tag: '1080p 電影級', prompt: '35mm 跟拍雨夜玻璃溫室小提琴手演出，藍金光影倒映，同步生成小提琴獨奏與雨聲。' },
        ],
      },
      specs: {
        title: 'Seedance 2.5 免費線上體驗與模型選型對照',
        subtitle: '靈活搭配 Lite / Flash / Pro，將入門額度發揮到極致。',
        headers: ['模型版本', '最佳使用階段', '消耗與速度', '時長與素材上限'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: '靈感發想與批量測試', flash25: '最低消耗 • 最快排隊', v20: '4–10 秒 • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: '提示詞調優與運鏡驗證', flash25: '比 Pro 省 40–60%', v20: '4–15 秒 • 最多 10 圖' },
          { feature: 'Seedance 2.5 / Pro', pro25: '1080p/2K 商業終稿與 30 秒長鏡頭', flash25: '旗艦畫質與最強穩定度', v20: '4–30 秒 • 50 素材' },
          { feature: 'Seedance 2.0', pro25: '基礎 4–15 秒標準任務', flash25: '標準消耗', v20: '4–15 秒 • 12 素材' },
        ],
      },
      steps: {
        title: '3 步驟免費線上啟動 Seedance 2.5',
        subtitle: '電腦或手機瀏覽器直連雲端 GPU，無需任何本機安裝。',
        items: [
          { title: '開啟網頁工作台（切勿下載來路不明安裝包）', desc: 'Seedance 2.5 全程雲端運算，直接透過網頁安全存取。' },
          { title: '先以 2.5 Flash 跑 5–8 秒草稿驗證構圖', desc: '用最低額度確認運鏡與人物五官，避免直接抽長片浪費點數。' },
          { title: '定案後切 2.5 Pro 輸出 1080p 終稿', desc: '確定提示詞與 @Image 參考完美後，再以 Pro 渲染最終成片。' },
        ],
      },
      prompts: {
        title: '4 組高成功率免費試用入門提示詞',
        subtitle: '結構清晰、穩定出片，適合首次體驗 2.5。',
        items: [
          { category: '首測推薦', title: '晨霧古寺航拍', prompt: '平穩航拍掠過清晨薄霧紅葉古寺屋檐，金色朝陽與遠方微弱鐘聲，1080p。' },
          { category: '電商試水', title: '極簡大理石商品特寫', prompt: '鎖定 @Image1 精華瓶身與字樣，30 度緩慢環繞，柔和焦散光影。' },
          { category: '直式短片', title: '9:16 蜂蜜鬆餅慢動作', prompt: '9:16 特寫蜂蜜緩慢淋在鬆餅上，晨光逆光熱氣與真實廚房擬音。' },
          { category: '敘事鏡頭', title: '霧中月台跟拍一鏡到底', prompt: '跟拍旅人 @Image1 提箱走下復古列車，石板滾輪聲與遠方鳴笛同步。' },
        ],
      },
      pitfalls: {
        title: '新手最常浪費免費額度的 3 個陷阱',
        subtitle: '避開這些誤區，額度多用兩倍以上。',
        items: [
          { problem: '首抽直接拉滿 30 秒 Pro 渲染', cause: '尚未驗證構圖就投入高消耗長片。', fix: '一律先跑 5–8 秒 Flash 確認構圖再升 Pro。' },
          { problem: '下載不明破解版 EXE / APK', cause: '假冒免費下載站暗藏風險。', fix: '全程使用瀏覽器網頁版最安全。' },
          { problem: '局部小瑕疵就整段重抽', cause: '忽略 2.5 原生局部 Edit 能力。', fix: '導入 @Video1 只改局部道具或配樂即可。' },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
  },
};

export function getWave1ToolContent(slug: Wave1ToolSlug, lang: string): Wave1ToolContent {
  const meta = getLocalizedToolMeta(slug, lang);
  const ui = getToolUiLabels(lang);
  let body: ToolBodyPack;

  if (lang === 'zh-cn' || lang === 'zh-tw' || lang === 'en') {
    body = TOOL_BODY_PACKS[slug][lang];
  } else if (lang in WAVE1_TOOLS_CORE_EUR[slug]) {
    body = WAVE1_TOOLS_CORE_EUR[slug][lang as keyof (typeof WAVE1_TOOLS_CORE_EUR)[Wave1ToolSlug]];
  } else if (lang in WAVE1_TOOLS_CORE_ASIA_RU[slug]) {
    body = WAVE1_TOOLS_CORE_ASIA_RU[slug][lang as keyof (typeof WAVE1_TOOLS_CORE_ASIA_RU)[Wave1ToolSlug]];
  } else if (lang in WAVE1_TOOLS_LONGTAIL_RTL_INDIC[slug]) {
    body = WAVE1_TOOLS_LONGTAIL_RTL_INDIC[slug][lang as keyof (typeof WAVE1_TOOLS_LONGTAIL_RTL_INDIC)[Wave1ToolSlug]];
  } else if (lang in WAVE1_TOOLS_LONGTAIL_EU[slug]) {
    body = WAVE1_TOOLS_LONGTAIL_EU[slug][lang as keyof (typeof WAVE1_TOOLS_LONGTAIL_EU)[Wave1ToolSlug]];
  } else {
    body = TOOL_BODY_PACKS[slug].en;
  }

  return {
    slug,
    meta,
    ui,
    body,
  };
}
