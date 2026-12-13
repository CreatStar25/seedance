import type { Seedance25CoreBody } from './seedance25HomeCoreLocales';

export const SEEDANCE25_HOME_LONGTAIL_RTL_INDIC: Record<
  'ar' | 'fa' | 'hi' | 'id' | 'ms',
  Seedance25CoreBody
> = {
  ar: {
    presets: [
      {
        label: 'إعلان تجاري 30 ثانية',
        prompt:
          'إعلان قهوة فاخرة مدته 30 ثانية، بدقة 1080p ومعدل 24fps. زجاجة الاستوديو من @Image1 موضوعة على حجر البازلت الداكن. من 0-10 ث: تقريب ماكرو بطيء أثناء سكب كريمة الإسبريسو؛ من 10-20 ث: لقطة مدارية مع إضاءة حافة دافئة؛ من 20-30 ث: تراجع ناعم إلى لقطة المنتج الرئيسية مع صوت سكب محيطي واضح.',
      },
      {
        label: 'دراما قصيرة عمودية',
        prompt:
          'مشهد درامي عمودي بنسبة 9:16، لقطة واحدة مدتها 20 ثانية. تلتفت البطلة من @Image1 في زقاق نيون ممطر نحو المحقق من @Image2؛ مزامنة شفاه طبيعية للحوار، تقريب خفيف بالكاميرا المحمولة باليد، ثبات ملامح الوجه وملمس المعطف المبلل.',
      },
      {
        label: 'R2V عبر @Image1 + @Video1',
        prompt:
          'استخدم مظهر الشخصية من @Image1 وتصميم حركة الكاميرا من @Video1. حافظ على الملابس واستمرارية الإضاءة والفيزياء الطبيعية طوال لقطة التتبع التي تستغرق 24 ثانية، مع تزامن خطوات الأقدام وأجواء المدينة.',
      },
      {
        label: 'تعديل Edit موضعي وExtend',
        prompt:
          'Edit @Video1: استبدل السترة الحمراء بسترة رسمية رمادية داكنة مطفأة مع إبقاء وضعية الممثل وحشد الخلفية وحركة الكاميرا الأفقية دون تغيير؛ ثم طبّق Extend لمدة 10 ثوانٍ بينما يدخل الممثل إلى ردهة زجاجية مشمسة.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'الرائد · 30 ث · 50 مرجعًا',
        tagline:
          'الفئة الرائدة بأقصى دقة للسرد السينمائي، وثبات معقّد لعدة شخصيات، وتحرير موضعي فائق الدقة.',
        specs: [
          'توليد مستمر في لقطة واحدة من 4 إلى 30 ثانية',
          'حتى 50 مرجعًا متعدد الوسائط (30 صورة + 10 فيديو + 10 صوت)',
          'مسارات عمل أصلية بدقة 1080p / 24fps وإتقان بجودة 4K',
          'ميزة Edit موضعي، وتمديد زمني Extend، وR2V ثلاثي الأبعاد أو بشاشة خضراء',
        ],
        bestFor: 'الإعلانات التجارية، الدراما القصيرة، التصور المسبق السينمائي، والتسليم النهائي للعملاء',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (سريع)',
        badge: 'أسرع بمرتين · زمن استجابة منخفض',
        tagline:
          'فئة 2.5 محسّنة للسرعة توفر إنجازًا أسرع بنحو مرتين وتكلفة أقل للثانية، مع الحفاظ على مزامنة الصوت والفيديو لمدة 30 ثانية.',
        specs: [
          'مقاطع مستمرة من 4 إلى 30 ثانية مع صوت أصلي متزامن',
          'حتى 20 مرجعًا متعدد الوسائط (10 صور + 5 فيديو + 5 صوت)',
          'معاينة سريعة ولوحات قصصية بدقة 480p / 720p',
          'مصمّم للتكرار عالي الوتيرة واختبار الأوامر بسرعة',
        ],
        bestFor: 'لوحات القصص السريعة، اختبارات A/B للأوامر، ومسودات شبكات التواصل بكثافة عالية',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (مصغّر)',
        badge: 'اقتصادي · إنتاجية عالية',
        tagline:
          'نسخة خفيفة واقتصادية مضبوطة للمقاطع القصيرة منخفضة التكلفة، والتحقق السريع من الأفكار، ومسارات الدفعات المؤتمتة.',
        specs: [
          'تكلفة رموز منخفضة لكل ثانية بدقة 480p / 720p',
          'مدخلات مبسّطة لتحويل النص إلى فيديو والصورة إلى فيديو',
          'انتظار سريع لإنجاز دفعات المحتوى اليومية',
          'خطوة مسودة مثالية قبل ترقية اللقطات الرئيسية إلى 2.5 Pro',
        ],
        bestFor: 'المقاطع اليومية للشبكات الاجتماعية، توليد الأفكار السريع، ودفعات الإنتاج محدودة الميزانية',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (كلاسيكي)',
        badge: 'مستقر · 15 ث · 12 مرجعًا',
        tagline:
          'نموذج الجيل السابق الموثوق والمستخدم على نطاق واسع في مسارات Jimeng وDreamina للقطات السينمائية الموجزة من 4 إلى 15 ثانية.',
        specs: [
          'توليد من 4 إلى 15 ثانية مع فيزياء كاميرا سلسة',
          'حتى 12 أصلًا مرجعيًا بصيغة @Image / @Video',
          'إخراج بدقة 720p / 1080p مع مزامنة صوتية أصلية',
          'سلوك أوامر متوقّع لقوالب Seedance 2.0 السابقة',
        ],
        bestFor: 'مقاطع UGC القصيرة، قوالب أوامر 2.0 الحالية، والمشاهد المفردة السريعة',
      },
    ],
    rows: [
      {
        dimension: 'مدة اللقطة الواحدة',
        v25Flagship: '4–30 ثانية في تمريرة مستمرة واحدة + تمديد Extend',
        v25Fast: '4–30 ثانية (Flash) / مسودات قصيرة سريعة (Lite)',
        v20Classic: '4–15 ثانية لكل عملية توليد',
      },
      {
        dimension: 'المراجع متعددة الوسائط',
        v25Flagship: 'حتى 50 أصلًا (0–30 صورة ≤30MB، 0–10 فيديو ≤200MB، 0–10 صوت ≤15MB)',
        v25Fast: 'حتى 20 أصلًا (Flash: 10 صور + 5 فيديو + 5 صوت) / مبسّط (Lite)',
        v20Classic: 'حتى 12 مرجعًا متعدد الوسائط',
      },
      {
        dimension: 'الدقة والإخراج',
        v25Flagship: '1080p أصلية (24fps)، دعم إتقان 4K، صيغ MP4/MOV',
        v25Fast: 'إخراج معاينة سريعة بدقة 480p / 720p',
        v20Classic: 'إخراج قياسي بدقة 720p / 1080p',
      },
      {
        dimension: 'تحكم Edit وExtend',
        v25Flagship: 'Edit موضعي لمنطقة محددة (تبديل عنصر/ملابس/صوت) + Extend سلس',
        v25Fast: 'إعادة توليد سريعة للمسودات وتمديد أساسي',
        v20Classic: 'إعادة توليد المقطع بالكامل؛ تعديل موضعي محدود',
      },
      {
        dimension: 'الصوت الأصلي ومزامنة الشفاه',
        v25Flagship: 'مزامنة شفاه لأكثر من 10 لغات، مؤثرات صوتية، أجواء محيطة، ومرجع صوتي فقط',
        v25Fast: 'صوت متزامن مولَّد بشكل مشترك',
        v20Classic: 'توليد صوتي أصلي قياسي',
      },
      {
        dimension: 'التحكم بالأوامر والحركة',
        v25Flagship: 'صيغة @Image1 / @Video1 / @Audio1 + R2V ثلاثي الأبعاد وشاشة خضراء',
        v25Fast: 'صيغة @مرجع + تحكم سريع بالكاميرا',
        v20Classic: 'الإطار الأول/الأخير + صيغة R2V الأساسية',
      },
    ],
    templates: [
      {
        category: 'إعلان تجاري 30 ثانية',
        title: 'فيلم منتج من ثلاثة فصول (لقطة واحدة)',
        prompt:
          'إعلان سينمائي للعناية بالبشرة مدته 30 ثانية، 16:9 بدقة 1080p. زجاجة سيروم من الزجاج المصنفر من @Image1 على رخام مبلل. [0-10s] تقريب ماكرو بالكاميرا بينما تنزلق قطرات الماء على الزجاجة. [10-20s] قوس سلس بزاوية 180 درجة يكشف ظلالًا نباتية تحت الشمس. [20-30s] تراجع بطيء نحو لقطة منتج نظيفة؛ مؤثرات قطرات ماء واضحة وبيانو هادئ وبسيط.',
      },
      {
        category: 'دراما قصيرة عمودية',
        title: 'حوار شخصيتين تحت المطر (9:16)',
        prompt:
          'مقطع درامي عمودي 9:16 مدته 20 ثانية. امرأة بمعطف واقٍ من المطر باللون البيج من @Image1 ورجل من @Image2 تحت مظلة نيون. لقطة متوسطة محمولة باليد تقترب ببطء إلى لقطة قريبة. مزامنة شفاه طبيعية ومعبّرة، ثبات الوجوه والملابس، أجواء مطر غزير وحركة مرور بعيدة في المدينة.',
      },
      {
        category: 'ثبات 50 أصلًا مرجعيًا',
        title: 'تثبيت المشهد والملابس بمراجع متعددة',
        prompt:
          'اربط هوية البطل بـ @Image1، وتفاصيل الإطلالة بـ @Image2، وديكور المقهى الداخلي بـ @Image3، وانسياب حركة الكاميرا بـ @Video1. لقطة تتبع مستمرة مدتها 25 ثانية تتابع الشخصية من مدخل الشارع إلى الطاولة بجانب النافذة بإضاءة ثابتة وفيزياء أقمشة طبيعية.',
      },
      {
        category: 'Edit موضعي للمقطع',
        title: 'تبديل ملابس الشخصية دون إعادة التصوير',
        prompt:
          'Edit @Video1: استبدل السترة الرياضية البيضاء للبطل بالمعطف الزمردي المفصّل من @Image1. حافظ بدقة على حركة الجسم، وتعبيرات الوجه، والمارة في الخلفية، وسرعة حركة الكاميرا، ومسار الصوت المحيطي الأصلي.',
      },
      {
        category: 'تمديد المقطع',
        title: 'استمرار سردي سلس لمدة 15 ثانية',
        prompt:
          'Extend @Video1 لمدة 15 ثانية بدءًا من الإطار الأخير. حافظ على وجه الشخصية الدقيق، وإضاءة الحافة الدافئة وقت الغروب، ومحبّبات فيلم 35 ملم أثناء خطوها إلى حافة السطح وتأملها أفق المدينة؛ مع تصاعد لطيف لصوت الرياح.',
      },
      {
        category: 'مزامنة شفاه موجّهة بالصوت',
        title: 'إيقاع وحركة وجه مطابقة للصوت',
        prompt:
          'وجّه تحريك الوجه، والتفاتات الرأس، وإيقاع القطع مباشرة من التعليق الصوتي في @Audio1. يجلس المذيع من @Image1 في استوديو بودكاست دافئ مع إضاءة رئيسية ناعمة، 24fps وعمق ميدان ضحل، ورمش طبيعي وإيماءات يد متزامنة مع كل نبضة.',
      },
    ],
    showcaseVideos: [
      {
        name: 'عرض 1 للحركة السينمائية في Seedance 2.5',
        description:
          'عرض فيديو ذكاء اصطناعي متعدد الوسائط مولّد بحركات كاميرا Seedance وفيزياء أصلية طبيعية.',
      },
      {
        name: 'عرض 2 للشخصيات والإضاءة في Seedance 2.5',
        description:
          'ثبات ملامح الشخصية وانتقال إضاءة سينمائية متكامل تم تصييرهما بواسطة Seedance.',
      },
      {
        name: 'عرض 3 للأكشن والسرد في Seedance 2.5',
        description:
          'استمرارية مشهد ديناميكية متعددة الإيقاعات توضّح دقة التحكم الإخراجي في Seedance.',
      },
      {
        name: 'عرض 4 بصري تجاري في Seedance 2.5',
        description:
          'عرض عالي الدقة للمنتجات والأجواء مخصّص لإنتاج الفيديو التجاري بالذكاء الاصطناعي.',
      },
    ],
  },
  fa: {
    presets: [
      {
        label: 'آگهی تجاری ۳۰ ثانیه‌ای',
        prompt:
          'تیزر لوکس قهوه ۳۰ ثانیه‌ای، 1080p و 24fps. بطری استودیویی از @Image1 روی سنگ بازالت تیره. از ۰ تا ۱۰ ثانیه حرکت ماکروی آهسته رو به جلو هنگام ریختن کرمای اسپرسو؛ ۱۰ تا ۲۰ ثانیه حرکت مداری با نور لبه‌ای گرم؛ ۲۰ تا ۳۰ ثانیه عقب‌نشینی نرم به نمای اصلی محصول همراه با صدای واضح ریختن قهوه.',
      },
      {
        label: 'میکرودرام عمودی',
        prompt:
          'صحنه درام عمودی 9:16، تک‌شات ۲۰ ثانیه‌ای. شخصیت اصلی زن از @Image1 در کوچه‌ای نئونی و بارانی به سمت کارآگاه @Image2 می‌چرخد؛ لب‌خوانی طبیعی دیالوگ، نزدیک‌شدن ظریف با دوربین روی دست، ثبات چهره و بافت خیس بارانی.',
      },
      {
        label: 'R2V با @Image1 + @Video1',
        prompt:
          'از ظاهر شخصیت @Image1 و حرکت دوربین @Video1 استفاده کن. پوشش، پیوستگی نورپردازی و فیزیک طبیعی را در تمام نمای تعقیبی ۲۴ ثانیه‌ای همراه با صدای هماهنگ قدم‌ها و فضای شهری حفظ کن.',
      },
      {
        label: 'Edit موضعی و Extend',
        prompt:
          'Edit @Video1: ژاکت قرمز را با یک کت بلیزر زغالی مات جایگزین کن بدون تغییر در ژست بازیگر، جمعیت پس‌زمینه و حرکت افقی دوربین؛ سپس با Extend ۱۰ ثانیه ادامه بده تا بازیگر وارد یک لابی شیشه‌ای آفتابی شود.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'پرچم‌دار · ۳۰ ثانیه · ۵۰ مرجع',
        tagline:
          'نسخه پرچم‌دار با حداکثر وفاداری برای داستان‌سرایی سینمایی، ثبات پیچیده چندشخصیتی و ویرایش موضعی دقیق.',
        specs: [
          'تولید پیوسته تک‌شات از ۴ تا ۳۰ ثانیه',
          'تا ۵۰ مرجع چندوجهی (۳۰ تصویر + ۱۰ ویدیو + ۱۰ صدا)',
          'گردش‌کار بومی 1080p / 24fps و مسترینگ 4K',
          'ویرایش موضعی Edit، گسترش زمانی Extend و R2V سه‌بعدی یا پرده سبز',
        ],
        bestFor: 'تیزرهای تجاری، درام‌های کوتاه، پیش‌نمایش سینمایی و تحویل نهایی به کارفرما',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (سریع)',
        badge: '۲ برابر سریع‌تر · تأخیر کم',
        tagline:
          'رده بهینه‌شده سرعت در سری 2.5 با تحویل حدود ۲ برابر سریع‌تر و هزینه کمتر در هر ثانیه، با حفظ هم‌گام‌سازی ۳۰ ثانیه‌ای صدا و تصویر.',
        specs: [
          'کلیپ‌های پیوسته ۴ تا ۳۰ ثانیه‌ای همراه با صدای بومی هم‌تولید',
          'تا ۲۰ مرجع چندوجهی (۱۰ تصویر + ۵ ویدیو + ۵ صدا)',
          'پیش‌نمایش سریع و استوری‌بورد با کیفیت 480p / 720p',
          'طراحی‌شده برای تکرار پرتعداد و آزمون سریع پرامپت‌ها',
        ],
        bestFor: 'استوری‌بورد سریع، آزمون A/B پرامپت‌ها و پیش‌نویس‌های پرتیراژ شبکه‌های اجتماعی',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (کوچک)',
        badge: 'اقتصادی · حجم بالا',
        tagline:
          'نسخه سبک و مقرون‌به‌صرفه برای کلیپ‌های کوتاه کم‌هزینه، بررسی سریع ایده و خطوط تولید دسته‌ای خودکار.',
        specs: [
          'مصرف توکن پایین در هر ثانیه با کیفیت 480p / 720p',
          'ورودی‌های ساده‌سازی‌شده متن‌به‌ویدیو و تصویربه‌ویدیو',
          'صف پردازش سریع برای تولید دسته‌ای محتوای روزانه',
          'گام پیش‌نویس ایده‌آل پیش از ارتقای پلان‌های اصلی به 2.5 Pro',
        ],
        bestFor: 'کلیپ‌های روزانه شبکه‌های اجتماعی، ایده‌پردازی سریع و پروژه‌های دسته‌ای با بودجه محدود',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (کلاسیک)',
        badge: 'پایدار · ۱۵ ثانیه · ۱۲ مرجع',
        tagline:
          'مدل امتحان‌شده نسل قبل که در گردش‌کارهای Jimeng و Dreamina برای نماهای سینمایی کوتاه ۴ تا ۱۵ ثانیه‌ای به‌کار می‌رود.',
        specs: [
          'تولید ۴ تا ۱۵ ثانیه با فیزیک روان دوربین',
          'تا ۱۲ دارایی مرجع با ساختار @Image / @Video',
          'خروجی 720p / 1080p همراه با هم‌گام‌سازی بومی صدا',
          'رفتار قابل‌پیش‌بینی برای قالب‌های پرامپت Seedance 2.0',
        ],
        bestFor: 'کلیپ‌های کوتاه UGC، قالب‌های قبلی 2.0 و تک‌صحنه‌های سریع',
      },
    ],
    rows: [
      {
        dimension: 'مدت تک‌شات',
        v25Flagship: '۴ تا ۳۰ ثانیه در یک گذر پیوسته + قابلیت Extend',
        v25Fast: '۴ تا ۳۰ ثانیه (Flash) / پیش‌نویس‌های کوتاه سریع (Lite)',
        v20Classic: '۴ تا ۱۵ ثانیه در هر تولید',
      },
      {
        dimension: 'مراجع چندوجهی',
        v25Flagship: 'تا ۵۰ فایل (۰–۳۰ تصویر ≤30MB، ۰–۱۰ ویدیو ≤200MB، ۰–۱۰ صدا ≤15MB)',
        v25Fast: 'تا ۲۰ فایل (Flash: ۱۰ تصویر + ۵ ویدیو + ۵ صدا) / ساده (Lite)',
        v20Classic: 'تا ۱۲ مرجع چندوجهی',
      },
      {
        dimension: 'وضوح و خروجی',
        v25Flagship: '1080p بومی (24fps)، پشتیبانی از مسترینگ 4K، فرمت MP4/MOV',
        v25Fast: 'خروجی پیش‌نمایش سریع 480p / 720p',
        v20Classic: 'خروجی استاندارد 720p / 1080p',
      },
      {
        dimension: 'کنترل Edit و Extend',
        v25Flagship: 'Edit موضعی ناحیه‌ای (تغییر شیء/لباس/صدا) + Extend بدون برش',
        v25Fast: 'بازتولید سریع پیش‌نویس و گسترش پایه',
        v20Classic: 'بازتولید کل کلیپ؛ ویرایش موضعی محدود',
      },
      {
        dimension: 'صدای بومی و لب‌خوانی',
        v25Flagship: 'لب‌خوانی دیالوگ در بیش از ۱۰ زبان، افکت صوتی، فضای محیطی و مرجع فقط‌صوت',
        v25Fast: 'صدای هم‌گام هم‌تولیدشده',
        v20Classic: 'تولید استاندارد صدای بومی',
      },
      {
        dimension: 'کنترل پرامپت و حرکت',
        v25Flagship: 'ساختار @Image1 / @Video1 / @Audio1 + R2V سه‌بعدی و پرده سبز',
        v25Fast: 'ساختار @مرجع + کنترل سریع دوربین',
        v20Classic: 'فریم اول/آخر + ساختار پایه R2V',
      },
    ],
    templates: [
      {
        category: 'تیزر ۳۰ ثانیه‌ای',
        title: 'فیلم محصول سه‌پرده‌ای (تک‌برداشت)',
        prompt:
          'تیزر سینمایی مراقبت از پوست ۳۰ ثانیه‌ای، 16:9 و 1080p. بطری سرم شیشه‌ای مات @Image1 روی سنگ مرمر خیس. [0-10s] حرکت دالی ماکرو هنگام سر خوردن قطرات آب روی بطری. [10-20s] قوس روان ۱۸۰ درجه با نمایش سایه برگ‌های آفتاب‌خورده. [20-30s] عقب‌نشینی آرام تا نمای محصول تمیز؛ صدای شفاف قطرات آب و پیانوی مینیمال ملایم.',
      },
      {
        category: 'میکرودرام عمودی',
        title: 'دیالوگ دو شخصیت زیر باران (9:16)',
        prompt:
          'کلیپ درام عمودی 9:16 به مدت ۲۰ ثانیه. زن با بارانی بژ از @Image1 و مرد @Image2 زیر سایه‌بان نئونی. نمای متوسط روی دست که آرام به نمای بسته نزدیک می‌شود. لب‌خوانی طبیعی و پرحس، ثبات چهره‌ها و پوشش، صدای باران شدید و ترافیک دور شهر.',
      },
      {
        category: 'ثبات ۵۰ مرجع',
        title: 'قفل صحنه و پوشش با چند مرجع',
        prompt:
          'هویت شخصیت اصلی را به @Image1، جزئیات لباس را به @Image2، فضای داخلی کافه را به @Image3 و حرکت دوربین را به @Video1 متصل کن. نمای تعقیبی پیوسته ۲۵ ثانیه‌ای از ورودی خیابان تا میز کنار پنجره با نور ثابت و فیزیک طبیعی پارچه.',
      },
      {
        category: 'Edit موضعی کلیپ',
        title: 'تعویض لباس سوژه بدون فیلم‌برداری مجدد',
        prompt:
          'Edit @Video1: هودی سفید شخصیت اصلی را با کت زمردی دوخته‌شده از @Image1 جایگزین کن. حرکت بدن، حالت چهره، عابران پس‌زمینه، سرعت دالی دوربین و صدای محیطی اصلی را دقیقاً حفظ کن.',
      },
      {
        category: 'گسترش کلیپ',
        title: 'ادامه روایی ۱۵ ثانیه‌ای بدون پرش',
        prompt:
          'Extend @Video1 به مدت ۱۵ ثانیه از آخرین فریم. چهره دقیق شخصیت، نور لبه‌ای گرم غروب و بافت فیلم ۳۵ میلی‌متری را حفظ کن در حالی که او به لبه پشت‌بام قدم می‌گذارد و به افق شهر می‌نگرد؛ صدای باد به‌آرامی اوج می‌گیرد.',
      },
      {
        category: 'لب‌خوانی صوت‌محور',
        title: 'ریتم و تطبیق صدا با گویندگی',
        prompt:
          'حرکت چهره، چرخش سر و ریتم تدوین را مستقیماً از گفتار @Audio1 هدایت کن. مجری @Image1 در استودیوی گرم پادکست با نور اصلی نرم نشسته است، 24fps با عمق میدان کم، پلک‌زدن طبیعی و حرکات دست هماهنگ با هر ضرب.',
      },
    ],
    showcaseVideos: [
      {
        name: 'نمونه ۱ حرکت سینمایی Seedance 2.5',
        description:
          'نمایش ویدیوی هوش مصنوعی چندوجهی ساخته‌شده با حرکت دوربین Seedance و فیزیک طبیعی بومی.',
      },
      {
        name: 'نمونه ۲ شخصیت و نورپردازی Seedance 2.5',
        description:
          'پرتره باثبات شخصیت و گذار نورپردازی سینمایی رندرشده با Seedance.',
      },
      {
        name: 'نمونه ۳ اکشن و داستان‌سرایی Seedance 2.5',
        description:
          'پیوستگی پویا و چندضربی صحنه که کنترل کارگردانی Seedance را نشان می‌دهد.',
      },
      {
        name: 'نمونه ۴ بصری تجاری Seedance 2.5',
        description:
          'نمایش باوفاداری بالای محصول و اتمسفر برای تولید ویدیوی تبلیغاتی با هوش مصنوعی.',
      },
    ],
  },
  hi: {
    presets: [
      {
        label: '30 सेकंड का कमर्शियल विज्ञापन',
        prompt:
          '30 सेकंड का लक्ज़री कॉफ़ी विज्ञापन, 1080p 24fps। गहरे बेसाल्ट पत्थर पर @Image1 की स्टूडियो बोतल। 0-10s में एस्प्रेसो क्रीमा गिरते समय धीमा मैक्रो पुश-इन; 10-20s में गर्म रिम लाइटिंग के साथ ऑर्बिट शॉट; 20-30s में स्पष्ट पोर साउंड इफ़ेक्ट्स के साथ हीरो पैकशॉट तक सहज पुल-बैक।',
      },
      {
        label: 'वर्टिकल माइक्रो-ड्रामा',
        prompt:
          '9:16 वर्टिकल ड्रामा सीन, 20 सेकंड का सिंगल शॉट। बारिश से भीगी नियॉन गली में @Image1 की मुख्य अभिनेत्री @Image2 के जासूस की ओर मुड़ती है; स्वाभाविक संवाद लिप-सिंक, हल्का हैंडहेल्ड पुश-इन, स्थिर चेहरा पहचान और भीगे ट्रेंच कोट की बनावट।',
      },
      {
        label: '@Image1 + @Video1 R2V',
        prompt:
          '@Image1 से पात्र का रूप-रंग और @Video1 से कैमरा कोरियोग्राफी लें। पूरे 24 सेकंड के ट्रैकिंग शॉट के दौरान कपड़े, लाइटिंग की निरंतरता और प्राकृतिक भौतिकी को बनाए रखें, साथ में कदमों की सिंक्रनाइज़्ड आवाज़ और शहर का माहौल हो।',
      },
      {
        label: 'स्थानीय Edit और Extend',
        prompt:
          'Edit @Video1: अभिनेता के पोज़, पृष्ठभूमि की भीड़ और कैमरा पैन को बिना बदले लाल जैकेट को मैट चारकोल ब्लेज़र से बदलें; फिर 10 सेकंड के लिए Extend करें जब अभिनेता धूप से भरी कांच की लॉबी में प्रवेश करता है।',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'फ़्लैगशिप · 30s · 50 संदर्भ',
        tagline:
          'सिनेमाई कहानी कहने, जटिल बहु-पात्र निरंतरता और सटीक स्थानीय संपादन के लिए पूर्ण गुणवत्ता वाला फ़्लैगशिप स्तर।',
        specs: [
          '4 से 30 सेकंड का निरंतर सिंगल-शॉट जेनरेशन',
          'अधिकतम 50 मल्टीमोडल संदर्भ (30 इमेज + 10 वीडियो + 10 ऑडियो)',
          'नेटिव 1080p / 24fps और 4K मास्टरिंग वर्कफ़्लो',
          'इन-प्लेस लोकल Edit, टेम्पोरल Extend और 3D/ग्रीन-स्क्रीन R2V',
        ],
        bestFor: 'कमर्शियल विज्ञापन, शॉर्ट ड्रामा, फ़िल्म प्री-विज़ुअलाइज़ेशन और क्लाइंट की अंतिम डिलीवरी',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (तेज़)',
        badge: '2× तेज़ · कम विलंबता',
        tagline:
          'गति के लिए अनुकूलित 2.5 टियर जो लगभग 2× तेज़ परिणाम और प्रति सेकंड कम लागत देता है, जबकि 30s ऑडियो-वीडियो सिंक बनाए रखता है।',
        specs: [
          'नेटिव सह-जनित ऑडियो के साथ 4–30s के निरंतर क्लिप',
          'अधिकतम 20 मल्टीमोडल संदर्भ (10 इमेज + 5 वीडियो + 5 ऑडियो)',
          '480p / 720p तेज़ प्रीव्यू और स्टोरीबोर्ड आउटपुट',
          'तेज़ दोहराव और प्रॉम्प्ट परीक्षण के लिए निर्मित',
        ],
        bestFor: 'तेज़ स्टोरीबोर्डिंग, A/B प्रॉम्प्ट परीक्षण और बड़े पैमाने पर सोशल ड्राफ़्ट',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (मिनी)',
        badge: 'किफ़ायती · उच्च मात्रा',
        tagline:
          'कम लागत वाले छोटे क्लिप, त्वरित अवधारणा जाँच और स्वचालित बैच पाइपलाइन के लिए तैयार हल्का व किफ़ायती संस्करण।',
        specs: [
          '480p / 720p पर प्रति सेकंड कम टोकन लागत',
          'सरल टेक्स्ट-टू-वीडियो और इमेज-टू-वीडियो इनपुट',
          'दैनिक कंटेंट बैच के लिए तेज़ क्यू टर्नअराउंड',
          'मुख्य शॉट्स को 2.5 Pro पर अपग्रेड करने से पहले आदर्श ड्राफ़्ट चरण',
        ],
        bestFor: 'दैनिक सोशल क्लिप, त्वरित विचार-मंथन और बजट-अनुकूल बैच उत्पादन',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (क्लासिक)',
        badge: 'स्थिर · 15s · 12 संदर्भ',
        tagline:
          'Jimeng और Dreamina वर्कफ़्लो में व्यापक रूप से उपयोग किया जाने वाला पिछली पीढ़ी का भरोसेमंद मॉडल, 4–15s के संक्षिप्त सिनेमाई शॉट्स के लिए।',
        specs: [
          'सुचारु कैमरा भौतिकी के साथ 4–15s जेनरेशन',
          '@Image / @Video सिंटैक्स के साथ अधिकतम 12 संदर्भ एसेट',
          'नेटिव ऑडियो सिंक के साथ 720p / 1080p आउटपुट',
          'पुराने Seedance 2.0 टेम्पलेट्स के लिए अनुमानित प्रॉम्प्ट व्यवहार',
        ],
        bestFor: 'छोटे UGC क्लिप, मौजूदा 2.0 प्रॉम्प्ट टेम्पलेट और तेज़ सिंगल सीन',
      },
    ],
    rows: [
      {
        dimension: 'सिंगल-शॉट अवधि',
        v25Flagship: 'एकल निरंतर पास में 4–30 सेकंड + क्लिप Extend',
        v25Fast: '4–30s (Flash) / तेज़ संक्षिप्त ड्राफ़्ट (Lite)',
        v20Classic: 'प्रति जेनरेशन 4–15 सेकंड',
      },
      {
        dimension: 'मल्टीमोडल संदर्भ',
        v25Flagship: 'अधिकतम 50 एसेट (0–30 इमेज ≤30MB, 0–10 वीडियो ≤200MB, 0–10 ऑडियो ≤15MB)',
        v25Fast: 'अधिकतम 20 एसेट (Flash: 10 इमेज + 5 वीडियो + 5 ऑडियो) / सरल (Lite)',
        v20Classic: 'अधिकतम 12 मल्टीमोडल संदर्भ',
      },
      {
        dimension: 'रिज़ॉल्यूशन और आउटपुट',
        v25Flagship: 'नेटिव 1080p (24fps), 4K मास्टरिंग समर्थन, MP4/MOV',
        v25Fast: '480p / 720p तेज़ प्रीव्यू आउटपुट',
        v20Classic: '720p / 1080p मानक आउटपुट',
      },
      {
        dimension: 'Edit और Extend नियंत्रण',
        v25Flagship: 'इन-प्लेस क्षेत्रीय Edit (वस्तु/पोशाक/ऑडियो बदलाव) + सहज Extend',
        v25Fast: 'तेज़ ड्राफ़्ट पुनर्जनन और बुनियादी विस्तार',
        v20Classic: 'पूरे क्लिप का पुनर्जनन; सीमित स्थानीय संपादन',
      },
      {
        dimension: 'नेटिव ऑडियो और लिप-सिंक',
        v25Flagship: '10+ भाषाओं में संवाद लिप-सिंक, SFX, परिवेश ध्वनि और ऑडियो-ओनली संदर्भ',
        v25Fast: 'सह-जनित सिंक्रनाइज़्ड ऑडियो',
        v20Classic: 'मानक नेटिव ऑडियो जेनरेशन',
      },
      {
        dimension: 'प्रॉम्प्ट और गति नियंत्रण',
        v25Flagship: '@Image1 / @Video1 / @Audio1 सिंटैक्स + 3D व्हाइट-बॉक्स व ग्रीन-स्क्रीन R2V',
        v25Fast: '@संदर्भ सिंटैक्स + तेज़ कैमरा नियंत्रण',
        v20Classic: 'फ़र्स्ट/लास्ट फ़्रेम + बुनियादी R2V सिंटैक्स',
      },
    ],
    templates: [
      {
        category: '30s कमर्शियल',
        title: 'तीन-अंकीय उत्पाद फ़िल्म (सिंगल टेक)',
        prompt:
          '30 सेकंड का सिनेमाई स्किनकेयर विज्ञापन, 16:9 1080p। भीगे संगमरमर पर @Image1 की फ़्रॉस्टेड ग्लास सीरम बोतल। [0-10s] पानी की बूँदें बोतल पर फिसलते समय मैक्रो डॉली-इन। [10-20s] धूप में खिली वनस्पति छायाओं को दिखाता सहज 180-डिग्री आर्क। [20-30s] साफ़ पैकशॉट तक धीमा पुल-बैक; स्पष्ट पानी की बूँदों के SFX और हल्का मिनिमलिस्ट पियानो।',
      },
      {
        category: 'वर्टिकल माइक्रो-ड्रामा',
        title: 'बारिश में दो पात्रों का संवाद (9:16)',
        prompt:
          '9:16 वर्टिकल 20s ड्रामा क्लिप। नियॉन छतरी के नीचे बेज ट्रेंच कोट में @Image1 की महिला और @Image2 का पुरुष। हैंडहेल्ड मीडियम शॉट धीरे-धीरे क्लोज़-अप में बदलता है। स्वाभाविक अभिव्यक्तिपूर्ण लिप-सिंक, चेहरे व पोशाक की स्थिरता, तेज़ बारिश और दूर के ट्रैफ़िक की आवाज़।',
      },
      {
        category: '50-एसेट निरंतरता',
        title: 'मल्टी-रेफ़रेंस सीन और वॉर्डरोब लॉक',
        prompt:
          'मुख्य पात्र की पहचान @Image1 से, पोशाक का विवरण @Image2 से, कैफ़े का इंटीरियर @Image3 से और कैमरा मूवमेंट @Video1 से जोड़ें। 25 सेकंड का निरंतर ट्रैकिंग शॉट जो पात्र को सड़क के प्रवेश द्वार से खिड़की वाली मेज़ तक स्थिर लाइटिंग और कपड़े की प्राकृतिक गति के साथ फ़ॉलो करता है।',
      },
      {
        category: 'इन-प्लेस क्लिप Edit',
        title: 'बिना दोबारा शूट किए पोशाक बदलें',
        prompt:
          'Edit @Video1: मुख्य पात्र की सफ़ेद हुडी को @Image1 के टेलर्ड एमरल्ड कोट से बदलें। शरीर की गति, चेहरे के भाव, पृष्ठभूमि के राहगीर, कैमरा डॉली की गति और मूल परिवेश ऑडियो ट्रैक को यथावत बनाए रखें।',
      },
      {
        category: 'क्लिप विस्तार',
        title: 'सहज 15s कथा निरंतरता',
        prompt:
          'अंतिम फ़्रेम से @Video1 को 15 सेकंड तक Extend करें। पात्र का सटीक चेहरा, गर्म सूर्यास्त रिम लाइट और 35mm फ़िल्म ग्रेन बनाए रखें जब वह छत की मुँडेर पर कदम रखकर शहर के क्षितिज को देखती है; हवा की गूँज धीरे से बढ़ती है।',
      },
      {
        category: 'ऑडियो-आधारित लिप-सिंक',
        title: 'ऑडियो से संचालित लय और आवाज़ मिलान',
        prompt:
          'चेहरे के एनीमेशन, सिर के घुमाव और कट पेसिंग को सीधे @Audio1 वॉइसओवर से नियंत्रित करें। @Image1 का प्रस्तुतकर्ता नरम की-लाइट वाले गर्म पॉडकास्ट स्टूडियो में बैठा है, 24fps कम डेप्थ ऑफ़ फ़ील्ड, हर बीट के साथ सिंक्रनाइज़्ड पलक झपकना और हाथों के इशारे।',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 सिनेमाई मोशन डेमो 1',
        description:
          'Seedance कैमरा मूवमेंट और नेटिव भौतिकी के साथ तैयार मल्टीमोडल एआई वीडियो प्रदर्शन।',
      },
      {
        name: 'Seedance 2.5 पात्र व लाइटिंग डेमो 2',
        description:
          'Seedance द्वारा रेंडर किया गया स्थिर पात्र पोर्ट्रेट और सिनेमाई लाइटिंग ट्रांज़िशन।',
      },
      {
        name: 'Seedance 2.5 एक्शन व कहानी डेमो 3',
        description:
          'Seedance के निर्देशक-स्तरीय नियंत्रण को दर्शाती गतिशील मल्टी-बीट सीन निरंतरता।',
      },
      {
        name: 'Seedance 2.5 कमर्शियल विज़ुअल डेमो 4',
        description:
          'एआई कमर्शियल वीडियो निर्माण के लिए उच्च-विश्वसनीयता उत्पाद और माहौल का प्रदर्शन।',
      },
    ],
  },
  id: {
    presets: [
      {
        label: 'Iklan Komersial 30 Detik',
        prompt:
          'Iklan kopi mewah 30 detik, 1080p 24fps. Botol studio dari @Image1 di atas batu basal gelap. 0-10d push-in makro perlahan saat crema espresso dituang; 10-20d bidikan orbit dengan rim lighting hangat; 20-30d tarik mundur halus ke packshot utama dengan efek suara tuangan yang jernih.',
      },
      {
        label: 'Mikro-Drama Vertikal',
        prompt:
          'Adegan drama vertikal 9:16, satu bidikan 20 detik. Pemeran utama wanita dari @Image1 di gang neon berhujan menoleh ke arah detektif dari @Image2; sinkronisasi bibir dialog yang alami, push-in kamera genggam halus, identitas wajah stabil, dan tekstur jas hujan basah.',
      },
      {
        label: 'R2V @Image1 + @Video1',
        prompt:
          'Gunakan penampilan karakter dari @Image1 dan koreografi kamera dari @Video1. Pertahankan pakaian, kontinuitas pencahayaan, dan fisika alami sepanjang bidikan pelacakan 24 detik dengan suara langkah kaki yang sinkron dan suasana kota.',
      },
      {
        label: 'Edit Lokal & Extend',
        prompt:
          'Edit @Video1: ganti jaket merah dengan blazer arang matte tanpa mengubah pose aktor, kerumunan latar belakang, maupun pergerakan kamera pan; lalu lakukan Extend selama 10 detik saat aktor berjalan masuk ke lobi kaca yang bermandikan cahaya matahari.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Unggulan · 30 dtk · 50 Ref',
        tagline:
          'Varian unggulan beresolusi penuh untuk penceritaan sinematik, konsistensi multi-karakter yang kompleks, dan penyuntingan lokal presisi.',
        specs: [
          'Generasi satu bidikan kontinu 4 hingga 30 detik',
          'Hingga 50 referensi multimodal (30 gambar + 10 video + 10 audio)',
          'Alur kerja asli 1080p / 24fps dan mastering 4K',
          'Edit lokal di tempat, Extend temporal, dan R2V 3D / layar hijau',
        ],
        bestFor: 'Iklan komersial, drama pendek, pravisualisasi film, dan pengiriman akhir klien',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Cepat)',
        badge: '2× Lebih Cepat · Latensi Rendah',
        tagline:
          'Tingkat 2.5 yang dioptimalkan untuk kecepatan dengan waktu proses sekitar 2× lebih cepat dan biaya per detik lebih rendah, sambil mempertahankan sinkronisasi audio-video 30 detik.',
        specs: [
          'Klip kontinu 4–30 detik dengan audio asli hasil generasi bersama',
          'Hingga 20 referensi multimodal (10 gambar + 5 video + 5 audio)',
          'Pratinjau cepat dan storyboard beresolusi 480p / 720p',
          'Dirancang untuk iterasi intensif dan pengujian prompt cepat',
        ],
        bestFor: 'Storyboarding cepat, uji A/B prompt, dan draf konten media sosial volume tinggi',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Hemat · Volume Tinggi',
        tagline:
          'Varian ringan dan ekonomis yang disetel untuk klip pendek berbiaya rendah, validasi konsep cepat, dan alur kerja batch otomatis.',
        specs: [
          'Biaya token rendah per detik pada 480p / 720p',
          'Input teks-ke-video dan gambar-ke-video yang disederhanakan',
          'Antrean super cepat untuk batch konten harian',
          'Langkah draf ideal sebelum meningkatkan bidikan utama ke 2.5 Pro',
        ],
        bestFor: 'Klip sosial harian, eksplorasi ide cepat, dan produksi batch ramah anggaran',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Klasik)',
        badge: 'Stabil · 15 dtk · 12 Ref',
        tagline:
          'Model generasi sebelumnya yang teruji di alur kerja Jimeng dan Dreamina untuk bidikan sinematik ringkas 4–15 detik.',
        specs: [
          'Generasi 4–15 detik dengan fisika kamera yang mulus',
          'Hingga 12 aset referensi dengan sintaks @Image / @Video',
          'Output 720p / 1080p dengan sinkronisasi audio asli',
          'Perilaku prompt yang konsisten untuk templat Seedance 2.0 lama',
        ],
        bestFor: 'Klip UGC pendek, templat prompt 2.0 lama, dan adegan tunggal cepat',
      },
    ],
    rows: [
      {
        dimension: 'Durasi Satu Bidikan',
        v25Flagship: '4–30 detik dalam satu proses kontinu + fitur Extend',
        v25Fast: '4–30 dtk (Flash) / draf singkat cepat (Lite)',
        v20Classic: '4–15 detik per generasi',
      },
      {
        dimension: 'Referensi Multimodal',
        v25Flagship: 'Hingga 50 aset (0–30 gambar ≤30MB, 0–10 video ≤200MB, 0–10 audio ≤15MB)',
        v25Fast: 'Hingga 20 aset (Flash: 10 gambar + 5 video + 5 audio) / ringkas (Lite)',
        v20Classic: 'Hingga 12 referensi multimodal',
      },
      {
        dimension: 'Resolusi & Output',
        v25Flagship: '1080p asli (24fps), dukungan mastering 4K, format MP4/MOV',
        v25Fast: 'Output pratinjau cepat 480p / 720p',
        v20Classic: 'Output standar 720p / 1080p',
      },
      {
        dimension: 'Kontrol Edit & Extend',
        v25Flagship: 'Edit regional di tempat (ganti objek/busana/audio) + Extend mulus',
        v25Fast: 'Regenerasi draf cepat & perpanjangan dasar',
        v20Classic: 'Regenerasi klip penuh; penyuntingan lokal terbatas',
      },
      {
        dimension: 'Audio Asli & Lip-Sync',
        v25Flagship: 'Sinkronisasi bibir dialog di 10+ bahasa, SFX, suasana & referensi khusus audio',
        v25Fast: 'Audio tersinkronisasi hasil generasi bersama',
        v20Classic: 'Generasi audio asli standar',
      },
      {
        dimension: 'Kontrol Prompt & Gerakan',
        v25Flagship: 'Sintaks @Image1 / @Video1 / @Audio1 + R2V 3D & layar hijau',
        v25Fast: 'Sintaks @referensi + kontrol kamera cepat',
        v20Classic: 'Frame awal/akhir + sintaks R2V dasar',
      },
    ],
    templates: [
      {
        category: 'Iklan 30 Detik',
        title: 'Film Produk Tiga Babak (Satu Pengambilan)',
        prompt:
          'Iklan skincare sinematik 30 detik, 16:9 1080p. Botol serum kaca buram dari @Image1 di atas marmer basah. [0-10s] Dolly-in makro saat tetesan air mengalir di permukaan botol. [10-20s] Busur 180 derajat yang mulus menampilkan bayangan dedaunan diterpa sinar matahari. [20-30s] Tarik mundur perlahan ke packshot bersih; suara tetesan air jernih dan piano minimalis lembut.',
      },
      {
        category: 'Mikro-Drama Vertikal',
        title: 'Dialog Dua Karakter di Bawah Hujan (9:16)',
        prompt:
          'Klip drama vertikal 9:16 berdurasi 20 detik. Wanita berjas hujan krem dari @Image1 dan pria dari @Image2 di bawah kanopi neon. Bidikan sedang kamera genggam bergerak perlahan ke close-up. Sinkronisasi bibir alami dan ekspresif, wajah dan pakaian konsisten, suasana hujan deras serta lalu lintas kota dari kejauhan.',
      },
      {
        category: 'Konsistensi 50 Aset',
        title: 'Kunci Adegan & Busana Multi-Referensi',
        prompt:
          'Ikat identitas karakter utama ke @Image1, detail pakaian ke @Image2, interior kafe ke @Image3, dan pergerakan kamera ke @Video1. Bidikan pelacakan kontinu 25 detik mengikuti karakter dari pintu masuk jalan hingga meja di dekat jendela dengan pencahayaan stabil dan fisika kain alami.',
      },
      {
        category: 'Edit Klip Lokal',
        title: 'Ganti Busana Subjek Tanpa Syuting Ulang',
        prompt:
          'Edit @Video1: ganti hoodie putih tokoh utama dengan mantel zamrud potongan rapi dari @Image1. Pertahankan persis gerakan tubuh, ekspresi wajah, pejalan kaki di latar belakang, kecepatan dolly kamera, dan trek audio suasana asli.',
      },
      {
        category: 'Perpanjangan Klip',
        title: 'Kelanjutan Narasi 15 Detik yang Mulus',
        prompt:
          'Extend @Video1 selama 15 detik dari frame terakhir. Pertahankan wajah karakter yang sama persis, cahaya tepi matahari terbenam yang hangat, dan butiran film 35mm saat ia melangkah ke tepi atap dan memandang cakrawala kota; suara angin berembus semakin kuat perlahan.',
      },
      {
        category: 'Lip-Sync Berbasis Audio',
        title: 'Ritme & Penyesuaian Suara Berpandukan Audio',
        prompt:
          'Kendalikan animasi wajah, gerakan kepala, dan tempo potongan langsung dari sulih suara @Audio1. Presenter dari @Image1 duduk di studio podcast hangat dengan cahaya utama lembut, 24fps kedalaman bidang dangkal, kedipan alami, dan gestur tangan selaras di setiap ketukan.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Demo 1 Gerakan Sinematik Seedance 2.5',
        description:
          'Pameran video AI multimodal yang dihasilkan dengan pergerakan kamera Seedance dan fisika alami asli.',
      },
      {
        name: 'Demo 2 Karakter & Pencahayaan Seedance 2.5',
        description:
          'Potret karakter yang konsisten dan transisi pencahayaan sinematik yang dirender oleh Seedance.',
      },
      {
        name: 'Demo 3 Aksi & Penceritaan Seedance 2.5',
        description:
          'Kontinuitas adegan dinamis multi-ketukan yang menunjukkan kendali tingkat sutradara pada Seedance.',
      },
      {
        name: 'Demo 4 Visual Komersial Seedance 2.5',
        description:
          'Pameran produk dan atmosfer berketelitian tinggi untuk produksi video komersial AI.',
      },
    ],
  },
  ms: {
    presets: [
      {
        label: 'Iklan Komersial 30 Saat',
        prompt:
          'Iklan kopi mewah 30 saat, 1080p 24fps. Botol studio daripada @Image1 di atas batu basalt gelap. 0-10s tolakan makro perlahan ketika crema espreso dituang; 10-20s syot orbit dengan pencahayaan sisi hangat; 20-30s unduran lembut ke syot produk utama dengan bunyi tuangan ambien yang jelas.',
      },
      {
        label: 'Mikro-Drama Menegak',
        prompt:
          'Babak drama menegak 9:16, satu syot 20 saat. Pelakon utama wanita daripada @Image1 di lorong neon basah akibat hujan berpaling ke arah detektif daripada @Image2; segerak bibir dialog semula jadi, tolakan kamera pegang tangan yang halus, identiti wajah kekal stabil dan tekstur kot hujan lembap.',
      },
      {
        label: 'R2V @Image1 + @Video1',
        prompt:
          'Gunakan penampilan watak daripada @Image1 dan koreografi kamera daripada @Video1. Kekalkan pakaian, kesinambungan pencahayaan, dan fizik semula jadi sepanjang syot penjejakan 24 saat dengan bunyi langkah kaki yang segerak serta suasana bandar.',
      },
      {
        label: 'Edit Setempat & Extend',
        prompt:
          'Edit @Video1: gantikan jaket merah dengan blazer kelabu arang matte tanpa mengubah gaya pelakon, orang ramai di latar belakang, atau pergerakan pan kamera; kemudian lakukan Extend selama 10 saat semasa pelakon melangkah masuk ke lobi kaca yang disinari cahaya matahari.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Utama · 30 saat · 50 Rujukan',
        tagline:
          'Peringkat utama berkualiti penuh untuk penceritaan sinematik, konsistensi berbilang watak yang kompleks, dan penyuntingan setempat yang tepat.',
        specs: [
          'Penjanaan satu syot berterusan dari 4 hingga 30 saat',
          'Sehingga 50 rujukan multimodal (30 imej + 10 video + 10 audio)',
          'Aliran kerja asli 1080p / 24fps dan pengindukan 4K',
          'Edit setempat di lokasi, Extend masa, serta R2V 3D dan skrin hijau',
        ],
        bestFor: 'Iklan komersial, drama pendek, pravisualisasi filem, dan penghantaran akhir pelanggan',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Pantas)',
        badge: '2× Lebih Pantas · Latensi Rendah',
        tagline:
          'Peringkat 2.5 yang dioptimumkan untuk kelajuan dengan masa siap kira-kira 2× lebih pantas dan kos sesaat lebih rendah sambil mengekalkan segerak audio-video 30 saat.',
        specs: [
          'Klip berterusan 4–30 saat dengan audio asli janaan bersama',
          'Sehingga 20 rujukan multimodal (10 imej + 5 video + 5 audio)',
          'Pratonton pantas dan papan cerita pada 480p / 720p',
          'Dibina untuk lelaran kerap dan ujian prompt yang pantas',
        ],
        bestFor: 'Papan cerita pantas, ujian A/B prompt, dan draf media sosial bervolume tinggi',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Jimat · Volume Tinggi',
        tagline:
          'Varian ringan dan ekonomi yang ditala untuk klip pendek berkos rendah, semakan konsep pantas, dan saluran kerja kelompok automatik.',
        specs: [
          'Kos token rendah sesaat pada 480p / 720p',
          'Input teks-ke-video dan imej-ke-video yang dipermudahkan',
          'Giliran pemprosesan pantas untuk kelompok kandungan harian',
          'Langkah draf ideal sebelum menaik taraf syot utama ke 2.5 Pro',
        ],
        bestFor: 'Klip sosial harian, penjanaan idea pantas, dan pengeluaran kelompok berjimat',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Klasik)',
        badge: 'Stabil · 15 saat · 12 Rujukan',
        tagline:
          'Model generasi terdahulu yang terbukti dalam aliran kerja Jimeng dan Dreamina untuk syot sinematik ringkas 4–15 saat.',
        specs: [
          'Penjanaan 4–15 saat dengan fizik kamera yang lancar',
          'Sehingga 12 aset rujukan dengan sintaks @Image / @Video',
          'Output 720p / 1080p dengan segerak audio asli',
          'Tingkah laku prompt boleh diramal bagi templat Seedance 2.0 sedia ada',
        ],
        bestFor: 'Klip UGC pendek, templat prompt 2.0 lama, dan babak tunggal pantas',
      },
    ],
    rows: [
      {
        dimension: 'Tempoh Satu Syot',
        v25Flagship: '4–30 saat dalam satu laluan berterusan + lanjutan Extend',
        v25Fast: '4–30 saat (Flash) / draf ringkas pantas (Lite)',
        v20Classic: '4–15 saat bagi setiap penjanaan',
      },
      {
        dimension: 'Rujukan Multimodal',
        v25Flagship: 'Sehingga 50 aset (0–30 imej ≤30MB, 0–10 video ≤200MB, 0–10 audio ≤15MB)',
        v25Fast: 'Sehingga 20 aset (Flash: 10 imej + 5 video + 5 audio) / ringkas (Lite)',
        v20Classic: 'Sehingga 12 rujukan multimodal',
      },
      {
        dimension: 'Resolusi & Output',
        v25Flagship: '1080p asli (24fps), sokongan pengindukan 4K, format MP4/MOV',
        v25Fast: 'Output pratonton pantas 480p / 720p',
        v20Classic: 'Output standard 720p / 1080p',
      },
      {
        dimension: 'Kawalan Edit & Extend',
        v25Flagship: 'Edit kawasan setempat (tukar objek/pakaian/audio) + Extend lancar',
        v25Fast: 'Penjanaan semula draf pantas & lanjutan asas',
        v20Classic: 'Penjanaan semula klip penuh; suntingan setempat terhad',
      },
      {
        dimension: 'Audio Asli & Segerak Bibir',
        v25Flagship: 'Segerak bibir dialog dalam 10+ bahasa, SFX, ambien & rujukan audio sahaja',
        v25Fast: 'Audio segerak janaan bersama',
        v20Classic: 'Penjanaan audio asli standard',
      },
      {
        dimension: 'Kawalan Prompt & Pergerakan',
        v25Flagship: 'Sintaks @Image1 / @Video1 / @Audio1 + R2V 3D & skrin hijau',
        v25Fast: 'Sintaks @rujukan + kawalan kamera pantas',
        v20Classic: 'Bingkai pertama/terakhir + sintaks R2V asas',
      },
    ],
    templates: [
      {
        category: 'Iklan 30 Saat',
        title: 'Filem Produk Tiga Babak (Satu Rakaman)',
        prompt:
          'Iklan penjagaan kulit sinematik 30 saat, 16:9 1080p. Botol serum kaca kabur daripada @Image1 di atas marmar basah. [0-10s] Dolly-in makro semasa titisan air meluncur turun di botol. [10-20s] Lengkungan 180 darjah yang lancar memperlihatkan bayang botani bermandikan cahaya matahari. [20-30s] Unduran perlahan ke syot produk bersih; bunyi titisan air jernih dan piano minimalis lembut.',
      },
      {
        category: 'Mikro-Drama Menegak',
        title: 'Dialog Dua Watak Dalam Hujan (9:16)',
        prompt:
          'Klip drama menegak 9:16 selama 20 saat. Wanita berkot hujan kuning air daripada @Image1 dan lelaki daripada @Image2 di bawah sengkuap neon. Syot sederhana pegang tangan mendekat perlahan ke syot dekat. Segerak bibir semula jadi dan penuh ekspresi, wajah serta pakaian konsisten, suasana hujan lebat dan bunyi trafik bandar di kejauhan.',
      },
      {
        category: 'Konsistensi 50 Aset',
        title: 'Kunci Babak & Pakaian Berbilang Rujukan',
        prompt:
          'Ikat identiti watak utama pada @Image1, perincian pakaian pada @Image2, hiasan dalaman kafe pada @Image3, dan luncuran kamera pada @Video1. Syot penjejakan berterusan 25 saat mengekori watak dari pintu masuk jalan ke meja tepi tingkap dengan pencahayaan stabil dan fizik fabrik semula jadi.',
      },
      {
        category: 'Edit Klip Setempat',
        title: 'Tukar Pakaian Subjek Tanpa Penggambaran Semula',
        prompt:
          'Edit @Video1: gantikan baju hud putih watak utama dengan kot zamrud potongan kemas daripada @Image1. Kekalkan dengan tepat pergerakan tubuh, ekspresi wajah, pejalan kaki di latar belakang, kelajuan dolly kamera, dan trek audio ambien asal.',
      },
      {
        category: 'Lanjutan Klip',
        title: 'Sambungan Naratif 15 Saat yang Lancar',
        prompt:
          'Extend @Video1 selama 15 saat dari bingkai terakhir. Kekalkan wajah watak yang sama tepat, cahaya sisi matahari terbenam yang hangat, dan ira filem 35mm ketika dia melangkah ke tepi bumbung dan memandang garis langit bandar; bunyi angin berhembus semakin jelas perlahan-lahan.',
      },
      {
        category: 'Segerak Bibir Berpandukan Audio',
        title: 'Rentak & Padanan Suara Dipacu Audio',
        prompt:
          'Pandu animasi wajah, pusingan kepala, dan tempo suntingan terus daripada suara latar @Audio1. Pengacara daripada @Image1 duduk dalam studio audio siar yang hangat dengan cahaya utama lembut, 24fps kedalaman medan cetek, kelipan mata semula jadi, dan gerak isyarat tangan segerak pada setiap detik.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Demo 1 Pergerakan Sinematik Seedance 2.5',
        description:
          'Paparan video AI multimodal yang dijana dengan pergerakan kamera Seedance dan fizik semula jadi asli.',
      },
      {
        name: 'Demo 2 Watak & Pencahayaan Seedance 2.5',
        description:
          'Potret watak yang konsisten dan peralihan pencahayaan sinematik yang dihasilkan oleh Seedance.',
      },
      {
        name: 'Demo 3 Aksi & Penceritaan Seedance 2.5',
        description:
          'Kesinambungan babak dinamik berbilang rentak yang mempamerkan kawalan bertaraf pengarah Seedance.',
      },
      {
        name: 'Demo 4 Visual Komersial Seedance 2.5',
        description:
          'Paparan produk dan suasana berketelitian tinggi untuk penghasilan video komersial AI.',
      },
    ],
  },
};
