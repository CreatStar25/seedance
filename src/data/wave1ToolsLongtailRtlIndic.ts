import type { ToolBodyPack, ToolRelatedTarget, Wave1ToolSlug } from './wave1Tools';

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

export const WAVE1_TOOLS_LONGTAIL_RTL_INDIC: Record<
  Wave1ToolSlug,
  Record<'ar' | 'fa' | 'hi' | 'id' | 'ms', ToolBodyPack>
> = {
  'image-to-video': {
    ar: {
      badge: 'Seedance 2.5 تحويل الصورة إلى فيديو وR2V',
      highlights: ['حتى 30 مرجع @Image', 'تثبيت الإطار الأول والأخير', 'دقة 1080p أصلية • 4–30 ثانية'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'معاينة مسار عمل Seedance 2.5 لتحويل الصور إلى فيديو واستخدام حتى 30 مرجعًا متعدد الوسائط',
      builder: {
        placeholder: 'صِف حركة الكاميرا، وتصرف العنصر الرئيسي، ومراجع @Image1 / @Image2...',
        helperText: 'اختر قالبًا أدناه أو عدّل الوصف حسب حاجتك — النقر على التشغيل ينقل أمرك مباشرة إلى استوديو Seedance 2.5.',
        modes: [
          {
            label: 'تحريك البورتريه I2V',
            tag: 'صورة واحدة',
            prompt: 'حرّك صورة @Image1 بنسمة خفيفة تداعب الشعر، ورمشة عين طبيعية، وإضاءة حافة ذهبية ناعمة وقت الغروب، مع اقتراب كاميرا بطيء بعدسة 35 مم، وحافظ على ملامح الوجه ثابتة بنسبة 100% بدقة 1080p سينمائية.',
          },
          {
            label: 'عرض المنتجات',
            tag: 'تجارة إلكترونية',
            prompt: 'حافظ على شكل زجاجة العطر في @Image1 ونصوص الملصق الأمامي سليمة تمامًا؛ حركة دوران بطيئة بزاوية 45 درجة فوق لوح أردواز أسود مبلل، مع رذاذ متلألئ وإضاءة استوديو جانبية.',
          },
          {
            label: 'الإطار الأول ← الأخير',
            tag: 'تحوّل الإطارات المفتاحية',
            prompt: 'انسياب كاميرا متصل وناعم ينتقل من مشهد شروق الشمس في غرفة النوم من @Image1 إلى شفق المدينة فوق السطح في @Image2، مع تدرّج إضاءة سلس وحركة انسيابية لمدة 12 ثانية.',
          },
          {
            label: 'متعدد الأصول R2V',
            tag: 'تثبيت 30 @Image',
            prompt: 'الشخصية من @Image1 ترتدي الزي من @Image2 وتمشي عبر زقاق نيون ممطر من @Image3 وهي تحمل المظلة من @Image4، لقطة تتبّع محمولة باليد مع صوت خطوات طبيعي.',
          },
        ],
      },
      specs: {
        title: 'مواصفات تحويل الصور إلى فيديو والمراجع في Seedance 2.5',
        subtitle: 'قارن حدود الصور المرجعية، والتحكم في الإطارات المفتاحية، وجودة الإخراج بين Seedance 2.5 Pro وFlash و2.0.',
        headers: ['الميزة', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'الحد الأقصى للصور المرجعية', pro25: 'حتى 30 @Image (بحد أقصى 30MB لكل صورة)', flash25: 'حتى 10 @Image', v20: 'حتى 9 صور' },
          { feature: 'إجمالي الأصول متعددة الوسائط', pro25: '50 أصلًا (صور + فيديو + صوت)', flash25: 'حتى 12 أصلًا', v20: 'حتى 12 أصلًا' },
          { feature: 'التحكم بالإطارات المفتاحية', pro25: 'الإطار الأول + الأخير + تثبيت @Image', flash25: 'الإطار الأول / الأخير', v20: 'الإطار الأول / الأخير' },
          { feature: 'مدة المقطع الواحد', pro25: '4 – 30 ثانية متصلة', flash25: '4 – 15 ثانية مسودة سريعة', v20: '4 – 15 ثانية' },
          { feature: 'دقة الإخراج وثبات النصوص', pro25: '1080p / 2K (نصوص منتج حادة)', flash25: '720p / 1080p معاينة سريعة', v20: '1080p قياسي' },
        ],
      },
      steps: {
        title: 'كيف تحرّك الصور عبر Seedance 2.5 في 3 خطوات',
        subtitle: 'ثبّت هوية العنصر الرئيسي أولًا، ثم وجّه حركة الكاميرا بلغة واضحة ومباشرة.',
        items: [
          {
            title: 'ارفع صور التثبيت الواضحة (@Image1–@Image30)',
            desc: 'اختر صور بورتريه أمامية مضاءة جيدًا أو صور منتجات عالية الدقة بدون قص. حدّد دور كل صورة بوضوح: @Image1 للوجه، و@Image2 للملابس، و@Image3 للخلفية.',
          },
          {
            title: 'حدّد حركة الكاميرا والقيود الفيزيائية',
            desc: 'اذكر حركة كاميرا واحدة واضحة (اقتراب بطيء، حامل ثابت، دوران لطيف) مع العناصر التي يجب ألا تتغير مثل نصوص العبوة أو بنية الوجه أو ملمس القماش.',
          },
          {
            title: 'جرّب في 2.5 Flash واعتمد النهائي في 2.5 Pro 1080p',
            desc: 'تحقق من التكوين وتوقيت الحركة أولًا باستخدام Flash السريع ومنخفض التكلفة، ثم انتقل إلى Pro بدقة 1080p للحصول على حدة تجارية واستقرار للقطات الطويلة.',
          },
        ],
      },
      prompts: {
        title: '4 قوالب أوامر جاهزة لتحويل الصور إلى فيديو',
        subtitle: 'هياكل @Image مجرّبة للبورتريه، وإعلانات التجارة الإلكترونية، والقصص المصورة، وانتقالات الإطارات المفتاحية.',
        items: [
          {
            category: 'تحريك البورتريه',
            title: 'تنفس سينمائي وتعابير وجه دقيقة',
            prompt: 'باستخدام @Image1 كشخصية مطابقة تمامًا، تلتفت ببطء نحو النافذة بينما ينساب ضوء شمس العصر الدافئ على وجهها، ابتسامة هادئة، خصلات شعر تتحرك بنسمة ناعمة، عمق ميدان ضحل، اقتراب بطيء بعدسة 50 مم.',
          },
          {
            category: 'إعلان تجارة إلكترونية',
            title: 'دوران استعراضي للمنتج بدون تشويه',
            prompt: 'تثبيت كامل لهوية عبوة العناية بالبشرة في @Image1 وجميع النصوص المطبوعة على الملصق. موضوعة فوق حجر ترافرتين مشمس مع تموجات ماء خفيفة، حركة قوسية بطيئة بزاوية 30 درجة، قطرات لامعة بإضاءة حافة فاخرة.',
          },
          {
            category: 'مراجع متعددة R2V',
            title: 'تثبيت الشخصية والزي والمشهد معًا',
            prompt: 'بطل @Image1 يرتدي المعطف الطويل من @Image2 ويعبر ممر المشاة المبلل في طوكيو من @Image3 ليلًا، انعكاسات على الأسفلت، لقطة تتبع متوسطة ثابتة مع صوت المطر المحيطي.',
          },
          {
            category: 'الإطار الأول / الأخير',
            title: 'انتقال معماري من النهار إلى الليل',
            prompt: 'لقطة تايم لابس متصلة وارتفاع كاميرا بطيء من شرفة المقهى الصباحية في @Image1 إلى الشارع المسائي المضاء بالفوانيس في @Image2، تمويه حركة طبيعي للحشد مع إضاءة مصابيح دافئة تشتعل تدريجيًا.',
          },
        ],
      },
      pitfalls: {
        title: 'أخطاء شائعة في تحويل الصور إلى فيديو وحلولها الدقيقة',
        subtitle: 'عالج انحراف الوجه، وتشوه الشعارات، واهتزاز الكاميرا قبل استهلاك الرصيد.',
        items: [
          {
            problem: 'نصوص ملصق المنتج تذوب أو تصبح غير مقروءة أثناء اللقطة',
            cause: 'الحركات السريعة للكاميرا أو مسودات 480p منخفضة الدقة تُضعف وضوح الحروف.',
            fix: 'انتقل إلى 2.5 Pro بدقة 1080p أصلية، واجعل حركة الكاميرا بطيئة أو قوسية بزاوية 30°، واكتب صراحةً: «حافظ على النصوص الأمامية في @Image1 مطابقة تمامًا».',
          },
          {
            problem: 'ملامح الشخصية تنحرف بعد 10 ثوانٍ في المشاهد متعددة اللقطات',
            cause: 'الاعتماد على صورة جانبية واحدة أو صورة بإضاءة خلفية داكنة فقط.',
            fix: 'ارفع 2–3 زوايا للوجه نفسه (@Image1 أمامية، و@Image2 بزاوية ثلاثية الأرباع) وتجنب الالتفاف السريع للرأس.',
          },
          {
            problem: 'تداخل وتشوه غير مرغوب بين عناصر غير مرتبطة',
            cause: 'رفع أكثر من 15 صورة بأساليب متعارضة دون تحديد دور كل مرجع @Image.',
            fix: 'اربط كل ملف بدوره بوضوح: «الوجه من @Image1، والسترة من @Image2، والإضاءة من @Image3».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    fa: {
      badge: 'Seedance 2.5 تبدیل تصویر به ویدیو و R2V',
      highlights: ['تا 30 مرجع @Image', 'قفل فریم اول و آخر', 'خروجی بومی 1080p • 4 تا 30 ثانیه'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'پیش‌نمایش فرآیند تبدیل تصویر به ویدیو و ارجاع چندرسانه‌ای با 30 تصویر در Seedance 2.5',
      builder: {
        placeholder: 'حرکت دوربین، کنش سوژه و مراجع @Image1 / @Image2 را توصیف کنید...',
        helperText: 'یکی از الگوهای زیر را انتخاب کنید یا دستور خود را ویرایش کنید — با کلیک روی اجرا، پرامپت مستقیماً وارد استودیو Seedance 2.5 می‌شود.',
        modes: [
          {
            label: 'پرتره I2V',
            tag: 'یک تصویر',
            prompt: 'تصویر @Image1 را با نسیم ملایم موها، پلک زدن طبیعی، نور حاشیه‌ای طلایی غروب و حرکت آرام دالی به جلو با لنز 35 میلی‌متری متحرک کن؛ هویت چهره 100% قفل بماند، سینمایی 1080p.',
          },
          {
            label: 'نمایش محصول',
            tag: 'تجارت الکترونیک',
            prompt: 'فرم بطری عطر و متن برچسب جلویی @Image1 را کاملاً دست‌نخورده نگه دار؛ چرخش آرام 45 درجه‌ای روی سنگ اسلیت مشکی خیس با ذرات مه‌آلود درخشان و نور استودیویی.',
          },
          {
            label: 'فریم اول ← آخر',
            tag: 'تبدیل کی‌فریم',
            prompt: 'حرکت پیوسته و روان دوربین از طلوع آفتاب در اتاق خواب @Image1 به گرگ‌ومیش شهر روی پشت‌بام @Image2، تغییر نورپردازی یکپارچه و حرکت سیال 12 ثانیه‌ای.',
          },
          {
            label: 'چندمنبعی R2V',
            tag: 'قفل 30 @Image',
            prompt: 'شخصیت @Image1 با لباس @Image2 در کوچه بارانی نئونی @Image3 قدم می‌زند و چتر @Image4 را در دست دارد، فیلم‌برداری دستی تعقیبی همراه با صدای طبیعی قدم‌ها.',
          },
        ],
      },
      specs: {
        title: 'مشخصات فنی تبدیل تصویر به ویدیو در Seedance 2.5',
        subtitle: 'سقف تصاویر مرجع، کنترل کی‌فریم و کیفیت خروجی را میان Seedance 2.5 Pro، Flash و 2.0 مقایسه کنید.',
        headers: ['قابلیت', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'حداکثر تصاویر مرجع', pro25: 'تا 30 @Image (حداکثر 30MB هرکدام)', flash25: 'تا 10 @Image', v20: 'تا 9 تصویر' },
          { feature: 'مجموع فایل‌های چندرسانه‌ای', pro25: '50 فایل (تصویر + ویدیو + صدا)', flash25: 'تا 12 فایل', v20: 'تا 12 فایل' },
          { feature: 'کنترل فریم کلیدی', pro25: 'فریم اول + فریم آخر + لنگر @Image', flash25: 'فریم اول / آخر', v20: 'فریم اول / آخر' },
          { feature: 'مدت زمان هر کلیپ', pro25: '4 تا 30 ثانیه پیوسته', flash25: '4 تا 15 ثانیه پیش‌نویس سریع', v20: '4 تا 15 ثانیه' },
          { feature: 'کیفیت بومی و وضوح برچسب', pro25: '1080p / 2K (متن محصول شارپ)', flash25: '720p / 1080p پیش‌نمایش سریع', v20: '1080p استاندارد' },
        ],
      },
      steps: {
        title: 'تبدیل عکس به ویدیو با Seedance 2.5 در 3 گام',
        subtitle: 'ابتدا هویت سوژه را قفل کنید و سپس فیزیک دوربین را با زبان ساده و شفاف هدایت نمایید.',
        items: [
          {
            title: 'بارگذاری عکس‌های مرجع شفاف (@Image1–@Image30)',
            desc: 'پرتره‌های تمام‌رخ با نور مناسب یا عکس‌های باکیفیت محصول بدون برش انتخاب کنید. نقش هر فایل را دقیق بنویسید: @Image1 چهره، @Image2 لباس، @Image3 محیط.',
          },
          {
            title: 'تعیین حرکت دوربین و محدودیت‌های فیزیکی',
            desc: 'یک حرکت دوربین مشخص (دالی آرام، سه‌پایه ثابت، چرخش نرم) را بنویسید و مشخص کنید چه چیزهایی باید بدون تغییر بمانند؛ مثل تایپوگرافی بسته‌بندی یا فرم چهره.',
          },
          {
            title: 'پیش‌نویس در 2.5 Flash، خروجی نهایی در 2.5 Pro 1080p',
            desc: 'ابتدا قاب‌بندی و زمان‌بندی را با هزینه کم در Flash بسنجید، سپس برای بافت تجاری و پایداری نماهای طولانی به 2.5 Pro با کیفیت 1080p بروید.',
          },
        ],
      },
      prompts: {
        title: '4 الگوی پرامپت آماده برای تبدیل تصویر به ویدیو',
        subtitle: 'ساختارهای آزموده‌شده با @Image برای پرتره، تبلیغات فروشگاهی، استوری‌بورد و گذار کی‌فریم.',
        items: [
          {
            category: 'انیمیشن پرتره',
            title: 'تنفس سینمایی و حالات ظریف چهره',
            prompt: 'با استفاده از @Image1 به عنوان سوژه دقیق، به آرامی به سمت پنجره می‌چرخد در حالی که نور گرم عصر روی صورتش می‌تابد، لبخند ملایم، حرکت تارهای مو در نسیم، عمق میدان کم، دالی آرام 50 میلی‌متری.',
          },
          {
            category: 'تبلیغات فروشگاهی',
            title: 'چرخش حرفه‌ای محصول بدون اعوجاج',
            prompt: 'قفل کامل هویت بطری مراقبت پوست @Image1 و تمام نوشته‌های روی برچسب. روی سنگ تراورتن آفتابی با موج‌های ظریف آب، حرکت قوسی آرام 30 درجه‌ای، قطره‌های درخشان در نور حاشیه‌ای، حس لوکس تبلیغاتی.',
          },
          {
            category: 'چندمرجعی R2V',
            title: 'قفل هم‌زمان شخصیت، لباس و صحنه',
            prompt: 'قهرمان @Image1 با پالتوی بارانی @Image2 با گام‌های سریع از خط عابر پیاده خیس توکیو در @Image3 در شب عبور می‌کند، بازتاب نور روی آسفالت، نما تعقیبی متوسط ثابت با صدای محیطی باران.',
          },
          {
            category: 'فریم اول / آخر',
            title: 'گذار معماری از روز به شب',
            prompt: 'تایم‌لپس پیوسته و بالا رفتن آرام کرین از تراس کافه صبحگاهی @Image1 به خیابان عصرگاهی فانوس‌چراغ @Image2، محو حرکت طبیعی جمعیت و روشن شدن تدریجی چراغ‌های گرم تنگستن.',
          },
        ],
      },
      pitfalls: {
        title: 'اشتباهات رایج در تبدیل تصویر به ویدیو و راه‌حل آن‌ها',
        subtitle: 'پیش از هدر رفتن اعتبار، مشکل تغییر چهره، به‌هم‌ریختگی لوگو و لرزش دوربین را برطرف کنید.',
        items: [
          {
            problem: 'نوشته‌های روی برچسب محصول وسط کلیپ محو یا ناخوانا می‌شوند',
            cause: 'حرکت سریع شلاقی دوربین یا پیش‌نویس‌های کم‌کیفیت 480p خوانایی متن را از بین می‌برد.',
            fix: 'به 2.5 Pro با وضوح بومی 1080p بروید، سرعت دوربین را به حرکت آرام یا قوس 30 درجه محدود کنید و صریحاً بنویسید «متن جلویی @Image1 کاملاً حفظ شود».',
          },
          {
            problem: 'چهره شخصیت پس از 10 ثانیه در صحنه‌های چندنمایی تغییر می‌کند',
            cause: 'تنها یک عکس نیم‌رخ یا با نورپردازی تیره از پشت ارائه شده است.',
            fix: '2 تا 3 زاویه از یک چهره (@Image1 تمام‌رخ، @Image2 سه‌رخ) بارگذاری کنید و از چرخش‌های بسیار سریع سر پرهیز نمایید.',
          },
          {
            problem: 'ادغام ناخواسته میان اشیای بی‌ربط در صحنه',
            cause: 'بارگذاری بیش از 15 عکس ناسازگار بدون تعیین نقش دقیق هر @Image.',
            fix: 'نقش هر فایل را صریحاً نگاشت کنید: «چهره از @Image1، ژاکت از @Image2، نورپردازی از @Image3».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    hi: {
      badge: 'Seedance 2.5 इमेज टू वीडियो और R2V',
      highlights: ['अधिकतम 30 @Image रेफ़रेंस', 'फ़र्स्ट और लास्ट कीफ़्रेम लॉक', 'नेटिव 1080p • 4–30 सेकंड'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 इमेज टू वीडियो और 30-इमेज मल्टीमॉडल रेफ़रेंस वर्कफ़्लो का प्रीव्यू',
      builder: {
        placeholder: 'कैमरा मूवमेंट, सब्जेक्ट का एक्शन और @Image1 / @Image2 रेफ़रेंस लिखें...',
        helperText: 'नीचे से कोई प्रीसेट चुनें या प्रॉम्प्ट बदलें — लॉन्च पर क्लिक करते ही आपका प्रॉम्प्ट सीधे Seedance 2.5 Studio में खुल जाएगा।',
        modes: [
          {
            label: 'पोर्ट्रेट I2V',
            tag: 'सिंगल फ़ोटो',
            prompt: '@Image1 को हल्की हवा में उड़ते बालों, प्राकृतिक पलक झपकाने, गोल्डन-आवर रिम लाइटिंग और धीमे 35mm पुश-इन डॉली शॉट के साथ एनिमेट करें; चेहरे की पहचान 100% लॉक रखें, 1080p सिनेमैटिक।',
          },
          {
            label: 'प्रोडक्ट शोकेस',
            tag: 'ई-कॉमर्स',
            prompt: '@Image1 परफ़्यूम बॉटल के आकार और फ़्रंट लेबल के टेक्स्ट को बिल्कुल वैसा ही रखें; गीले काले स्लेट पर 45-डिग्री का धीमा टर्नटेबल ऑर्बिट, चमकती धुंध के कण और स्टूडियो रिम लाइट।',
          },
          {
            label: 'फ़र्स्ट → लास्ट फ़्रेम',
            tag: 'कीफ़्रेम मॉर्फ़',
            prompt: '@Image1 के बेडरूम सूर्योदय से @Image2 के रूफ़टॉप सिटी गोधूलि तक एक स्मूद और लगातार कैमरा ग्लाइड, सहज मैच-कट लाइटिंग शिफ़्ट, 12 सेकंड का फ़्लूइड मोशन।',
          },
          {
            label: 'मल्टी-एसेट R2V',
            tag: '30 @Image लॉक',
            prompt: '@Image1 का किरदार @Image2 के आउटफ़िट में @Image3 की बारिश से भीगी नियॉन गली में @Image4 का छाता लेकर चलता है, हैंडहेल्ड ट्रैकिंग शॉट और प्राकृतिक कदमों की आवाज़।',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 इमेज टू वीडियो और रेफ़रेंस स्पेसिफ़िकेशन',
        subtitle: 'Seedance 2.5 Pro, 2.5 Flash और 2.0 में इमेज लिमिट, कीफ़्रेम कंट्रोल और आउटपुट क्वालिटी की तुलना करें।',
        headers: ['क्षमता', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'अधिकतम रेफ़रेंस इमेज', pro25: '30 @Image तक (हर एक ≤30MB)', flash25: '10 @Image तक', v20: '9 इमेज तक' },
          { feature: 'कुल मल्टीमॉडल एसेट्स', pro25: '50 एसेट्स (इमेज + वीडियो + ऑडियो)', flash25: '12 एसेट्स तक', v20: '12 एसेट्स तक' },
          { feature: 'कीफ़्रेम कंट्रोल', pro25: 'फ़र्स्ट फ़्रेम + लास्ट फ़्रेम + @Image एंकर', flash25: 'फ़र्स्ट / लास्ट फ़्रेम', v20: 'फ़र्स्ट / लास्ट फ़्रेम' },
          { feature: 'सिंगल-क्लिप अवधि', pro25: '4s – 30s लगातार', flash25: '4s – 15s तेज़ ड्राफ़्ट', v20: '4s – 15s' },
          { feature: 'नेटिव आउटपुट और लेबल स्पष्टता', pro25: '1080p / 2K (साफ़ प्रोडक्ट टेक्स्ट)', flash25: '720p / 1080p तेज़ प्रीव्यू', v20: '1080p स्टैंडर्ड' },
        ],
      },
      steps: {
        title: 'Seedance 2.5 से 3 स्टेप्स में फ़ोटो एनिमेट करें',
        subtitle: 'पहले सब्जेक्ट की पहचान लॉक करें, फिर साफ़ शब्दों में कैमरा मोशन और फ़िज़िक्स तय करें।',
        items: [
          {
            title: 'साफ़ एंकर फ़ोटो अपलोड करें (@Image1–@Image30)',
            desc: 'अच्छी रोशनी वाले अनक्रॉप्ड पोर्ट्रेट या हाई-रिज़ॉल्यूशन प्रोडक्ट शॉट चुनें। हर इमेज की भूमिका साफ़ लिखें: चेहरे के लिए @Image1, आउटफ़िट के लिए @Image2, बैकग्राउंड के लिए @Image3।',
          },
          {
            title: 'कैमरा मोशन और फ़िज़िकल सीमाएँ बताएं',
            desc: 'एक स्पष्ट कैमरा मूव (स्लो पुश-इन, लॉक्ड ट्राइपॉड, हल्का ऑर्बिट) लिखें और बताएं कि क्या बिल्कुल नहीं बदलना चाहिए—जैसे पैकेजिंग टेक्स्ट, चेहरे की बनावट या कपड़े की टेक्सचर।',
          },
          {
            title: '2.5 Flash में ड्राफ़्ट, 2.5 Pro 1080p में फ़ाइनल करें',
            desc: 'कम खर्च वाले तेज़ 2.5 Flash में फ़्रेमिंग और टाइमिंग जांच लें, फिर कमर्शियल-ग्रेड शार्पनेस और लॉन्ग-शॉट स्थिरता के लिए 2.5 Pro 1080p पर स्विच करें।',
          },
        ],
      },
      prompts: {
        title: 'कॉपी करने के लिए तैयार 4 इमेज टू वीडियो प्रॉम्प्ट टेम्प्लेट्स',
        subtitle: 'पोर्ट्रेट, ई-कॉमर्स विज्ञापन, स्टोरीबोर्ड और सीमलेस कीफ़्रेम ट्रांज़िशन के लिए परखे गए @Image स्ट्रक्चर।',
        items: [
          {
            category: 'पोर्ट्रेट एनिमेशन',
            title: 'सिनेमैटिक पोर्ट्रेट और सूक्ष्म हाव-भाव',
            prompt: '@Image1 को बिल्कुल सटीक सब्जेक्ट रखते हुए, वह धीरे से खिड़की की ओर मुड़ती है जैसे दोपहर की गुनगुनी धूप उसके चेहरे पर पड़ती है, हल्की मुस्कान, हवा में हिलती बालों की लटें, शैलो डेप्थ ऑफ़ फ़ील्ड, 50mm लेंस स्लो डॉली-इन।',
          },
          {
            category: 'ई-कॉमर्स विज्ञापन',
            title: 'बिना विकृति के प्रोडक्ट हीरो स्पिन',
            prompt: '@Image1 स्किनकेयर बोतल और उस पर छपे सभी लेबल टेक्स्ट की सख्त पहचान लॉक करें। धूप से भरे ट्रैवर्टीन पत्थर पर हल्की पानी की लहरों के साथ रखें, 30-डिग्री धीमा आर्क कैमरा मूव, रिम लाइट में चमकती बूंदें, लक्ज़री कमर्शियल टोन।',
          },
          {
            category: 'मल्टी-रेफ़रेंस R2V',
            title: 'किरदार + आउटफ़िट + सीन लॉक',
            prompt: '@Image1 का मुख्य किरदार @Image2 का ट्रेंच कोट पहनकर रात में @Image3 की गीली टोक्यो क्रॉसवॉक को तेज़ी से पार करता है, डामर पर परछाइयां, स्थिर मीडियम ट्रैकिंग शॉट, बारिश की हल्की आवाज़।',
          },
          {
            category: 'फ़र्स्ट/लास्ट फ़्रेम',
            title: 'दिन से रात का आर्किटेक्चरल ट्रांज़िशन',
            prompt: '@Image1 की सुबह वाली कैफ़े टेरेस से @Image2 की लालटेन से रोशन शाम की गली तक सीमलेस टाइमलैप्स और धीमा क्रेन राइज़, भीड़ का प्राकृतिक मोशन ब्लर और धीरे-धीरे जलती गर्म टंगस्टन लाइट्स।',
          },
        ],
      },
      pitfalls: {
        title: 'इमेज टू वीडियो की आम गलतियाँ और सटीक समाधान',
        subtitle: 'क्रेडिट बर्बाद करने से पहले फ़ेस ड्रिफ़्ट, बिगड़े हुए लोगो और तेज़ कैमरा शेक को रोकें।',
        items: [
          {
            problem: 'शॉट के बीच में प्रोडक्ट लेबल का टेक्स्ट पिघल जाता है या धुंधला हो जाता है',
            cause: 'तेज़ व्हिप-पैन कैमरा या कम रिज़ॉल्यूशन 480p ड्राफ़्ट टेक्स्ट की स्पष्टता घटा देते हैं।',
            fix: '2.5 Pro नेटिव 1080p पर स्विच करें, कैमरा स्पीड को धीमे पुश-इन या 30° आर्क तक सीमित रखें और स्पष्ट लिखें: "@Image1 का फ़्रंट टेक्स्ट बिल्कुल वैसा ही रखें"।',
          },
          {
            problem: 'मल्टी-शॉट सीन में 10 सेकंड बाद किरदार का चेहरा बदलने लगता है',
            cause: 'सिर्फ़ एक साइड प्रोफ़ाइल या डार्क बैकलिट फ़ोटो अपलोड किया गया है।',
            fix: 'एक ही चेहरे के 2–3 एंगल दें (@Image1 फ़्रंट, @Image2 3/4 व्यू) और तेज़ सिर घुमाने से बचें।',
          },
          {
            problem: 'अलग-अलग ऑब्जेक्ट्स आपस में अजीब तरह से मॉर्फ़ हो जाते हैं',
            cause: '15+ अलग स्टाइल की फ़ोटो बिना यह बताए अपलोड करना कि कौन-सी @Image का क्या काम है।',
            fix: 'हर फ़ाइल की भूमिका साफ़ लिखें: "चेहरा @Image1 से, जैकेट @Image2 से, लाइटिंग @Image3 से"।',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    id: {
      badge: 'Seedance 2.5 Image to Video & R2V',
      highlights: ['Hingga 30 Referensi @Image', 'Kunci Frame Awal & Akhir', 'Native 1080p • 4–30 Detik'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Pratinjau alur kerja Seedance 2.5 Image to Video dan referensi multimodal 30 gambar',
      builder: {
        placeholder: 'Jelaskan gerak kamera, aksi subjek, dan referensi @Image1 / @Image2...',
        helperText: 'Pilih preset di bawah atau sesuaikan prompt Anda — klik luncurkan untuk membawa prompt langsung ke Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Potret I2V',
            tag: 'Satu Foto',
            prompt: 'Animasikan @Image1 dengan hembusan angin lembut pada rambut, kedipan mata alami, rim light keemasan senja, dolly push-in lambat 35mm, jaga identitas wajah tetap 100% terkunci, sinematik 1080p.',
          },
          {
            label: 'Showcase Produk',
            tag: 'E-Commerce',
            prompt: 'Jaga bentuk botol parfum @Image1 dan seluruh teks label depan tetap utuh; orbit turntable lambat 45 derajat di atas batu slate hitam basah, partikel kabut berkilau, pencahayaan rim studio.',
          },
          {
            label: 'Frame Awal → Akhir',
            tag: 'Morph Keyframe',
            prompt: 'Gerak kamera mulus tanpa putus dari matahari terbit di kamar tidur @Image1 menuju senja kota di atap gedung @Image2, transisi pencahayaan match-cut halus, gerakan mengalir 12 detik.',
          },
          {
            label: 'Multi-Aset R2V',
            tag: 'Kunci 30 @Image',
            prompt: 'Karakter dari @Image1 mengenakan pakaian dari @Image2 berjalan melewati gang neon hujan dari @Image3 sambil memegang payung dari @Image4, handheld tracking shot, audio langkah kaki alami.',
          },
        ],
      },
      specs: {
        title: 'Spesifikasi Seedance 2.5 Image to Video & Referensi',
        subtitle: 'Bandingkan batas gambar referensi, kontrol keyframe, dan kualitas output di Seedance 2.5 Pro, 2.5 Flash, dan 2.0.',
        headers: ['Kemampuan', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Maks Gambar Referensi', pro25: 'Hingga 30 @Image (≤30MB/file)', flash25: 'Hingga 10 @Image', v20: 'Hingga 9 gambar' },
          { feature: 'Total Aset Multimodal', pro25: '50 aset (Gambar + Video + Audio)', flash25: 'Hingga 12 aset', v20: 'Hingga 12 aset' },
          { feature: 'Kontrol Keyframe', pro25: 'Frame Awal + Akhir + Anchor @Image', flash25: 'Frame Awal / Akhir', v20: 'Frame Awal / Akhir' },
          { feature: 'Durasi per Klip', pro25: '4s – 30s kontinu', flash25: '4s – 15s draf cepat', v20: '4s – 15s' },
          { feature: 'Output Native & Ketajaman Label', pro25: '1080p / 2K (teks produk tajam)', flash25: '720p / 1080p pratinjau cepat', v20: '1080p standar' },
        ],
      },
      steps: {
        title: 'Cara Menggerakkan Foto dengan Seedance 2.5 dalam 3 Langkah',
        subtitle: 'Kunci identitas subjek terlebih dahulu, lalu arahkan fisika kamera dengan kalimat yang ringkas dan jelas.',
        items: [
          {
            title: 'Unggah Foto Anchor yang Jernih (@Image1–@Image30)',
            desc: 'Pilih potret depan tanpa terpotong dengan pencahayaan baik atau foto produk beresolusi tinggi. Tetapkan peran tiap file: @Image1 untuk wajah, @Image2 untuk pakaian, @Image3 untuk latar.',
          },
          {
            title: 'Tentukan Gerak Kamera & Batasan Fisik',
            desc: 'Sebutkan satu gerak kamera utama (push-in lambat, tripod statis, orbit lembut) serta elemen yang wajib tetap sama—seperti tipografi kemasan, struktur wajah, atau tekstur kain.',
          },
          {
            title: 'Uji di 2.5 Flash, Finalisasi di 2.5 Pro 1080p',
            desc: 'Validasi komposisi dan ritme gerak di 2.5 Flash yang cepat dan hemat kredit, lalu beralih ke 2.5 Pro 1080p untuk ketajaman komersial dan stabilitas shot panjang.',
          },
        ],
      },
      prompts: {
        title: '4 Template Prompt Image to Video Siap Pakai',
        subtitle: 'Struktur referensi @Image yang teruji untuk potret, iklan e-commerce, storyboard, dan transisi keyframe mulus.',
        items: [
          {
            category: 'Animasi Potret',
            title: 'Napas Sinematik & Ekspresi Mikro',
            prompt: 'Menggunakan @Image1 sebagai subjek persis, ia menoleh perlahan ke arah jendela saat cahaya sore hangat menyapu wajahnya, senyum lembut, helai rambut bergerak ditiup angin tipis, depth of field dangkal, dolly-in lambat lensa 50mm.',
          },
          {
            category: 'Iklan E-Commerce',
            title: 'Putaran Hero Produk Tanpa Distorsi',
            prompt: 'Kunci ketat identitas botol skincare @Image1 dan seluruh teks label tercetak. Letakkan di atas batu travertine bermandikan cahaya dengan riak air halus, gerak kamera arc lambat 30 derajat, tetesan air berkilau dengan nuansa iklan mewah.',
          },
          {
            category: 'Multi-Referensi R2V',
            title: 'Kunci Karakter + Outfit + Adegan',
            prompt: 'Protagonis dari @Image1 memakai mantel trench dari @Image2 berjalan cepat melintasi penyeberangan Tokyo yang basah di @Image3 pada malam hari, pantulan di aspal, tracking shot medium stabil, audio suasana hujan.',
          },
          {
            category: 'Frame Awal/Akhir',
            title: 'Transisi Arsitektur Siang ke Malam',
            prompt: 'Timelapse kontinu mulus dengan kamera crane naik perlahan dari teras kafe pagi @Image1 ke jalanan malam berlentera @Image2, motion blur keramaian alami, lampu tungsten hangat menyala perlahan.',
          },
        ],
      },
      pitfalls: {
        title: 'Kesalahan Umum Image-to-Video & Solusi Tepatnya',
        subtitle: 'Atasi wajah berubah, logo melengkung, dan kamera goyang sebelum membuang kredit.',
        items: [
          {
            problem: 'Teks label produk meleleh atau rusak di tengah klip',
            cause: 'Gerakan whip pan cepat atau draf resolusi rendah 480p melewati batas keterbacaan.',
            fix: 'Pindah ke 2.5 Pro native 1080p, batasi kecepatan kamera ke push-in lambat atau arc 30°, dan tulis tegas: "pertahankan tipografi depan @Image1 secara persis".',
          },
          {
            problem: 'Wajah karakter melenceng setelah 10 detik di adegan multi-shot',
            cause: 'Hanya memberikan satu foto samping atau foto gelap dengan backlight.',
            fix: 'Sediakan 2–3 sudut wajah yang sama (@Image1 depan, @Image2 sudut 3/4) dan hindari putaran kepala yang terlalu cepat.',
          },
          {
            problem: 'Objek yang tidak berkaitan ikut berubah atau menyatu',
            cause: 'Memasukkan lebih dari 15 foto gaya yang bertentangan tanpa menjelaskan peran tiap @Image.',
            fix: 'Petakan setiap file secara eksplisit: "wajah dari @Image1, jaket dari @Image2, pencahayaan dari @Image3".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    ms: {
      badge: 'Seedance 2.5 Imej ke Video & R2V',
      highlights: ['Sehingga 30 Rujukan @Image', 'Kunci Bingkai Awal & Akhir', 'Asli 1080p • 4–30 Saat'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Pratonton aliran kerja Seedance 2.5 Imej ke Video dan rujukan multimodal 30 gambar',
      builder: {
        placeholder: 'Terangkan pergerakan kamera, aksi subjek, dan rujukan @Image1 / @Image2...',
        helperText: 'Pilih pratetap di bawah atau ubah suai prompt anda — klik lancar untuk membawa prompt terus ke Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Potret I2V',
            tag: 'Satu Foto',
            prompt: 'Animasikan @Image1 dengan tiupan angin lembut pada rambut, kelipan mata semula jadi, rim light keemasan senja, dolly push-in perlahan 35mm, kekalkan identiti wajah 100% terkunci, sinematik 1080p.',
          },
          {
            label: 'Paparan Produk',
            tag: 'E-Dagang',
            prompt: 'Kekalkan geometri botol minyak wangi @Image1 dan semua teks label hadapan dengan tepat; orbit meja pusing perlahan 45 darjah di atas batu slate hitam basah, zarah kabus berkilauan, cahaya rim studio.',
          },
          {
            label: 'Bingkai Awal → Akhir',
            tag: 'Morf Keyframe',
            prompt: 'Luncuran kamera berterusan yang lancar dari matahari terbit di bilik tidur @Image1 ke senja bandar di bumbung @Image2, peralihan cahaya match-cut yang halus, pergerakan mengalir 12 saat.',
          },
          {
            label: 'Multi-Aset R2V',
            tag: 'Kunci 30 @Image',
            prompt: 'Watak dari @Image1 memakai pakaian dari @Image2 berjalan melalui lorong neon hujan dari @Image3 sambil memegang payung dari @Image4, syot penjejakan pegang tangan, audio tapak kaki semula jadi.',
          },
        ],
      },
      specs: {
        title: 'Spesifikasi Seedance 2.5 Imej ke Video & Rujukan',
        subtitle: 'Bandingkan had imej rujukan, kawalan keyframe, dan kualiti output merentas Seedance 2.5 Pro, 2.5 Flash, dan 2.0.',
        headers: ['Keupayaan', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Imej Rujukan Maksimum', pro25: 'Sehingga 30 @Image (≤30MB setiap satu)', flash25: 'Sehingga 10 @Image', v20: 'Sehingga 9 imej' },
          { feature: 'Jumlah Aset Multimodal', pro25: '50 aset (Imej + Video + Audio)', flash25: 'Sehingga 12 aset', v20: 'Sehingga 12 aset' },
          { feature: 'Kawalan Keyframe', pro25: 'Bingkai Awal + Akhir + Sauh @Image', flash25: 'Bingkai Awal / Akhir', v20: 'Bingkai Awal / Akhir' },
          { feature: 'Tempoh Satu Klip', pro25: '4s – 30s berterusan', flash25: '4s – 15s draf pantas', v20: '4s – 15s' },
          { feature: 'Output Asli & Ketajaman Label', pro25: '1080p / 2K (teks produk jelas)', flash25: '720p / 1080p pratonton pantas', v20: '1080p standard' },
        ],
      },
      steps: {
        title: 'Cara Menggerakkan Foto dengan Seedance 2.5 dalam 3 Langkah',
        subtitle: 'Kunci identiti subjek dahulu, kemudian arahkan fizik kamera dengan bahasa semula jadi yang jelas.',
        items: [
          {
            title: 'Muat Naik Foto Sauh yang Jelas (@Image1–@Image30)',
            desc: 'Pilih potret hadapan yang terang dan tidak terpotong atau foto produk beresolusi tinggi. Tetapkan peranan setiap fail: @Image1 untuk wajah, @Image2 untuk pakaian, @Image3 untuk latar.',
          },
          {
            title: 'Nyatakan Pergerakan Kamera & Kekangan Fizikal',
            desc: 'Sebutkan satu pergerakan kamera yang jelas (push-in perlahan, tripod terkunci, orbit lembut) serta perkara yang wajib kekal sama—seperti tipografi pembungkusan, struktur wajah, atau tekstur fabrik.',
          },
          {
            title: 'Draf dalam 2.5 Flash, Muktamadkan dalam 2.5 Pro 1080p',
            desc: 'Sahkan komposisi dan masa pergerakan dalam 2.5 Flash yang pantas dan menjimatkan, kemudian beralih ke 2.5 Pro 1080p untuk ketajaman komersial dan kestabilan syot panjang.',
          },
        ],
      },
      prompts: {
        title: '4 Templat Prompt Imej ke Video Sedia Disalin',
        subtitle: 'Struktur rujukan @Image yang terbukti berkesan untuk potret, iklan e-dagang, papan cerita, dan peralihan keyframe.',
        items: [
          {
            category: 'Animasi Potret',
            title: 'Nafas Sinematik & Mikro-Ekspresi',
            prompt: 'Menggunakan @Image1 sebagai subjek tepat, dia menoleh perlahan ke arah tingkap ketika cahaya petang hangat menyinari wajahnya, senyuman lembut, helaian rambut beralun ditiup angin, kedalaman medan cetek, dolly-in perlahan lensa 50mm.',
          },
          {
            category: 'Iklan E-Dagang',
            title: 'Putaran Hero Produk Tanpa Herotan',
            prompt: 'Kunci ketat identiti botol penjagaan kulit @Image1 dan semua teks label bercetak. Letakkan di atas batu travertine bercahaya dengan riak air halus, gerak kamera arc perlahan 30 darjah, titisan air berkilau gaya iklan mewah.',
          },
          {
            category: 'Multi-Rujukan R2V',
            title: 'Kunci Watak + Pakaian + Adegan',
            prompt: 'Protagonis dari @Image1 memakai kot trench dari @Image2 berjalan pantas melintasi lintasan pejalan kaki Tokyo yang basah di @Image3 pada waktu malam, pantulan pada asfalt, syot penjejakan sederhana stabil, audio suasana hujan.',
          },
          {
            category: 'Bingkai Awal/Akhir',
            title: 'Peralihan Seni Bina Siang ke Malam',
            prompt: 'Timelapse berterusan lancar dengan kamera kren naik perlahan dari teres kafe pagi @Image1 ke jalan malam berlampu tanglung @Image2, kabur gerakan orang ramai semula jadi, lampu tungsten hangat menyala perlahan.',
          },
        ],
      },
      pitfalls: {
        title: 'Kesilapan Lazim Imej ke Video & Penyelesaian Tepat',
        subtitle: 'Elakkan wajah berubah, logo herot, dan gegaran kamera sebelum membazirkan kredit.',
        items: [
          {
            problem: 'Teks label produk cair atau menjadi tidak terbaca di pertengahan syot',
            cause: 'Pergerakan whip pan yang laju atau draf resolusi rendah 480p menjejaskan kejelasan huruf.',
            fix: 'Beralih ke 2.5 Pro asli 1080p, hadkan kelajuan kamera kepada push-in perlahan atau arc 30°, dan tulis dengan jelas: "kekalkan tipografi hadapan @Image1 dengan tepat".',
          },
          {
            problem: 'Wajah watak berubah selepas 10 saat dalam adegan berbilang syot',
            cause: 'Hanya satu gambar profil sisi atau gambar gelap dengan cahaya belakang disediakan.',
            fix: 'Sediakan 2–3 sudut wajah yang sama (@Image1 hadapan, @Image2 pandangan 3/4) dan elakkan pusingan kepala terlalu laju.',
          },
          {
            problem: 'Objek yang tidak berkaitan berubah bentuk secara tidak diingini',
            cause: 'Memasukkan lebih 15 foto gaya bercanggah tanpa menyatakan peranan setiap @Image.',
            fix: 'Petakan setiap fail dengan jelas: "wajah dari @Image1, jaket dari @Image2, pencahayaan dari @Image3".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
  },
  'video-editor': {
    ar: {
      badge: 'Seedance 2.5 محرّر الفيديو والتمديد (Edit & Extend)',
      highlights: ['تعديل موضعي فوري', 'تمديد سلس حتى 30 ثانية', 'الحفاظ على الكاميرا والإضاءة'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'معاينة محرّر الفيديو بالذكاء الاصطناعي في Seedance 2.5 للتعديل الموضعي وتمديد المقاطع بسلاسة',
      builder: {
        placeholder: 'صِف ما تريد استبداله في @Video1 أو كيف تريد تمديد نهاية المشهد...',
        helperText: 'اختر قالب Edit أو Extend أدناه، وعدّل الوصف، ثم انتقل مباشرة إلى استوديو Seedance 2.5.',
        modes: [
          {
            label: 'تبديل الملابس / الغرض',
            tag: 'تعديل موضعي',
            prompt: 'حافظ على حركة الكاميرا ووضعية الشخصية وإضاءة @Video1 مطابقة تمامًا؛ استبدل السترة فقط بسترة الجلد الحمراء من @Image1 مع ثنيات قماش طبيعية.',
          },
          {
            label: 'استبدال الخلفية',
            tag: 'تغيير المشهد',
            prompt: 'حافظ على حركة المتحدث وتوقيته وحركة الشفاه من @Video1 بدقة؛ استبدل خلفية المكتب بسلاسة بالاستوديو البسيط المضاء بالشمس في @Image1 مع مطابقة إضاءة الحواف.',
          },
          {
            label: 'تمديد سلس حتى 30 ثانية',
            tag: 'Extend فيديو',
            prompt: 'مدّد @Video1 بسلاسة من إطاره الأخير لمدة 10 ثوانٍ إضافية: تستمر الكاميرا في التراجع بنعومة لكشف الميناء المزدحم وقت الغروب مع مطابقة تدريج الألوان وصوت المحيط.',
          },
          {
            label: 'إعادة توزيع الصوت وإضافة SFX',
            tag: 'تعديل صوتي',
            prompt: 'أبقِ جميع العناصر البصرية في @Video1 دون تغيير؛ استبدل الموسيقى بإيقاع لو-فاي مبهج من @Audio1 وأضف مؤثرات صبّ الإسبرسو وأحاديث المقهى المتزامنة مع الحركة.',
          },
        ],
      },
      specs: {
        title: 'قدرات محرّر الفيديو وتمديده (Edit & Extend) في Seedance 2.5',
        subtitle: 'لماذا يغنيك التعديل الموضعي والتمديد الأصلي عن إعادة التوليد الكامل المكلف.',
        headers: ['المسار', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'التعديل الموضعي داخل اللقطة', pro25: 'تبديل الملابس أو الأغراض أو الخلفية أو الصوت عبر @Video1', flash25: 'تعديلات معاينة سريعة', v20: 'محدود ويتطلب إعادة توليد' },
          { feature: 'التمديد السلس للفيديو', pro25: 'تمديد متماسك حتى 30 ثانية إجمالية', flash25: 'تمديد حتى 15 ثانية', v20: 'ربط إطارات أساسي' },
          { feature: 'نقل الحركة وزاوية الكاميرا', pro25: 'حتى 10 مراجع @Video للحركة والتصوير', flash25: 'حتى 3 مراجع @Video', v20: 'حتى 3 مراجع @Video' },
          { feature: 'اتساق الإضاءة والألوان', pro25: 'مطابقة تلقائية لإضاءة المشهد والحبيبات', flash25: 'اتساق قياسي', v20: 'غالبًا يحتاج تصحيح ألوان يدوي' },
          { feature: 'إعادة مزامنة الصوت والصورة', pro25: 'تعديل SFX / الموسيقى دون كسر مزامنة الشفاه', flash25: 'مزامنة مؤثرات أساسية', v20: 'مونتاج منفصل بعد الإنتاج' },
        ],
      },
      steps: {
        title: 'عدّل أو مدّد أي مقطع فيديو في 3 خطوات',
        subtitle: 'أصلح تفصيلة واحدة فقط بدلًا من المخاطرة بتوليد مقطع جديد بالكامل من الصفر.',
        items: [
          {
            title: 'ارفع مقطعك الأساسي باسم @Video1',
            desc: 'أضف توليد Seedance سابقًا أو لقطة مصوّرة واقعية (حتى 15 ثانية) كمرجع @Video1، مع أي عنصر بديل باسم @Image1 أو @Audio1.',
          },
          {
            title: 'حدّد «الحفاظ على» مقابل «التغيير» بوضوح',
            desc: 'ثبّت عناصر المشهد أولًا («حافظ على مسار الكاميرا والوجه والإضاءة من @Video1»)، ثم سمِّ التعديل المستهدف وحده («استبدل الكوب فقط بـ @Image1»).',
          },
          {
            title: 'مدّد حتى 30 ثانية أو صدّر بدقة 1080p نظيفة',
            desc: 'بعد تثبيت التعديل، نفّذ تمريرة Extend سلسة من الإطار الأخير لإكمال اللقطة دون قفزات قطع أو تغيّر في الألوان.',
          },
        ],
      },
      prompts: {
        title: '4 قوالب أوامر جاهزة لتعديل الفيديو وتمديده',
        subtitle: 'هياكل مجرّبة لتبديل الملابس، وإدراج المنتجات، وتمديد المشاهد، ونسخ حركة الكاميرا.',
        items: [
          {
            category: 'تبديل الملابس',
            title: 'تغيير الزي دون إفساد الحركة',
            prompt: 'حافظ على حركة الراقص ووجهه وإضاءة الاستوديو ومسار الكاميرا المحمولة من @Video1 دون تغيير بنسبة 100%؛ استبدل السترة ذات القبعة فقط بسترة بومبر معدنية فضية من @Image1.',
          },
          {
            category: 'استبدال المنتج',
            title: 'تغيير غرض إعلاني في لقطة حقيقية',
            prompt: 'حافظ على كل إيماءة وانعكاس على الطاولة في @Video1؛ استبدل الزجاجة البيضاء الفارغة التي يحملها الممثل بالزجاجة ذات العلامة التجارية من @Image1 مع ملصق مقروء وظلال واقعية.',
          },
          {
            category: 'تمديد سلس',
            title: 'إكمال الحدث بعد ثانية 15',
            prompt: 'أكمل @Video1 بسلاسة من الإطار الأخير: يفتح البطل الباب الخشبي الثقيل ويخطو إلى شرفة جبلية مكسوة بالثلج بينما تتبعه الكاميرا من فوق الكتف، مع حبيبات فيلم ثابتة وصوت رياح باردة.',
          },
          {
            category: 'نقل الكاميرا',
            title: 'نسخ حركة كاميرا احترافية على عنصر جديد',
            prompt: 'انسخ نفس حركة الالتفاف السريع المنخفضة والتقريب الإيقاعي في @Video1، لكن استبدل العنصر والمكان بالسيارة الرياضية من @Image1 وهي تتسابق عبر نفق النيون في @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'أخطاء تعديل الفيديو وتمديده وكيفية تجنبها',
        subtitle: 'تفادَ قفزات القطع، وتغيّر درجات الألوان، وتشوه الخلفية غير المقصود.',
        items: [
          {
            problem: 'إعادة توليد المشهد بالكامل بدلًا من تعديل غرض واحد',
            cause: 'الوصف يذكر العنصر الجديد فقط دون تثبيت كاميرا وتكوين @Video1.',
            fix: 'ابدأ دائمًا بجملة: «حافظ على حركة الكاميرا والإضاءة والخلفية في @Video1 كما هي؛ غيّر فقط...».',
          },
          {
            problem: 'ظهور فاصل واضح أو قفزة سطوع عند تمديد المقطع',
            cause: 'طلب تغيير مفاجئ في الإضاءة أو وقت اليوم عند إطار الوصل.',
            fix: 'حافظ على نفس الإضاءة والبعد البؤري عند نقطة الانتقال، ودع الكاميرا تنساب باستمرار بدلًا من القطع.',
          },
          {
            problem: 'نقل الحركة يبدو جامدًا على بنية جسم مختلفة',
            cause: 'المقطع المصدري @Video1 يحتوي على تمويه حركة قوي أو أطراف محجوبة.',
            fix: 'استخدم مرجع @Video1 واضحًا وحادًا بحواف جسم مكشوفة وحركة رئيسية واحدة أو اثنتين فقط.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    fa: {
      badge: 'Seedance 2.5 ویرایشگر ویدیو و تمدید (Edit & Extend)',
      highlights: ['ویرایش موضعی دقیق', 'تمدید پیوسته تا 30 ثانیه', 'حفظ دوربین و نورپردازی'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'پیش‌نمایش ویرایشگر ویدیو هوش مصنوعی Seedance 2.5 برای ویرایش موضعی و تمدید یکپارچه کلیپ',
      builder: {
        placeholder: 'بنویسید چه بخشی از @Video1 جایگزین شود یا پایان صحنه چطور ادامه یابد...',
        helperText: 'یکی از الگوهای Edit یا Extend زیر را برگزینید، پرامپت را تنظیم کنید و مستقیم وارد استودیو Seedance 2.5 شوید.',
        modes: [
          {
            label: 'تعویض لباس / اکسسوری',
            tag: 'ویرایش موضعی',
            prompt: 'حرکت دقیق دوربین، ژست سوژه و نورپردازی @Video1 را حفظ کن؛ فقط ژاکت سوژه را با ژاکت چرم قرمز از @Image1 همراه با چین‌وچروک طبیعی پارچه جایگزین کن.',
          },
          {
            label: 'جایگزینی پس‌زمینه',
            tag: 'تغییر صحنه',
            prompt: 'حرکت، زمان‌بندی و حرکت لب‌های گوینده در @Video1 را دقیقاً نگه دار؛ پس‌زمینه دفتر را به‌نرمی با استودیوی مینیمال آفتابی در @Image1 و نور حاشیه‌ای هم‌خوان عوض کن.',
          },
          {
            label: 'تمدید پیوسته 30 ثانیه‌ای',
            tag: 'Extend ویدیو',
            prompt: '@Video1 را از فریم آخر به مدت 10 ثانیه دیگر بدون پرش ادامه بده: دوربین آرام عقب می‌کشد تا بندر شلوغ در غروب نمایان شود، با همان اصلاح رنگ و صدای محیطی دریا.',
          },
          {
            label: 'بازآفرینی صدا و افزودن SFX',
            tag: 'ویرایش صوتی',
            prompt: 'تمام تصویر @Video1 بدون تغییر بماند؛ موسیقی را با بیت شاد لو-فای @Audio1 جایگزین کن و افکت ریختن اسپرسو و همهمه کافه را هماهنگ با حرکت‌ها اضافه کن.',
          },
        ],
      },
      specs: {
        title: 'قابلیت‌های Edit & Extend ویدیو در Seedance 2.5',
        subtitle: 'چرا ویرایش موضعی و تمدید بومی جایگزین رندرهای دوباره و پرهزینه می‌شود.',
        headers: ['فرآیند', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'ویرایش موضعی درون‌صحنه‌ای', pro25: 'تعویض لباس، شیء، پس‌زمینه یا صدا با @Video1', flash25: 'پیش‌نمایش سریع ویرایش', v20: 'محدود و نیازمند رندر مجدد' },
          { feature: 'تمدید یکپارچه ویدیو', pro25: 'تمدید روان تا مجموع 30 ثانیه', flash25: 'تمدید تا 15 ثانیه', v20: 'زنجیره‌سازی ساده فریم‌ها' },
          { feature: 'انتقال حرکت و دوربین', pro25: 'تا 10 مرجع @Video برای حرکت و طراحی نما', flash25: 'تا 3 مرجع @Video', v20: 'تا 3 مرجع @Video' },
          { feature: 'تداوم نور و رنگ', pro25: 'تطبیق خودکار نور صحنه و گرین فیلم', flash25: 'تداوم استاندارد', v20: 'معمولاً نیازمند اصلاح رنگ دستی' },
          { feature: 'همگام‌سازی مجدد صدا و تصویر', pro25: 'دوبله SFX / موسیقی بدون به هم زدن لیپ‌سینک', flash25: 'همگام‌سازی پایه SFX', v20: 'تدوین جداگانه پس از تولید' },
        ],
      },
      steps: {
        title: 'ویرایش یا تمدید هر کلیپ ویدیویی در 3 گام',
        subtitle: 'به‌جای ریسک ساخت دوباره از صفر، فقط یک جزئیات را دقیق اصلاح کنید.',
        items: [
          {
            title: 'بارگذاری ویدیوی پایه به عنوان @Video1',
            desc: 'یک ویدیوی ساخته‌شده با Seedance یا فیلم واقعی (تا 15 ثانیه) را به عنوان @Video1 و فایل جایگزین را به عنوان @Image1 یا @Audio1 وارد کنید.',
          },
          {
            title: 'تعیین شفاف بخش‌های «ثابت» و «تغییر»',
            desc: 'ابتدا پایداری را قفل کنید («مسیر دوربین، چهره و نورپردازی @Video1 ثابت بماند»)، سپس تنها تغییر هدف را نام ببرید («فقط لیوان را با @Image1 عوض کن»).',
          },
          {
            title: 'تمدید تا 30 ثانیه یا خروجی تمیز 1080p',
            desc: 'پس از تأیید ویرایش، یک مرحله Extend یکپارچه از فریم آخر اجرا کنید تا روایت بدون پرش و تغییر رنگ کامل شود.',
          },
        ],
      },
      prompts: {
        title: '4 پرامپت آماده برای ویرایش و تمدید ویدیو',
        subtitle: 'ساختارهای آزموده‌شده برای تعویض لباس، جایگزینی محصول، ادامه صحنه و کپی حرکت دوربین.',
        items: [
          {
            category: 'تعویض لباس',
            title: 'تغییر پوشاک بدون برهم زدن حرکت',
            prompt: 'حرکت بدن رقصنده، چهره، نور استودیو و مسیر دوربین دستی @Video1 را 100% دست‌نخورده نگه دار؛ فقط هودی را با کاپشن بامبر نقره‌ای متالیک @Image1 عوض کن.',
          },
          {
            category: 'تعویض محصول',
            title: 'جایگزینی شیء تبلیغاتی در فیلم واقعی',
            prompt: 'همه حرکات دست و بازتاب روی میز را در @Video1 حفظ کن؛ بطری سفید ساده دست بازیگر را با بطری برنددار @Image1 طوری عوض کن که برچسب خوانا و سایه‌ها طبیعی باشند.',
          },
          {
            category: 'تمدید پیوسته',
            title: 'ادامه داستان پس از ثانیه 15',
            prompt: '@Video1 را از آخرین فریم به‌نرمی ادامه بده: قهرمان درِ چوبی سنگین را باز می‌کند و به بالکن کوهستانی برفی پا می‌گذارد، دوربین از روی شانه تعقیبش می‌کند، با همان گرین فیلم و صدای باد سرد.',
          },
          {
            category: 'انتقال دوربین',
            title: 'کپی حرکت حرفه‌ای دوربین روی سوژه جدید',
            prompt: 'دقیقاً ریتم ویپ‌پن زاویه پایین و زوم-این @Video1 را بازتولید کن، اما سوژه و لوکیشن را با خودروی اسپرت @Image1 در حال عبور از تونل نئونی @Image2 جایگزین کن.',
          },
        ],
      },
      pitfalls: {
        title: 'خطاهای رایج ویرایش و تمدید ویدیو و راه‌حل‌ها',
        subtitle: 'از پرش تصویر، تغییر اصلاح رنگ و اعوجاج ناخواسته پس‌زمینه جلوگیری کنید.',
        items: [
          {
            problem: 'کل صحنه به‌جای ویرایش یک شیء از نو تولید می‌شود',
            cause: 'پرامپت تنها شیء جدید را توصیف می‌کند بدون این‌که دوربین و چیدمان @Video1 را قفل کند.',
            fix: 'همیشه با این جمله شروع کنید: «حرکت دوربین، نورپردازی و پس‌زمینه @Video1 بدون تغییر بماند؛ فقط... را عوض کن».',
          },
          {
            problem: 'ایجاد درز محسوس یا تغییر ناگهانی روشنایی هنگام تمدید کلیپ',
            cause: 'درخواست تغییر شدید نور یا زمان روز دقیقاً در نقطه اتصال.',
            fix: 'نورپردازی و فاصله کانونی لنز را در نقطه گذار ثابت نگه دارید و به جای کات، حرکت پیوسته دوربین را حفظ کنید.',
          },
          {
            problem: 'انتقال حرکت روی فرم بدنی متفاوت خشک به نظر می‌رسد',
            cause: 'ویدیوی مرجع @Video1 دارای تاری حرکتی شدید یا اندام‌های پوشیده است.',
            fix: 'از مرجع @Video1 واضح با سیلوئت باز و فقط 1 تا 2 حرکت اصلی استفاده کنید.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    hi: {
      badge: 'Seedance 2.5 वीडियो एडिटर और एक्सटेंड (Edit & Extend)',
      highlights: ['इन-प्लेस लोकल एडिट', '30 सेकंड तक सीमलेस एक्सटेंड', 'कैमरा और लाइटिंग सुरक्षित'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 AI वीडियो एडिटर के इन-प्लेस एडिट और सीमलेस क्लिप एक्सटेंडर का प्रीव्यू',
      builder: {
        placeholder: 'बताएं कि @Video1 में क्या बदलना है या अंतिम सीन को कैसे बढ़ाना है...',
        helperText: 'नीचे से कोई Edit या Extend प्रीसेट चुनें, प्रॉम्प्ट बदलें और सीधे Seedance 2.5 Studio में लॉन्च करें।',
        modes: [
          {
            label: 'आउटफ़िट / प्रॉप बदलें',
            tag: 'इन-प्लेस एडिट',
            prompt: '@Video1 का सटीक कैमरा मूवमेंट, सब्जेक्ट का पोज़ और लाइटिंग बिल्कुल वैसा ही रखें; केवल सब्जेक्ट की जैकेट को @Image1 की लाल लेदर जैकेट से बदलें, प्राकृतिक कपड़े की सिलवटों के साथ।',
          },
          {
            label: 'बैकग्राउंड बदलें',
            tag: 'सीन स्वैप',
            prompt: '@Video1 से वक्ता का सटीक मोशन, टाइमिंग और लिप मूवमेंट सुरक्षित रखें; ऑफ़िस बैकग्राउंड को @Image1 के धूप वाले मिनिमलिस्ट स्टूडियो से मैचिंग रिम लाइट के साथ बदलें।',
          },
          {
            label: 'सीमलेस 30s एक्सटेंड',
            tag: 'वीडियो Extend',
            prompt: '@Video1 को उसके अंतिम फ़्रेम से 10 और सेकंड तक सीमलेस बढ़ाएं: कैमरा धीरे-धीरे पीछे हटते हुए सूर्यास्त पर चहल-पहल भरे बंदरगाह को दिखाता है, समान कलर ग्रेड और समुद्र की आवाज़ के साथ।',
          },
          {
            label: 'री-स्कोर और SFX जोड़ें',
            tag: 'ऑडियो एडिट',
            prompt: '@Video1 के सभी विज़ुअल्स अपरिवर्तित रखें; साउंडट्रैक को @Audio1 की अपबीट लो-फ़ाई बीट से बदलें और एक्शन से सिंक की हुई एस्प्रेसो डालने व कैफ़े चर्चा की ध्वनियाँ जोड़ें।',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 वीडियो Edit और Extend क्षमताएँ',
        subtitle: 'जानिए क्यों इन-प्लेस एडिटिंग और नेटिव क्लिप एक्सटेंशन महंगे फ़ुल री-रेंडर की जगह ले लेते हैं।',
        headers: ['वर्कफ़्लो', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'इन-प्लेस लोकल एडिट', pro25: '@Video1 में कपड़े, ऑब्जेक्ट, बैकग्राउंड या ऑडियो बदलें', flash25: 'तेज़ लोकल प्रीव्यू एडिट', v20: 'सीमित री-रेंडर आवश्यक' },
          { feature: 'सीमलेस वीडियो एक्सटेंड', pro25: 'कुल 30s तक निरंतर क्लिप विस्तार', flash25: '15s तक एक्सटेंड', v20: 'बेसिक फ़्रेम चेनिंग' },
          { feature: 'मोशन / कैमरा ट्रांसफ़र', pro25: 'अधिकतम 10 @Video मोशन और कोरियोग्राफ़ी रेफ़रेंस', flash25: 'अधिकतम 3 @Video रेफ़रेंस', v20: 'अधिकतम 3 @Video रेफ़रेंस' },
          { feature: 'लाइटिंग और कलर निरंतरता', pro25: 'ऑटो-मैच्ड सीन लाइटिंग और ग्रेन', flash25: 'स्टैंडर्ड निरंतरता', v20: 'अक्सर मैनुअल ग्रेडिंग ज़रूरी' },
          { feature: 'ऑडियो-विज़ुअल री-सिंक', pro25: 'लिप-सिंक तोड़े बिना SFX / म्यूज़िक री-डब', flash25: 'बेसिक SFX सिंक', v20: 'अलग पोस्ट-प्रोडक्शन' },
        ],
      },
      steps: {
        title: 'किसी भी वीडियो क्लिप को 3 स्टेप्स में Edit या Extend करें',
        subtitle: 'शून्य से नई वीडियो बनाने का जोखिम लेने के बजाय सिर्फ़ एक कमी को सुधारें।',
        items: [
          {
            title: 'बेस क्लिप को @Video1 के रूप में अपलोड करें',
            desc: 'किसी मौजूदा Seedance जनरेशन या लाइव-एक्शन फ़ुटेज (15s तक) को @Video1 के रूप में जोड़ें, और बदलने वाले एसेट को @Image1 या @Audio1 के रूप में।',
          },
          {
            title: '"रखना है" बनाम "बदलना है" स्पष्ट लिखें',
            desc: 'पहले स्थिरता लॉक करें ("@Video1 से सटीक कैमरा पाथ, चेहरा और लाइटिंग रखें"), फिर केवल एक लक्षित बदलाव लिखें ("सिर्फ़ मग को @Image1 से बदलें")।',
          },
          {
            title: '30s तक Extend करें या साफ़ 1080p एक्सपोर्ट करें',
            desc: 'एडिट लॉक हो जाने के बाद, जंप कट या कलर शिफ़्ट के बिना कहानी पूरी करने के लिए अंतिम फ़्रेम से सीमलेस Extend पास चलाएं।',
          },
        ],
      },
      prompts: {
        title: 'कॉपी करने योग्य 4 वीडियो Edit & Extend प्रॉम्प्ट्स',
        subtitle: 'वॉर्डरोब स्वैप, प्रोडक्ट प्लेसमेंट, सीन एक्सटेंशन और कैमरा मोशन कॉपी करने के लिए आज़माए हुए स्ट्रक्चर।',
        items: [
          {
            category: 'वॉर्डरोब स्वैप',
            title: 'मोशन तोड़े बिना कपड़े बदलें',
            prompt: '@Video1 से डांसर की बॉडी मोशन, चेहरा, स्टूडियो लाइटिंग और हैंडहेल्ड कैमरा पाथ 100% अपरिवर्तित रखें; केवल हुडी को @Image1 की सिल्वर मेटैलिक बॉम्बर जैकेट से बदलें।',
          },
          {
            category: 'प्रोडक्ट स्वैप',
            title: 'लाइव फ़ुटेज में कमर्शियल प्रॉप रिप्लेसमेंट',
            prompt: '@Video1 में हर जेस्चर और टेबल रिफ़्लेक्शन को सुरक्षित रखें; अभिनेता के हाथ की सादी सफ़ेद बोतल को @Image1 की ब्रांडेड बोतल से बदलें, लेबल स्पष्ट और परछाइयां यथार्थवादी रहें।',
          },
          {
            category: 'सीमलेस एक्सटेंड',
            title: '15 सेकंड के बाद एक्शन जारी रखें',
            prompt: '@Video1 को अंतिम फ़्रेम से सुचारू रूप से आगे बढ़ाएं: मुख्य किरदार भारी लकड़ी का दरवाज़ा खोलता है और बर्फीली पहाड़ी बालकनी पर कदम रखता है जबकि कैमरा ओवर-द-शोल्डर फ़ॉलो करता है, समान फ़िल्म ग्रेन और ठंडी हवा की आवाज़ के साथ।',
          },
          {
            category: 'कैमरा ट्रांसफ़र',
            title: 'नए सब्जेक्ट पर प्रो कैमरा कोरियोग्राफ़ी कॉपी करें',
            prompt: '@Video1 के सटीक लो-एंगल व्हिप-पैन और ज़ूम-इन रिदम की नकल करें, लेकिन सब्जेक्ट और लोकेशन को @Image1 की स्पोर्ट्स कार और @Image2 की नियॉन टनल से बदल दें।',
          },
        ],
      },
      pitfalls: {
        title: 'वीडियो एडिटिंग व एक्सटेंडिंग की आम गलतियाँ और समाधान',
        subtitle: 'जंप-कट, कलर-ग्रेड ड्रिफ़्ट और अवांछित बैकग्राउंड डिस्टॉर्शन से बचें।',
        items: [
          {
            problem: 'एक ऑब्जेक्ट बदलने के बजाय पूरा सीन दोबारा बन जाता है',
            cause: 'प्रॉम्प्ट में @Video1 के कैमरा और लेआउट को लॉक किए बिना केवल नए ऑब्जेक्ट का वर्णन किया गया है।',
            fix: 'हमेशा इससे शुरू करें: "@Video1 का कैमरा मूवमेंट, लाइटिंग और बैकग्राउंड अपरिवर्तित रखें; केवल... बदलें"।',
          },
          {
            problem: 'क्लिप एक्सटेंड करते समय जोड़ या ब्राइटनेस जंप दिखता है',
            cause: 'जोड़ वाले फ़्रेम पर अचानक लाइटिंग या समय बदलने का निर्देश दिया गया।',
            fix: 'हैंडऑफ़ बीट पर एक समान लाइटिंग और लेंस फ़ोकल लेंथ बनाए रखें, और कट की बजाय कैमरे को लगातार ग्लाइड होने दें।',
          },
          {
            problem: 'अलग बॉडी टाइप पर मोशन ट्रांसफ़र सख्त या अस्वाभाविक दिखता है',
            cause: 'सोर्स @Video1 में ज़्यादा मोशन ब्लर है या हाथ-पैर छिपे हुए हैं।',
            fix: 'स्पष्ट सिल्हूट और 1–2 मुख्य एक्शन वाले साफ़, शार्प @Video1 रेफ़रेंस का उपयोग करें।',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    id: {
      badge: 'Seedance 2.5 Video Edit & Extend',
      highlights: ['Edit Lokal di Tempat', 'Extend Mulus hingga 30 Detik', 'Kamera & Pencahayaan Terjaga'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Pratinjau editor video AI Seedance 2.5 untuk edit lokal dan ekstensi klip mulus',
      builder: {
        placeholder: 'Jelaskan apa yang ingin diganti di @Video1 atau cara memperpanjang adegan akhir...',
        helperText: 'Pilih preset Edit atau Extend di bawah, ubah prompt seperlunya, lalu langsung masuk ke Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Ganti Baju / Properti',
            tag: 'Edit Lokal',
            prompt: 'Pertahankan gerak kamera, pose subjek, dan pencahayaan @Video1 secara persis; ganti hanya jaket subjek dengan jaket kulit merah dari @Image1 dengan lipatan kain alami.',
          },
          {
            label: 'Ganti Latar Belakang',
            tag: 'Tukar Adegan',
            prompt: 'Jaga gerak, ritme, dan gerakan bibir pembicara dari @Video1 secara akurat; ganti latar kantor dengan studio minimalis bermandikan cahaya matahari di @Image1 dengan rim light serasi.',
          },
          {
            label: 'Extend Mulus 30 Detik',
            tag: 'Video Extend',
            prompt: 'Perpanjang @Video1 secara mulus dari frame terakhir selama 10 detik lagi: kamera terus mundur perlahan menampakkan pelabuhan ramai saat matahari terbenam, color grade dan audio laut serasi.',
          },
          {
            label: 'Ubah Musik & Tambah SFX',
            tag: 'Edit Audio',
            prompt: 'Biarkan semua visual @Video1 tanpa perubahan; ganti soundtrack dengan beat lo-fi ceria dari @Audio1 dan tambahkan SFX tuangan espresso serta suasana kafe yang sinkron dengan aksi.',
          },
        ],
      },
      specs: {
        title: 'Kemampuan Video Edit & Extend Seedance 2.5',
        subtitle: 'Mengapa edit lokal dan ekstensi klip native menggantikan render ulang penuh yang boros kredit.',
        headers: ['Alur Kerja', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Edit Lokal di Tempat', pro25: 'Ganti busana, objek, latar, atau audio via @Video1', flash25: 'Edit pratinjau lokal cepat', v20: 'Terbatas, perlu render ulang' },
          { feature: 'Extend Video Mulus', pro25: 'Perpanjang rapi hingga total 30 detik', flash25: 'Perpanjang hingga 15 detik', v20: 'Penyambungan frame dasar' },
          { feature: 'Transfer Gerak / Kamera', pro25: 'Hingga 10 referensi @Video gerak & koreografi', flash25: 'Hingga 3 referensi @Video', v20: 'Hingga 3 referensi @Video' },
          { feature: 'Kontinuitas Cahaya & Warna', pro25: 'Penyesuaian otomatis cahaya & grain adegan', flash25: 'Kontinuitas standar', v20: 'Sering perlu grading manual' },
          { feature: 'Sinkronisasi Ulang Audio', pro25: 'Re-dub SFX / musik tanpa merusak lip-sync', flash25: 'Sinkronisasi SFX dasar', v20: 'Pascaproduksi terpisah' },
        ],
      },
      steps: {
        title: 'Edit atau Perpanjang Klip Video Apa Pun dalam 3 Langkah',
        subtitle: 'Perbaiki satu detail saja alih-alih berspekulasi membuat ulang video dari nol.',
        items: [
          {
            title: 'Unggah Klip Dasar sebagai @Video1',
            desc: 'Impor hasil Seedance yang sudah ada atau rekaman asli (hingga 15 detik) sebagai @Video1, serta aset pengganti sebagai @Image1 atau @Audio1.',
          },
          {
            title: 'Tentukan "Pertahankan" vs "Ubah" Secara Eksplisit',
            desc: 'Kunci stabilitas dulu ("Pertahankan jalur kamera, wajah, dan pencahayaan dari @Video1"), lalu sebutkan satu perubahan spesifik ("ganti hanya cangkir dengan @Image1").',
          },
          {
            title: 'Extend hingga 30s atau Ekspor 1080p Bersih',
            desc: 'Setelah edit terkunci, jalankan Extend mulus dari frame terakhir untuk menuntaskan alur cerita tanpa jump cut atau pergeseran warna.',
          },
        ],
      },
      prompts: {
        title: '4 Template Prompt Video Edit & Extend Siap Pakai',
        subtitle: 'Struktur teruji untuk ganti busana, penempatan produk, perpanjangan adegan, dan replikasi gerak kamera.',
        items: [
          {
            category: 'Ganti Busana',
            title: 'Ubah Pakaian Tanpa Merusak Gerakan',
            prompt: 'Pertahankan gerak tubuh penari, wajah, pencahayaan studio, dan jalur kamera handheld dari @Video1 100% utuh; tukar hanya hoodie menjadi jaket bomber metalik perak dari @Image1.',
          },
          {
            category: 'Ganti Produk',
            title: 'Penggantian Properti Iklan di Rekaman Nyata',
            prompt: 'Jaga setiap gestur dan pantulan meja di @Video1; ganti botol putih polos yang dipegang aktor dengan botol bermerek dari @Image1 dengan label terbaca dan bayangan realistis.',
          },
          {
            category: 'Extend Mulus',
            title: 'Lanjutkan Aksi Melewati Detik ke-15',
            prompt: 'Lanjutkan @Video1 dengan mulus dari frame terakhir: protagonis membuka pintu kayu berat lalu melangkah ke balkon gunung bersalju saat kamera mengikuti dari balik bahu, grain film konsisten dan suara angin dingin.',
          },
          {
            category: 'Transfer Kamera',
            title: 'Salin Koreografi Kamera Pro ke Subjek Baru',
            prompt: 'Tiru persis ritme whip-pan sudut rendah dan zoom-in dari @Video1, tetapi ganti subjek dan lokasi dengan mobil sport dari @Image1 yang melaju di terowongan neon @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Kesalahan Edit & Extend Video Beserta Solusinya',
        subtitle: 'Hindari jump-cut, perubahan warna tiba-tiba, dan distorsi latar belakang yang tidak diinginkan.',
        items: [
          {
            problem: 'Seluruh adegan dibuat ulang padahal hanya ingin mengubah satu objek',
            cause: 'Prompt hanya menyebut objek baru tanpa mengunci kamera dan tata letak @Video1.',
            fix: 'Selalu awali dengan "Pertahankan gerak kamera, pencahayaan, dan latar belakang @Video1 tanpa perubahan; ubah HANYA..."',
          },
          {
            problem: 'Terlihat sambungan atau lonjakan kecerahan saat memperpanjang klip',
            cause: 'Perubahan pencahayaan atau waktu yang mendadak tepat di frame sambungan.',
            fix: 'Jaga pencahayaan dan panjang fokus lensa tetap identik di titik transisi, dan biarkan kamera mengalir kontinu tanpa potongan.',
          },
          {
            problem: 'Transfer gerak tampak kaku pada postur tubuh yang berbeda',
            cause: 'Sumber @Video1 memiliki motion blur berat atau bagian tubuh yang tertutup.',
            fix: 'Gunakan referensi @Video1 yang tajam dan jelas dengan siluet terbuka serta 1–2 aksi utama saja.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    ms: {
      badge: 'Seedance 2.5 Sunting & Lanjut Video (Edit & Extend)',
      highlights: ['Suntingan Setempat Terus', 'Lanjutan Lancar sehingga 30s', 'Kamera & Pencahayaan Terpelihara'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Pratonton penyunting video AI Seedance 2.5 untuk suntingan setempat dan lanjutan klip lancar',
      builder: {
        placeholder: 'Terangkan apa yang hendak ditukar dalam @Video1 atau cara menyambung adegan akhir...',
        helperText: 'Pilih pratetap Edit atau Extend di bawah, ubah suai prompt, dan terus ke Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Tukar Pakaian / Prop',
            tag: 'Edit Setempat',
            prompt: 'Kekalkan pergerakan kamera, gaya subjek, dan pencahayaan @Video1 dengan tepat; gantikan hanya jaket subjek dengan jaket kulit merah dari @Image1 bersama lipatan fabrik semula jadi.',
          },
          {
            label: 'Tukar Latar Belakang',
            tag: 'Ganti Adegan',
            prompt: 'Pelihara pergerakan, masa, dan gerak bibir penceramah dari @Video1; gantikan latar pejabat secara lancar dengan studio minimalis bercahaya matahari dari @Image1 dengan rim light sepadan.',
          },
          {
            label: 'Extend Lancar 30 Saat',
            tag: 'Video Extend',
            prompt: 'Lanjutkan @Video1 dengan lancar dari bingkai akhir selama 10 saat lagi: kamera terus mengundur perlahan menampakkan pelabuhan sibuk waktu senja, gred warna dan audio lautan sepadan.',
          },
          {
            label: 'Ubah Muzik & Tambah SFX',
            tag: 'Sunting Audio',
            prompt: 'Biarkan semua visual @Video1 tanpa perubahan; gantikan runut bunyi dengan rentak lo-fi ceria dari @Audio1 dan tambah bunyi tuangan espresso serta suasana kafe yang segerak dengan aksi.',
          },
        ],
      },
      specs: {
        title: 'Keupayaan Sunting & Lanjut Video (Edit & Extend) Seedance 2.5',
        subtitle: 'Mengapa suntingan setempat dan lanjutan klip asli menggantikan render semula penuh yang mahal.',
        headers: ['Aliran Kerja', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Suntingan Setempat (In-Place)', pro25: 'Tukar pakaian, objek, latar atau audio melalui @Video1', flash25: 'Suntingan pratonton pantas', v20: 'Terhad, perlu render semula' },
          { feature: 'Lanjutan Video Lancar', pro25: 'Sambung kemas sehingga jumlah 30 saat', flash25: 'Lanjutkan sehingga 15 saat', v20: 'Rantaian bingkai asas' },
          { feature: 'Pemindahan Gerak / Kamera', pro25: 'Sehingga 10 rujukan @Video gerak & koreografi', flash25: 'Sehingga 3 rujukan @Video', v20: 'Sehingga 3 rujukan @Video' },
          { feature: 'Kesinambungan Cahaya & Warna', pro25: 'Padanan automatik cahaya adegan & grain', flash25: 'Kesinambungan standard', v20: 'Kerap perlukan gred manual' },
          { feature: 'Segerak Semula Audio-Visual', pro25: 'Alih suara SFX / muzik tanpa merosakkan lip-sync', flash25: 'Segerak SFX asas', v20: 'Pascaproduksi berasingan' },
        ],
      },
      steps: {
        title: 'Sunting atau Lanjutkan Mana-Mana Klip dalam 3 Langkah',
        subtitle: 'Baiki satu perincian sahaja berbanding mengambil risiko menjana video baharu dari awal.',
        items: [
          {
            title: 'Muat Naik Klip Asas sebagai @Video1',
            desc: 'Import janaan Seedance sedia ada atau rakaman sebenar (sehingga 15s) sebagai @Video1, serta aset gantian sebagai @Image1 atau @Audio1.',
          },
          {
            title: 'Nyatakan "Kekalkan" lwn "Tukar" Secara Jelas',
            desc: 'Kunci kestabilan dahulu ("Kekalkan laluan kamera, wajah, dan pencahayaan dari @Video1"), kemudian namakan satu perubahan sasaran ("tukar hanya cawan dengan @Image1").',
          },
          {
            title: 'Extend ke 30s atau Eksport 1080p Bersih',
            desc: 'Setelah suntingan terkunci, jalankan laluan Extend lancar dari bingkai akhir untuk menamatkan cerita tanpa jump cut atau perubahan warna.',
          },
        ],
      },
      prompts: {
        title: '4 Templat Prompt Edit & Extend Video Sedia Disalin',
        subtitle: 'Struktur terbukti untuk tukar pakaian, penggantian produk, sambungan adegan, dan tiruan pergerakan kamera.',
        items: [
          {
            category: 'Tukar Pakaian',
            title: 'Ubah Baju Tanpa Menjejaskan Pergerakan',
            prompt: 'Kekalkan gerak badan penari, wajah, pencahayaan studio, dan laluan kamera pegang tangan dari @Video1 100% utuh; tukar hanya hoodie kepada jaket bomber metalik perak dari @Image1.',
          },
          {
            category: 'Tukar Produk',
            title: 'Penggantian Prop Komersial dalam Rakaman Sebenar',
            prompt: 'Pelihara setiap isyarat tangan dan pantulan meja dalam @Video1; gantikan botol putih kosong yang dipegang pelakon dengan botol berjenama dari @Image1 dengan label jelas dan bayang realistik.',
          },
          {
            category: 'Extend Lancar',
            title: 'Teruskan Aksi Melepasi Saat ke-15',
            prompt: 'Sambung @Video1 dengan lancar dari bingkai terakhir: protagonis membuka pintu kayu berat lalu melangkah ke balkoni gunung bersalji sambil kamera mengikut dari bahu, grain filem konsisten dan bunyi angin sejuk.',
          },
          {
            category: 'Pindah Kamera',
            title: 'Salin Koreografi Kamera Pro ke Subjek Baharu',
            prompt: 'Tiru tepat rentak whip-pan sudut rendah dan zoom-in dari @Video1, tetapi gantikan subjek dan lokasi dengan kereta sport dari @Image1 yang memecut melalui terowong neon @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Kesilapan Lazim Sunting & Lanjut Video & Penyelesaian',
        subtitle: 'Elakkan jump-cut, perubahan gred warna, dan herotan latar belakang yang tidak diingini.',
        items: [
          {
            problem: 'Keseluruhan adegan dijana semula walaupun hanya mahu menukar satu objek',
            cause: 'Prompt hanya menghuraikan objek baharu tanpa mengunci kamera dan susun atur @Video1.',
            fix: 'Sentiasa mulakan dengan "Kekalkan pergerakan kamera, pencahayaan, dan latar belakang @Video1 tanpa ubahan; tukar HANYA..."',
          },
          {
            problem: 'Kesan sambungan atau lonjakan kecerahan jelas kelihatan semasa Extend klip',
            cause: 'Permintaan perubahan cahaya atau waktu yang mendadak tepat di bingkai sambungan.',
            fix: 'Kekalkan pencahayaan dan panjang fokus lensa yang sama di titik peralihan, dan biarkan kamera meluncur secara berterusan tanpa potongan.',
          },
          {
            problem: 'Pemindahan gerakan kelihatan kaku pada bentuk badan berbeza',
            cause: 'Sumber @Video1 mempunyai kabur gerakan yang berat atau anggota badan yang terlindung.',
            fix: 'Gunakan rujukan @Video1 yang jelas dan tajam dengan siluet terbuka serta 1–2 aksi utama sahaja.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
  },
  'ai-voice-lip-sync': {
    ar: {
      badge: 'Seedance 2.5 الصوت الأصلي ومزامنة الشفاه',
      highlights: ['مزامنة شفاه بأكثر من 10 لغات', 'حتى 10 تثبيتات صوت @Audio', 'حوار + مؤثرات فولي في تمريرة واحدة'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'معاينة توليد الصوت الأصلي بالذكاء الاصطناعي ومزامنة الشفاه متعددة اللغات وتثبيت نبرة @Audio في Seedance 2.5',
      builder: {
        placeholder: 'اكتب الحوار المنطوق بدقة بين علامتي تنصيص مع النبرة واللغة ومرجع @Audio1...',
        helperText: 'جرّب قالب حوار أو دبلجة أو مزامنة إيقاع أدناه وافتحه مباشرة في استوديو Seedance 2.5.',
        modes: [
          {
            label: 'حوار منطوق',
            tag: 'مزامنة شفاه أصلية',
            prompt: 'لقطة متوسطة قريبة للمقدّم من @Image1 داخل استوديو بودكاست دافئ. يتحدث بوضوح باستخدام نبرة صوت @Audio1: "Seedance 2.5 يولّد حوارًا متزامنًا وصورة سينمائية في تمريرة واحدة." إيماءات يد طبيعية، مزامنة شفاه دقيقة، صوت ميكروفون استوديو نقي.',
          },
          {
            label: 'تثبيت صوت متعدد اللقطات',
            tag: 'سلسلة شخصيات',
            prompt: 'حوار ثنائي يجمع البطل @Image1 (بصوت مثبّت من @Audio1) والمرشد @Image2 (بصوت مثبّت من @Audio2) داخل مطعم ممطر. تبادل حوار واضح، أجواء جاز هادئة، وصوت المطر على الزجاج.',
          },
          {
            label: 'فيديو موسيقي متزامن مع الإيقاع',
            tag: 'إيقاع @Audio',
            prompt: 'أداء سريع القطع بإضاءة نيون لشخصية @Image1 متزامن بدقة مع ضربات الطبول وإيقاع غناء @Audio1، تقريب ديناميكي بالغيمبال عند كل ضربة سنير، تباين حي بدقة 1080p.',
          },
          {
            label: 'ASMR ومؤثرات فولي',
            tag: 'صوت مكاني',
            prompt: 'لقطة طهي ماكرو لصبّ زبدة الثوم المتأججة فوق شريحة ستيك مشوية في مقلاة حديد زهر، صوت أزيز ثنائي الأذن فائق النقاء، صوت تقطيع السكين، وبخار متصاعد تحت إضاءة علوية درامية دون موسيقى خلفية.',
          },
        ],
      },
      specs: {
        title: 'مواصفات الصوت الأصلي ومزامنة الشفاه في Seedance 2.5',
        subtitle: 'التركيب المشترك للصوت والصورة يُلغي الدبلجة الآلية المصطنعة في المقاطع الفردية والدراما متعددة اللقطات.',
        headers: ['القدرة الصوتية', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'مدخلات الصوت المرجعي', pro25: 'حتى 10 مقاطع @Audio (صوت، موسيقى، SFX)', flash25: 'حتى 3 مقاطع @Audio', v20: 'حتى 3 ملفات صوت' },
          { feature: 'لغات مزامنة الشفاه', pro25: 'أكثر من 10 لغات ولهجات (EN/ZH/JA/KO/ES/FR...)', flash25: 'اللغات العالمية الرئيسية', v20: 'مزامنة EN/ZH قياسية' },
          { feature: 'ثبات الصوت عبر اللقطات', pro25: 'تثبيت نبرة المتحدث عبر القطع باستخدام @Audio1', flash25: 'ثبات داخل مقطع واحد', v20: 'عرضة لتغيّر النبرة عند القطع' },
          { feature: 'صوت ستيريو ثنائي القناة وفولي', pro25: 'حوار + SFX مكاني + موسيقى في تمريرة واحدة', flash25: 'توليد صوت وصورة مشترك', v20: 'صوت مشترك أساسي' },
          { feature: 'أقصى مدة حوار متصل', pro25: 'حتى 30 ثانية إلقاء متواصل', flash25: 'حتى 15 ثانية', v20: 'حتى 15 ثانية' },
        ],
      },
      steps: {
        title: 'أنشئ فيديوهات بمزامنة شفاه متقنة في 3 خطوات',
        subtitle: 'ادمج عينات صوت نقية مع جمل حوار قصيرة بين علامتي تنصيص لمزامنة شفاه بجودة الاستوديو.',
        items: [
          {
            title: 'ارفع مرجع صوت نقي (@Audio1)',
            desc: 'قدّم مقطع صوت خاليًا من الضوضاء لمدة 5–10 ثوانٍ دون موسيقى خلفية عالية حتى يلتقط Seedance 2.5 الطبقة والإيقاع ونبرة الصوت بدقة.',
          },
          {
            title: 'ضع النص الدقيق بين علامتي تنصيص واضبط الإيقاع',
            desc: 'استهدف نحو 2.5 كلمة في الثانية بالإنجليزية (أو إيقاعًا مريحًا ومماثلًا بلغتك). ضع الجمل المنطوقة داخل علامتي تنصيص وحدّد أسلوب الإلقاء («هادئ، دافئ، واثق»).',
          },
          {
            title: 'أظهر الفم بوضوح وصدّر بدقة 1080p',
            desc: 'استخدم لقطة متوسطة قريبة بمستوى العين مع فم غير محجوب، وافصل المؤثرات المحيطية عن الحوار ليبقى صوت المتحدث صافيًا.',
          },
        ],
      },
      prompts: {
        title: '4 قوالب أوامر جاهزة للصوت ومزامنة الشفاه',
        subtitle: 'مصمّمة للأفاتار المتحدث، والدراما القصيرة، والإعلانات متعددة اللغات، ومونتاج الإيقاع الموسيقي.',
        items: [
          {
            category: 'متحدث رسمي للعلامة',
            title: 'شرح منتج واضح بمزامنة شفاه دقيقة',
            prompt: 'لقطة متوسطة قريبة بمستوى العين للمتحدث @Image1 في استوديو عصري مضيء. باستخدام نبرة @Audio1 يتحدث بودّ: "اكتشف أسرع طريقة لتحويل صور منتجاتك إلى إعلانات سينمائية." إيماءة لطيفة، تواصل بصري طبيعي، صوت ميكروفون نقي.',
          },
          {
            category: 'دراما AI قصيرة',
            title: 'حوار عاطفي بين شخصيتين',
            prompt: 'لقطة حوار متقابلة من فوق الكتف داخل عربة مترو ذات إضاءة خافتة. تهمس المرأة @Image1 (بصوت @Audio1) بلهفة: "بقيت محطة واحدة فقط." يرد الرجل @Image2 بهدوء: "إذن لا تلتفتي للوراء." صوت هدير خفيف للقطار.',
          },
          {
            category: 'توطين متعدد اللغات',
            title: 'إلقاء دقيق بلهجات يابانية / إسبانية',
            prompt: 'مقابلة داخل مقهى دافئ مع الطاهي @Image1 يتحدث بطبيعية وحيوية، حركة فك وشفاه دقيقة، مع أصوات خافتة لأكواب السيراميك وبخار الإسبريسو في الخلفية.',
          },
          {
            category: 'فيديو كليب متزامن مع الإيقاع',
            title: 'قطع وحركات مقودة بالصوت',
            prompt: 'أداء المغني @Image1 تحت أضواء مسرح حجمية متزامن بإحكام مع غناء وإيقاع البيس في @Audio1، اندفاع كاميرا مع لحظة الكورس، وصدى قاعة حفلات نقي.',
          },
        ],
      },
      pitfalls: {
        title: 'مشاكل الصوت ومزامنة الشفاه الشائعة وحلولها',
        subtitle: 'تخلّص من عدم تطابق حركة الفم، وتغيّر صوت الشخصية، وطغيان الموسيقى على الحوار.',
        items: [
          {
            problem: 'المتحدث يسرع في الكلام أو ينقطع الصوت في منتصف الجملة',
            cause: 'حشر عدد كبير من الكلمات داخل نافذة توليد مدتها 8 أو 10 ثوانٍ فقط.',
            fix: 'اجعل الحوار نحو 20–25 كلمة لكل 10 ثوانٍ، أو مدّد المقطع إلى 15–20 ثانية ليبدو الإلقاء طبيعيًا ومريحًا.',
          },
          {
            problem: 'تغيّر نبرة صوت الشخصية في اللقطة الثانية',
            cause: 'الاعتماد على وصف نصي فقط («صوت رجالي عميق») دون مرجع @Audio.',
            fix: 'اربط نفس العينة الصوتية النقية (5–8 ثوانٍ) باسم @Audio1 في جميع لقطات الشخصية نفسها.',
          },
          {
            problem: 'الموسيقى تغطي على الحوار أو تسبّب حركة فم عشوائية',
            cause: 'رفع عينة صوت ممزوجة بموسيقى خلفية صاخبة.',
            fix: 'ارفع صوتًا جافًا نقيًا فقط باسم @Audio1، واطلب أن تكون أجواء الخلفية «منخفضة وهادئة».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    fa: {
      badge: 'Seedance 2.5 صدای بومی و لیپ‌سینک هوش مصنوعی',
      highlights: ['لیپ‌سینک بیش از 10 زبان', 'تا 10 قفل صوتی @Audio', 'دیالوگ + افکت فولی در 1 مرحله'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'پیش‌نمایش تولید صدای بومی هوش مصنوعی، لیپ‌سینک چندزبانه و قفل صدای @Audio در Seedance 2.5',
      builder: {
        placeholder: 'دیالوگ دقیق را درون گیومه همراه با لحن، زبان و مرجع صدای @Audio1 بنویسید...',
        helperText: 'یکی از الگوهای دیالوگ، دوبله یا همگام‌سازی بیت زیر را امتحان کنید و مستقیم در استودیو Seedance 2.5 باز نمایید.',
        modes: [
          {
            label: 'دیالوگ گفتاری',
            tag: 'لیپ‌سینک بومی',
            prompt: 'نمای متوسط نزدیک از مجری @Image1 در استودیوی گرم پادکست. با لحن صدای @Audio1 شفاف صحبت می‌کند: "Seedance 2.5 دیالوگ همگام و تصویر سینمایی را در یک مرحله می‌سازد." حرکات ظریف دست، لیپ‌سینک دقیق، آکوستیک شفاف میکروفون استودیو.',
          },
          {
            label: 'قفل صدا در چند نما',
            tag: 'سریال شخصیتی',
            prompt: 'قاب دونفره با حضور قهرمان @Image1 (صدای قفل‌شده روی @Audio1) و مربی @Image2 (صدای قفل‌شده روی @Audio2) در یک رستوران بارانی. گفت‌وگوی نوبتی روشن، موسیقی آرام جاز و برخورد باران به شیشه.',
          },
          {
            label: 'موزیک‌ویدیوی همگام با بیت',
            tag: 'ریتم @Audio',
            prompt: 'اجرای سریع با نورپردازی نئون از @Image1 کاملاً هماهنگ با ضرب درام و ریتم آواز @Audio1، حرکت پویای گیمبال به جلو روی هر ضرب، کنتراست زنده 1080p.',
          },
          {
            label: 'ASMR و افکت فولی',
            tag: 'صدای فضایی',
            prompt: 'نمای ماکرو آشپزی از ریختن کره سیر داغ روی استیک گریل‌شده در تابه چدنی، جلزولز فوق‌العاده شفاف دوکاناله، صدای برش چاقو و بخار در نورپردازی دراماتیک بدون موسیقی پس‌زمینه.',
          },
        ],
      },
      specs: {
        title: 'مشخصات فنی صدای بومی و لیپ‌سینک در Seedance 2.5',
        subtitle: 'ترکیب هم‌زمان صدا و تصویر دوبله مصنوعی و ماشینی را در کلیپ‌های تکی و درام‌های چندنمایی حذف می‌کند.',
        headers: ['قابلیت صوتی', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'ورودی‌های مرجع صوتی', pro25: 'تا 10 کلیپ @Audio (صدا، موسیقی، SFX)', flash25: 'تا 3 کلیپ @Audio', v20: 'تا 3 فایل صوتی' },
          { feature: 'زبان‌های لیپ‌سینک', pro25: 'بیش از 10 زبان و لهجه (EN/ZH/JA/KO/ES/FR...)', flash25: 'زبان‌های اصلی جهان', v20: 'سینک استاندارد EN/ZH' },
          { feature: 'ثبات صدا در نماهای متعدد', pro25: 'قفل تمبر گوینده در طول برش‌ها با @Audio1', flash25: 'ثبات در یک کلیپ', v20: 'احتمال تغییر تمبر بین برش‌ها' },
          { feature: 'استریو دوکاناله و فولی', pro25: 'دیالوگ + SFX فضایی + موسیقی در یک مرحله', flash25: 'تولید مشترک صدا و تصویر', v20: 'صدای مشترک پایه' },
          { feature: 'حداکثر دیالوگ پیوسته', pro25: 'تا 30 ثانیه بیان بی‌وقفه', flash25: 'تا 15 ثانیه', v20: 'تا 15 ثانیه' },
        ],
      },
      steps: {
        title: 'ساخت ویدیو با لیپ‌سینک دقیق در 3 گام',
        subtitle: 'نمونه صدای شفاف را با دیالوگ‌های کوتاه داخل گیومه ترکیب کنید تا همگام‌سازی استودیویی بگیرید.',
        items: [
          {
            title: 'بارگذاری مرجع صدای تمیز (@Audio1)',
            desc: 'یک کلیپ صوتی 5 تا 10 ثانیه‌ای بدون نویز و موسیقی بلند بارگذاری کنید تا Seedance 2.5 زیر و بمی، ریتم و تمبر صدا را دقیق قفل کند.',
          },
          {
            title: 'گذاشتن دیالوگ درون گیومه و تنظیم تعداد کلمات',
            desc: 'حدود 2.5 کلمه در ثانیه در نظر بگیرید. جملات را داخل گیومه بگذارید و حس اجرا («آرام، گرم، مطمئن») را مشخص کنید.',
          },
          {
            title: 'قاب‌بندی واضح دهان و رندر در 1080p',
            desc: 'از نمای متوسط نزدیک هم‌سطح چشم با لب‌های بدون مانع استفاده کنید و افکت‌های محیطی را از دیالوگ جدا نگه دارید تا صدا کریستالی بماند.',
          },
        ],
      },
      prompts: {
        title: '4 پرامپت آماده برای صدا و لیپ‌سینک',
        subtitle: 'مناسب آواتارهای سخنگو، درام‌های کوتاه هوش مصنوعی، تبلیغات چندزبانه و تدوین‌های ریتمیک موسیقی.',
        items: [
          {
            category: 'سخنگوی برند',
            title: 'معرفی شفاف محصول با لیپ‌سینک طبیعی',
            prompt: 'نمای متوسط نزدیک هم‌سطح چشم از سخنگو @Image1 در استودیوی مدرن روشن. با صدای @Audio1 و لحن گرم می‌گوید: "سریع‌ترین راه برای تبدیل عکس محصول به تیزر استودیویی را بشناسید." تکان ملایم سر، تماس چشمی طبیعی و صدای شفاف میکروفون یقه‌ای.',
          },
          {
            category: 'درام کوتاه AI',
            title: 'گفت‌وگوی احساسی دو شخصیت',
            prompt: 'دیالوگ زاویه معکوس از روی شانه در واگن مترو با نور کم. زن @Image1 (صدا @Audio1) با اضطراب زمزمه می‌کند: "فقط یک ایستگاه دیگر باقی مانده." مرد @Image2 آرام پاسخ می‌دهد: "پس به عقب نگاه نکن." افکت خفیف حرکت قطار.',
          },
          {
            category: 'بومی‌سازی چندزبانه',
            title: 'بیان دقیق با لهجه ژاپنی / اسپانیایی',
            prompt: 'مصاحبه در کافه گرم با سرآشپز @Image1 که با لحن طبیعی و پرانرژی صحبت می‌کند، حرکت دقیق فک و لب‌ها، همراه با صدای ظریف فنجان‌های سرامیکی و بخار اسپرسو.',
          },
          {
            category: 'موزیک‌ویدیو بیت‌سینک',
            title: 'برش‌ها و طراحی حرکت بر پایه صدا',
            prompt: 'اجرای خواننده @Image1 زیر نورهای حجمی صحنه هماهنگ دقیق با آواز و بیس @Audio1، حرکت سریع دالی روی کروس، و ریورب شفاف سالن کنسرت.',
          },
        ],
      },
      pitfalls: {
        title: 'خطاهای رایج صدا و لیپ‌سینک و راه‌حل‌های آزموده',
        subtitle: 'مشکل ناهماهنگی لب‌ها، تغییر صدای شخصیت و پخش شلوغ موسیقی پس‌زمینه را برطرف کنید.',
        items: [
          {
            problem: 'گوینده کلمات را تند می‌گوید یا جمله نیمه‌تمام قطع می‌شود',
            cause: 'قرار دادن تعداد زیادی کلمه در یک بازه زمانی کوتاه 8 یا 10 ثانیه‌ای.',
            fix: 'دیالوگ را به حدود 20 تا 25 کلمه در هر 10 ثانیه محدود کنید یا مدت کلیپ را به 15 تا 20 ثانیه افزایش دهید.',
          },
          {
            problem: 'صدای شخصیت در نمای دوم تغییر می‌کند',
            cause: 'اتکا به توصیف متنی («صدای بم مردانه») بدون لنگر صوتی @Audio.',
            fix: 'همان نمونه صوتی تمیز 5 تا 8 ثانیه‌ای را در تمام نماهای آن شخصیت به عنوان @Audio1 متصل کنید.',
          },
          {
            problem: 'موسیقی روی دیالوگ غالب می‌شود یا حرکت لب اشتباه می‌سازد',
            cause: 'بارگذاری فایل صوتی ترکیب‌شده با موسیقی پس‌زمینه بلند.',
            fix: 'فقط صدای خشک و بدون موسیقی را به عنوان @Audio1 بارگذاری کنید و حجم صدای محیط را صریحاً «کم و ملایم» بنویسید.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    hi: {
      badge: 'Seedance 2.5 नेटिव ऑडियो और लिप-सिंक',
      highlights: ['10+ भाषाओं में लिप-सिंक', 'अधिकतम 10 @Audio वॉइस लॉक', 'एक ही पास में डायलॉग + फ़ोली SFX'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 नेटिव AI ऑडियो जनरेशन, बहुभाषी लिप-सिंक और @Audio वॉइस लॉक का प्रीव्यू',
      builder: {
        placeholder: 'कोट्स में सटीक डायलॉग, टोन, भाषा और @Audio1 वॉइस रेफ़रेंस लिखें...',
        helperText: 'नीचे से डायलॉग, डबिंग या बीट-सिंक प्रीसेट चुनें और सीधे Seedance 2.5 Studio में खोलें।',
        modes: [
          {
            label: 'बोला गया डायलॉग',
            tag: 'नेटिव लिप-सिंक',
            prompt: 'वॉर्म पॉडकास्ट स्टूडियो में @Image1 प्रस्तुतकर्ता का मीडियम क्लोज़-अप। @Audio1 की आवाज़ की टोन में साफ़ बोलता है: "Seedance 2.5 एक ही पास में सिंक्ड डायलॉग और सिनेमैटिक वीडियो बनाता है।" हल्के हाथ के इशारे, सटीक लिप-सिंक, क्रिस्प स्टूडियो माइक साउंड।',
          },
          {
            label: 'मल्टी-शॉट वॉइस लॉक',
            tag: 'किरदार सीरीज़',
            prompt: 'बारिश से भीगे डाइनर में हीरो @Image1 (@Audio1 से लॉक आवाज़) और मेंटर @Image2 (@Audio2 से लॉक आवाज़) की टू-शॉट बातचीत। साफ़ बारी-बारी डायलॉग, हल्का जैज़ एम्बिएंस और शीशे पर बारिश की आवाज़।',
          },
          {
            label: 'बीट-सिंक्ड म्यूज़िक वीडियो',
            tag: '@Audio रिदम',
            prompt: '@Image1 की तेज़-कट नियॉन स्ट्रीटवियर परफ़ॉर्मेंस जो @Audio1 के ड्रम ड्रॉप्स और वोकल रिदम से पूरी तरह सिंक्ड है, हर स्नेयर हिट पर डायनामिक गिम्बल पुश-इन, 1080p विविड कंट्रास्ट।',
          },
          {
            label: 'ASMR और फ़ोली SFX',
            tag: 'स्पेशल ऑडियो',
            prompt: 'कास्ट-आयरन स्किलेट में सिज़ल करते गार्लिक बटर और स्टेक का मैक्रो कुकिंग शॉट, अल्ट्रा-क्रिस्प बाइनॉरल सिज़ल, चाकू काटने की आवाज़ और ड्रामैटिक ओवरहेड लाइट में उठती भाप, बिना बैकग्राउंड म्यूज़िक।',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 नेटिव ऑडियो और लिप-सिंक स्पेसिफ़िकेशन',
        subtitle: 'संयुक्त ऑडियो-विज़ुअल जनरेशन सिंगल क्लिप और मल्टी-शॉट ड्रामा में रोबोटिक पोस्ट-डबिंग को खत्म करता है।',
        headers: ['ऑडियो क्षमता', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'ऑडियो रेफ़रेंस इनपुट', pro25: 'अधिकतम 10 @Audio क्लिप (वॉइस, BGM, SFX)', flash25: 'अधिकतम 3 @Audio क्लिप', v20: 'अधिकतम 3 ऑडियो फ़ाइलें' },
          { feature: 'लिप-सिंक भाषाएँ', pro25: '10+ भाषाएँ व क्षेत्रीय उच्चारण (EN/ZH/JA/KO/ES/FR...)', flash25: 'प्रमुख वैश्विक भाषाएँ', v20: 'स्टैंडर्ड EN/ZH सिंक' },
          { feature: 'मल्टी-शॉट वॉइस निरंतरता', pro25: '@Audio1 से सीन कट के पार आवाज़ लॉक', flash25: 'सिंगल-क्लिप निरंतरता', v20: 'कट पर आवाज़ बदलने की संभावना' },
          { feature: 'डुअल-चैनल स्टीरियो और फ़ोली', pro25: 'एक ही पास में डायलॉग + स्पेशल SFX + BGM', flash25: 'संयुक्त ऑडियो-वीडियो पास', v20: 'बेसिक संयुक्त ऑडियो' },
          { feature: 'अधिकतम निरंतर डायलॉग', pro25: '30s तक बिना रुके डिलीवरी', flash25: '15s तक', v20: '15s तक' },
        ],
      },
      steps: {
        title: '3 स्टेप्स में परफ़ेक्ट लिप-सिंक AI वीडियो बनाएं',
        subtitle: 'स्टूडियो-ग्रेड माउथ सिंक के लिए साफ़ वोकल एंकर और संक्षिप्त कोटेड लाइनों को मिलाएं।',
        items: [
          {
            title: 'साफ़ वोकल रेफ़रेंस अपलोड करें (@Audio1)',
            desc: 'तेज़ बैकग्राउंड म्यूज़िक के बिना 5–10 सेकंड की शोर-रहित आवाज़ अपलोड करें ताकि Seedance 2.5 पिच, गति और वॉइस टोन सटीक लॉक करे।',
          },
          {
            title: 'सटीक लाइनों को कोट्स में रखें और शब्द गिनें',
            desc: 'अंग्रेज़ी में लगभग ~2.5 शब्द प्रति सेकंड (या अपनी भाषा में सहज गति) रखें। बोली जाने वाली लाइनें कोट्स में लिखें और टोन ("शांत, गर्मजोश, आत्मविश्वासी") बताएं।',
          },
          {
            title: 'मुँह को साफ़ फ़्रेम करें और 1080p में रेंडर करें',
            desc: 'बिना बाधा वाले होंठों के साथ मीडियम क्लोज़-अप या आई-लेवल फ़्रेमिंग चुनें और आवाज़ साफ़ रखने के लिए एम्बिएंट SFX को डायलॉग से अलग रखें।',
          },
        ],
      },
      prompts: {
        title: 'कॉपी करने योग्य 4 वॉइस और लिप-सिंक प्रॉम्प्ट टेम्प्लेट्स',
        subtitle: 'टॉकिंग अवतार, AI शॉर्ट ड्रामा, बहुभाषी विज्ञापन और रिदमिक म्यूज़िक एडिट्स के लिए निर्मित।',
        items: [
          {
            category: 'ब्रांड प्रवक्ता',
            title: 'लिप-सिंक के साथ साफ़ प्रोडक्ट एक्सप्लेनर',
            prompt: 'उजले आधुनिक स्टूडियो में प्रवक्ता @Image1 का आई-लेवल मीडियम क्लोज़-अप। @Audio1 की आवाज़ के साथ गर्मजोशी से बोलता है: "प्रोडक्ट फ़ोटो को स्टूडियो कमर्शियल में बदलने का सबसे तेज़ तरीका देखें।" हल्की सहमति, प्राकृतिक आई कॉन्टैक्ट और साफ़ लैपल माइक ऑडियो।',
          },
          {
            category: 'AI शॉर्ट ड्रामा',
            title: 'दो किरदारों का भावनात्मक संवाद',
            prompt: 'कम रोशनी वाले सबवे डिब्बे में ओवर-द-शोल्डर रिवर्स-एंगल डायलॉग। महिला @Image1 (आवाज़ @Audio1) धीमे से कहती है: "हमारे पास सिर्फ़ एक स्टॉप बचा है।" पुरुष @Image2 शांत जवाब देता है: "तो पीछे मत देखना।" ट्रेन की हल्की गड़गड़ाहट SFX।',
          },
          {
            category: 'मल्टी-लैंग्वेज लोकलाइज़ेशन',
            title: 'जापानी / स्पेनिश सटीक उच्चारण डिलीवरी',
            prompt: 'वॉर्म कैफ़े इंटरव्यू में शेफ़ @Image1 स्वाभाविक और ऊर्जावान अंदाज़ में बोलता है, सटीक जबड़े और होंठों की गति, बैकग्राउंड में सिरेमिक कप की खनक और हल्की एस्प्रेसो भाप।',
          },
          {
            category: 'बीट-सिंक MV',
            title: 'ऑडियो-ड्रिवन कट्स और कोरियोग्राफ़ी',
            prompt: '@Audio1 के वोकल्स और बेसलाइन के साथ सख्ती से सिंक होकर स्टेज स्पॉटलाइट्स में गायक @Image1 की परफ़ॉर्मेंस, कोरस ड्रॉप पर कैमरा डॉली पंच-इन और क्रिस्प कॉन्सर्ट हॉल रिवर्ब।',
          },
        ],
      },
      pitfalls: {
        title: 'AI वॉइस और लिप-सिंक की आम गलतियाँ व पक्के समाधान',
        subtitle: 'आउट-ऑफ़-सिंक होंठ, बदलती आवाज़ और दबते डायलॉग की समस्या दूर करें।',
        items: [
          {
            problem: 'वक्ता शब्दों को बहुत तेज़ बोलता है या वाक्य बीच में कट जाता है',
            cause: '8 या 10 सेकंड के छोटे क्लिप में बहुत अधिक शब्द भर देना।',
            fix: 'हर 10 सेकंड में लगभग 20–25 शब्द रखें, या सहज गति के लिए क्लिप की अवधि बढ़ाकर 15–20 सेकंड करें।',
          },
          {
            problem: 'शॉट 2 में किरदार की आवाज़ का टोन बदल जाता है',
            cause: '@Audio एंकर के बिना केवल टेक्स्ट विवरण ("गहरी पुरुष आवाज़") पर निर्भर रहना।',
            fix: 'उस किरदार के हर शॉट में वही साफ़ 5–8 सेकंड का वोकल सैंपल @Audio1 के रूप में जोड़ें।',
          },
          {
            problem: 'संगीत डायलॉग को दबा देता है या गलत होंठ हिलाता है',
            cause: 'तेज़ BGM के साथ मिला हुआ वॉइस सैंपल अपलोड करना।',
            fix: '@Audio1 के रूप में केवल साफ़ ड्राई वोकल अपलोड करें, और बैकग्राउंड एम्बिएंस को स्पष्ट रूप से "कम वॉल्यूम और हल्का" रखें।',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    id: {
      badge: 'Seedance 2.5 Audio Native & Lip-Sync',
      highlights: ['Lip-Sync 10+ Bahasa', 'Hingga 10 Kunci Suara @Audio', 'Dialog + Foley SFX dalam 1 Pass'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Pratinjau pembuatan audio AI native, lip-sync multibahasa, dan kunci suara @Audio di Seedance 2.5',
      builder: {
        placeholder: 'Tulis dialog persis di dalam tanda kutip, nada bicara, bahasa, dan referensi @Audio1...',
        helperText: 'Coba preset dialog, sulih suara, atau beat-sync di bawah dan buka langsung di Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Dialog Lisan',
            tag: 'Lip-Sync Native',
            prompt: 'Medium close-up presenter dari @Image1 di studio podcast hangat. Berbicara jelas dengan warna suara @Audio1: "Seedance 2.5 menghasilkan dialog sinkron dan visual sinematik dalam satu pass." Gestur tangan halus, lip-sync akurat, akustik mikrofon studio jernih.',
          },
          {
            label: 'Kunci Suara Multi-Shot',
            tag: 'Seri Karakter',
            prompt: 'Two-shot naratif menampilkan pahlawan @Image1 (suara terkunci ke @Audio1) dan mentor @Image2 (suara terkunci ke @Audio2) berbincang di restoran hujan. Dialog bergantian jelas, suasana jazz tenang, rintik hujan di kaca.',
          },
          {
            label: 'Video Musik Sinkron Beat',
            tag: 'Ritme @Audio',
            prompt: 'Penampilan streetwear neon potong-cepat oleh @Image1 yang sinkron ketat dengan hentakan drum dan vokal @Audio1, push-in gimbal dinamis di setiap snare hit, kontras tajam 1080p.',
          },
          {
            label: 'ASMR & Foley SFX',
            tag: 'Audio Spasial',
            prompt: 'Shot kuliner makro mentega bawang putih mendesis di atas steak dalam wajan besi, desisan binaural super jernih, suara pisau memotong, uap naik di bawah pencahayaan overhead dramatis, tanpa musik latar.',
          },
        ],
      },
      specs: {
        title: 'Spesifikasi Audio Native & Lip-Sync Seedance 2.5',
        subtitle: 'Sintesis audio-visual gabungan menyingkirkan sulih suara robotik pada klip tunggal maupun drama multi-shot.',
        headers: ['Kemampuan Audio', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Input Referensi Audio', pro25: 'Hingga 10 klip @Audio (vokal, BGM, SFX)', flash25: 'Hingga 3 klip @Audio', v20: 'Hingga 3 file audio' },
          { feature: 'Bahasa Lip-Sync', pro25: '10+ bahasa & aksen (EN/ZH/JA/KO/ES/FR...)', flash25: 'Bahasa global utama', v20: 'Sinkron EN/ZH standar' },
          { feature: 'Konsistensi Suara Multi-Shot', pro25: 'Kunci timbre pembicara lintas adegan via @Audio1', flash25: 'Konsistensi satu klip', v20: 'Rentan berubah saat ganti shot' },
          { feature: 'Stereo Dua Kanal & Foley', pro25: 'Dialog + SFX spasial + BGM dalam 1 pass', flash25: 'Pass audio-video gabungan', v20: 'Audio gabungan dasar' },
          { feature: 'Maks Dialog Berkelanjutan', pro25: 'Hingga 30 detik tanpa terputus', flash25: 'Hingga 15 detik', v20: 'Hingga 15 detik' },
        ],
      },
      steps: {
        title: 'Buat Video Lip-Sync Sempurna dalam 3 Langkah',
        subtitle: 'Padukan sampel vokal jernih dengan baris dialog ringkas bertanda kutip untuk sinkronisasi bibir kelas studio.',
        items: [
          {
            title: 'Unggah Referensi Vokal Jernih (@Audio1)',
            desc: 'Sediakan klip suara bebas bising berdurasi 5–10 detik tanpa musik latar keras agar Seedance 2.5 mengunci nada, ritme, dan timbre secara akurat.',
          },
          {
            title: 'Apit Dialog dengan Tanda Kutip & Atur Tempo Kata',
            desc: 'Targetkan sekitar ~2,5 kata per detik dalam bahasa Inggris (atau ritme serupa yang nyaman). Tulis kalimat dalam tanda kutip dan sebutkan gaya penyampaian ("tenang, hangat, percaya diri").',
          },
          {
            title: 'Bingkai Mulut dengan Jelas & Render di 1080p',
            desc: 'Gunakan medium close-up sejajar mata tanpa halangan di area bibir, dan pisahkan SFX ruangan dari dialog agar vokal tetap bening.',
          },
        ],
      },
      prompts: {
        title: '4 Template Prompt Suara & Lip-Sync Siap Pakai',
        subtitle: 'Dirancang untuk avatar bicara, drama pendek AI, iklan multibahasa, dan edit musik berirama.',
        items: [
          {
            category: 'Juru Bicara Merek',
            title: 'Penjelasan Produk Jernih dengan Lip-Sync',
            prompt: 'Medium close-up sejajar mata juru bicara @Image1 di studio modern terang. Memakai timbre suara @Audio1 dengan nada hangat: "Temukan cara tercepat mengubah foto produk menjadi iklan studio." Anggukan lembut, kontak mata alami, audio mic jernih.',
          },
          {
            category: 'Drama Pendek AI',
            title: 'Dialog Emosional Dua Karakter',
            prompt: 'Dialog over-the-shoulder sudut balik di dalam gerbong kereta bawah tanah remang. Wanita @Image1 (suara @Audio1) berbisik cemas: "Kita tinggal punya satu pemberhentian." Pria @Image2 menjawab pelan: "Kalau begitu jangan menoleh ke belakang." SFX gemuruh kereta tipis.',
          },
          {
            category: 'Lokalisasi Multibahasa',
            title: 'Penyampaian Aksen Jepang / Spanyol Akurat',
            prompt: 'Wawancara kafe hangat chef @Image1 berbicara alami dan bersemangat dengan artikulasi rahang dan bibir presisi, bunyi cangkir keramik dan uap espresso samar di latar.',
          },
          {
            category: 'MV Sinkron Beat',
            title: 'Potongan & Koreografi Berbasis Audio',
            prompt: 'Penampilan penyanyi @Image1 di bawah sorot panggung volumetrik sinkron ketat dengan vokal dan bassline @Audio1, dolly punch-in saat chorus drop, gaung aula konser jernih.',
          },
        ],
      },
      pitfalls: {
        title: 'Masalah Umum Suara & Lip-Sync beserta Solusinya',
        subtitle: 'Perbaiki gerak mulut tidak sinkron, suara karakter berubah, dan musik latar yang terlalu bising.',
        items: [
          {
            problem: 'Pembicara terburu-buru atau kalimat terpotong di tengah',
            cause: 'Terlalu banyak kata dijejalkan ke dalam durasi 8 atau 10 detik.',
            fix: 'Batasi dialog sekitar 20–25 kata per 10 detik, atau perpanjang klip menjadi 15–20 detik agar tempo terasa alami.',
          },
          {
            problem: 'Warna suara karakter berubah pada Shot 2',
            cause: 'Hanya mengandalkan deskripsi teks ("suara pria berat") tanpa referensi @Audio.',
            fix: 'Kunci sampel vokal bersih yang sama (5–8 detik) sebagai @Audio1 di seluruh shot karakter tersebut.',
          },
          {
            problem: 'Musik menenggelamkan dialog atau memicu gerak bibir palsu',
            cause: 'Mengunggah sampel suara yang bercampur dengan BGM keras.',
            fix: 'Unggah vokal kering tanpa musik sebagai @Audio1, dan nyatakan suasana latar secara eksplisit "volume rendah lembut".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    ms: {
      badge: 'Seedance 2.5 Audio Asli & Segerak Bibir (Lip-Sync)',
      highlights: ['Lip-Sync 10+ Bahasa', 'Sehingga 10 Kunci Suara @Audio', 'Dialog + Foley SFX dalam 1 Laluan'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Pratonton penjanaan audio AI asli, lip-sync berbilang bahasa, dan kunci suara @Audio dalam Seedance 2.5',
      builder: {
        placeholder: 'Tulis dialog tepat dalam tanda petik, nada, bahasa, dan rujukan suara @Audio1...',
        helperText: 'Cuba pratetap dialog, alih suara, atau beat-sync di bawah dan buka terus dalam Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Dialog Pertuturan',
            tag: 'Lip-Sync Asli',
            prompt: 'Sederhana jarak dekat penyampai dari @Image1 dalam studio podcast hangat. Bercakap jelas dengan nada suara @Audio1: "Seedance 2.5 menjana dialog segerak dan visual sinematik dalam satu laluan." Isyarat tangan halus, lip-sync tepat, akustik mikrofon studio jelas.',
          },
          {
            label: 'Kunci Suara Multi-Syot',
            tag: 'Siri Watak',
            prompt: 'Syot dua watak naratif menampilkan wira @Image1 (suara dikunci ke @Audio1) dan mentor @Image2 (suara dikunci ke @Audio2) berbual dalam kafe hujan. Giliran dialog jelas, suasana jazz tenang, hujan mengetuk kaca.',
          },
          {
            label: 'Video Muzik Segerak Rentak',
            tag: 'Ritma @Audio',
            prompt: 'Persembahan streetwear neon potongan pantas oleh @Image1 yang disegerakkan ketat dengan hentakan dram dan vokal @Audio1, push-in gimbal dinamik pada setiap snare hit, kontras terang 1080p.',
          },
          {
            label: 'ASMR & Foley SFX',
            tag: 'Audio Ruang',
            prompt: 'Syot kulinari makro mentega bawang putih mendesis di atas stik dalam kuali besi, bunyi desisan binaural ultra-jelas, bunyi pisau memotong, wap naik di bawah cahaya atas dramatik tanpa muzik latar.',
          },
        ],
      },
      specs: {
        title: 'Spesifikasi Audio Asli & Lip-Sync Seedance 2.5',
        subtitle: 'Sintesis audio-visual bersepadu menghapuskan alih suara robotik merentas klip tunggal dan drama berbilang syot.',
        headers: ['Keupayaan Audio', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Input Rujukan Audio', pro25: 'Sehingga 10 klip @Audio (vokal, BGM, SFX)', flash25: 'Sehingga 3 klip @Audio', v20: 'Sehingga 3 fail audio' },
          { feature: 'Bahasa Lip-Sync', pro25: '10+ bahasa & loghat (EN/ZH/JA/KO/ES/FR...)', flash25: 'Bahasa global utama', v20: 'Segerak EN/ZH standard' },
          { feature: 'Konsistensi Suara Multi-Syot', pro25: 'Kunci timbre penutur merentas potongan via @Audio1', flash25: 'Konsistensi satu klip', v20: 'Mudah berubah bila tukar syot' },
          { feature: 'Stereo Dwi-Saluran & Foley', pro25: 'Dialog + SFX ruang + BGM dalam 1 laluan', flash25: 'Laluan audio-video gabungan', v20: 'Audio gabungan asas' },
          { feature: 'Dialog Berterusan Maksimum', pro25: 'Sehingga 30 saat tanpa henti', flash25: 'Sehingga 15 saat', v20: 'Sehingga 15 saat' },
        ],
      },
      steps: {
        title: 'Hasilkan Video Lip-Sync Sempurna dalam 3 Langkah',
        subtitle: 'Gabungkan sauh vokal bersih dengan baris dialog ringkas bertanda petik untuk segerak mulut gred studio.',
        items: [
          {
            title: 'Muat Naik Rujukan Vokal Bersih (@Audio1)',
            desc: 'Sediakan klip suara bebas hingar selama 5–10 saat tanpa muzik latar kuat supaya Seedance 2.5 mengunci nada, tempo, dan timbre dengan tepat.',
          },
          {
            title: 'Letak Dialog dalam Tanda Petik & Kawal Bilangan Perkataan',
            desc: 'Sasarkan kira-kira ~2.5 perkataan sesaat (atau rentak selesa dalam bahasa anda). Letakkan ayat dalam tanda petik dan nyatakan emosi ("tenang, mesra, yakin").',
          },
          {
            title: 'Bingkai Mulut dengan Jelas & Render pada 1080p',
            desc: 'Gunakan sederhana jarak dekat paras mata dengan bibir tanpa halangan, dan asingkan SFX persekitaran daripada dialog agar vokal kekal jernih.',
          },
        ],
      },
      prompts: {
        title: '4 Templat Prompt Suara & Lip-Sync Sedia Disalin',
        subtitle: 'Dibina untuk avatar bercakap, drama pendek AI, iklan berbilang bahasa, dan suntingan muzik berirama.',
        items: [
          {
            category: 'Jurucakap Jenama',
            title: 'Penerangan Produk Jelas dengan Lip-Sync',
            prompt: 'Sederhana jarak dekat paras mata jurucakap @Image1 dalam studio moden terang. Menggunakan timbre suara @Audio1 dengan mesra: "Kenali cara terpantas menukar foto produk menjadi iklan studio." Anggukan lembut, hubungan mata semula jadi, audio mikrofon jelas.',
          },
          {
            category: 'Drama Pendek AI',
            title: 'Perbualan Emosi Dua Watak',
            prompt: 'Dialog over-the-shoulder sudut terbalik dalam gerabak kereta api bawah tanah malap. Wanita @Image1 (suara @Audio1) berbisik cemas: "Kita hanya ada satu hentian lagi." Lelaki @Image2 menjawab tenang: "Jadi jangan menoleh ke belakang." SFX bunyi kereta api halus.',
          },
          {
            category: 'Penyetempatan Berbilang Bahasa',
            title: 'Penyampaian Loghat Jepun / Sepanyol Tepat',
            prompt: 'Temu bual kafe hangat cef @Image1 bercakap secara semula jadi dan bertenaga, artikulasi rahang dan bibir tepat, bunyi cawan seramik dan wap espresso sayup di latar.',
          },
          {
            category: 'MV Segerak Rentak',
            title: 'Potongan & Koreografi Berpandukan Audio',
            prompt: 'Persembahan penyanyi @Image1 di bawah lampu sorot pentas volumetrik segerak rapat dengan vokal dan bassline @Audio1, dolly punch-in ketika korus, gema dewan konsert jernih.',
          },
        ],
      },
      pitfalls: {
        title: 'Masalah Lazim Suara & Lip-Sync & Penyelesaian Terbukti',
        subtitle: 'Baiki pergerakan mulut tidak segerak, suara watak berubah, dan BGM yang terlalu kuat.',
        items: [
          {
            problem: 'Penutur bercakap terlalu laju atau terpotong di tengah ayat',
            cause: 'Terlalu banyak perkataan disumbat dalam tetingkap janaan 8 atau 10 saat.',
            fix: 'Hadkan dialog kepada ~20–25 perkataan bagi setiap 10 saat, atau lanjutkan klip kepada 15–20 saat supaya tempo bernafas semula jadi.',
          },
          {
            problem: 'Suara watak bertukar timbre pada Syot 2',
            cause: 'Bergantung pada penerangan teks ("suara lelaki dalam") tanpa sauh @Audio.',
            fix: 'Ikat sampel vokal bersih yang sama (5–8 saat) sebagai @Audio1 merentas semua syot watak tersebut.',
          },
          {
            problem: 'Muzik menenggelamkan dialog atau mencetuskan gerak mulut palsu',
            cause: 'Memuat naik sampel suara yang bercampur dengan BGM kuat.',
            fix: 'Muat naik vokal kering tanpa muzik sebagai @Audio1, dan nyatakan suasana latar secara jelas "volum rendah lembut".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
  },
  'free-online': {
    ar: {
      badge: 'استوديو الويب المجاني أونلاين Seedance 2.5',
      highlights: ['بدون تحميل / لا حاجة لكرت شاشة', 'رصيد تجريبي مجاني أونلاين', 'وفّر 70% عبر Flash ← Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'دليل الوصول إلى استوديو الويب المجاني Seedance 2.5 أونلاين وتوفير رصيد النماذج',
      builder: {
        placeholder: 'أدخل فكرتك الأولى وجرّب Seedance 2.5 مجانًا مباشرة في المتصفح...',
        helperText: 'اختبر أي قالب بداية سريع أدناه مباشرة داخل الاستوديو الرسمي على الويب — دون تحميل ملفات EXE أو امتلاك GPU محلي.',
        modes: [
          {
            label: 'مسودة سريعة (2.5 Flash)',
            tag: 'اختبار بتكلفة منخفضة',
            prompt: 'لقطة درون جوية في الساعة الذهبية تحلّق فوق منارة ساحلية ضبابية وأمواج متلاطمة، تدرّج ألوان سينمائي 16:9 مع صوت رياح البحر الهادئة.',
          },
          {
            label: 'تجربة صورة (I2V)',
            tag: 'تحريك صورة واحدة',
            prompt: 'حرّك @Image1 بنعومة مع نسيم طبيعي خفيف، ووميض شمس دافئ، واقتراب كاميرا بطيء لمدة 5 ثوانٍ مع ملمس واضح بدقة 1080p.',
          },
          {
            label: 'عمودي للسوشيال (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'لقطة عمودية 9:16 ماكرو لصبّ القهوة في كوب مثلج على طاولة مقهى مشمسة، دوامات حليب بالحركة البطيئة مع صوت ASMR نقي لتلامس مكعبات الثلج.',
          },
          {
            label: 'الجودة الرائدة (Pro)',
            tag: 'تجاري 1080p',
            prompt: 'لقطة تتبّع سينمائية بعدسة 35 مم لعازفة كمان سيبرانية تعزف داخل بيت زجاجي ممطر ليلًا، انعكاسات زرقاء وذهبية حجمية مع صوت عزف كمان حي.',
          },
        ],
      },
      specs: {
        title: 'دخول Seedance 2.5 المجاني أونلاين ومصفوفة فئات النماذج',
        subtitle: 'اختر الفئة المناسبة لكل مرحلة إنتاج لمضاعفة قيمة رصيدك التجريبي حتى 3 مرات.',
        headers: ['فئة النموذج', 'أفضل استخدام', 'التكلفة والسرعة النسبية', 'أقصى مدة وأصول'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'مسودات أفكار سريعة واختبار محتوى اجتماعي بالدفعات', flash25: 'أقل استهلاك رصيد • أسرع انتظار', v20: '4–10 ثوانٍ • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'تطوير الأوامر واختبار الكاميرا والتوقيت', flash25: 'أرخص بنحو 40–60% من Pro • سريع جدًا', v20: '4–15 ثانية • حتى 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'التسليم النهائي 1080p/2K، لقطات 30s وR2V معقّد', flash25: 'جودة رائدة • أعلى دقة', v20: '4–30 ثانية • 50 أصلًا إجمالًا' },
          { feature: 'Seedance 2.0 (السابق)', pro25: 'سير عمل كلاسيكي أساسي من 4–15 ثانية', flash25: 'تكلفة قياسية', v20: '4–15 ثانية • 12 أصلًا' },
        ],
      },
      steps: {
        title: 'ابدأ استخدام Seedance 2.5 أونلاين مجانًا في 3 خطوات',
        subtitle: 'شغّل توليد الفيديو السحابي الكامل مباشرة من Chrome أو Safari أو متصفحات الهاتف.',
        items: [
          {
            title: 'افتح الاستوديو الرسمي على الويب (بدون تحميل)',
            desc: 'اضغط على أي زر Seedance 2.5 في هذه الصفحة للدخول إلى مساحة العمل السحابية مباشرة. تجنّب ملفات EXE غير الرسمية التي تدّعي أنها نسخ مكركة.',
          },
          {
            title: 'استلم رصيد البداية وجرّب في 2.5 Flash أولًا',
            desc: 'نفّذ أول 2–3 تجارب في 2.5 Flash السريع (أو 2.5 Lite) بمدة 5–8 ثوانٍ للتحقق من التكوين والحركة بأقل استهلاك ممكن للرصيد.',
          },
          {
            title: 'رقِّ اللقطات الناجحة إلى 2.5 Pro 1080p',
            desc: 'عندما يحقق أمرك ومراجع @Image اللقطة المطلوبة تمامًا، أخرج النسخة النهائية عبر Seedance 2.5 Pro للحصول على حدة 1080p كاملة وصوت متزامن.',
          },
        ],
      },
      prompts: {
        title: '4 أوامر بداية عالية النجاح لرصيدك المجاني',
        subtitle: 'أوامر واضحة وموثوقة من المحاولة الأولى مصمّمة لتقليل إعادة التوليد المهدرة.',
        items: [
          {
            category: 'أول تجربة (مخاطرة منخفضة)',
            title: 'انسياب درون طبيعي مع صوت محيطي',
            prompt: 'تحليق درون جوي سلس فوق أسطح معابد كيوتو في خريف مشرق عند الشروق، ضباب منخفض منساب، شمس ذهبية دافئة، صوت جرس معبد بعيد ونسمة صباحية خفيفة، 1080p.',
          },
          {
            category: 'عرض منتج',
            title: 'كشف استوديو بسيط لزجاجة منتج',
            prompt: 'حركة كاميرا قوسية بطيئة بزاوية 30 درجة حول زجاجة سيروم مثلجة من @Image1 فوق قاعدة رخامية مبللة، انعكاسات ضوء ناعمة، نص ملصق حاد، وصوت محيطي هادئ.',
          },
          {
            category: 'فيديو عمودي قصير',
            title: 'مقدمة طعام ومشروبات 9:16 بالحركة البطيئة',
            prompt: 'لقطة عمودية 9:16 قريبة لعسل دافئ يُسكب فوق فطائر ذهبية متراصة في ضوء الصباح الساطع، بخار خفيف متصاعد، اقتراب بطيء مع صوت مطبخ نقي.',
          },
          {
            category: 'سرد قصصي',
            title: 'دخول شخصية في لقطة واحدة متصلة',
            prompt: 'لقطة تتبّع متوسطة تتبع المسافر @Image1 أثناء نزوله من قطار أخضر كلاسيكي إلى رصيف مرتفعات ضبابي، صوت عجلات الحقيبة على الحجر وصفارة قطار بعيدة.',
          },
        ],
      },
      pitfalls: {
        title: '3 أخطاء تهدر رصيد المستخدمين الجدد (وكيف تتفاداها)',
        subtitle: 'استفد من كل نقطة تجريبية لإنتاج مقاطع 1080p جاهزة للنشر.',
        items: [
          {
            problem: 'توليد مقاطع Pro لمدة 30 ثانية من أول أمر غير مختبر',
            cause: 'الإخراج الطويل عالي الدقة يستهلك رصيدًا مضاعفًا إذا كان التكوين أو حركة الكاميرا غير موفق.',
            fix: 'اختبر الكاميرا والتكوين دائمًا عبر مقطع 5–8 ثوانٍ في 2.5 Flash قبل الانتقال إلى 20–30 ثانية في 2.5 Pro.',
          },
          {
            problem: 'تنزيل ملفات مزيفة باسم "Seedance 2.5 Free Cracked EXE / APK"',
            cause: 'مواقع مقلّدة ضارة تستغل عمليات البحث عن التحميل المجاني.',
            fix: 'يعمل Seedance 2.5 بنسبة 100% على السحابة عبر المتصفح — لا تثبّت أبدًا ملفات تنفيذية غير موثوقة.',
          },
          {
            problem: 'إعادة توليد الفيديو بالكامل بسبب خطأ في غرض واحد أو موسيقى فقط',
            cause: 'نسيان أن Seedance 2.5 يدعم التعديل الموضعي الأصلي (Edit).',
            fix: 'استخدم Seedance 2.5 Video Edit على مسودة @Video1 لاستبدال الجزء المطلوب فقط بجزء بسيط من التكلفة.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    fa: {
      badge: 'استودیو آنلاین رایگان وب Seedance 2.5',
      highlights: ['بدون نیاز به دانلود / GPU', 'اعتبار هدیه شروع آنلاین', 'صرفه‌جویی 70% با Flash ← Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'راهنمای دسترسی آنلاین رایگان به استودیو وب Seedance 2.5 و مدیریت اعتبار مدل‌ها',
      builder: {
        placeholder: 'اولین ایده تستی خود را بنویسید و Seedance 2.5 را رایگان در مرورگر اجرا کنید...',
        helperText: 'هر یک از پرامپت‌های شروع سریع زیر را مستقیم در استودیو رسمی وب بیازمایید — بدون نصب EXE یا کارت گرافیک محلی.',
        modes: [
          {
            label: 'پیش‌نویس سریع (2.5 Flash)',
            tag: 'تست کم‌هزینه',
            prompt: 'نمای هوایی پهپاد در ساعت طلایی بر فراز فانوس دریایی مه‌آلود ساحلی، امواج خروشان، اصلاح رنگ سینمایی 16:9 و صدای ملایم باد دریا.',
          },
          {
            label: 'تست عکس (I2V)',
            tag: 'متحرک‌سازی 1 عکس',
            prompt: '@Image1 را به‌نرمی با حرکت طبیعی باد، درخشش لطیف آفتاب و حرکت آرام 5 ثانیه‌ای دوربین به جلو با بافت شفاف 1080p متحرک کن.',
          },
          {
            label: 'عمودی شبکه‌ها (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'نمای ماکرو عمودی 9:16 ریختن قهوه روی یخ در کافه آفتابی، چرخش ابری شیر در اسلوموشن و صدای ASMR شفاف برخورد یخ.',
          },
          {
            label: 'کیفیت پرچم‌دار (Pro)',
            tag: 'تجاری 1080p',
            prompt: 'نمای تعقیبی سینمایی 35 میلی‌متری از یک ویولونیست سایبرنتیک که شب هنگام در گلخانه شیشه‌ای بارانی می‌نوازد، بازتاب‌های حجمی آبی و طلایی و صدای زنده ویولون.',
          },
        ],
      },
      specs: {
        title: 'دسترسی آنلاین رایگان Seedance 2.5 و مقایسه سطوح مدل',
        subtitle: 'برای هر مرحله تولید مدل مناسب را انتخاب کنید تا اعتبار شروع شما تا 3 برابر بیشتر دوام بیاورد.',
        headers: ['سطح مدل', 'بهترین کاربرد', 'هزینه و سرعت نسبی', 'حداکثر مدت و فایل‌ها'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'پیش‌نویس سریع ایده و تولید دسته‌ای محتوای اجتماعی', flash25: 'کمترین مصرف اعتبار • سریع‌ترین صف', v20: '4–10 ثانیه • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'آزمایش پرامپت، دوربین و زمان‌بندی', flash25: 'حدود 40–60% ارزان‌تر از Pro • بسیار سریع', v20: '4–15 ثانیه • تا 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'خروجی نهایی 1080p/2K، نماهای 30s و R2V پیچیده', flash25: 'کیفیت پرچم‌دار • بیشترین جزئیات', v20: '4–30 ثانیه • 50 فایل مجموع' },
          { feature: 'Seedance 2.0 (قدیمی)', pro25: 'فرآیند کلاسیک پایه 4 تا 15 ثانیه‌ای', flash25: 'هزینه استاندارد', v20: '4–15 ثانیه • 12 فایل' },
        ],
      },
      steps: {
        title: 'شروع کار رایگان با Seedance 2.5 آنلاین در 3 گام',
        subtitle: 'تولید کامل ویدیو با GPU ابری را مستقیم در Chrome، Safari یا مرورگر موبایل اجرا کنید.',
        items: [
          {
            title: 'باز کردن استودیو رسمی وب (بدون دانلود)',
            desc: 'روی هر دکمه Seedance 2.5 در این صفحه کلیک کنید تا مستقیم وارد فضای کار ابری شوید. از فایل‌های نصب EXE جعلی و کرک‌شده دوری کنید.',
          },
          {
            title: 'دریافت اعتبار اولیه و تست در 2.5 Flash',
            desc: '2 تا 3 ایده اول را در 2.5 Flash سریع (یا 2.5 Lite) با مدت 5 تا 8 ثانیه اجرا کنید تا قاب و فیزیک صحنه با کمترین هزینه تأیید شود.',
          },
          {
            title: 'ارتقای نماهای برتر به 2.5 Pro 1080p',
            desc: 'وقتی پرامپت و لنگرهای @Image دقیقاً خروجی دلخواهتان را ساختند، نسخه نهایی را با Seedance 2.5 Pro در وضوح 1080p و صدای همگام رندر کنید.',
          },
        ],
      },
      prompts: {
        title: '4 پرامپت پرموفقیت برای استفاده بهینه از اعتبار رایگان',
        subtitle: 'پرامپت‌های تمیز و مطمئن برای نتیجه عالی در همان تلاش اول بدون تکرارهای پرهزینه.',
        items: [
          {
            category: 'اولین تست (کم‌ریسک)',
            title: 'پرواز آرام پهپاد با صدای محیطی',
            prompt: 'پرواز روان پهپاد بر فراز بام معابد کیوتو در طلوع پاییز، مه کم‌ارتفاع، نور گرم طلایی، صدای ظریف زنگ معبد و نسیم صبحگاهی، 1080p.',
          },
          {
            category: 'معرفی محصول',
            title: 'نمایش مینیمال بطری در استودیو',
            prompt: 'حرکت قوسی آرام 30 درجه‌ای دوربین دور بطری سرم شیشه مات @Image1 روی پایه مرمر خیس، بازتاب نرم نور، برچسب خوانا و فضای صوتی آرام مینیمال.',
          },
          {
            category: 'ویدیوی کوتاه عمودی',
            title: 'هوک اسلوموشن غذا و نوشیدنی 9:16',
            prompt: 'نمای نزدیک عمودی 9:16 از ریختن عسل گرم روی پنکیک‌های طلایی در نور صبح، بخار لطیف، حرکت آرام به جلو و افکت صوتی شفاف آشپزخانه.',
          },
          {
            category: 'داستان‌گویی',
            title: 'ورود شخصیت در یک برداشت پیوسته',
            prompt: 'نمای تعقیبی متوسط از مسافر @Image1 که از قطار سبز کلاسیک در سکوی مه‌آلود کوهستانی پیاده می‌شود، صدای چرخ چمدان روی سنگ و سوت دور قطار.',
          },
        ],
      },
      pitfalls: {
        title: '3 راهی که کاربران جدید اعتبار رایگان را می‌سوزانند (و راه‌حل)',
        subtitle: 'هر اعتبار آزمایشی را به کلیپ‌های 1080p آماده انتشار تبدیل کنید.',
        items: [
          {
            problem: 'ساخت کلیپ 30 ثانیه‌ای Pro با اولین پرامپت تست‌نشده',
            cause: 'رندرهای طولانی باکیفیت در صورت اشتباه بودن قاب یا حرکت دوربین چند برابر هزینه دارند.',
            fix: 'همیشه ابتدا قاب و حرکت را با تست 5 تا 8 ثانیه‌ای در 2.5 Flash بسنجید و بعد به 20 تا 30 ثانیه در 2.5 Pro بروید.',
          },
          {
            problem: 'دانلود فایل‌های جعلی با نام "Seedance 2.5 Free Cracked EXE / APK"',
            cause: 'سایت‌های کپی مخرب از جست‌وجوی کاربران برای نسخه رایگان سوءاستفاده می‌کنند.',
            fix: 'Seedance 2.5 کاملاً ابری و تحت مرورگر است — هرگز فایل اجرایی نامطمئن نصب نکنید.',
          },
          {
            problem: 'رندر دوباره کل ویدیو فقط به خاطر ایراد یک شیء یا موسیقی',
            cause: 'فراموش کردن قابلیت ویرایش موضعی بومی (Edit) در Seedance 2.5.',
            fix: 'از Video Edit روی پیش‌نویس @Video1 استفاده کنید تا تنها بخش مشکل‌دار با کسری از هزینه اصلاح شود.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    hi: {
      badge: 'Seedance 2.5 फ़्री ऑनलाइन वेब स्टूडियो',
      highlights: ['कोई डाउनलोड / GPU नहीं चाहिए', 'ऑनलाइन स्टार्टर फ़्री क्रेडिट्स', 'Flash → Pro से 70% बचत'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 फ़्री ऑनलाइन वेब स्टूडियो एक्सेस और मॉडल क्रेडिट सेविंग गाइड',
      builder: {
        placeholder: 'अपना पहला टेस्ट आइडिया लिखें और ब्राउज़र में Seedance 2.5 मुफ़्त चलाएं...',
        helperText: 'नीचे दिए किसी भी स्टार्टर प्रॉम्प्ट को सीधे आधिकारिक वेब स्टूडियो में आज़माएं — किसी EXE डाउनलोड या लोकल GPU की ज़रूरत नहीं।',
        modes: [
          {
            label: 'फ़ास्ट ड्राफ़्ट (2.5 Flash)',
            tag: 'लो क्रेडिट टेस्ट',
            prompt: 'धुंध से घिरे तटीय लाइटहाउस के ऊपर गोल्डन आवर एरियल ड्रोन शॉट, टकराती लहरें, सिनेमैटिक 16:9 कलर ग्रेड और समुद्र की हल्की हवा की आवाज़।',
          },
          {
            label: 'फ़ोटो टेस्ट (I2V)',
            tag: '1 फ़ोटो एनिमेट करें',
            prompt: '@Image1 को हल्की प्राकृतिक हवा की गति, नरम धूप की झिलमिलाहट और 5 सेकंड के धीमे कैमरा पुश-इन के साथ एनिमेट करें, क्रिस्प 1080p टेक्सचर।',
          },
          {
            label: 'सोशल वर्टिकल (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'धूप वाले कैफ़े काउंटर पर बर्फ़ से भरे गिलास में कॉफ़ी डालने का वर्टिकल 9:16 मैक्रो शॉट, स्लो मोशन में घूमते दूध के बादल और क्रिस्प आइस क्लिंक ASMR ऑडियो।',
          },
          {
            label: 'फ़्लैगशिप क्वालिटी (Pro)',
            tag: 'कमर्शियल 1080p',
            prompt: 'रात में बारिश से भीगे कांच के कंज़र्वेटरी में वायलिन बजाती साइबरनेटिक वायलिन वादक का सिनेमैटिक 35mm ट्रैकिंग शॉट, वॉल्यूमेट्रिक ब्लू-गोल्ड रिफ़्लेक्शन और लाइव वायलिन सोलो ऑडियो।',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 फ़्री ऑनलाइन एक्सेस और मॉडल टियर मैट्रिक्स',
        subtitle: 'प्रोडक्शन के हर चरण के लिए सही मॉडल टियर चुनकर अपने मुफ़्त स्टार्टर क्रेडिट्स को 3 गुना तक बढ़ाएं।',
        headers: ['मॉडल टियर', 'सर्वश्रेष्ठ उपयोग', 'तुलनात्मक लागत और गति', 'अधिकतम अवधि और एसेट्स'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'तेज़ कॉन्सेप्ट ड्राफ़्ट और बैच सोशल आइडिया', flash25: 'सबसे कम क्रेडिट खर्च • सबसे तेज़ क्यू', v20: '4–10s • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'प्रॉम्प्ट परीक्षण, कैमरा और टाइमिंग टेस्ट', flash25: 'Pro से ~40–60% सस्ता • बहुत तेज़', v20: '4–15s • अधिकतम 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'फ़ाइनल 1080p/2K डिलीवरी, 30s शॉट्स और जटिल R2V', flash25: 'फ़्लैगशिप क्वालिटी • उच्चतम स्पष्टता', v20: '4–30s • कुल 50 एसेट्स' },
          { feature: 'Seedance 2.0 (लेगसी)', pro25: 'बेसिक 4–15s क्लासिक वर्कफ़्लो', flash25: 'स्टैंडर्ड लागत', v20: '4–15s • 12 एसेट्स' },
        ],
      },
      steps: {
        title: '3 स्टेप्स में Seedance 2.5 ऑनलाइन मुफ़्त इस्तेमाल शुरू करें',
        subtitle: 'Chrome, Safari या मोबाइल ब्राउज़र में सीधे पूरा क्लाउड GPU वीडियो जनरेशन चलाएं।',
        items: [
          {
            title: 'आधिकारिक वेब स्टूडियो खोलें (कोई डाउनलोड नहीं)',
            desc: 'इस पेज पर किसी भी Seedance 2.5 बटन पर क्लिक करें और सीधे क्लाउड वेब वर्कस्पेस खोलें। नकली क्रैक्ड EXE इंस्टॉलर से बचें।',
          },
          {
            title: 'स्टार्टर क्रेडिट्स पाएं और पहले 2.5 Flash में टेस्ट करें',
            desc: 'अपने पहले 2–3 प्रॉम्प्ट वेरिएशन तेज़ 2.5 Flash (या 2.5 Lite) में 5–8 सेकंड पर चलाएं ताकि कम से कम क्रेडिट में फ़्रेमिंग की जांच हो सके।',
          },
          {
            title: 'बेस्ट शॉट्स को 2.5 Pro 1080p में अपग्रेड करें',
            desc: 'जब आपका प्रॉम्प्ट और @Image एंकर बिल्कुल सही रिज़ल्ट दें, तब फ़ुल 1080p शार्पनेस और सिंक्ड ऑडियो के लिए 2.5 Pro में फ़ाइनल मास्टर रेंडर करें।',
          },
        ],
      },
      prompts: {
        title: 'आपके फ़्री क्रेडिट्स के लिए 4 हाई-सक्सेस स्टार्टर प्रॉम्प्ट्स',
        subtitle: 'बिना बेकार री-रोल के पहली बार में बेहतरीन रिज़ल्ट देने वाले साफ़ और भरोसेमंद प्रॉम्प्ट्स।',
        items: [
          {
            category: 'पहला टेस्ट (कम जोखिम)',
            title: 'एम्बिएंट ऑडियो के साथ सीनिक ड्रोन ग्लाइड',
            prompt: 'सूर्योदय के समय शरद ऋतु में क्योटो मंदिर की छतों के ऊपर स्मूद एरियल ड्रोन फ़्लाइट, बहती हल्की धुंध, सुनहरी धूप, सुबह की मंदिर घंटी और हवा की हल्की आवाज़, 1080p।',
          },
          {
            category: 'प्रोडक्ट डेमो',
            title: 'मिनिमलिस्ट स्टूडियो बोतल रिवील',
            prompt: 'गीले मार्बल प्लिंथ पर रखी @Image1 फ़्रॉस्टेड ग्लास सीरम बोतल के चारों ओर 30-डिग्री धीमा आर्क कैमरा, हल्का कॉस्टिक्स रिफ़्लेक्शन, स्पष्ट लेबल और शांत मिनिमलिस्ट साउंडस्केप।',
          },
          {
            category: 'वर्टिकल शॉर्ट',
            title: '9:16 फ़ूड और बेवरेज स्लो-मोशन हुक',
            prompt: 'सुबह की तेज धूप में सुनहरे पैनकेक पर गिरते गर्म शहद का वर्टिकल 9:16 क्लोज़-अप, हल्की उठती भाप, धीमा पुश-इन और क्रिस्प किचन फ़ोली।',
          },
          {
            category: 'स्टोरीटेलिंग',
            title: 'सिंगल-टेक कैरेक्टर एंट्रेंस',
            prompt: 'धुंधले पहाड़ी स्टेशन पर विंटेज हरी ट्रेन से उतरते यात्री @Image1 का मीडियम ट्रैकिंग शॉट, पत्थर पर सूटकेस के पहियों की आवाज़ और दूर से ट्रेन की सीटी।',
          },
        ],
      },
      pitfalls: {
        title: 'नए यूज़र्स मुफ़्त क्रेडिट्स कैसे बर्बाद करते हैं (और कैसे बचें)',
        subtitle: 'हर ट्रायल क्रेडिट को पब्लिश करने लायक 1080p क्लिप्स में बदलें।',
        items: [
          {
            problem: 'पहले ही बिना टेस्ट किए प्रॉम्प्ट पर 30 सेकंड का Pro क्लिप बनाना',
            cause: 'फ़्रेमिंग या कैमरा दिशा गलत होने पर लंबे हाई-रेज़ रेंडर कई गुना महंगे पड़ते हैं।',
            fix: '20–30s 2.5 Pro फ़ाइनल से पहले हमेशा 5–8s के 2.5 Flash टेस्ट से कैमरा और कंपोज़िशन जांचें।',
          },
          {
            problem: 'नकली "Seedance 2.5 Free Cracked EXE / APK" फ़ाइलें डाउनलोड करना',
            cause: 'खतरनाक क्लोन साइट्स "फ़्री डाउनलोड" सर्च का फ़ायदा उठाती हैं।',
            fix: 'Seedance 2.5 100% क्लाउड पर ब्राउज़र में चलता है — कभी भी अनजान डेस्कटॉप फ़ाइलें इंस्टॉल न करें।',
          },
          {
            problem: 'सिर्फ़ एक प्रॉप या साउंडट्रैक गलत होने पर पूरा वीडियो दोबारा बनाना',
            cause: 'यह भूल जाना कि Seedance 2.5 नेटिव लोकल Edit सपोर्ट करता है।',
            fix: 'अपने @Video1 ड्राफ़्ट पर Video Edit चलाकर कम लागत में सिर्फ़ खराब हिस्से को बदलें।',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    id: {
      badge: 'Seedance 2.5 Studio Web Gratis Online',
      highlights: ['Tanpa Unduh / Tanpa GPU', 'Kredit Awal Gratis Online', 'Hemat 70% via Flash → Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Panduan akses studio web gratis online Seedance 2.5 dan penghematan kredit model',
      builder: {
        placeholder: 'Masukkan ide uji coba pertama Anda dan jalankan Seedance 2.5 gratis di browser...',
        helperText: 'Uji prompt pemula di bawah langsung di studio web resmi — tanpa unduhan EXE atau GPU lokal.',
        modes: [
          {
            label: 'Draf Cepat (2.5 Flash)',
            tag: 'Uji Hemat Kredit',
            prompt: 'Shot drone udara golden hour meluncur di atas mercusuar pesisir berkabut, ombak berdebur, color grade sinematik 16:9, suara angin laut lembut.',
          },
          {
            label: 'Uji Foto (I2V)',
            tag: 'Animasikan 1 Foto',
            prompt: 'Animasikan @Image1 secara halus dengan gerak angin alami, kilau sinar matahari lembut, kamera push-in lambat 5 detik, tekstur 1080p tajam.',
          },
          {
            label: 'Vertikal Sosial (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'Shot makro vertikal 9:16 menuang kopi ke gelas es di meja kafe bermandikan cahaya, pusaran susu dalam slow motion, audio ASMR denting es tajam.',
          },
          {
            label: 'Kualitas Utama (Pro)',
            tag: 'Komersial 1080p',
            prompt: 'Tracking shot sinematik 35mm pemain biola sibernetik di dalam rumah kaca hujan pada malam hari, pantulan biru-emas volumetrik, audio solo biola live.',
          },
        ],
      },
      specs: {
        title: 'Akses Gratis Online Seedance 2.5 & Matriks Tier Model',
        subtitle: 'Pilih tier model yang tepat di setiap tahap produksi agar kredit awal gratis bertahan hingga 3× lebih lama.',
        headers: ['Tier Model', 'Kegunaan Terbaik', 'Biaya & Kecepatan Relatif', 'Maks Durasi & Aset'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Draf konsep cepat & ideasi konten sosial massal', flash25: 'Penggunaan kredit terendah • Antrean tercepat', v20: '4–10s • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Iterasi prompt, uji kamera & timing', flash25: '~40–60% lebih hemat dari Pro • Sangat cepat', v20: '4–15s • hingga 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Hasil akhir 1080p/2K, shot 30s & R2V kompleks', flash25: 'Kualitas unggulan • Ketajaman tertinggi', v20: '4–30s • 50 aset total' },
          { feature: 'Seedance 2.0 (Lama)', pro25: 'Alur kerja klasik dasar 4–15 detik', flash25: 'Biaya standar', v20: '4–15s • 12 aset' },
        ],
      },
      steps: {
        title: 'Mulai Pakai Seedance 2.5 Online Gratis dalam 3 Langkah',
        subtitle: 'Jalankan pembuatan video GPU cloud penuh langsung di Chrome, Safari, atau browser seluler.',
        items: [
          {
            title: 'Buka Studio Web Resmi (Tanpa Unduh)',
            desc: 'Klik tombol Seedance 2.5 mana pun di halaman ini untuk membuka workspace cloud secara langsung. Hindari file EXE pihak ketiga yang mengaku sebagai versi crack.',
          },
          {
            title: 'Klaim Kredit Awal & Uji di 2.5 Flash Dulu',
            desc: 'Jalankan 2–3 variasi prompt pertama di 2.5 Flash cepat (atau 2.5 Lite) selama 5–8 detik untuk memastikan komposisi dan fisika dengan biaya minimal.',
          },
          {
            title: 'Tingkatkan Shot Terbaik ke 2.5 Pro 1080p',
            desc: 'Setelah prompt dan anchor @Image menghasilkan shot yang tepat, render hasil akhir di Seedance 2.5 Pro untuk ketajaman 1080p penuh dan audio sinkron.',
          },
        ],
      },
      prompts: {
        title: '4 Prompt Pemula Tingkat Keberhasilan Tinggi untuk Kredit Gratis',
        subtitle: 'Prompt bersih dan andal untuk hasil bagus di percobaan pertama tanpa banyak pengulangan.',
        items: [
          {
            category: 'Uji Pertama (Risiko Rendah)',
            title: 'Luncuran Drone Pemandangan dengan Audio Alami',
            prompt: 'Penerbangan drone udara mulus di atas atap kuil Kyoto saat matahari terbit musim gugur, kabut tipis, sinar matahari keemasan, suara lonceng kuil dan angin pagi lembut, 1080p.',
          },
          {
            category: 'Demo Produk',
            title: 'Reveal Botol Studio Minimalis',
            prompt: 'Gerak kamera arc lambat 30 derajat mengitari botol serum kaca buram @Image1 di atas marmer basah, pantulan cahaya lembut, label tajam, soundscape minimalis tenang.',
          },
          {
            category: 'Video Vertikal Pendek',
            title: 'Hook Slow-Motion Makanan & Minuman 9:16',
            prompt: 'Close-up vertikal 9:16 madu hangat dituang di atas tumpukan pancake keemasan di bawah sinar pagi cerah, uap tipis naik, push-in lambat, foley dapur jernih.',
          },
          {
            category: 'Bercerita',
            title: 'Kemunculan Karakter Satu Ambil',
            prompt: 'Medium tracking shot mengikuti pelancong @Image1 turun dari kereta hijau klasik ke peron dataran tinggi berkabut, suara roda koper di batu dan peluit kereta jauh.',
          },
        ],
      },
      pitfalls: {
        title: '3 Cara Pengguna Baru Memboroskan Kredit Gratis (Dan Solusinya)',
        subtitle: 'Ubah setiap kredit uji coba menjadi klip 1080p siap tayang.',
        items: [
          {
            problem: 'Membuat klip Pro 30 detik dari prompt pertama yang belum teruji',
            cause: 'Render panjang resolusi tinggi menelan biaya berlipat jika framing atau arah kamera meleset.',
            fix: 'Selalu validasi kamera dan komposisi dengan uji 5–8 detik di 2.5 Flash sebelum beralih ke final 20–30 detik di 2.5 Pro.',
          },
          {
            problem: 'Mengunduh file palsu "Seedance 2.5 Free Cracked EXE / APK"',
            cause: 'Situs tiruan berbahaya memanfaatkan pencarian "unduh gratis".',
            fix: 'Seedance 2.5 berjalan 100% di cloud lewat browser — jangan pernah memasang file eksekusi desktop yang tidak tepercaya.',
          },
          {
            problem: 'Mengulang seluruh video hanya karena satu properti atau musik kurang pas',
            cause: 'Lupa bahwa Seedance 2.5 mendukung Edit lokal native.',
            fix: 'Gunakan Video Edit pada draf @Video1 untuk mengganti detail yang kurang saja dengan biaya jauh lebih kecil.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    ms: {
      badge: 'Seedance 2.5 Studio Web Percuma Dalam Talian',
      highlights: ['Tanpa Muat Turun / Tanpa GPU', 'Kredit Permulaan Percuma', 'Jimat 70% melalui Flash → Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Panduan akses studio web percuma dalam talian Seedance 2.5 dan penjimatan kredit model',
      builder: {
        placeholder: 'Masukkan idea ujian pertama anda dan lancar Seedance 2.5 percuma di pelayar...',
        helperText: 'Uji mana-mana prompt permulaan di bawah terus di studio web rasmi — tiada muat turun EXE atau GPU tempatan diperlukan.',
        modes: [
          {
            label: 'Draf Pantas (2.5 Flash)',
            tag: 'Ujian Kredit Rendah',
            prompt: 'Syot dron udara golden hour meluncur di atas rumah api pantai berkabus, ombak menghempas, gred warna sinematik 16:9, bunyi angin laut lembut.',
          },
          {
            label: 'Ujian Foto (I2V)',
            tag: 'Animasikan 1 Foto',
            prompt: 'Animasikan @Image1 secara lembut dengan pergerakan angin semula jadi, kilauan cahaya matahari lembut, kamera push-in perlahan 5 saat, tekstur 1080p tajam.',
          },
          {
            label: 'Menegak Sosial (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'Syot makro menegak 9:16 menuang kopi ke gelas berais di kaunter kafe bercahaya, pusaran susu gerak perlahan, audio ASMR bunyi ais tajam.',
          },
          {
            label: 'Kualiti Utama (Pro)',
            tag: 'Komersial 1080p',
            prompt: 'Syot penjejakan sinematik 35mm pemain biola sibernetik di dalam konservatori kaca hujan waktu malam, pantulan biru-emas volumetrik, audio solo biola langsung.',
          },
        ],
      },
      specs: {
        title: 'Akses Percuma Dalam Talian Seedance 2.5 & Matriks Peringkat Model',
        subtitle: 'Pilih peringkat model yang tepat bagi setiap fasa produksi untuk memanjangkan kredit permulaan sehingga 3× lebih lama.',
        headers: ['Peringkat Model', 'Kegunaan Terbaik', 'Kos & Kelajuan Relatif', 'Tempoh & Aset Maks'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Draf konsep pantas & idea kandungan sosial pukal', flash25: 'Penggunaan kredit terendah • Barisan terpantas', v20: '4–10s • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Pengulangan prompt, ujian kamera & masa', flash25: '~40–60% lebih murah daripada Pro • Sangat pantas', v20: '4–15s • sehingga 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Penyerahan akhir 1080p/2K, syot 30s & R2V kompleks', flash25: 'Kualiti utama • Ketajaman tertinggi', v20: '4–30s • 50 aset keseluruhan' },
          { feature: 'Seedance 2.0 (Lama)', pro25: 'Aliran kerja klasik asas 4–15 saat', flash25: 'Kos standard', v20: '4–15s • 12 aset' },
        ],
      },
      steps: {
        title: 'Mula Guna Seedance 2.5 Percuma Dalam Talian dalam 3 Langkah',
        subtitle: 'Jalankan penjanaan video GPU awan penuh terus dalam Chrome, Safari, atau pelayar mudah alih.',
        items: [
          {
            title: 'Buka Studio Web Rasmi (Tanpa Muat Turun)',
            desc: 'Klik mana-mana butang Seedance 2.5 di halaman ini untuk membuka ruang kerja awan secara langsung. Elakkan pemasang EXE pihak ketiga yang mendakwa versi crack.',
          },
          {
            title: 'Tuntut Kredit Permulaan & Uji dalam 2.5 Flash Dahulu',
            desc: 'Jalankan 2–3 variasi prompt pertama dalam 2.5 Flash pantas (atau 2.5 Lite) selama 5–8 saat untuk mengesahkan bingkai dan fizik dengan kos minimum.',
          },
          {
            title: 'Naik Taraf Syot Terbaik ke 2.5 Pro 1080p',
            desc: 'Apabila prompt dan sauh @Image menghasilkan syot tepat, render versi akhir dalam Seedance 2.5 Pro untuk ketajaman 1080p penuh dan audio segerak.',
          },
        ],
      },
      prompts: {
        title: '4 Prompt Permulaan Berjaya Tinggi untuk Kredit Percuma Anda',
        subtitle: 'Prompt bersih dan boleh diharap yang direka untuk hasil hebat pada cubaan pertama tanpa pembaziran.',
        items: [
          {
            category: 'Ujian Pertama (Risiko Rendah)',
            title: 'Luncuran Dron Pemandangan dengan Audio Persekitaran',
            prompt: 'Penerbangan dron udara lancar di atas bumbung kuil Kyoto pada matahari terbit musim luruh, kabus rendah hanyut, cahaya keemasan hangat, bunyi loceng kuil dan angin pagi lembut, 1080p.',
          },
          {
            category: 'Demo Produk',
            title: 'Pendedahan Botol Studio Minimalis',
            prompt: 'Pergerakan kamera arc perlahan 30 darjah mengelilingi botol serum kaca fros @Image1 di atas marmar basah, pantulan cahaya lembut, label tajam, audio minimalis tenang.',
          },
          {
            category: 'Video Menegak Pendek',
            title: 'Cangkuk Gerak Perlahan Makanan & Minuman 9:16',
            prompt: 'Jarak dekat menegak 9:16 madu hangat dituang di atas penkek keemasan di bawah cahaya pagi cerah, wap nipis naik, push-in perlahan, bunyi dapur jelas.',
          },
          {
            category: 'Penceritaan',
            title: 'Kemunculan Watak Satu Rakaman',
            prompt: 'Syot penjejakan sederhana mengikuti pengembara @Image1 turun dari kereta api hijau klasik ke platform tanah tinggi berkabus, bunyi roda beg di atas batu dan wisel kereta api jauh.',
          },
        ],
      },
      pitfalls: {
        title: '3 Cara Pengguna Baharu Membazirkan Kredit Percuma (Dan Cara Mengelaknya)',
        subtitle: 'Manfaatkan setiap kredit percubaan menjadi klip 1080p sedia terbit.',
        items: [
          {
            problem: 'Menjana klip Pro 30 saat pada prompt pertama yang belum diuji',
            cause: 'Render panjang resolusi tinggi menelan kos berganda jika bingkai atau arah kamera tidak tepat.',
            fix: 'Sentiasa sahkan kamera dan komposisi dengan ujian 5–8s dalam 2.5 Flash sebelum beralih ke akhir 20–30s dalam 2.5 Pro.',
          },
          {
            problem: 'Memuat turun fail palsu "Seedance 2.5 Free Cracked EXE / APK"',
            cause: 'Laman klon berbahaya mengambil kesempatan daripada carian muat turun percuma.',
            fix: 'Seedance 2.5 beroperasi 100% di awan melalui pelayar — jangan pasang fail desktop yang tidak dipercayai.',
          },
          {
            problem: 'Menjana semula seluruh video apabila hanya satu prop atau runut bunyi kurang tepat',
            cause: 'Terlupa bahawa Seedance 2.5 menyokong suntingan setempat asli (Edit).',
            fix: 'Gunakan Video Edit pada draf @Video1 untuk menggantikan hanya butiran bermasalah pada sebahagian kecil kos.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
  },
};
