import type { ToolBodyPack, Wave1ToolSlug } from './wave1Tools';

export const WAVE1_TOOLS_LONGTAIL_EU: Record<Wave1ToolSlug, Record<'nl' | 'pl' | 'tr' | 'sv' | 'uk' | 'ro', ToolBodyPack>> = {
  'image-to-video': {
    nl: {
      badge: 'Seedance 2.5 Beeld-naar-video & R2V',
      highlights: ['Tot 30 @Image-referenties', 'Eerste- en laatste-framevergrendeling', 'Native 1080p • 4–30s'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Voorbeeld van Seedance 2.5 beeld-naar-video en multimodale workflow met 30 referentiebeelden',
      builder: {
        placeholder: 'Beschrijf camerabeweging, actie van het onderwerp en @Image1 / @Image2 referenties...',
        helperText: 'Kies hieronder een voorinstelling of pas je prompt aan — klikken op starten neemt je prompt direct mee naar Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Portret I2V',
            tag: 'Enkele foto',
            prompt: 'Animeer @Image1 met subtiele wind door het haar, natuurlijk knipperen, zacht gouden-uur tegenlicht, langzame 35mm dolly-in, houd de gezichtsidentiteit 100% vergrendeld, 1080p filmisch.',
          },
          {
            label: 'Productpresentatie',
            tag: 'E-commerce',
            prompt: 'Houd de vorm van de parfumfles en de tekst op het etiket in @Image1 volledig intact; langzame draaiing van 45 graden op nat zwart leisteen, fijne neveldeeltjes, studio-randverlichting.',
          },
          {
            label: 'Eerste → Laatste frame',
            tag: 'Keyframe-overgang',
            prompt: 'Vloeiende doorlopende camerabeweging die overgaat van @Image1 slaapkamer bij zonsopgang naar @Image2 dakterras in de schemering, naadloze match-cut lichtovergang, 12s soepele beweging.',
          },
          {
            label: 'Multi-asset R2V',
            tag: '30 @Image-lock',
            prompt: 'Personage uit @Image1 in de outfit van @Image2 loopt door een regenachtige neonsteeg uit @Image3 met de paraplu uit @Image4, handheld volgopname, natuurlijk geluid van voetstappen.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Beeld-naar-video & Referentiespecificaties',
        subtitle: 'Vergelijk limieten voor referentiebeelden, keyframe-bediening en uitvoerkwaliteit tussen Seedance 2.5 Pro, 2.5 Flash en 2.0.',
        headers: ['Functie', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Max. referentiebeelden', pro25: 'Tot 30 @Image (≤30 MB elk)', flash25: 'Tot 10 @Image', v20: 'Tot 9 afbeeldingen' },
          { feature: 'Totaal multimodale assets', pro25: '50 assets (beeld + video + audio)', flash25: 'Tot 12 assets', v20: 'Tot 12 assets' },
          { feature: 'Keyframe-bediening', pro25: 'Eerste frame + Laatste frame + @Image-anker', flash25: 'Eerste / Laatste frame', v20: 'Eerste / Laatste frame' },
          { feature: 'Duur per clip', pro25: '4s – 30s doorlopend', flash25: '4s – 15s snel concept', v20: '4s – 15s' },
          { feature: 'Native uitvoer & labelcherpte', pro25: '1080p / 2K (haarscherpe producttekst)', flash25: '720p / 1080p snelle preview', v20: '1080p standaard' },
        ],
      },
      steps: {
        title: 'Foto’s animeren met Seedance 2.5 in 3 stappen',
        subtitle: 'Vergrendel eerst de identiteit van het onderwerp en stuur daarna de camerafysica aan met heldere taal.',
        items: [
          {
            title: 'Upload scherpe ankerfoto’s (@Image1–@Image30)',
            desc: 'Kies niet-bijgesneden, goed belichte frontale portretten of scherpe productfoto’s. Wijs elke rol expliciet toe: @Image1 voor gezicht, @Image2 voor outfit, @Image3 voor omgeving.',
          },
          {
            title: 'Benoem camerabeweging en vaste beperkingen',
            desc: 'Geef één duidelijke camerabeweging op (langzame push-in, vast statief, rustige orbit) en vermeld wat onveranderd moet blijven, zoals typografie op verpakkingen, gelaatstrekken of stofstructuur.',
          },
          {
            title: 'Test in 2.5 Flash, rond af in 2.5 Pro 1080p',
            desc: 'Controleer compositie en timing eerst voordelig en snel in 2.5 Flash en schakel daarna over naar 2.5 Pro 1080p voor commerciële scherpte en stabiele lange opnamen.',
          },
        ],
      },
      prompts: {
        title: '4 direct bruikbare prompts voor beeld-naar-video',
        subtitle: 'Geteste @Image-structuren voor portretten, e-commerce-advertenties, storyboards en naadloze keyframe-overgangen.',
        items: [
          {
            category: 'Portretanimatie',
            title: 'Filmisch portret met ademhaling en micro-expressie',
            prompt: 'Met @Image1 als exact onderwerp draait ze langzaam naar het raam terwijl warm middaglicht over haar gezicht glijdt, zachte glimlach, fijne haren bewegen in de bries, geringe scherptediepte, 50mm langzame dolly-in.',
          },
          {
            category: 'E-commerce-advertentie',
            title: 'Productdraai zonder vervorming',
            prompt: 'Strikte identiteitsvergrendeling op het skincare-flesje in @Image1 en alle gedrukte tekst. Plaats op zonverlichte travertijnsteen met zachte waterrimpels, langzame boogbeweging van 30 graden, macrodruppels in randlicht, luxe commerciële toon.',
          },
          {
            category: 'Multi-referentie R2V',
            title: 'Vergrendeling van personage + outfit + scène',
            prompt: 'Hoofdpersonage uit @Image1 in de trenchcoat van @Image2 loopt stevig door over het natte zebrapad in Tokio uit @Image3 bij nacht, reflecties op het asfalt, stabiele medium volgopname, geluid van regen.',
          },
          {
            category: 'Eerste/laatste frame',
            title: 'Overgang van dag naar nacht in de architectuur',
            prompt: 'Naadloze doorlopende timelapse met langzame kraanbeweging omhoog van @Image1 ochtendterras naar @Image2 avondstraat met lantaarns, natuurlijke bewegingsonscherpte van publiek, warme wolfraamlampen die aangaan.',
          },
        ],
      },
      pitfalls: {
        title: 'Veelvoorkomende valkuilen bij beeld-naar-video & oplossingen',
        subtitle: 'Voorkom vervormende gezichten, wazige logo’s en onrustige camerabewegingen voordat je credits verspilt.',
        items: [
          {
            problem: 'Tekst op het productetiket smelt of wordt onleesbaar',
            cause: 'Snelle zweep-pans of 480p-concepten overschrijden wat leesbaar kan blijven.',
            fix: 'Schakel naar 2.5 Pro native 1080p, beperk de camerabeweging tot een langzame push-in of 30°-boog en vermeld expliciet "behoud exacte typografie op voorzijde van @Image1".',
          },
          {
            problem: 'Gezicht wijkt na 10 seconden af in scènes met meerdere shots',
            cause: 'Er is slechts één profielfoto of donker tegenlichtbeeld aangeleverd.',
            fix: 'Lever 2–3 hoeken van hetzelfde gezicht aan (@Image1 frontaal, @Image2 3/4-aanzicht) en vermijd extreem snelle hoofdbewegingen.',
          },
          {
            problem: 'Ongewenst morphen tussen losse objecten',
            cause: 'Te veel tegenstrijdige stijlbeelden zonder per @Image de rol vast te leggen.',
            fix: 'Koppel elk geüpload bestand helder: "gezicht uit @Image1, jas uit @Image2, belichting uit @Image3".',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-prompt-manual' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    pl: {
      badge: 'Seedance 2.5 Obraz na wideo & R2V',
      highlights: ['Do 30 referencji @Image', 'Blokada pierwszej i ostatniej klatki', 'Natywne 1080p • 4–30s'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Podgląd procesu Seedance 2.5 obraz na wideo i multimodalnej referencji z 30 obrazami',
      builder: {
        placeholder: 'Opisz ruch kamery, akcję postaci i referencje @Image1 / @Image2...',
        helperText: 'Wybierz gotowy szablon poniżej lub dostosuj prompt — kliknięcie uruchamia Seedance 2.5 Studio z gotową treścią.',
        modes: [
          {
            label: 'Portret I2V',
            tag: 'Jedno zdjęcie',
            prompt: 'Ożyw @Image1 subtelnym powiewem wiatru we włosach, naturalnym mrugnięciem oczu, ciepłym światłem konturowym złotej godziny, powolnym najazdem dolly 35 mm, zachowaj 100% tożsamości twarzy, filmowe 1080p.',
          },
          {
            label: 'Prezentacja produktu',
            tag: 'E-commerce',
            prompt: 'Zachowaj kształt flakonu perfum i czytelny napis na etykiecie z @Image1 bez zmian; powolny obrót o 45 stopni na mokrym czarnym łupku, drobinki mgiełki, studyjne światło konturowe.',
          },
          {
            label: 'Pierwsza → Ostatnia klatka',
            tag: 'Płynne przejście',
            prompt: 'Płynny ciągły ruch kamery przechodzący z @Image1 sypialni o wschodzie słońca do @Image2 tarasu na dachu o zmierzchu, bezszwowa zmiana światła match-cut, 12s płynnego ruchu.',
          },
          {
            label: 'Multi-asset R2V',
            tag: 'Blokada 30 @Image',
            prompt: 'Postać z @Image1 w stroju z @Image2 idzie deszczową neonową alejką z @Image3, trzymając parasol z @Image4, ujęcie z ręki w ruchu, naturalny dźwięk kroków.',
          },
        ],
      },
      specs: {
        title: 'Specyfikacja Seedance 2.5 Obraz na wideo & Referencje',
        subtitle: 'Porównaj limity obrazów referencyjnych, kontrolę klatek kluczowych i jakość wyjściową w Seedance 2.5 Pro, 2.5 Flash oraz 2.0.',
        headers: ['Funkcja', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Maks. obrazy referencyjne', pro25: 'Do 30 @Image (≤30 MB każdy)', flash25: 'Do 10 @Image', v20: 'Do 9 obrazów' },
          { feature: 'Łączne zasoby multimodalne', pro25: '50 zasobów (obraz + wideo + audio)', flash25: 'Do 12 zasobów', v20: 'Do 12 zasobów' },
          { feature: 'Kontrola klatek kluczowych', pro25: 'Pierwsza klatka + Ostatnia klatka + kotwica @Image', flash25: 'Pierwsza / Ostatnia klatka', v20: 'Pierwsza / Ostatnia klatka' },
          { feature: 'Długość pojedynczego klipu', pro25: '4s – 30s ciągle', flash25: '4s – 15s szybki szkic', v20: '4s – 15s' },
          { feature: 'Natywna rozdzielczość i etykiety', pro25: '1080p / 2K (ostry tekst produktu)', flash25: '720p / 1080p szybki podgląd', v20: '1080p standard' },
        ],
      },
      steps: {
        title: 'Jak ożywić zdjęcia w Seedance 2.5 w 3 krokach',
        subtitle: 'Najpierw zablokuj tożsamość obiektu, a następnie precyzyjnie określ fizykę ruchu kamery.',
        items: [
          {
            title: 'Prześlij wyraźne zdjęcia referencyjne (@Image1–@Image30)',
            desc: 'Wybierz nieprzycięte, dobrze oświetlone portrety na wprost lub ostre packshoty produktów. Przypisz rolę każdemu plikowi: @Image1 dla twarzy, @Image2 dla stroju, @Image3 dla scenerii.',
          },
          {
            title: 'Określ ruch kamery i stałe elementy',
            desc: 'Wskaż jeden wyraźny ruch kamery (powolny najazd, statyw, spokojny łuk) oraz elementy, które muszą pozostać niezmienne — np. napisy na opakowaniu, rysy twarzy czy faktura tkaniny.',
          },
          {
            title: 'Testuj w 2.5 Flash, finalizuj w 2.5 Pro 1080p',
            desc: 'Sprawdź kompozycję i tempo w szybkim, tanim 2.5 Flash, a gotowe ujęcie wyrenderuj w 2.5 Pro 1080p dla komercyjnej ostrości i stabilności długich ujęć.',
          },
        ],
      },
      prompts: {
        title: '4 gotowe szablony promptów obraz na wideo',
        subtitle: 'Sprawdzone struktury @Image do portretów, reklam e-commerce, storyboardów i płynnych przejść.',
        items: [
          {
            category: 'Animacja portretu',
            title: 'Filmowy portret z oddechem i mikroekspresją',
            prompt: 'Używając @Image1 jako dokładnej postaci, kobieta powoli obraca się w stronę okna, gdy ciepłe popołudniowe światło przesuwa się po jej twarzy, delikatny uśmiech, pojedyncze pasma włosów falują na wietrze, płytka głębia ostrości, 50 mm powolne dolly-in.',
          },
          {
            category: 'Reklama e-commerce',
            title: 'Obrót produktu bez zniekształceń',
            prompt: 'Ścisła blokada tożsamości butelki kosmetyku z @Image1 i wszystkich drukowanych napisów. Postaw na nasłonecznionym trawertynie z delikatnymi falami wody, powolny ruch kamery po łuku 30 stopni, kropelki w świetle konturowym, luksusowy ton reklamowy.',
          },
          {
            category: 'Multi-referencja R2V',
            title: 'Blokada postaci + stroju + sceny',
            prompt: 'Bohater z @Image1 w trenczu z @Image2 idzie szybko przez mokre przejście dla pieszych w Tokio z @Image3 w nocy, odbicia na asfalcie, stabilne średnie ujęcie śledzące, dźwięk deszczu.',
          },
          {
            category: 'Pierwsza/ostatnia klatka',
            title: 'Architektoniczne przejście dzień–noc',
            prompt: 'Bezszwowy ciągły timelapse i powolne wznoszenie kamery z @Image1 porannego tarasu kawiarni do @Image2 wieczornej uliczki z latarniami, naturalne rozmycie ruchu tłumu, ciepłe światła zapalające się po kolei.',
          },
        ],
      },
      pitfalls: {
        title: 'Najczęstsze błędy obraz na wideo i sprawdzone rozwiązania',
        subtitle: 'Unikaj zniekształceń twarzy, rozmytego logo i chaotycznego ruchu kamery przed zużyciem kredytów.',
        items: [
          {
            problem: 'Tekst na etykiecie produktu rozmywa się lub zniekształca',
            cause: 'Zbyt szybki ruch kamery lub szkic w niskiej rozdzielczości 480p przekracza możliwości zachowania detali.',
            fix: 'Przełącz się na 2.5 Pro natywne 1080p, ogranicz kamerę do powolnego najazdu lub łuku 30° i dodaj "zachowaj dokładną typografię na przodzie @Image1".',
          },
          {
            problem: 'Twarz postaci zmienia się po 10 sekundach w długiej scenie',
            cause: 'Przesłano tylko jedno zdjęcie z profilu lub w ciemnym świetle konturowym.',
            fix: 'Dodaj 2–3 ujęcia tej samej twarzy (@Image1 przód, @Image2 widok 3/4) i unikaj gwałtownych obrotów głowy.',
          },
          {
            problem: 'Niechciane przenikanie niezwiązanych obiektów',
            cause: 'Przesłano ponad 15 sprzecznych stylistycznie obrazów bez wskazania roli każdego @Image.',
            fix: 'Przypisz każdy plik wprost: "twarz z @Image1, kurtka z @Image2, oświetlenie z @Image3".',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-prompt-manual' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    tr: {
      badge: 'Seedance 2.5 Görselden Videoya & R2V',
      highlights: ['30’a kadar @Image referansı', 'İlk ve son kare kilidi', 'Doğal 1080p • 4–30sn'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 görselden videoya ve 30 görselli çok modlu referans iş akışı önizlemesi',
      builder: {
        placeholder: 'Kamera hareketini, özne eylemini ve @Image1 / @Image2 referanslarını yazın...',
        helperText: 'Aşağıdan bir şablon seçin veya promptunuzu düzenleyin — başlat düğmesi promptu doğrudan Seedance 2.5 Studio’ya taşır.',
        modes: [
          {
            label: 'Portre I2V',
            tag: 'Tek Fotoğraf',
            prompt: '@Image1 görselini hafif saç esintisi, doğal göz kırpma, yumuşak altın saat kenar ışığı ve yavaş 35mm dolly-in hareketiyle canlandır; yüz kimliğini %100 kilitli tut, 1080p sinematik.',
          },
          {
            label: 'Ürün Tanıtımı',
            tag: 'E-Ticaret',
            prompt: '@Image1 parfüm şişesi geometrisini ve ön etiket yazılarını tamamen koru; ıslak siyah arduvaz üzerinde yavaş 45 derece yörünge dönüşü, ışıltılı buhar partikülleri, stüdyo kenar ışığı.',
          },
          {
            label: 'İlk → Son Kare',
            tag: 'Keyframe Geçişi',
            prompt: '@Image1 yatak odası gün doğumundan @Image2 çatı katı şehir alacakaranlığına pürüzsüz sürekli kamera geçişi, kesintisiz match-cut ışık dönüşümü, 12sn akıcı hareket.',
          },
          {
            label: 'Çoklu Varlık R2V',
            tag: '30 @Image Kilidi',
            prompt: '@Image1 karakteri @Image2 kıyafetiyle @Image4 şemsiyesini tutarak @Image3 yağmurlu neon sokağında yürüyor, elde takip çekimi, doğal ayak sesi.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Görselden Videoya & Referans Özellikleri',
        subtitle: 'Seedance 2.5 Pro, 2.5 Flash ve 2.0 arasındaki görsel limitlerini, keyframe kontrolünü ve çıktı kalitesini karşılaştırın.',
        headers: ['Özellik', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Maks. Referans Görsel', pro25: '30’a kadar @Image (her biri ≤30 MB)', flash25: '10’a kadar @Image', v20: '9’a kadar görsel' },
          { feature: 'Toplam Çok Modlu Varlık', pro25: '50 varlık (Görsel + Video + Ses)', flash25: '12’ye kadar varlık', v20: '12’ye kadar varlık' },
          { feature: 'Keyframe Kontrolü', pro25: 'İlk Kare + Son Kare + @Image Çapası', flash25: 'İlk / Son Kare', v20: 'İlk / Son Kare' },
          { feature: 'Tek Klip Süresi', pro25: '4sn – 30sn kesintisiz', flash25: '4sn – 15sn hızlı taslak', v20: '4sn – 15sn' },
          { feature: 'Doğal Çıktı & Etiket Netliği', pro25: '1080p / 2K (keskin ürün metni)', flash25: '720p / 1080p hızlı önizleme', v20: '1080p standart' },
        ],
      },
      steps: {
        title: 'Seedance 2.5 ile Fotoğrafları 3 Adımda Canlandırın',
        subtitle: 'Önce özne kimliğini kilitleyin, ardından kamera fiziğini sade ve net ifadelerle yönetin.',
        items: [
          {
            title: 'Net Referans Fotoğrafları Yükleyin (@Image1–@Image30)',
            desc: 'Kırpılmamış, iyi aydınlatılmış önden portreler veya yüksek çözünürlüklü ürün görselleri seçin. Her rolü açıkça tanımlayın: yüz için @Image1, kıyafet için @Image2, mekan için @Image3.',
          },
          {
            title: 'Kamera Hareketini ve Sabit Kuralları Belirtin',
            desc: 'Tek bir net kamera hareketi (yavaş yaklaşma, sabit tripod, yumuşak yörünge) yazın ve değişmemesi gereken detayları ekleyin: ambalaj yazısı, yüz yapısı veya kumaş dokusu.',
          },
          {
            title: '2.5 Flash ile Deneyin, 2.5 Pro 1080p ile Tamamlayın',
            desc: 'Kompozisyon ve hareket zamanlamasını düşük maliyetli 2.5 Flash ile doğrulayın, ardından ticari netlik ve uzun sahne kararlılığı için 2.5 Pro 1080p’ye geçin.',
          },
        ],
      },
      prompts: {
        title: 'Kopyalamaya Hazır 4 Görselden Videoya Prompt Şablonu',
        subtitle: 'Portreler, e-ticaret reklamları, storyboardlar ve kesintisiz keyframe geçişleri için test edilmiş @Image yapıları.',
        items: [
          {
            category: 'Portre Animasyonu',
            title: 'Sinematik Nefes ve Mikro İfade',
            prompt: '@Image1 görselini birebir özne olarak kullan; sıcak öğleden sonra güneşi yüzünde gezerken pencereye doğru yavaşça dönsün, hafif gülümseme, rüzgarda hareket eden saç telleri, sığ alan derinliği, 50mm yavaş dolly-in.',
          },
          {
            category: 'E-Ticaret Reklamı',
            title: 'Bozulmasız Ürün Tanıtım Dönüşü',
            prompt: '@Image1 cilt bakım şişesini ve tüm basılı etiket yazılarını kesin olarak kilitle. Hafif su dalgalı güneşli traverten taş üzerinde konumlandır, yavaş 30 derece yay kamera hareketi, kenar ışığında makro damlalar, lüks reklam tonu.',
          },
          {
            category: 'Çoklu Referans R2V',
            title: 'Karakter + Kıyafet + Sahne Kilidi',
            prompt: '@Image1 baş karakteri @Image2 trençkotuyla gece @Image3 ıslak Tokyo yaya geçidinde hızlı adımlarla yürüyor, asfaltta yansımalar, sabit orta takip çekimi, yağmur ortam sesi.',
          },
          {
            category: 'İlk/Son Kare',
            title: 'Gündüzden Geceye Mimari Geçiş',
            prompt: '@Image1 sabah kafe terasından @Image2 fener ışıklı akşam sokağına kesintisiz timelapse ve yavaş vinç yükselişi, doğal kalabalık hareket bulanıklığı, sırayla yanan sıcak tungsten ışıklar.',
          },
        ],
      },
      pitfalls: {
        title: 'Sık Yapılan Görselden Videoya Hataları ve Kesin Çözümler',
        subtitle: 'Kredi harcamadan önce yüz kayması, bozuk logo ve sarsıntılı kamera sorunlarını önleyin.',
        items: [
          {
            problem: 'Ürün etiketindeki yazı çekim ortasında eriyor veya okunmaz oluyor',
            cause: 'Hızlı savrulmalı kamera dönüşleri veya düşük çözünürlüklü 480p taslaklar metin okunurluğunu aşar.',
            fix: '2.5 Pro doğal 1080p’ye geçin, kamera hızını yavaş yaklaşma veya 30° yay ile sınırlayın ve "@Image1 ön yüzeyindeki tipografiyi birebir koru" yazın.',
          },
          {
            problem: 'Çok sahneli videolarda 10 saniye sonra yüz değişiyor',
            cause: 'Yalnızca tek bir profil veya karanlık ters ışıklı fotoğraf yüklenmiş olması.',
            fix: 'Aynı yüzün 2–3 açısını ekleyin (@Image1 ön, @Image2 3/4 açı) ve ani kafa dönüşlerinden kaçının.',
          },
          {
            problem: 'İlgisiz nesneler arasında istenmeyen dönüşümler (morphing)',
            cause: 'Hangi @Image görselinin hangi role ait olduğunu belirtmeden çok fazla farklı stil görseli yüklemek.',
            fix: 'Her dosyayı sade sözdizimiyle eşleştirin: "yüz @Image1, ceket @Image2, ışık @Image3".',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-prompt-manual' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    sv: {
      badge: 'Seedance 2.5 Bild-till-video & R2V',
      highlights: ['Upp till 30 @Image-referenser', 'Låsning av första & sista bildruta', 'Nativ 1080p • 4–30s'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Förhandsvisning av Seedance 2.5 bild-till-video och multimodalt arbetsflöde med 30 referensbilder',
      builder: {
        placeholder: 'Beskriv kamerarörelse, motivets handling och @Image1 / @Image2-referenser...',
        helperText: 'Välj en mall nedan eller anpassa din prompt — klicka för att öppna Seedance 2.5 Studio med prompten förifylld.',
        modes: [
          {
            label: 'Porträtt I2V',
            tag: 'Enstaka foto',
            prompt: 'Animera @Image1 med mjuk vind i håret, naturlig blinkning, varmt motljus under gyllene timmen, långsam 35mm dolly-in, håll ansiktsidentiteten 100% låst, 1080p filmiskt.',
          },
          {
            label: 'Produktvisning',
            tag: 'E-handel',
            prompt: 'Bevara parfymflaskans form och all etiketttext från @Image1 helt intakt; långsam 45-graders rotation på våt svart skiffer, fina dimpartiklar, studiokantljus.',
          },
          {
            label: 'Första → Sista ruta',
            tag: 'Keyframe-övergång',
            prompt: 'Mjuk kontinuerlig kamerarörelse som övergår från @Image1 sovrum i soluppgång till @Image2 takterrass i skymning, sömlöst ljusbyte, 12s följsam rörelse.',
          },
          {
            label: 'Multi-asset R2V',
            tag: '30 @Image-lås',
            prompt: 'Karaktären från @Image1 i kläder från @Image2 går genom en regnig neongränd från @Image3 med paraplyet från @Image4, handhållen följtagning, naturligt ljud av fotsteg.',
          },
        ],
      },
      specs: {
        title: 'Specifikationer för Seedance 2.5 Bild-till-video & Referenser',
        subtitle: 'Jämför bildgränser, keyframe-kontroll och utdatakvalitet mellan Seedance 2.5 Pro, 2.5 Flash och 2.0.',
        headers: ['Funktion', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Max antal referensbilder', pro25: 'Upp till 30 @Image (≤30 MB vardera)', flash25: 'Upp till 10 @Image', v20: 'Upp till 9 bilder' },
          { feature: 'Totalt multimodala resurser', pro25: '50 resurser (bild + video + ljud)', flash25: 'Upp till 12 resurser', v20: 'Upp till 12 resurser' },
          { feature: 'Keyframe-kontroll', pro25: 'Första ruta + Sista ruta + @Image-ankare', flash25: 'Första / Sista ruta', v20: 'Första / Sista ruta' },
          { feature: 'Längd per klipp', pro25: '4s – 30s sammanhängande', flash25: '4s – 15s snabbt utkast', v20: '4s – 15s' },
          { feature: 'Nativ utdata & etikettskärpa', pro25: '1080p / 2K (skarp produkttext)', flash25: '720p / 1080p snabb förhandsvisning', v20: '1080p standard' },
        ],
      },
      steps: {
        title: 'Så animerar du foton med Seedance 2.5 i 3 steg',
        subtitle: 'Lås motivets identitet först och styr sedan kamerafysiken med tydliga instruktioner.',
        items: [
          {
            title: 'Ladda upp skarpa ankarbilder (@Image1–@Image30)',
            desc: 'Välj obeskurna, välbelysta frontporträtt eller högupplösta produktbilder. Tilldela varje roll tydligt: @Image1 för ansikte, @Image2 för kläder, @Image3 för miljö.',
          },
          {
            title: 'Ange kamerarörelse och fasta begränsningar',
            desc: 'Skriv en tydlig kamerarörelse (långsam push-in, låst stativ, lugn orbit) samt vad som inte får ändras — exempelvis förpackningstext, ansiktsform eller tygstruktur.',
          },
          {
            title: 'Testa i 2.5 Flash, slutför i 2.5 Pro 1080p',
            desc: 'Kontrollera komposition och timing billigt i 2.5 Flash först, och växla sedan till 2.5 Pro 1080p för kommersiell skärpa och stabila långa tagningar.',
          },
        ],
      },
      prompts: {
        title: '4 färdiga promptmallar för bild-till-video',
        subtitle: 'Testade @Image-strukturer för porträtt, e-handelsannonser, storyboards och sömlösa övergångar.',
        items: [
          {
            category: 'Porträttanimering',
            title: 'Filmiskt porträtt med andning och mikrouttryck',
            prompt: 'Med @Image1 som exakt motiv vänder hon sig långsamt mot fönstret när varmt eftermiddagsljus rör sig över ansiktet, mjukt leende, fina hårstrån i stilla bris, kort skärpedjup, 50mm långsam dolly-in.',
          },
          {
            category: 'E-handelsannons',
            title: 'Produktrotation utan förvrängning',
            prompt: 'Strikt identitetslås på hudvårdsflaskan i @Image1 och all tryckt etiketttext. Placera på solbelyst travertinsten med lätta vattenringar, långsam 30-graders bågrörelse, makrodroppar i kantljus, lyxig reklamkänsla.',
          },
          {
            category: 'Multi-referens R2V',
            title: 'Låsning av karaktär + outfit + scen',
            prompt: 'Huvudpersonen från @Image1 klädd i trenchcoaten från @Image2 går raskt över det våta övergångsstället i Tokyo från @Image3 på natten, speglingar i asfalten, stabil medeldistansföljning, regnljud.',
          },
          {
            category: 'Första/sista ruta',
            title: 'Arkitektonisk övergång från dag till natt',
            prompt: 'Sömlös kontinuerlig timelapse med långsam kranhöjning från @Image1 morgonterrass till @Image2 lyktbelyst kvällsgata, naturlig rörelseoskärpa från förbipasserande, varma lampor som tänds.',
          },
        ],
      },
      pitfalls: {
        title: 'Vanliga fallgropar vid bild-till-video & lösningar',
        subtitle: 'Undvik ansiktsförskjutning, förvrängda logotyper och skakiga kamerarörelser innan du slösar krediter.',
        items: [
          {
            problem: 'Produktetikettens text smälter eller blir oläslig',
            cause: 'Snabba kamerasvepningar eller lågupplösta 480p-utkast klarar inte skarp liten text.',
            fix: 'Byt till 2.5 Pro nativ 1080p, begränsa kameran till långsam push-in eller 30°-båge och ange uttryckligen "bevara exakt typografi på framsidan av @Image1".',
          },
          {
            problem: 'Karaktärens ansikte ändras efter 10 sekunder i flera klipp',
            cause: 'Endast en profilbild eller mörk motljusbild laddades upp.',
            fix: 'Ladda upp 2–3 vinklar av samma ansikte (@Image1 framifrån, @Image2 3/4-vy) och undvik snabba huvudvridningar.',
          },
          {
            problem: 'Oönskad morfning mellan orelaterade objekt',
            cause: 'För många motstridiga stilbilder utan att ange vilken @Image som styr vad.',
            fix: 'Mappa varje fil tydligt: "ansikte från @Image1, jacka från @Image2, belysning från @Image3".',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-prompt-manual' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    uk: {
      badge: 'Seedance 2.5 Зображення у відео & R2V',
      highlights: ['До 30 референсів @Image', 'Фіксація першого та останнього кадру', 'Нативне 1080p • 4–30 с'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Огляд робочого процесу Seedance 2.5 зображення у відео та мультимодальної референції з 30 зображеннями',
      builder: {
        placeholder: 'Опишіть рух камери, дію об’єкта та референси @Image1 / @Image2...',
        helperText: 'Оберіть готовий пресет нижче або змініть промпт — кнопка запуску перенесе його напряму в Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Портрет I2V',
            tag: 'Одне фото',
            prompt: 'Оживи @Image1 легким подихом вітру у волоссі, природним кліпанням очей, м’яким контрольованим світлом золотої години, повільним наїздом 35 мм dolly-in, збережи 100% ідентичності обличчя, кінематографічне 1080p.',
          },
          {
            label: 'Презентація товару',
            tag: 'E-commerce',
            prompt: 'Повністю збережи форму флакона парфумів і чіткий текст на етикетці з @Image1; повільний обліт на 45 градусів над мокрим чорним сланцем, легкі краплі туману, студійне контрове світло.',
          },
          {
            label: 'Перший → Останній кадр',
            tag: 'Перехід кадрів',
            prompt: 'Плавний безперервний рух камери, що переходить від @Image1 спальні на світанку до @Image2 тераси на даху в сутінках, безшовна зміна освітлення match-cut, 12 с плавного руху.',
          },
          {
            label: 'Мульти-асет R2V',
            tag: 'Фіксація 30 @Image',
            prompt: 'Персонаж із @Image1 в одязі з @Image2 йде дощовою неоновою алеєю з @Image3, тримаючи парасольку з @Image4, зйомка з рук у русі, природний звук кроків.',
          },
        ],
      },
      specs: {
        title: 'Характеристики Seedance 2.5 Зображення у відео & Референси',
        subtitle: 'Порівняйте ліміти референсних зображень, керування ключовими кадрами та якість виходу в Seedance 2.5 Pro, 2.5 Flash і 2.0.',
        headers: ['Можливість', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Макс. референсних зображень', pro25: 'До 30 @Image (≤30 МБ кожне)', flash25: 'До 10 @Image', v20: 'До 9 зображень' },
          { feature: 'Усього мультимодальних асетів', pro25: '50 асетів (фото + відео + аудіо)', flash25: 'До 12 асетів', v20: 'До 12 асетів' },
          { feature: 'Керування ключовими кадрами', pro25: 'Перший кадр + Останній кадр + якір @Image', flash25: 'Перший / Останній кадр', v20: 'Перший / Останній кадр' },
          { feature: 'Тривалість одного кліпу', pro25: '4 с – 30 с безперервно', flash25: '4 с – 15 с швидкий чернетка', v20: '4 с – 15 с' },
          { feature: 'Нативний вихід і чіткість етикеток', pro25: '1080p / 2K (чіткий текст продукту)', flash25: '720p / 1080p швидкий перегляд', v20: '1080p стандарт' },
        ],
      },
      steps: {
        title: 'Як оживити фото у Seedance 2.5 за 3 кроки',
        subtitle: 'Спершу зафіксуйте ідентичність об’єкта, а потім керуйте фізикою камери зрозумілими інструкціями.',
        items: [
          {
            title: 'Завантажте чіткі опорні фото (@Image1–@Image30)',
            desc: 'Обирайте необрізані, добре освітлені фронтальні портрети або чіткі предметні фото. Чітко призначте кожну роль: @Image1 — обличчя, @Image2 — одяг, @Image3 — середовище.',
          },
          {
            title: 'Вкажіть рух камери та незмінні деталі',
            desc: 'Задайте один зрозумілий рух камери (повільний наїзд, фіксований штатив, м’який обліт) і зафіксуйте те, що не можна змінювати — типографіку упаковки, риси обличчя чи текстуру тканини.',
          },
          {
            title: 'Тестуйте у 2.5 Flash, фіналізуйте у 2.5 Pro 1080p',
            desc: 'Перевірте композицію й темп у швидкому та економному 2.5 Flash, а фінальний ролик рендерте у 2.5 Pro 1080p для комерційної чіткості та стабільності.',
          },
        ],
      },
      prompts: {
        title: '4 готові шаблони промптів зображення у відео',
        subtitle: 'Перевірені структури @Image для портретів, e-commerce-реклами, сторібордів і безшовних переходів.',
        items: [
          {
            category: 'Анімація портрета',
            title: 'Кінематографічне дихання та мікровираз',
            prompt: 'Використовуючи @Image1 як точний образ, жінка повільно повертається до вікна, поки тепле пообіднє світло ковзає по її обличчю, ніжна усмішка, тонкі пасма волосся ворушаться від вітру, мала глибина різкості, 50 мм повільний dolly-in.',
          },
          {
            category: 'E-commerce реклама',
            title: 'Обертання товару без спотворень',
            prompt: 'Сувора фіксація ідентичності флакона догляду з @Image1 і всього друкованого тексту на етикетці. Розмістіть на освітленому сонцем травертині з легкими хвилями води, повільний рух камери по дузі 30 градусів, краплі в контровому світлі, преміальний рекламний тон.',
          },
          {
            category: 'Мульти-референс R2V',
            title: 'Фіксація персонажа + одягу + сцени',
            prompt: 'Головний герой із @Image1 у тренчі з @Image2 швидко переходить мокрий перехід у Токіо з @Image3 вночі, відблиски на асфальті, стабільне середнє супроводжувальне знімання, звук дощу.',
          },
          {
            category: 'Перший/останній кадр',
            title: 'Архітектурний перехід день–ніч',
            prompt: 'Безшовний безперервний таймлапс і повільний підйом краном від @Image1 ранкової тераси кав’ярні до @Image2 вечірньої вулиці з ліхтарями, природне розмиття руху натовпу, тепле світло ламп.',
          },
        ],
      },
      pitfalls: {
        title: 'Типові помилки зображення у відео та точні рішення',
        subtitle: 'Уникайте зміщення обличчя, спотворених логотипів і хаотичної тряски камери ще до витрати кредитів.',
        items: [
          {
            problem: 'Текст на етикетці товару розпливається або стає нечитабельним',
            cause: 'Занадто швидкі панорами або чернетки у 480p перевищують межу чіткості дрібного шрифту.',
            fix: 'Перемкніться на 2.5 Pro нативне 1080p, обмежте рух камери повільним наїздом або дугою 30° і явно вкажіть "збережи точну типографіку спереду @Image1".',
          },
          {
            problem: 'Обличчя персонажа змінюється після 10 секунд у довгих сценах',
            cause: 'Завантажено лише одне фото в профіль або в темному контровому світлі.',
            fix: 'Додайте 2–3 ракурси одного обличчя (@Image1 анфас, @Image2 3/4) і уникайте різких поворотів голови.',
          },
          {
            problem: 'Небажаний морфінг між різними об’єктами',
            cause: 'Надто багато суперечливих за стилем фото без вказівки ролі кожного @Image.',
            fix: 'Прив’яжіть кожен файл просто: "обличчя з @Image1, куртка з @Image2, освітлення з @Image3".',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-prompt-manual' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    ro: {
      badge: 'Seedance 2.5 Imagine în video & R2V',
      highlights: ['Până la 30 referințe @Image', 'Blocare prim și ultim cadru', '1080p nativ • 4–30s'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Previzualizare flux Seedance 2.5 imagine în video și referință multimodală cu 30 de imagini',
      builder: {
        placeholder: 'Descrie mișcarea camerei, acțiunea subiectului și referințele @Image1 / @Image2...',
        helperText: 'Alege un preset de mai jos sau personalizează promptul — lansarea îl trimite direct în Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Portret I2V',
            tag: 'O singură foto',
            prompt: 'Animează @Image1 cu o adiere subtilă prin păr, clipire naturală, lumină caldă de apus pe contur, dolly-in lent de 35 mm, păstrează identitatea feței 100% blocată, 1080p cinematic.',
          },
          {
            label: 'Prezentare produs',
            tag: 'E-commerce',
            prompt: 'Păstrează complet intacte geometria sticlei de parfum și textul de pe etichetă din @Image1; orbită lentă de 45 de grade pe ardezie neagră umedă, particule fine de ceață, lumină de studio pe contur.',
          },
          {
            label: 'Primul → Ultimul cadru',
            tag: 'Tranziție keyframe',
            prompt: 'Mișcare continuă și lină de cameră care trece din @Image1 dormitor la răsărit spre @Image2 terasă la crepuscul, tranziție impecabilă de lumină match-cut, 12s mișcare fluidă.',
          },
          {
            label: 'Multi-asset R2V',
            tag: 'Blocare 30 @Image',
            prompt: 'Personajul din @Image1 purtând ținuta din @Image2 merge printr-o alee ploioasă cu neon din @Image3 ținând umbrela din @Image4, cadru urmărit din mână, sunet natural de pași.',
          },
        ],
      },
      specs: {
        title: 'Specificații Seedance 2.5 Imagine în video & Referințe',
        subtitle: 'Compară limitele de imagini, controlul cadrelor cheie și calitatea ieșirii între Seedance 2.5 Pro, 2.5 Flash și 2.0.',
        headers: ['Capabilitate', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Max. imagini de referință', pro25: 'Până la 30 @Image (≤30 MB fiecare)', flash25: 'Până la 10 @Image', v20: 'Până la 9 imagini' },
          { feature: 'Total resurse multimodale', pro25: '50 resurse (Imagine + Video + Audio)', flash25: 'Până la 12 resurse', v20: 'Până la 12 resurse' },
          { feature: 'Control keyframe', pro25: 'Primul cadru + Ultimul cadru + ancoră @Image', flash25: 'Primul / Ultimul cadru', v20: 'Primul / Ultimul cadru' },
          { feature: 'Durată per clip', pro25: '4s – 30s continuu', flash25: '4s – 15s schiță rapidă', v20: '4s – 15s' },
          { feature: 'Ieșire nativă și fidelitate etichetă', pro25: '1080p / 2K (text produs clar)', flash25: '720p / 1080p previzualizare rapidă', v20: '1080p standard' },
        ],
      },
      steps: {
        title: 'Cum animezi fotografii cu Seedance 2.5 în 3 pași',
        subtitle: 'Blochează mai întâi identitatea subiectului, apoi direcționează fizica camerei prin instrucțiuni clare.',
        items: [
          {
            title: 'Încarcă fotografii ancoră clare (@Image1–@Image30)',
            desc: 'Alege portrete frontale nedecupate, bine iluminate, sau fotografii de produs la rezoluție mare. Atribuie explicit fiecare rol: @Image1 pentru față, @Image2 pentru ținută, @Image3 pentru mediu.',
          },
          {
            title: 'Specifică mișcarea camerei și detaliile fixe',
            desc: 'Indică o singură mișcare clară de cameră (push-in lent, trepied fix, orbită blândă) și precizează ce nu trebuie schimbat — tipografia ambalajului, trăsăturile feței sau textura materialului.',
          },
          {
            title: 'Testează în 2.5 Flash, finalizează în 2.5 Pro 1080p',
            desc: 'Validează compoziția și ritmul în 2.5 Flash (rapid și economic), apoi treci la 2.5 Pro 1080p pentru claritate comercială și stabilitate în cadre lungi.',
          },
        ],
      },
      prompts: {
        title: '4 șabloane de prompt gata de copiat pentru imagine în video',
        subtitle: 'Structuri @Image testate pentru portrete, reclame e-commerce, storyboard-uri și tranziții fluide.',
        items: [
          {
            category: 'Animație portret',
            title: 'Portret cinematic cu respirație și micro-expresie',
            prompt: 'Folosind @Image1 ca subiect exact, ea se întoarce încet spre fereastră în timp ce lumina caldă de după-amiază îi alunecă pe față, zâmbet blând, șuvițe fine de păr mișcate de briză, profunzime mică de câmp, dolly-in lent 50 mm.',
          },
          {
            category: 'Reclamă e-commerce',
            title: 'Rotație de produs fără distorsiuni',
            prompt: 'Blocare strictă a identității pentru sticla de îngrijire din @Image1 și tot textul tipărit. Așază pe piatră de travertin luminată de soare cu valuri fine de apă, mișcare lentă în arc de 30 de grade, picături în lumină pe contur, ton comercial de lux.',
          },
          {
            category: 'Multi-referință R2V',
            title: 'Blocare personaj + ținută + scenă',
            prompt: 'Protagonistul din @Image1 îmbrăcat în trenciul din @Image2 traversează grăbit trecerea de pietoni umedă din Tokyo din @Image3 noaptea, reflexii pe asfalt, urmărire medie stabilă, sunet de ploaie.',
          },
          {
            category: 'Primul/ultimul cadru',
            title: 'Tranziție arhitecturală zi–noapte',
            prompt: 'Timelapse continuu fără întreruperi și ridicare lentă cu macaraua de la @Image1 terasa de dimineață la @Image2 strada de seară luminată de felinare, estompare naturală a mulțimii, lumini calde care se aprind treptat.',
          },
        ],
      },
      pitfalls: {
        title: 'Greșeli frecvente la imagine în video & soluții exacte',
        subtitle: 'Rezolvă devierea feței, siglele deformate și tremurul camerei înainte de a consuma credite.',
        items: [
          {
            problem: 'Textul de pe eticheta produsului se topește sau devine ilizibil',
            cause: 'Mișcările rapide de cameră sau schițele la 480p depășesc limita de lizibilitate.',
            fix: 'Treci la 2.5 Pro 1080p nativ, limitează camera la push-in lent sau arc de 30° și menționează explicit "păstrează exact tipografia frontală de pe @Image1".',
          },
          {
            problem: 'Fața personajului se modifică după 10 secunde în cadre multiple',
            cause: 'A fost oferită o singură poză din profil sau în lumină slabă din spate.',
            fix: 'Încarcă 2–3 unghiuri ale aceleiași fețe (@Image1 față, @Image2 vedere 3/4) și evită rotațiile bruște ale capului.',
          },
          {
            problem: 'Transformări nedorite între obiecte diferite',
            cause: 'Prea multe imagini cu stiluri conflictuale fără a preciza rolul fiecărui @Image.',
            fix: 'Atribuie clar fiecare fișier: "față din @Image1, geacă din @Image2, lumină din @Image3".',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-prompt-manual' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
  },

  'video-editor': {
    nl: {
      badge: 'Seedance 2.5 Video Edit & Extend',
      highlights: ['Lokale in-place Edit', 'Naadloos Extend tot 30s', 'Camera & licht behouden'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Voorbeeld van Seedance 2.5 AI-video-editor met lokale bewerking en naadloze clipverlenging',
      builder: {
        placeholder: 'Beschrijf wat je in @Video1 wilt vervangen of hoe de eindscène verlengd moet worden...',
        helperText: 'Selecteer hieronder een Edit- of Extend-preset, pas je prompt aan en open direct Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Outfit / object wisselen',
            tag: 'In-Place Edit',
            prompt: 'Behoud de exacte camerabeweging, houding van het onderwerp en belichting van @Video1; vervang alleen de jas van het onderwerp door de rode leren jas uit @Image1, natuurlijke plooien.',
          },
          {
            label: 'Achtergrond vervangen',
            tag: 'Scènewissel',
            prompt: 'Behoud exacte beweging, timing en lipbeweging van de spreker in @Video1; vervang de kantoorachtergrond naadloos door de lichte minimalistische studio in @Image1 met passend randlicht.',
          },
          {
            label: 'Naadloos 30s Extend',
            tag: 'Video Extend',
            prompt: 'Verleng @Video1 naadloos vanaf het laatste frame met 10 seconden: de camera blijft rustig uitzoomen om de levendige haven bij zonsondergang te tonen, met gelijke kleurgradatie en zeegeluid.',
          },
          {
            label: 'Muziek & SFX opnieuw',
            tag: 'Audio-edit',
            prompt: 'Houd alle beelden van @Video1 ongewijzigd; vervang de soundtrack door het vrolijke lo-fi ritme uit @Audio1 en voeg heldere geluidseffecten toe van espresso en cafégesprekken.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Video Edit & Extend-mogelijkheden',
        subtitle: 'Waarom lokale bewerking en directe clipverlenging dure volledige herrenders vervangen.',
        headers: ['Workflow', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Lokale in-place Edit', pro25: 'Wissel kleding, objecten, achtergrond of audio via @Video1', flash25: 'Snelle lokale preview-bewerkingen', v20: 'Beperkt, vaak herrenderen nodig' },
          { feature: 'Naadloos Video Extend', pro25: 'Verleng clips vloeiend tot 30s totaal', flash25: 'Verleng tot 15s', v20: 'Basis frame-koppeling' },
          { feature: 'Bewegings-/cameraoverdracht', pro25: 'Tot 10 @Video bewegings- en choreografiereferenties', flash25: 'Tot 3 @Video-referenties', v20: 'Tot 3 @Video-referenties' },
          { feature: 'Licht- en kleurcontinuïteit', pro25: 'Automatisch afgestemde belichting & filmkorrel', flash25: 'Standaard continuïteit', v20: 'Vaak handmatige grading nodig' },
          { feature: 'Audiovisuele hersync', pro25: 'Nieuwe SFX/muziek zonder lipsync te breken', flash25: 'Basis SFX-sync', v20: 'Aparte nabewerking' },
        ],
      },
      steps: {
        title: 'Elke videoclip bewerken of verlengen in 3 stappen',
        subtitle: 'Pas één detail aan in plaats van een compleet nieuwe video vanaf nul te genereren.',
        items: [
          {
            title: 'Upload je basisclip als @Video1',
            desc: 'Importeer een bestaande Seedance-video of echte opname (tot 15s bronfragment) als @Video1, plus vervangende assets als @Image1 of @Audio1.',
          },
          {
            title: 'Geef expliciet "Behouden" vs. "Wijzigen" aan',
            desc: 'Veranker eerst stabiliteit ("Behoud exacte camerabeweging, gezicht en licht van @Video1") en benoem daarna één gerichte wijziging ("vervang alleen de mok door @Image1").',
          },
          {
            title: 'Verleng tot 30s of exporteer strakke 1080p',
            desc: 'Zodra je Edit klopt, koppel je een naadloze Extend vanaf het laatste frame om de scène zonder jump-cuts of kleurverschil af te ronden.',
          },
        ],
      },
      prompts: {
        title: '4 direct bruikbare prompts voor Edit & Extend',
        subtitle: 'Bewezen structuren voor kledingwissels, productplaatsing, scèneverlengingen en cameraoverdracht.',
        items: [
          {
            category: 'Kledingwissel',
            title: 'Kleding veranderen zonder beweging te breken',
            prompt: 'Behoud de lichaamsbeweging, het gezicht, de studiobelichting en het handheld camerapad van de danser in @Video1 100% ongewijzigd; vervang alleen de hoodie door het zilverkleurige metallic bomberjack uit @Image1.',
          },
          {
            category: 'Productwissel',
            title: 'Commerciële rekwisietvervanging in echte opnamen',
            prompt: 'Behoud elk gebaar en elke tafelreflectie in @Video1; vervang de blanco witte fles in de hand van de acteur door de merkfles uit @Image1, met leesbaar etiket en realistische schaduwen.',
          },
          {
            category: 'Naadloos Extend',
            title: 'Actie voortzetten voorbij de 15s-grens',
            prompt: 'Zet @Video1 soepel voort vanaf het laatste frame: de hoofdpersoon opent de zware houten deur en stapt op een besneeuwd bergbalkon terwijl de camera over de schouder volgt, met gelijke filmkorrel en koude windaudio.',
          },
          {
            category: 'Cameraoverdracht',
            title: 'Professionele camerachoreografie kopiëren',
            prompt: 'Kopieer het exacte lage zweep-pan- en zoomritme van @Video1, maar vervang onderwerp en locatie door de sportwagen uit @Image1 die door de neontunnel in @Image2 racet.',
          },
        ],
      },
      pitfalls: {
        title: 'Valkuilen bij video-edit & extend en oplossingen',
        subtitle: 'Voorkom jump-cuts, kleurverloop en ongewenste achtergrondvervorming.',
        items: [
          {
            problem: 'De hele scène wordt opnieuw gegenereerd in plaats van één object',
            cause: 'De prompt beschrijft alleen het nieuwe object zonder camera en indeling van @Video1 te vergrendelen.',
            fix: 'Begin altijd met "Behoud camerabeweging, belichting en achtergrond van @Video1 ongewijzigd; wijzig ALLEEN..."',
          },
          {
            problem: 'Zichtbare naad of helderheidssprong bij het verlengen van een clip',
            cause: 'Een abrupte licht- of tijdstipwissel precies op het verbindingsframe.',
            fix: 'Houd belichting en brandpuntsafstand gelijk tijdens de overgang en laat de camera vloeiend doorglijden in plaats van te snijden.',
          },
          {
            problem: 'Bewegingskopie oogt stijf op een ander lichaamstype',
            cause: 'De bron @Video1 heeft sterke bewegingsonscherpte of verborgen ledematen.',
            fix: 'Gebruik een scherpe, schone @Video1-referentie met duidelijke silhouetten en 1–2 hoofdacties.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'blog', slug: 'seedance-2-5-launch-30s-50-assets-preview' },
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
      ],
    },
    pl: {
      badge: 'Seedance 2.5 Edycja wideo Edit & Extend',
      highlights: ['Lokalna edycja in-place', 'Płynne Extend do 30s', 'Zachowane światło i kamera'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Podgląd edytora wideo AI Seedance 2.5 z lokalną edycją i bezszwowym wydłużaniem klipów',
      builder: {
        placeholder: 'Opisz, co podmienić w @Video1 lub jak przedłużyć końcową scenę...',
        helperText: 'Wybierz szablon Edit lub Extend poniżej, popraw prompt i przejdź prosto do Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Zmiana stroju / rekwizytu',
            tag: 'In-Place Edit',
            prompt: 'Zachowaj dokładny ruch kamery, pozę postaci i oświetlenie z @Video1; zamień wyłącznie kurtkę postaci na czerwoną skórzaną kurtkę z @Image1, naturalne zagniecenia tkaniny.',
          },
          {
            label: 'Podmiana tła',
            tag: 'Zmiana scenerii',
            prompt: 'Zachowaj dokładny ruch, tempo i ruch ust mówcy z @Video1; bezszwowo podmień tło biurowe na słoneczne minimalistyczne studio z @Image1, dopasowując światło konturowe.',
          },
          {
            label: 'Płynne 30s Extend',
            tag: 'Video Extend',
            prompt: 'Bezszwowo przedłuż @Video1 od ostatniej klatki o kolejne 10 sekund: kamera płynnie cofa się, odsłaniając tętniący życiem port o zachodzie słońca, spójna kolorystyka i szum fal.',
          },
          {
            label: 'Nowa muzyka i SFX',
            tag: 'Edycja audio',
            prompt: 'Zachowaj cały obraz z @Video1 bez zmian; podmień ścieżkę dźwiękową na energiczny bit lo-fi z @Audio1 i dodaj wyraźne dźwięki nalewania espresso oraz gwaru kawiarni.',
          },
        ],
      },
      specs: {
        title: 'Możliwości Seedance 2.5 Video Edit & Extend',
        subtitle: 'Dlaczego lokalna edycja i natywne wydłużanie klipów zastępują kosztowne pełne przerenderowania.',
        headers: ['Proces', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Lokalna edycja in-place', pro25: 'Podmiana stroju, obiektów, tła lub audio przez @Video1', flash25: 'Szybkie lokalne podglądy', v20: 'Ograniczone, często wymaga nowego renderu' },
          { feature: 'Bezszwowe Video Extend', pro25: 'Wydłużanie klipów płynnie do 30s łącznie', flash25: 'Wydłużanie do 15s', v20: 'Podstawowe łączenie klatek' },
          { feature: 'Transfer ruchu / kamery', pro25: 'Do 10 referencji @Video ruchu i choreografii', flash25: 'Do 3 referencji @Video', v20: 'Do 3 referencji @Video' },
          { feature: 'Spójność światła i koloru', pro25: 'Automatycznie dopasowane światło i ziarno', flash25: 'Standardowa spójność', v20: 'Często wymagana ręczna korekcja' },
          { feature: 'Resynchronizacja audio-wideo', pro25: 'Nowe SFX/muzyka bez utraty lip-sync', flash25: 'Podstawowy sync SFX', v20: 'Oddzielna postprodukcja' },
        ],
      },
      steps: {
        title: 'Edytuj lub przedłuż dowolny klip w 3 krokach',
        subtitle: 'Popraw jeden szczegół zamiast ryzykować generowanie zupełnie nowego klipu od zera.',
        items: [
          {
            title: 'Prześlij klip bazowy jako @Video1',
            desc: 'Zaimportuj istniejącą generację Seedance lub prawdziwe nagranie (do 15s fragmentu) jako @Video1 oraz zasób zastępczy jako @Image1 lub @Audio1.',
          },
          {
            title: 'Jasno rozdziel „Zachowaj” i „Zmień”',
            desc: 'Najpierw zablokuj stabilność („Zachowaj dokładnie ruch kamery, twarz i oświetlenie z @Video1”), a potem wskaż jedną konkretną zmianę („zamień tylko kubek na @Image1”).',
          },
          {
            title: 'Przedłuż do 30s lub wyeksportuj czyste 1080p',
            desc: 'Gdy edycja jest gotowa, uruchom bezszwowe Extend od ostatniej klatki, aby domknąć historię bez przeskoków obrazu ani zmian kolorów.',
          },
        ],
      },
      prompts: {
        title: '4 gotowe prompty do edycji i przedłużania wideo',
        subtitle: 'Sprawdzone schematy do zmiany ubrań, lokowania produktów, przedłużania scen i replikacji ruchu kamery.',
        items: [
          {
            category: 'Zmiana stroju',
            title: 'Podmień ubranie bez psucia ruchu',
            prompt: 'Zachowaj ruch ciała tancerza, twarz, światło studyjne i tor kamery z ręki z @Video1 w 100% bez zmian; zamień wyłącznie bluzę na srebrną metaliczną bomberkę z @Image1.',
          },
          {
            category: 'Podmiana produktu',
            title: 'Komercyjna wymiana rekwizytu w nagraniu',
            prompt: 'Zachowaj każdy gest i odbicie na stole w @Video1; zamień białą butelkę bez etykiety trzymaną przez aktora na markową butelkę z @Image1 z czytelną etykietą i realistycznymi cieniami.',
          },
          {
            category: 'Bezszwowe Extend',
            title: 'Kontynuuj akcję poza granicą 15s',
            prompt: 'Kontynuuj płynnie @Video1 od ostatniej klatki: bohater otwiera ciężkie drewniane drzwi i wychodzi na zaśnieżony górski balkon, kamera podąża zza ramienia, spójne ziarno filmu i dźwięk zimnego wiatru.',
          },
          {
            category: 'Transfer kamery',
            title: 'Skopiuj dynamiczny ruch kamery na nowy obiekt',
            prompt: 'Odtwórz dokładnie niski ruch whip-pan i zoom-in z @Video1, ale zamień obiekt i miejsce na sportowy samochód z @Image1 pędzący przez neonowy tunel z @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Pułapki podczas edycji i wydłużania wideo oraz rozwiązania',
        subtitle: 'Unikaj przeskoków cięć, zmian kolorystyki i niechcianego zniekształcania tła.',
        items: [
          {
            problem: 'Cała scena generuje się od nowa zamiast jednego obiektu',
            cause: 'Prompt opisuje tylko nowy obiekt bez zablokowania kamery i układu z @Video1.',
            fix: 'Zawsze zaczynaj od: „Zachowaj ruch kamery, oświetlenie i tło z @Video1 bez zmian; zmień WYŁĄCZNIE...”',
          },
          {
            problem: 'Widoczne cięcie lub skok jasności przy wydłużaniu klipu',
            cause: 'Gwałtowna zmiana światła lub pory dnia dokładnie w klatce łączenia.',
            fix: 'Utrzymaj identyczne światło i ogniskową na przejściu, pozwalając kamerze płynnie kontynuować ruch.',
          },
          {
            problem: 'Transfer ruchu wygląda sztywno na innej sylwetce',
            cause: 'Źródłowe @Video1 ma silne rozmycie ruchu lub zasłonięte kończyny.',
            fix: 'Wybierz wyraźne, ostre nagranie referencyjne @Video1 z widoczną sylwetką i 1–2 głównymi ruchami.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'blog', slug: 'seedance-2-5-launch-30s-50-assets-preview' },
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
      ],
    },
    tr: {
      badge: 'Seedance 2.5 Video Edit & Extend',
      highlights: ['Yerinde Lokal Edit', '30sn’ye Kadar Kesintisiz Extend', 'Kamera ve Işık Korunur'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 AI video düzenleyici yerinde düzenleme ve kesintisiz klip uzatma önizlemesi',
      builder: {
        placeholder: '@Video1 içinde neyi değiştireceğinizi veya kapanış sahnesini nasıl uzatacağınızı yazın...',
        helperText: 'Aşağıdan bir Edit veya Extend şablonu seçin, promptu düzenleyin ve doğrudan Seedance 2.5 Studio’ya geçin.',
        modes: [
          {
            label: 'Kıyafet / Nesne Değiştir',
            tag: 'In-Place Edit',
            prompt: '@Video1 kamera hareketini, özne pozunu ve ışığını birebir koru; yalnızca öznenin ceketini @Image1 kırmızı deri ceketiyle değiştir, doğal kumaş kıvrımları korunsun.',
          },
          {
            label: 'Arka Plan Değiştir',
            tag: 'Sahne Değişimi',
            prompt: '@Video1 içindeki konuşmacının hareketini, zamanlamasını ve dudak hareketini birebir koru; ofis arka planını @Image1 güneşli minimalist stüdyoyla kenar ışığına uygun biçimde değiştir.',
          },
          {
            label: 'Kesintisiz 30sn Extend',
            tag: 'Video Extend',
            prompt: '@Video1 klibini son karesinden itibaren 10 saniye daha kesintisiz uzat: kamera geriye doğru yumuşakça çekilerek gün batımında hareketli limanı göstersin, renk tonu ve deniz sesi uyumlu olsun.',
          },
          {
            label: 'Müzik & SFX Yenile',
            tag: 'Ses Düzenleme',
            prompt: '@Video1 içindeki tüm görselleri aynen koru; müziği @Audio1 hareketli lo-fi ritmiyle değiştir ve eylemlere senkron net espresso dökülme ile kafe ortam sesleri ekle.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Video Edit & Extend Yetenekleri',
        subtitle: 'Yerinde düzenleme ve yerel klip uzatmanın neden pahalı tam yeniden render işlemlerinin yerini aldığını görün.',
        headers: ['İş Akışı', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Yerinde Lokal Edit', pro25: '@Video1 üzerinden kıyafet, nesne, arka plan veya ses değişimi', flash25: 'Hızlı lokal önizleme düzenlemeleri', v20: 'Sınırlı, yeniden render gerekir' },
          { feature: 'Kesintisiz Video Extend', pro25: 'Toplam 30sn’ye kadar temiz uzatma', flash25: '15sn’ye kadar uzatma', v20: 'Temel kare zincirleme' },
          { feature: 'Hareket / Kamera Aktarımı', pro25: '10’a kadar @Video hareket ve koreografi referansı', flash25: '3’e kadar @Video referansı', v20: '3’e kadar @Video referansı' },
          { feature: 'Işık ve Renk Sürekliliği', pro25: 'Otomatik eşleşen sahne ışığı ve gren', flash25: 'Standart süreklilik', v20: 'Genellikle manuel renk ayarı gerekir' },
          { feature: 'Ses-Görüntü Yeniden Senkronu', pro25: 'Dudak senkronunu bozmadan SFX/müzik yenileme', flash25: 'Temel SFX senkronu', v20: 'Ayrı post-prodüksiyon' },
        ],
      },
      steps: {
        title: 'Herhangi Bir Video Klibi 3 Adımda Düzenleyin veya Uzatın',
        subtitle: 'Sıfırdan yeni bir video denemek yerine yalnızca tek bir detayı düzeltin.',
        items: [
          {
            title: 'Ana Klibinizi @Video1 Olarak Yükleyin',
            desc: 'Mevcut bir Seedance çıktısını veya gerçek çekimi (15sn’ye kadar kaynak bölüm) @Video1 olarak, değiştirilecek varlığı ise @Image1 veya @Audio1 olarak ekleyin.',
          },
          {
            title: '“Koru” ve “Değiştir” Alanlarını Açıkça Yazın',
            desc: 'Önce sabit kalacakları kilitleyin (“@Video1 kamera yolunu, yüzü ve ışığı birebir koru”), ardından tek bir hedefli değişim belirtin (“yalnızca kupayı @Image1 ile değiştir”).',
          },
          {
            title: '30sn’ye Uzatın veya Temiz 1080p Dışa Aktarın',
            desc: 'Düzenlemeniz oturduğunda, atlama kesmesi veya renk kayması olmadan hikayeyi tamamlamak için son kareden kesintisiz Extend uygulayın.',
          },
        ],
      },
      prompts: {
        title: 'Kopyalamaya Hazır 4 Video Edit & Extend Promptu',
        subtitle: 'Kıyafet değişimi, ürün yerleştirme, sahne uzatma ve kamera hareketi kopyalama için kanıtlanmış yapılar.',
        items: [
          {
            category: 'Kıyafet Değişimi',
            title: 'Hareketi Bozmadan Giysi Değiştirme',
            prompt: '@Video1 içindeki dansçının vücut hareketini, yüzünü, stüdyo ışığını ve elde kamera yolunu %100 koru; yalnızca kapüşonluyu @Image1 gümüş metalik bomber ceketle değiştir.',
          },
          {
            category: 'Ürün Değişimi',
            title: 'Gerçek Çekimde Ticari Nesne Yenileme',
            prompt: '@Video1 içindeki her el hareketini ve masa yansımasını koru; oyuncunun tuttuğu etiketsiz beyaz şişeyi @Image1 markalı şişesiyle değiştir, etiket okunaklı ve gölgeler gerçekçi kalsın.',
          },
          {
            category: 'Kesintisiz Extend',
            title: '15sn Sonrası Aksiyonu Devam Ettirin',
            prompt: '@Video1 klibini son karesinden pürüzsüzce sürdür: karakter ağır ahşap kapıyı açıp karlı dağ balkonuna çıkarken kamera omuz üstünden takip etsin, aynı film greni ve soğuk rüzgar sesi.',
          },
          {
            category: 'Kamera Aktarımı',
            title: 'Profesyonel Kamera Ritmini Yeni Özneye Uygulayın',
            prompt: '@Video1 içindeki düşük açılı whip-pan ve zoom-in ritmini birebir kopyala, ancak özneyi ve mekanı @Image2 neon tünelinde yarışan @Image1 spor arabasıyla değiştir.',
          },
        ],
      },
      pitfalls: {
        title: 'Video Düzenleme ve Uzatma Hataları & Çözümleri',
        subtitle: 'Atlama kesmeleri, renk kayması ve istenmeyen arka plan bozulmalarından kaçının.',
        items: [
          {
            problem: 'Tek bir nesne yerine tüm sahne yeniden oluşturuluyor',
            cause: 'Prompt @Video1 kamera ve yerleşimini kilitlemeden yalnızca yeni nesneyi anlatıyor.',
            fix: 'Her zaman "@Video1 kamera hareketini, ışığını ve arka planını aynen koru; YALNIZCA şunu değiştir..." diye başlayın.',
          },
          {
            problem: 'Klip uzatılırken belirgin ek yeri veya parlaklık sıçraması oluşuyor',
            cause: 'Birleşme karesinde ani ışık veya gün saati değişimi istenmesi.',
            fix: 'Geçiş anında aynı ışık ve lens odak uzaklığını koruyun, kesme yapmak yerine kameranın akmasını sağlayın.',
          },
          {
            problem: 'Hareket aktarımı farklı vücut tipinde sert görünüyor',
            cause: 'Kaynak @Video1 yoğun hareket bulanıklığı veya kapalı uzuvlar içeriyor.',
            fix: 'Açık siluetlere ve 1–2 ana harekete sahip net bir @Video1 referansı kullanın.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'blog', slug: 'seedance-2-5-launch-30s-50-assets-preview' },
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
      ],
    },
    sv: {
      badge: 'Seedance 2.5 Video Edit & Extend',
      highlights: ['Lokal in-place Edit', 'Sömlös Extend upp till 30s', 'Kamera & ljus bevaras'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Förhandsvisning av Seedance 2.5 AI-videoredigerare med lokal redigering och sömlös klippförlängning',
      builder: {
        placeholder: 'Beskriv vad du vill byta ut i @Video1 eller hur slutscenen ska förlängas...',
        helperText: 'Välj en Edit- eller Extend-mall nedan, justera prompten och öppna direkt Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Byt outfit / rekvisita',
            tag: 'In-Place Edit',
            prompt: 'Behåll exakt kamerarörelse, kroppshållning och ljussättning i @Video1; byt endast ut motivets jacka mot den röda skinnjackan från @Image1 med naturliga tygveck.',
          },
          {
            label: 'Byt bakgrund',
            tag: 'Scenbyte',
            prompt: 'Bevara talarens exakta rörelser, tajming och läpprörelser från @Video1; byt sömlöst ut kontorsbakgrunden mot den soliga minimalistiska studion i @Image1 med matchande kantljus.',
          },
          {
            label: 'Sömlös 30s Extend',
            tag: 'Video Extend',
            prompt: 'Förläng @Video1 sömlöst från sista bildrutan med 10 sekunder: kameran fortsätter dra sig tillbaka och avslöjar den livliga hamnen i solnedgång, matchande färggradering och havsljud.',
          },
          {
            label: 'Ny musik & SFX',
            tag: 'Ljudredigering',
            prompt: 'Behåll all video i @Video1 oförändrad; byt ljudspåret till det pigga lo-fi-beatet i @Audio1 och lägg till tydliga ljudeffekter av espresso och kafésorl.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Video Edit & Extend-funktioner',
        subtitle: 'Varför lokal redigering och inbyggd klippförlängning ersätter kostsamma fullständiga omrenderingar.',
        headers: ['Arbetsflöde', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Lokal in-place Edit', pro25: 'Byt kläder, objekt, bakgrund eller ljud via @Video1', flash25: 'Snabba lokala förhandsvisningar', v20: 'Begränsat, kräver omrendering' },
          { feature: 'Sömlös Video Extend', pro25: 'Förläng klipp mjukt upp till 30s totalt', flash25: 'Förläng upp till 15s', v20: 'Enkel rutkedjning' },
          { feature: 'Rörelse- / kameraöverföring', pro25: 'Upp till 10 @Video rörelse- och koreografireferenser', flash25: 'Upp till 3 @Video-referenser', v20: 'Upp till 3 @Video-referenser' },
          { feature: 'Ljus- och färgkontinuitet', pro25: 'Automatiskt matchat scenljus och kornighet', flash25: 'Standardkontinuitet', v20: 'Manuell gradering behövs ofta' },
          { feature: 'Audiovisuell omsynk', pro25: 'Lägg om SFX/musik utan att bryta läppsynk', flash25: 'Grundläggande SFX-synk', v20: 'Separat efterbearbetning' },
        ],
      },
      steps: {
        title: 'Redigera eller förläng vilket videoklipp som helst i 3 steg',
        subtitle: 'Åtgärda en detalj i taget i stället för att generera om en hel video från början.',
        items: [
          {
            title: 'Ladda upp ditt basklipp som @Video1',
            desc: 'Importera en befintlig Seedance-video eller riktig film (upp till 15s källklipp) som @Video1, plus ersättningsmaterial som @Image1 eller @Audio1.',
          },
          {
            title: 'Ange tydligt "Behåll" kontra "Ändra"',
            desc: 'Förankra stabilitet först ("Behåll exakt kamerabana, ansikte och ljus från @Video1") och ange sedan en enda riktad ändring ("byt bara muggen mot @Image1").',
          },
          {
            title: 'Förläng till 30s eller exportera skarp 1080p',
            desc: 'När redigeringen sitter gör du en sömlös Extend från sista bildrutan för att avsluta scenen utan hoppklipp eller färgskiftningar.',
          },
        ],
      },
      prompts: {
        title: '4 färdiga promptar för Video Edit & Extend',
        subtitle: 'Beprövade upplägg för klädbyten, produktplacering, scenförlängning och kameraöverföring.',
        items: [
          {
            category: 'Klädbyte',
            title: 'Ändra kläder utan att bryta rörelsen',
            prompt: 'Behåll dansarens kroppsrörelser, ansikte, studioljus och handhållna kamerabana från @Video1 100% oförändrade; byt bara ut hoodien mot den silvriga metalliska bomberjackan i @Image1.',
          },
          {
            category: 'Produktbyte',
            title: 'Kommersiellt rekvisitabyte i riktig film',
            prompt: 'Bevara varje gest och bordsreflektion i @Video1; byt ut den omärkta vita flaskan som skådespelaren håller mot märkesflaskan från @Image1 med läsbar etikett och realistiska skuggor.',
          },
          {
            category: 'Sömlös Extend',
            title: 'Fortsätt handlingen förbi 15s',
            prompt: 'Fortsätt @Video1 mjukt från sista bildrutan: huvudpersonen öppnar den tunga trädörren och kliver ut på en snöig bergsbalkong medan kameran följer över axeln, samma filmkorn och kall vind.',
          },
          {
            category: 'Kameraöverföring',
            title: 'Kopiera proffsig kamerakoreografi till nytt motiv',
            prompt: 'Återskapa exakt samma låga whip-pan och zoom-in-rytm som @Video1, men byt ut motiv och plats mot sportbilen från @Image1 som kör genom neontunneln i @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Fallgropar vid videoredigering & förlängning och lösningar',
        subtitle: 'Undvik hoppklipp, färgförskjutning och oönskad bakgrundsförvrängning.',
        items: [
          {
            problem: 'Hela scenen genereras om i stället för ett enskilt objekt',
            cause: 'Prompten beskriver bara det nya objektet utan att låsa kamera och layout i @Video1.',
            fix: 'Börja alltid med "Behåll kamerarörelse, belysning och bakgrund i @Video1 oförändrade; ändra ENDAST..."',
          },
          {
            problem: 'Synlig skarv eller ljushopp när ett klipp förlängs',
            cause: 'Plötslig ljus- eller tidsbyte precis vid övergångsrutan.',
            fix: 'Behåll samma belysning och brännvidd över övergången och låt kameran glida vidare i stället för att klippa.',
          },
          {
            problem: 'Rörelseöverföringen ser stel ut på en annan kroppstyp',
            cause: 'Källklippet @Video1 har kraftig rörelseoskärpa eller skymda kroppsdelar.',
            fix: 'Använd en ren, skarp @Video1-referens med tydliga siluetter och 1–2 huvudrörelser.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'blog', slug: 'seedance-2-5-launch-30s-50-assets-preview' },
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
      ],
    },
    uk: {
      badge: 'Seedance 2.5 Редактор відео Edit & Extend',
      highlights: ['Локальний Edit у кадрі', 'Безшовний Extend до 30 с', 'Камера й світло збережені'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Огляд AI-відеоредактора Seedance 2.5 з локальним редагуванням та безшовним подовженням кліпів',
      builder: {
        placeholder: 'Опишіть, що замінити у @Video1 або як продовжити фінальну сцену...',
        helperText: 'Оберіть пресет Edit або Extend нижче, відредагуйте промпт і переходьте одразу в Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Заміна одягу / реквізиту',
            tag: 'In-Place Edit',
            prompt: 'Збережи точний рух камери, позу персонажа й освітлення з @Video1; заміни лише куртку героя на червону шкіряну куртку з @Image1 із природними складками тканини.',
          },
          {
            label: 'Заміна фону',
            tag: 'Зміна сцени',
            prompt: 'Збережи точний рух, темп і артикуляцію мовця з @Video1; безшовно заміни офісний фон на сонячну мінімалістичну студію з @Image1, узгодивши контрове світло.',
          },
          {
            label: 'Безшовний 30с Extend',
            tag: 'Video Extend',
            prompt: 'Безшовно продовж @Video1 від останнього кадру ще на 10 секунд: камера плавно від’їжджає, відкриваючи жвавий порт на заході сонця, зі збереженою кольорокорекцією та шумом моря.',
          },
          {
            label: 'Нова музика та SFX',
            tag: 'Редагування аудіо',
            prompt: 'Залиш усе зображення @Video1 без змін; заміни саундтрек на енергійний lo-fi біт із @Audio1 і додай чіткі звуки наливання еспресо та атмосфери кав’ярні.',
          },
        ],
      },
      specs: {
        title: 'Можливості Seedance 2.5 Video Edit & Extend',
        subtitle: 'Чому локальне редагування та нативне подовження кліпів замінюють дорогі повні перерендери.',
        headers: ['Сценарій', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Локальний in-place Edit', pro25: 'Заміна одягу, об’єктів, фону чи аудіо через @Video1', flash25: 'Швидкі локальні прев’ю', v20: 'Обмежено, часто потрібен новий рендер' },
          { feature: 'Безшовний Video Extend', pro25: 'Подовження кліпів плавно до 30 с разом', flash25: 'Подовження до 15 с', v20: 'Базове зчеплення кадрів' },
          { feature: 'Перенос руху / камери', pro25: 'До 10 @Video референсів руху й хореографії', flash25: 'До 3 @Video референсів', v20: 'До 3 @Video референсів' },
          { feature: 'Безперервність світла й кольору', pro25: 'Автоматичне узгодження світла та зерна', flash25: 'Стандартна безперервність', v20: 'Часто потрібна ручна корекція' },
          { feature: 'Аудіовізуальний ресинхрон', pro25: 'Нові SFX/музика без втрати ліпсінку', flash25: 'Базова синхронізація SFX', v20: 'Окремий постпродакшн' },
        ],
      },
      steps: {
        title: 'Відредагуйте або продовжте будь-який кліп за 3 кроки',
        subtitle: 'Виправте одну деталь замість того, щоб генерувати нове відео з нуля.',
        items: [
          {
            title: 'Завантажте базовий кліп як @Video1',
            desc: 'Імпортуйте наявну генерацію Seedance або реальне відео (фрагмент до 15 с) як @Video1, а матеріал для заміни — як @Image1 або @Audio1.',
          },
          {
            title: 'Чітко розмежуйте «Зберегти» та «Змінити»',
            desc: 'Спершу зафіксуйте стабільність («Збережи точний рух камери, обличчя та світло з @Video1»), потім назвіть одну точну зміну («заміни лише чашку на @Image1»).',
          },
          {
            title: 'Продовжте до 30 с або експортуйте чисте 1080p',
            desc: 'Щойно правка виглядає ідеально, запустіть безшовний Extend від останнього кадру, щоб завершити сцену без стрибків і зміни кольору.',
          },
        ],
      },
      prompts: {
        title: '4 готові промпти для Edit & Extend',
        subtitle: 'Перевірені структури для зміни одягу, продакт-плейсменту, подовження сцен і повторення руху камери.',
        items: [
          {
            category: 'Заміна одягу',
            title: 'Змініть костюм без втрати руху',
            prompt: 'Збережи рух тіла танцюриста, обличчя, студійне світло і траєкторію камери з рук із @Video1 на 100% без змін; заміни лише худі на сріблястий металічний бомбер із @Image1.',
          },
          {
            category: 'Заміна товару',
            title: 'Комерційна заміна реквізиту у реальному відео',
            prompt: 'Збережи кожен жест і відблиски на столі у @Video1; заміни білу пляшку без напису в руці актора на брендовану пляшку з @Image1, залишивши етикетку читабельною та тіні реалістичними.',
          },
          {
            category: 'Безшовний Extend',
            title: 'Продовжте дію після 15-ї секунди',
            prompt: 'Плавно продовж @Video1 з останнього кадру: герой відчиняє важкі дерев’яні двері й виходить на засніжений гірський балкон, камера слідує з-за плеча, те саме зерно плівки й звук холодного вітру.',
          },
          {
            category: 'Перенос камери',
            title: 'Скопіюйте професійну хореографію камери',
            prompt: 'Точно повтори низький whip-pan і ритм zoom-in із @Video1, але заміни об’єкт і локацію на спорткар із @Image1, що мчить неоновим тунелем із @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Помилки під час редагування та подовження відео і рішення',
        subtitle: 'Уникайте різких склейок, стрибків кольору та викривлення фону.',
        items: [
          {
            problem: 'Перегенеровується вся сцена замість одного об’єкта',
            cause: 'Промпт описує лише новий об’єкт без блокування камери й композиції з @Video1.',
            fix: 'Завжди починайте з «Збережи рух камери, освітлення і фон із @Video1 без змін; зміни ЛИШЕ...»',
          },
          {
            problem: 'Помітний шов або стрибок яскравості при подовженні кліпу',
            cause: 'Різка зміна світла чи часу доби саме на кадрі переходу.',
            fix: 'Зберігайте однакове освітлення й фокусну відстань на стику та дозвольте камері плавно рухатись далі.',
          },
          {
            problem: 'Перенос руху виглядає скуто на іншій статурі',
            cause: 'Вихідне @Video1 має сильне розмиття руху або перекриті кінцівки.',
            fix: 'Використовуйте чітке @Video1 з відкритими силуетами та 1–2 головними діями.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'blog', slug: 'seedance-2-5-launch-30s-50-assets-preview' },
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
      ],
    },
    ro: {
      badge: 'Seedance 2.5 Video Edit & Extend',
      highlights: ['Edit local in-place', 'Extend fluid până la 30s', 'Cameră și lumină păstrate'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Previzualizare editor video AI Seedance 2.5 cu editare locală și extindere fluidă a clipurilor',
      builder: {
        placeholder: 'Descrie ce vrei să schimbi în @Video1 sau cum să prelungești scena finală...',
        helperText: 'Selectează un preset Edit sau Extend de mai jos, ajustează promptul și intră direct în Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Schimbă ținuta / obiectul',
            tag: 'In-Place Edit',
            prompt: 'Păstrează exact mișcarea camerei, postura subiectului și lumina din @Video1; înlocuiește doar geaca subiectului cu geaca roșie din piele din @Image1, cute naturale ale materialului.',
          },
          {
            label: 'Înlocuiește fundalul',
            tag: 'Schimb de scenă',
            prompt: 'Păstrează exact mișcarea, ritmul și mișcarea buzelor vorbitorului din @Video1; înlocuiește impecabil fundalul de birou cu studioul minimalist luminos din @Image1, potrivind lumina pe contur.',
          },
          {
            label: 'Extend fluid 30s',
            tag: 'Video Extend',
            prompt: 'Prelungește @Video1 fără întreruperi de la ultimul cadru cu încă 10 secunde: camera continuă să se retragă lin dezvăluind portul animat la apus, cu aceeași cromatică și sunet de mare.',
          },
          {
            label: 'Refă muzica & SFX',
            tag: 'Editare audio',
            prompt: 'Păstrează toate imaginile din @Video1 neschimbate; înlocuiește coloana sonoră cu ritmul lo-fi energic din @Audio1 și adaugă efecte clare de espresso turnat și forfotă de cafenea.',
          },
        ],
      },
      specs: {
        title: 'Capabilități Seedance 2.5 Video Edit & Extend',
        subtitle: 'De ce editarea locală și extinderea nativă a clipurilor înlocuiesc randările complete costisitoare.',
        headers: ['Flux de lucru', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Edit local in-place', pro25: 'Schimbă haine, obiecte, fundal sau audio prin @Video1', flash25: 'Previzualizări rapide locale', v20: 'Limitat, necesită rerandare' },
          { feature: 'Video Extend fără întreruperi', pro25: 'Extinde clipurile curat până la 30s total', flash25: 'Extinde până la 15s', v20: 'Înlănțuire de bază a cadrelor' },
          { feature: 'Transfer mișcare / cameră', pro25: 'Până la 10 referințe @Video de mișcare și coregrafie', flash25: 'Până la 3 referințe @Video', v20: 'Până la 3 referințe @Video' },
          { feature: 'Continuitate lumină și culoare', pro25: 'Potrivire automată pentru lumină și granulație', flash25: 'Continuitate standard', v20: 'Adesea necesită corecție manuală' },
          { feature: 'Resincronizare audio-video', pro25: 'Redublează SFX/muzică fără a strica lip-sync', flash25: 'Sincronizare SFX de bază', v20: 'Post-producție separată' },
        ],
      },
      steps: {
        title: 'Editează sau extinde orice clip video în 3 pași',
        subtitle: 'Corectează un singur detaliu în loc să generezi un videoclip nou de la zero.',
        items: [
          {
            title: 'Încarcă clipul de bază ca @Video1',
            desc: 'Importă o generație Seedance existentă sau filmare reală (segment până la 15s) ca @Video1, plus resursa înlocuitoare ca @Image1 sau @Audio1.',
          },
          {
            title: 'Specifică clar „Păstrează” vs. „Schimbă”',
            desc: 'Fixează întâi stabilitatea („Păstrează exact mișcarea camerei, fața și lumina din @Video1”), apoi numește o singură schimbare („înlocuiește doar cana cu @Image1”).',
          },
          {
            title: 'Extinde la 30s sau exportă 1080p curat',
            desc: 'Când editarea arată perfect, leagă o trecere Extend fluidă de la ultimul cadru pentru a încheia secvența fără tăieturi bruște sau diferențe de culoare.',
          },
        ],
      },
      prompts: {
        title: '4 prompturi gata de copiat pentru Video Edit & Extend',
        subtitle: 'Structuri testate pentru schimb de haine, plasare de produs, extindere de scene și copierea mișcării camerei.',
        items: [
          {
            category: 'Schimb de ținută',
            title: 'Schimbă hainele fără a afecta mișcarea',
            prompt: 'Păstrează mișcarea corpului dansatorului, fața, lumina de studio și traseul camerei din mână din @Video1 100% neschimbate; schimbă doar hanoracul cu geaca bomber metalică argintie din @Image1.',
          },
          {
            category: 'Schimb de produs',
            title: 'Înlocuire comercială în filmări reale',
            prompt: 'Păstrează fiecare gest și reflexie pe masă din @Video1; înlocuiește sticla albă fără etichetă ținută de actor cu sticla de brand din @Image1, păstrând eticheta lizibilă și umbrele realiste.',
          },
          {
            category: 'Extend fluid',
            title: 'Continuă acțiunea după pragul de 15s',
            prompt: 'Continuă @Video1 lin de la ultimul cadru: protagonistul deschide ușa grea de lemn și iese pe un balcon montan înzăpezit în timp ce camera îl urmărește peste umăr, aceeași granulație de film și vânt rece.',
          },
          {
            category: 'Transfer de cameră',
            title: 'Copiază coregrafia profesională pe un subiect nou',
            prompt: 'Replică exact ritmul jos de whip-pan și zoom-in din @Video1, dar înlocuiește subiectul și locația cu mașina sport din @Image1 alergând prin tunelul neon din @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Capcane la editarea și extinderea video & soluții',
        subtitle: 'Evită tăieturile bruște, devierea culorii și deformarea nedorită a fundalului.',
        items: [
          {
            problem: 'Se regenerează întreaga scenă în loc de un singur obiect',
            cause: 'Promptul descrie doar noul obiect fără a bloca camera și încadrarea din @Video1.',
            fix: 'Începe mereu cu „Păstrează mișcarea camerei, lumina și fundalul din @Video1 neschimbate; schimbă DOAR...”',
          },
          {
            problem: 'Lipitură vizibilă sau salt de luminozitate la extindere',
            cause: 'Schimbare bruscă de lumină sau moment al zilei exact în cadrul de îmbinare.',
            fix: 'Menține aceeași lumină și distanță focală la predare și lasă camera să alunece continuu în loc să taie.',
          },
          {
            problem: 'Transferul de mișcare pare rigid pe un alt tip de corp',
            cause: 'Sursa @Video1 are blur de mișcare puternic sau membre acoperite.',
            fix: 'Folosește o referință @Video1 clară, cu siluete neacoperite și 1–2 acțiuni principale.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'blog', slug: 'seedance-2-5-launch-30s-50-assets-preview' },
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
      ],
    },
  },

  'ai-voice-lip-sync': {
    nl: {
      badge: 'Seedance 2.5 Native Audio & Lip-Sync',
      highlights: ['10+ talen lip-sync', 'Tot 10 @Audio-stemvergrendelingen', 'Dialoog + Foley SFX in 1 keer'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Voorbeeld van Seedance 2.5 native AI-audiogeneratie, meertalige lip-sync en @Audio-stemvergrendeling',
      builder: {
        placeholder: 'Schrijf exacte gesproken dialoog tussen aanhalingstekens, toon, taal en @Audio1-stemreferentie...',
        helperText: 'Probeer hieronder een preset voor dialoog, nasynchronisatie of beat-sync en open direct in Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Gesproken dialoog',
            tag: 'Native lip-sync',
            prompt: 'Medium close-up van presentator uit @Image1 in een warme podcaststudio. Spreekt helder Nederlands met het stemgeluid van @Audio1: "Seedance 2.5 genereert gesynchroniseerde dialoog en filmisch beeld in één keer." Subtiele handgebaren, nauwkeurige lip-sync, heldere studiomicrofoonakoestiek.',
          },
          {
            label: 'Stemlock over meerdere shots',
            tag: 'Personageserie',
            prompt: 'Tweeshot-scène met hoofdpersoon @Image1 (stem vergrendeld op @Audio1) en mentor @Image2 (stem vergrendeld op @Audio2) in een regenachtig eetcafé. Duidelijke beurtelings gesproken dialoog, zachte jazzsfeer, regen op het raam.',
          },
          {
            label: 'Beat-gesynchroniseerde muziekvideo',
            tag: '@Audio-ritme',
            prompt: 'Snel gemonteerd neon streetwear-optreden met @Image1 strak getimed op de drumdrops en zangcadans van @Audio1, dynamische gimbal push-ins op elke snare-slag, 1080p levendig contrast.',
          },
          {
            label: 'ASMR & Foley SFX',
            tag: 'Ruimtelijke audio',
            prompt: 'Macro culinaire opname van sissende knoflookboter over een geschroeide biefstuk in een gietijzeren pan, kraakhelder binauraal sissen, snijgeluiden, opstijgende stoom onder dramatisch bovenlicht, geen achtergrondmuziek.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Native Audio & Lip-Sync specificaties',
        subtitle: 'Gezamenlijke audio- en videosynthese voorkomt robotachtige nasynchronisatie in losse clips en series.',
        headers: ['Audiofunctie', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Audioreferenties', pro25: 'Tot 10 @Audio-clips (stem, BGM, SFX)', flash25: 'Tot 3 @Audio-clips', v20: 'Tot 3 audiobestanden' },
          { feature: 'Lip-sync talen', pro25: '10+ talen & accenten (EN/ZH/JA/KO/ES/FR...)', flash25: 'Belangrijkste wereldtalen', v20: 'Standaard EN/ZH-sync' },
          { feature: 'Stemconsistentie over shots', pro25: 'Vergrendelt stemtimbre via @Audio1 over cuts heen', flash25: 'Consistent binnen één clip', v20: 'Gevoelig voor stemverloop bij cuts' },
          { feature: 'Stereo & Foley-effecten', pro25: 'Dialoog + ruimtelijke SFX + BGM in één pass', flash25: 'Gezamenlijke audio-videopass', v20: 'Basis gezamenlijke audio' },
          { feature: 'Max. doorlopende dialoog', pro25: 'Tot 30s ononderbroken spraak', flash25: 'Tot 15s', v20: 'Tot 15s' },
        ],
      },
      steps: {
        title: 'Maak perfect lip-gesynchroniseerde AI-video’s in 3 stappen',
        subtitle: 'Combineer schone stemankers met beknopte zinnen tussen aanhalingstekens voor studiokwaliteit.',
        items: [
          {
            title: 'Upload een schone stemreferentie (@Audio1)',
            desc: 'Lever een ruisvrije stemclip van 5–10 seconden aan zonder luide achtergrondmuziek, zodat Seedance 2.5 toonhoogte, cadans en timbre exact kan vergrendelen.',
          },
          {
            title: 'Zet exacte tekst tussen aanhalingstekens',
            desc: 'Richt je op circa 2,5 woorden per seconde. Plaats gesproken tekst tussen aanhalingstekens en benoem de toon ("kalm, warm, zelfverzekerd").',
          },
          {
            title: 'Kader de mond duidelijk en render in 1080p',
            desc: 'Gebruik een medium close-up op ooghoogte met vrij zicht op de lippen en scheid omgevings-SFX van de dialoog voor kristalheldere spraak.',
          },
        ],
      },
      prompts: {
        title: '4 direct bruikbare prompts voor stem & lip-sync',
        subtitle: 'Gemaakt voor sprekende avatars, AI-kortdrama’s, meertalige advertenties en ritmische muziekvideo’s.',
        items: [
          {
            category: 'Merkwoordvoerder',
            title: 'Heldere productuitleg met lip-sync',
            prompt: 'Medium close-up op ooghoogte van woordvoerder @Image1 in een lichte moderne studio. Met stemtimbre @Audio1, warm sprekend: "Ontdek de snelste manier om productfoto’s om te zetten in studioreclames." Lichte knik, natuurlijk oogcontact, heldere reversmicrofoon.',
          },
          {
            category: 'AI-kortdrama',
            title: 'Emotioneel gesprek tussen twee personages',
            prompt: 'Over-de-schouder tegenhoekdialoog in een schemerige metrowagon. Vrouw @Image1 (stem @Audio1) fluistert dringend: "We hebben nog maar één halte." Man @Image2 antwoordt rustig: "Kijk dan niet achterom." Subtiel gerommel van de metro.',
          },
          {
            category: 'Meertalige lokalisatie',
            title: 'Natuurlijke uitspraak met exacte kaakbeweging',
            prompt: 'Warme café-interviewopname van chef-kok @Image1 die natuurlijk en energiek in het Japans spreekt, nauwkeurige kaak- en liparticulatie, zacht rinkelen van kopjes en verre espressostoom op de achtergrond.',
          },
          {
            category: 'Beat-sync MV',
            title: 'Audiogestuurde cuts & choreografie',
            prompt: 'Optreden van zanger @Image1 onder volumetrische spotlights strak gesynchroniseerd met zang en baslijn van @Audio1, snelle dolly punch-in bij het refrein, heldere concertzaalgalm.',
          },
        ],
      },
      pitfalls: {
        title: 'Valkuilen bij AI-stem & lip-sync en bewezen oplossingen',
        subtitle: 'Los asynchrone mondbewegingen, veranderende stemmen en overstemmende muziek op.',
        items: [
          {
            problem: 'Spreker raast door de tekst of wordt halverwege afgebroken',
            cause: 'Te veel woorden gepropt in een clip van 8 of 10 seconden.',
            fix: 'Houd dialoog rond 20–25 woorden per 10 seconden of verleng de clipduur naar 15–20 seconden voor een natuurlijke ademruimte.',
          },
          {
            problem: 'Stemtimbre van het personage verandert in shot 2',
            cause: 'Alleen vertrouwen op tekstbeschrijvingen ("diepe mannenstem") zonder @Audio-anker.',
            fix: 'Koppel exact hetzelfde schone stemfragment van 5–8s als @Audio1 in elk shot van dat personage.',
          },
          {
            problem: 'Muziek overstemt de dialoog of veroorzaakt valse mondbewegingen',
            cause: 'Een stemfragment uploaden dat gemengd is met luide achtergrondmuziek.',
            fix: 'Upload uitsluitend droge spraak als @Audio1 en houd achtergrondgeluid expliciet "zacht en subtiel".',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance2-multi-shot-voice-consistency' },
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    pl: {
      badge: 'Seedance 2.5 Natywne audio & Lip-Sync',
      highlights: ['Lip-sync w ponad 10 językach', 'Do 10 blokad głosu @Audio', 'Dialog + Foley SFX w 1 przebiegu'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Podgląd natywnego generowania audio AI w Seedance 2.5, wielojęzycznego lip-sync i blokady głosu @Audio',
      builder: {
        placeholder: 'Wpisz dokładny dialog w cudzysłowie, ton, język i referencję głosu @Audio1...',
        helperText: 'Wypróbuj gotowy szablon dialogu, dubbingu lub beat-sync poniżej i otwórz bezpośrednio w Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Mówiony dialog',
            tag: 'Natywny lip-sync',
            prompt: 'Średnie zbliżenie prezentera z @Image1 w ciepłym studiu podcastowym. Mówi wyraźnie po polsku barwą głosu z @Audio1: „Seedance 2.5 tworzy zsynchronizowany dialog i filmowy obraz w jednym kroku.” Subtelne gesty dłoni, precyzyjny lip-sync, czysta akustyka mikrofonu.',
          },
          {
            label: 'Blokada głosu w wielu ujęciach',
            tag: 'Seria fabularna',
            prompt: 'Ujęcie dwóch osób: bohater @Image1 (głos zablokowany na @Audio1) i mentor @Image2 (głos zablokowany na @Audio2) rozmawiają w deszczowym barze. Wyraźna wymiana zdań, cichy jazz, deszcz stukający o szybę.',
          },
          {
            label: 'Teledysk pod bit',
            tag: 'Rytm @Audio',
            prompt: 'Dynamiczny montaż neonowego występu streetwearowego z @Image1 zsynchronizowany dokładnie z uderzeniami perkusji i wokalem z @Audio1, energiczne najazdy gimbala na każdym werblu, żywy kontrast 1080p.',
          },
          {
            label: 'ASMR & Foley SFX',
            tag: 'Dźwięk przestrzenny',
            prompt: 'Makro ujęcie kulinarne skwierczącego masła czosnkowego lanego na stek na żeliwnej patelni, ultraczyste binauralne skwierczenie, dźwięk noża, unosząca się para w dramatycznym świetle z góry, bez muzyki w tle.',
          },
        ],
      },
      specs: {
        title: 'Specyfikacja Seedance 2.5 Natywne audio & Lip-Sync',
        subtitle: 'Wspólna synteza obrazu i dźwięku eliminuje sztuczny dubbing w pojedynczych klipach i serialach AI.',
        headers: ['Możliwość audio', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Wejścia audio', pro25: 'Do 10 klipów @Audio (głos, BGM, SFX)', flash25: 'Do 3 klipów @Audio', v20: 'Do 3 plików audio' },
          { feature: 'Języki lip-sync', pro25: '10+ języków i akcentów (EN/ZH/JA/KO/ES/FR...)', flash25: 'Główne języki świata', v20: 'Standardowy sync EN/ZH' },
          { feature: 'Spójność głosu między ujęciami', pro25: 'Blokuje barwę głosu przez @Audio1 przy cięciach', flash25: 'Spójność w jednym klipie', v20: 'Podatne na zmianę barwy przy cięciach' },
          { feature: 'Stereo i efekty Foley', pro25: 'Dialog + przestrzenne SFX + BGM w 1 przebiegu', flash25: 'Wspólny przebieg audio-wideo', v20: 'Podstawowe wspólne audio' },
          { feature: 'Maks. ciągły dialog', pro25: 'Do 30s nieprzerwanej wypowiedzi', flash25: 'Do 15s', v20: 'Do 15s' },
        ],
      },
      steps: {
        title: 'Twórz filmy AI z idealnym lip-sync w 3 krokach',
        subtitle: 'Połącz czystą próbkę głosu z zwięzłymi kwestiami w cudzysłowie, aby uzyskać studyjną synchronizację ust.',
        items: [
          {
            title: 'Prześlij czystą próbkę głosu (@Audio1)',
            desc: 'Dodaj 5–10-sekundowe nagranie bez szumu i głośnej muzyki w tle, aby Seedance 2.5 precyzyjnie zablokował wysokość, tempo i barwę głosu.',
          },
          {
            title: 'Zapisz kwestie w cudzysłowie i kontroluj tempo',
            desc: 'Celuj w ok. 2,5 słowa na sekundę. Umieść wypowiedź w cudzysłowie i opisz emocje („spokojnie, ciepło, pewnie”).',
          },
          {
            title: 'Kadruj wyraźnie usta i renderuj w 1080p',
            desc: 'Użyj średniego zbliżenia na wysokości oczu bez zasłaniania ust i oddziel dźwięki otoczenia od dialogu, by głos pozostał krystalicznie czysty.',
          },
        ],
      },
      prompts: {
        title: '4 gotowe prompty dla głosu i lip-sync',
        subtitle: 'Stworzone dla mówiących awatarów, krótkich dram AI, wielojęzycznych reklam i dynamicznych teledysków.',
        items: [
          {
            category: 'Rzecznik marki',
            title: 'Wyraźna prezentacja produktu z lip-sync',
            prompt: 'Średnie zbliżenie na wysokości oczu prezentera @Image1 w jasnym nowoczesnym studiu. Barwą głosu @Audio1, ciepło i wyraźnie: „Poznaj najszybszy sposób na zamianę zdjęć produktów w studyjne reklamy.” Delikatne skinienie, naturalny kontakt wzrokowy, czysty dźwięk mikrofonu krawatowego.',
          },
          {
            category: 'Krótka drama AI',
            title: 'Emocjonalna wymiana zdań dwóch postaci',
            prompt: 'Dialog z ujęciem zza ramienia w słabo oświetlonym wagonie metra. Kobieta @Image1 (głos @Audio1) szepcze pilnie: „Została nam tylko jedna stacja.” Mężczyzna @Image2 odpowiada cicho: „Więc nie oglądaj się za siebie.” Subtelny szum pociągu.',
          },
          {
            category: 'Lokalizacja wielojęzyczna',
            title: 'Naturalny akcent i dokładny ruch szczęki',
            prompt: 'Ciepły wywiad w kawiarni z szefem kuchni @Image1 mówiącym naturalnie po japońsku energicznym tonem, dokładna artykulacja szczęki i ust, delikatny brzęk filiżanek i daleki syk pary w tle.',
          },
          {
            category: 'Beat-sync MV',
            title: 'Cięcia i choreografia sterowane muzyką',
            prompt: 'Występ wokalisty @Image1 w wolumetrycznych światłach scenicznych zsynchronizowany z wokalem i basem @Audio1, gwałtowny najazd dolly przy refrenie, realistyczny pogłos sali koncertowej.',
          },
        ],
      },
      pitfalls: {
        title: 'Najczęstsze problemy z głosem AI i lip-sync oraz rozwiązania',
        subtitle: 'Wyeliminuj rozjazd ruchu ust, zmianę głosu i zagłuszającą muzykę w tle.',
        items: [
          {
            problem: 'Mówca przyspiesza lub ucina zdanie w połowie',
            cause: 'Zbyt wiele słów upchniętych w 8- lub 10-sekundowym klipie.',
            fix: 'Ogranicz dialog do ok. 20–25 słów na 10 sekund albo wydłuż czas trwania klipu do 15–20 sekund.',
          },
          {
            problem: 'Głos postaci zmienia barwę w drugim ujęciu',
            cause: 'Opieranie się wyłącznie na opisie tekstowym („głęboki męski głos”) bez kotwicy @Audio.',
            fix: 'Przypisz dokładnie tę samą czystą próbkę głosu 5–8s jako @Audio1 w każdym ujęciu danej postaci.',
          },
          {
            problem: 'Muzyka zagłusza dialog lub powoduje fałszywy ruch ust',
            cause: 'Przesłanie próbki głosu zmiksowanej z głośnym podkładem muzycznym.',
            fix: 'Przesyłaj wyłącznie suchy wokal jako @Audio1 i określ tło dźwiękowe jako „ciche, delikatne tło pomieszczenia”.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance2-multi-shot-voice-consistency' },
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    tr: {
      badge: 'Seedance 2.5 Doğal Ses & Dudak Senkronu',
      highlights: ['10+ Dilde Dudak Senkronu', '10’a Kadar @Audio Ses Kilidi', 'Diyalog + Foley SFX Tek Seferde'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Seedance 2.5 doğal AI ses üretimi, çok dilli dudak senkronu ve @Audio ses kilidi önizlemesi',
      builder: {
        placeholder: 'Konuşulan diyaloğu tırnak içinde, tonu, dili ve @Audio1 ses referansını yazın...',
        helperText: 'Aşağıdan bir diyalog, dublaj veya ritim senkronu şablonu deneyin ve doğrudan Seedance 2.5 Studio’da açın.',
        modes: [
          {
            label: 'Konuşmalı Diyalog',
            tag: 'Doğal Lip-Sync',
            prompt: 'Sıcak podcast stüdyosunda @Image1 sunucusunun orta yakın plan çekimi. @Audio1 ses tonunu kullanarak net Türkçe konuşuyor: "Seedance 2.5 tek seferde senkron diyalog ve sinematik görüntü üretir." Hafif el hareketleri, hassas dudak senkronu, temiz stüdyo mikrofon akustiği.',
          },
          {
            label: 'Çok Sahneli Ses Kilidi',
            tag: 'Karakter Serisi',
            prompt: 'Yağmurlu lokantada sohbet eden kahraman @Image1 (@Audio1 ses kilidi) ve mentor @Image2 (@Audio2 ses kilidi). Net sıralı diyalog, yumuşak caz ortamı, cama vuran yağmur sesi.',
          },
          {
            label: 'Ritim Senkronlu Müzik Videosu',
            tag: '@Audio Ritmi',
            prompt: '@Image1 ile @Audio1 davul düşüşlerine ve vokal temposuna sıkı sıkıya senkronize hızlı kesmeli neon sokak modası performansı, her trampet vuruşunda dinamik gimbal yaklaşmaları, 1080p canlı kontrast.',
          },
          {
            label: 'ASMR & Foley SFX',
            tag: 'Uzamsal Ses',
            prompt: 'Döküm tavadaki mühürlenmiş bifteğin üzerine dökülen cızırtılı sarımsaklı tereyağı makro yemek çekimi, ultra net binaural cızırtı, bıçak doğrama sesi, dramatik üst ışıkta yükselen buhar, arka plan müziği yok.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Doğal Ses & Dudak Senkronu Özellikleri',
        subtitle: 'Birleşik ses-görüntü sentezi, tek kliplerde ve çok sahneli dizilerde yapay sonradan dublaj ihtiyacını ortadan kaldırır.',
        headers: ['Ses Özelliği', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Ses Referans Girişleri', pro25: '10’a kadar @Audio klibi (ses, BGM, SFX)', flash25: '3’e kadar @Audio klibi', v20: '3’e kadar ses dosyası' },
          { feature: 'Dudak Senkronu Dilleri', pro25: '10+ dil ve bölgesel aksan (EN/ZH/JA/KO/ES/FR...)', flash25: 'Başlıca dünya dilleri', v20: 'Standart EN/ZH senkronu' },
          { feature: 'Çok Sahneli Ses Tutarlılığı', pro25: 'Sahne geçişlerinde @Audio1 ile ses tınısını kilitler', flash25: 'Tek klip tutarlılığı', v20: 'Geçişlerde tını kayması riski' },
          { feature: 'Çift Kanal Stereo & Foley', pro25: 'Diyalog + uzamsal SFX + BGM tek seferde', flash25: 'Birleşik ses-video geçişi', v20: 'Temel birleşik ses' },
          { feature: 'Maks. Kesintisiz Diyalog', pro25: '30sn’ye kadar kesintisiz konuşma', flash25: '15sn’ye kadar', v20: '15sn’ye kadar' },
        ],
      },
      steps: {
        title: '3 Adımda Kusursuz Dudak Senkronlu AI Videoları Oluşturun',
        subtitle: 'Stüdyo kalitesinde ağız senkronu için temiz ses çapalarını kısa ve tırnak içindeki repliklerle birleştirin.',
        items: [
          {
            title: 'Temiz Vokal Referansı Yükleyin (@Audio1)',
            desc: 'Seedance 2.5’in perde, ritim ve ses tınısını doğru kilitlemesi için yüksek arka plan müziği olmayan 5–10 saniyelik gürültüsüz bir ses klibi ekleyin.',
          },
          {
            title: 'Replikleri Tırnak İçine Alın ve Hızı Ayarlayın',
            desc: 'Saniyede yaklaşık 2,5 kelime hedefleyin. Konuşulan metni tırnak içine alın ve duygu tonunu belirtin ("sakin, sıcak, kendinden emin").',
          },
          {
            title: 'Ağzı Net Kadrajlayın ve 1080p Render Alın',
            desc: 'Dudakların kapanmadığı göz hizası orta yakın plan kullanın ve vokalin net kalması için ortam SFX seslerini diyalogdan ayırın.',
          },
        ],
      },
      prompts: {
        title: 'Kopyalamaya Hazır 4 Ses & Dudak Senkronu Promptu',
        subtitle: 'Konuşan avatarlar, AI kısa dizileri, çok dilli reklamlar ve ritmik müzik kurguları için hazırlandı.',
        items: [
          {
            category: 'Marka Yüzü',
            title: 'Dudak Senkronlu Net Ürün Anlatımı',
            prompt: 'Aydınlık modern stüdyoda sözcü @Image1’in göz hizasında orta yakın planı. @Audio1 ses tınısıyla sıcak bir şekilde konuşuyor: "Ürün fotoğraflarını stüdyo reklamlarına dönüştürmenin en hızlı yoluyla tanışın." Hafif baş onayı, doğal göz teması, temiz yaka mikrofonu sesi.',
          },
          {
            category: 'AI Kısa Dizi',
            title: 'İki Karakterli Duygusal Diyalog',
            prompt: 'Loş metro vagonunda omuz üstü ters açılı diyalog. Kadın @Image1 (@Audio1 sesi) aceleyle fısıldıyor: "Sadece bir durağımız kaldı." Erkek @Image2 sakince yanıtlıyor: "O zaman arkana bakma." Hafif tren uğultusu SFX.',
          },
          {
            category: 'Çok Dilli Yerelleştirme',
            title: 'Doğal Aksanlı ve Hassas Çene Hareketli Anlatım',
            prompt: 'Sıcak kafe röportajında şef @Image1’in nazik ve enerjik bir tonla doğal Japonca konuşması, doğru çene ve dudak artikülasyonu, arka planda hafif fincan sesleri ve uzak espresso buharı.',
          },
          {
            category: 'Beat-Sync MV',
            title: 'Müzik Odaklı Kesmeler & Koreografi',
            prompt: 'Hacimsel sahne ışıkları altında şarkıcı @Image1’in @Audio1 vokal ve bas hattına sıkı senkronlu performansı, nakaratta hızlı dolly yaklaşması, net konser salonu yankısı.',
          },
        ],
      },
      pitfalls: {
        title: 'AI Ses & Dudak Senkronu Hataları ve Kanıtlanmış Çözümler',
        subtitle: 'Senkron dışı ağız hareketlerini, değişen sesleri ve baskın arka plan müziğini düzeltin.',
        items: [
          {
            problem: 'Konuşmacı kelimeleri aceleye getiriyor veya cümle ortasında kesiliyor',
            cause: '8 veya 10 saniyelik süreye gereğinden fazla kelime sığdırılması.',
            fix: '10 saniye için yaklaşık 20–25 kelime kullanın veya doğal tempo için süreyi 15–20 saniyeye uzatın.',
          },
          {
            problem: 'İkinci sahnede karakterin ses tınısı değişiyor',
            cause: '@Audio çapası olmadan yalnızca metin tarifine ("derin erkek sesi") güvenilmesi.',
            fix: 'O karakterin her sahnesinde aynı 5–8 saniyelik temiz ses örneğini @Audio1 olarak bağlayın.',
          },
          {
            problem: 'Müzik diyaloğu bastırıyor veya yanlış ağız hareketine yol açıyor',
            cause: 'Yüksek arka plan müziği içeren bir ses örneği yüklemek.',
            fix: '@Audio1 olarak yalnızca kuru insan sesi yükleyin ve ortam sesini açıkça "düşük sesli yumuşak oda tonu" olarak tanımlayın.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance2-multi-shot-voice-consistency' },
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    sv: {
      badge: 'Seedance 2.5 Nativt ljud & Läppsynk',
      highlights: ['Läppsynk på 10+ språk', 'Upp till 10 @Audio-röstlås', 'Dialog + Foley SFX i ett svep'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Förhandsvisning av Seedance 2.5 nativ AI-ljudgenerering, flerspråkig läppsynk och @Audio-röstlås',
      builder: {
        placeholder: 'Skriv exakt talad dialog inom citattecken, tonläge, språk och @Audio1-röstreferens...',
        helperText: 'Testa en mall för dialog, dubbning eller beat-synk nedan och öppna direkt i Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Talad dialog',
            tag: 'Nativ läppsynk',
            prompt: 'Medelnärbild på presentatören från @Image1 i en varm podcaststudio. Talar tydligt på svenska med rösten från @Audio1: "Seedance 2.5 skapar synkad dialog och filmisk bild i ett enda steg." Subtila handgester, exakt läppsynk, ren studiomikrofonakustik.',
          },
          {
            label: 'Röstlås över flera klipp',
            tag: 'Karaktärsserie',
            prompt: 'Tvåskottsscen med hjälten @Image1 (röst låst till @Audio1) och mentorn @Image2 (röst låst till @Audio2) i en regnig diner. Tydlig turtagning i dialogen, lugn jazzstämning, regn mot rutan.',
          },
          {
            label: 'Beat-synkad musikvideo',
            tag: '@Audio-rytm',
            prompt: 'Snabbklippt neon streetwear-framträdande med @Image1 exakt tajmat till trumslag och sångkadens i @Audio1, dynamiska gimbal push-ins på varje virvelslag, 1080p stark kontrast.',
          },
          {
            label: 'ASMR & Foley SFX',
            tag: 'Rumsligt ljud',
            prompt: 'Makro matlagningsbild av fräsande vitlökssmör som hälls över stekt entrecôte i gjutjärnspanna, knivskarpt binauralt fräsande, hackljud, stigande ånga i dramatiskt ovanljus, ingen bakgrundsmusik.',
          },
        ],
      },
      specs: {
        title: 'Specifikationer för Seedance 2.5 Nativt ljud & Läppsynk',
        subtitle: 'Gemensam ljud- och bildsyntes tar bort robotaktig efterdubbning i både enstaka klipp och serier.',
        headers: ['Ljudfunktion', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Ljudreferenser', pro25: 'Upp till 10 @Audio-klipp (röst, BGM, SFX)', flash25: 'Upp till 3 @Audio-klipp', v20: 'Upp till 3 ljudfiler' },
          { feature: 'Språk för läppsynk', pro25: '10+ språk & accenter (EN/ZH/JA/KO/ES/FR...)', flash25: 'Större världsspråk', v20: 'Standard EN/ZH-synk' },
          { feature: 'Röstkonsekvens mellan klipp', pro25: 'Låser röstklang via @Audio1 över klippgränser', flash25: 'Konsekvent i ett klipp', v20: 'Känslig för röstskiftning vid klipp' },
          { feature: 'Stereo & Foley-ljud', pro25: 'Dialog + rumslig SFX + BGM i en rendering', flash25: 'Gemensam ljud-bildrendering', v20: 'Grundläggande gemensamt ljud' },
          { feature: 'Max sammanhängande dialog', pro25: 'Upp till 30s oavbrutet tal', flash25: 'Upp till 15s', v20: 'Upp till 15s' },
        ],
      },
      steps: {
        title: 'Skapa perfekt läppsynkade AI-videor i 3 steg',
        subtitle: 'Kombinera rena röstankare med korta citat för studiomässig munsynk.',
        items: [
          {
            title: 'Ladda upp en ren röstreferens (@Audio1)',
            desc: 'Välj ett brusfritt röstklipp på 5–10 sekunder utan hög bakgrundsmusik så att Seedance 2.5 låser tonhöjd, tempo och röstklang korrekt.',
          },
          {
            title: 'Sätt repliker inom citattecken & håll tempot',
            desc: 'Sikta på cirka 2,5 ord per sekund. Placera talade rader inom citattecken och ange känsla ("lugn, varm, självsäker").',
          },
          {
            title: 'Rama in munnen tydligt & rendera i 1080p',
            desc: 'Använd medelnärbild i ögonhöjd med fri sikt mot läpparna och separera miljö-SFX från dialogen så rösten förblir kristallklar.',
          },
        ],
      },
      prompts: {
        title: '4 färdiga promptar för röst & läppsynk',
        subtitle: 'Anpassade för talande avatarer, AI-kortdrama, flerspråkiga annonser och rytmiska musikklipp.',
        items: [
          {
            category: 'Varumärkesröst',
            title: 'Tydlig produktförklaring med läppsynk',
            prompt: 'Medelnärbild i ögonhöjd på talespersonen @Image1 i en ljus modern studio. Med röstklangen @Audio1, varmt och tydligt: "Upptäck det snabbaste sättet att förvandla produktbilder till studioreklam." Lätt nick, naturlig ögonkontakt, rent myggmikrofonljud.',
          },
          {
            category: 'AI-kortdrama',
            title: 'Känslosam dialog mellan två karaktärer',
            prompt: 'Omvänd dialog över axeln i en dämpat belyst tunnelbanevagn. Kvinna @Image1 (röst @Audio1) viskar brådskande: "Vi har bara en station kvar." Man @Image2 svarar tyst: "Titta då inte bakåt." Svagt tågmuller SFX.',
          },
          {
            category: 'Flerspråkig lokalisering',
            title: 'Naturlig accent med exakt käkrörelse',
            prompt: 'Varm kaféintervju med kocken @Image1 som talar naturligt på japanska med artig energisk ton, exakt käk- och läppartikulation, svagt klirr från porslinskoppar och espressoånga i bakgrunden.',
          },
          {
            category: 'Beat-synk MV',
            title: 'Ljudstyrda klipp & koreografi',
            prompt: 'Framträdande av sångaren @Image1 under volumetriska strålkastare tätt synkat med sång och baslinje från @Audio1, snabb dolly punch-in på refrängen, klar konsertsalsklang.',
          },
        ],
      },
      pitfalls: {
        title: 'Fallgropar med AI-röst & läppsynk och beprövade lösningar',
        subtitle: 'Åtgärda osynkade munnar, ändrade röster och för hög bakgrundsmusik.',
        items: [
          {
            problem: 'Talaren stressar igenom orden eller klipps mitt i meningen',
            cause: 'För många ord intryckta i ett 8- eller 10-sekundersklipp.',
            fix: 'Håll dialogen kring 20–25 ord per 10 sekunder eller förläng klippet till 15–20 sekunder så tempot får andas.',
          },
          {
            problem: 'Karaktärens röst ändrar klang i klipp 2',
            cause: 'Endast textbeskrivningar ("djup mansröst") används utan ett @Audio-ankare.',
            fix: 'Bind exakt samma rena röstprov på 5–8s som @Audio1 i varje tagning med den karaktären.',
          },
          {
            problem: 'Musiken dränker dialogen eller ger falska munrörelser',
            cause: 'Ett röstprov laddas upp blandat med hög bakgrundsmusik.',
            fix: 'Ladda upp torr röst utan musik som @Audio1 och ange bakgrundsljud uttryckligen som "lågt mjukt rumsljud".',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance2-multi-shot-voice-consistency' },
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    uk: {
      badge: 'Seedance 2.5 Нативне аудіо & Ліпсінк',
      highlights: ['Ліпсінк 10+ мовами', 'До 10 фіксацій голосу @Audio', 'Діалог + Foley SFX за 1 прохід'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Огляд нативної генерації AI-аудіо в Seedance 2.5, багатомовного ліпсінку та фіксації голосу @Audio',
      builder: {
        placeholder: 'Напишіть точний діалог у лапках, тон, мову та референс голосу @Audio1...',
        helperText: 'Спробуйте пресет діалогу, дубляжу або біт-синку нижче та відкрийте прямо в Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Живий діалог',
            tag: 'Нативний ліпсінк',
            prompt: 'Середній крупний план ведучого з @Image1 у теплій подкаст-студії. Говорить чітко українською голосом із @Audio1: «Seedance 2.5 створює синхронний діалог і кінематографічну картинку за один раз.» Легкі жести руками, точний ліпсінк, чиста студійна акустика.',
          },
          {
            label: 'Фіксація голосів у серії',
            tag: 'Мульти-кадр',
            prompt: 'Спільний кадр: герой @Image1 (голос зафіксований на @Audio1) і наставник @Image2 (голос зафіксований на @Audio2) розмовляють у дощовому дайнері. Чіткий діалог по черзі, тихий джаз, стукіт дощу по склу.',
          },
          {
            label: 'Музичне відео під біт',
            tag: 'Ритм @Audio',
            prompt: 'Швидко змонтований неоновий стрітвір-виступ із @Image1, точно синхронізований з ударними та вокалом @Audio1, динамічні наїзди гімбала на кожному снейрі, 1080p яскравий контраст.',
          },
          {
            label: 'ASMR & Foley SFX',
            tag: 'Просторовий звук',
            prompt: 'Макро кулінарний кадр шиплячого часникового масла на стейку в чавунній сковороді, кришталево чисте бінауральне шипіння, звук нарізки, пара в драматичному верхньому світлі, без фонової музики.',
          },
        ],
      },
      specs: {
        title: 'Характеристики Seedance 2.5 Нативне аудіо & Ліпсінк',
        subtitle: 'Спільний синтез аудіо та відео усуває штучне озвучення в одиночних кліпах і багатокадрових драмах.',
        headers: ['Аудіоможливість', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Аудіореференси', pro25: 'До 10 кліпів @Audio (голос, BGM, SFX)', flash25: 'До 3 кліпів @Audio', v20: 'До 3 аудіофайлів' },
          { feature: 'Мови ліпсінку', pro25: '10+ мов і акцентів (EN/ZH/JA/KO/ES/FR...)', flash25: 'Основні світові мови', v20: 'Стандартний синхрон EN/ZH' },
          { feature: 'Стабільність голосу між кадрами', pro25: 'Фіксує тембр через @Audio1 на склейках', flash25: 'Стабільність у межах 1 кліпу', v20: 'Можлива зміна тембру на склейках' },
          { feature: 'Стерео та Foley-ефекти', pro25: 'Діалог + просторові SFX + BGM за 1 прохід', flash25: 'Спільний аудіо-відео прохід', v20: 'Базове спільне аудіо' },
          { feature: 'Макс. безперервний діалог', pro25: 'До 30 с безперервної мови', flash25: 'До 15 с', v20: 'До 15 с' },
        ],
      },
      steps: {
        title: 'Створюйте відео з ідеальним ліпсінком за 3 кроки',
        subtitle: 'Поєднайте чистий голосовий референс із короткими репліками в лапках для студійної синхронізації губ.',
        items: [
          {
            title: 'Завантажте чистий референс голосу (@Audio1)',
            desc: 'Додайте 5–10-секундний запис без шуму й гучної фонової музики, щоб Seedance 2.5 точно зафіксував висоту, темп і тембр.',
          },
          {
            title: 'Візьміть репліки в лапки й тримайте темп',
            desc: 'Орієнтуйтеся приблизно на 2,5 слова за секунду. Помістіть слова в лапки та вкажіть інтонацію («спокійно, тепло, впевнено»).',
          },
          {
            title: 'Чітко кадруйте губи та рендерте у 1080p',
            desc: 'Використовуйте середній крупний план на рівні очей без перекриття губ і відділяйте фонові SFX від діалогу для кришталевої чіткості.',
          },
        ],
      },
      prompts: {
        title: '4 готові промпти для голосу та ліпсінку',
        subtitle: 'Для балакучих аватарів, AI-короткометражок, багатомовної реклами та ритмічних музичних кліпів.',
        items: [
          {
            category: 'Представник бренду',
            title: 'Чітка презентація продукту з ліпсінком',
            prompt: 'Середній крупний план на рівні очей спікера @Image1 у світлій сучасній студії. Тембром @Audio1, тепло й виразно: «Зустрічайте найшвидший спосіб перетворити фото товару на студійну рекламу.» Легкий кивок, природний погляд у камеру, чистий петличний мікрофон.',
          },
          {
            category: 'AI-короткодрама',
            title: 'Емоційний діалог двох персонажів',
            prompt: 'Діалог через плече у тьмяно освітленому вагоні метро. Жінка @Image1 (голос @Audio1) схвильовано шепоче: «У нас залишилася лише одна зупинка.» Чоловік @Image2 спокійно відповідає: «Тоді не озирайся.» Легкий гуркіт поїзда SFX.',
          },
          {
            category: 'Багатомовна локалізація',
            title: 'Природний акцент і точна артикуляція',
            prompt: 'Тепле інтерв’ю в кав’ярні з шеф-кухарем @Image1, який природно й енергійно говорить японською, точна артикуляція щелепи та губ, тихий дзвін чашок і пара еспресо на фоні.',
          },
          {
            category: 'Beat-sync MV',
            title: 'Склейки й хореографія під музику',
            prompt: 'Виступ співака @Image1 під об’ємними прожекторами сцени, точно синхронізований із вокалом і басом @Audio1, різкий наїзд камери на приспіві, чиста реверберація концертної зали.',
          },
        ],
      },
      pitfalls: {
        title: 'Помилки AI-голосу та ліпсінку і перевірені рішення',
        subtitle: 'Виправте розсинхрон губ, зміну голосу та заглушуючу фонову музику.',
        items: [
          {
            problem: 'Диктор тараторить або обривається посеред речення',
            cause: 'Забагато слів вміщено у вікно генерації 8 або 10 секунд.',
            fix: 'Тримайте діалог близько 20–25 слів на 10 секунд або подовжте кліп до 15–20 секунд для природної паузи.',
          },
          {
            problem: 'Голос персонажа змінює тембр у другому кадрі',
            cause: 'Покладання лише на текстовий опис («глибокий чоловічий голос») без якоря @Audio.',
            fix: 'Прив’язуйте той самий чистий голосовий фрагмент 5–8 с як @Audio1 у кожному кадрі цього персонажа.',
          },
          {
            problem: 'Музика заглушає діалог або спричиняє хибний рух губ',
            cause: 'Завантаження зразка голосу, змішаного з гучною музикою.',
            fix: 'Завантажуйте сухий вокал без музики як @Audio1 і позначайте фон як «тихий м’який шум кімнати».',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance2-multi-shot-voice-consistency' },
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    ro: {
      badge: 'Seedance 2.5 Audio nativ & Lip-Sync',
      highlights: ['Lip-sync în 10+ limbi', 'Până la 10 blocări de voce @Audio', 'Dialog + Foley SFX într-o singură trecere'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png',
      heroVisualAlt: 'Previzualizare generare audio AI nativă Seedance 2.5, lip-sync multilingv și blocare de voce @Audio',
      builder: {
        placeholder: 'Scrie dialogul exact între ghilimele, tonul, limba și referința vocală @Audio1...',
        helperText: 'Încearcă mai jos un preset pentru dialog, dublaj sau beat-sync și deschide direct în Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Dialog vorbit',
            tag: 'Lip-sync nativ',
            prompt: 'Plan mediu-apropiat cu prezentatorul din @Image1 într-un studio cald de podcast. Vorbește clar în română folosind vocea din @Audio1: „Seedance 2.5 generează dialog sincronizat și imagine cinematică dintr-o singură trecere.” Gesturi subtile, lip-sync precis, acustică clară de microfon de studio.',
          },
          {
            label: 'Blocare voce pe cadre multiple',
            tag: 'Serie de personaje',
            prompt: 'Scenă în doi cu eroul @Image1 (voce blocată pe @Audio1) și mentorul @Image2 (voce blocată pe @Audio2) discutând într-un diner cu ploaie pe geam. Replici clare pe rând, ambianță discretă de jazz, picături de ploaie.',
          },
          {
            label: 'Videoclip muzical pe ritm',
            tag: 'Ritm @Audio',
            prompt: 'Montaj rapid streetwear în lumini neon cu @Image1 sincronizat strict cu tobele și vocea din @Audio1, apropieri dinamice pe gimbal la fiecare snare, contrast intens 1080p.',
          },
          {
            label: 'ASMR & Foley SFX',
            tag: 'Audio spațial',
            prompt: 'Cadru macro culinar cu unt cu usturoi turnat peste o friptură într-o tigaie de fontă, sfârâit binaural ultra-clar, sunet de cuțit, abur ridicându-se în lumină dramatică de sus, fără muzică de fundal.',
          },
        ],
      },
      specs: {
        title: 'Specificații Seedance 2.5 Audio nativ & Lip-Sync',
        subtitle: 'Sinteza comună audio-video elimină dublajul robotic atât în clipuri scurte, cât și în drame cu mai multe cadre.',
        headers: ['Capabilitate audio', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Intrări de referință audio', pro25: 'Până la 10 clipuri @Audio (voce, BGM, SFX)', flash25: 'Până la 3 clipuri @Audio', v20: 'Până la 3 fișiere audio' },
          { feature: 'Limbi lip-sync', pro25: '10+ limbi și accente (EN/ZH/JA/KO/ES/FR...)', flash25: 'Limbile globale principale', v20: 'Sincronizare standard EN/ZH' },
          { feature: 'Consistența vocii între cadre', pro25: 'Blochează timbrul vocal prin @Audio1 la tăieturi', flash25: 'Consistență per clip', v20: 'Risc de deviere a timbrului la tăieturi' },
          { feature: 'Stereo & efecte Foley', pro25: 'Dialog + SFX spațial + BGM într-o trecere', flash25: 'Trecere comună audio-video', v20: 'Audio comun de bază' },
          { feature: 'Dialog continuu maxim', pro25: 'Până la 30s neîntrerupt', flash25: 'Până la 15s', v20: 'Până la 15s' },
        ],
      },
      steps: {
        title: 'Creează clipuri AI cu lip-sync perfect în 3 pași',
        subtitle: 'Combină ancore vocale curate cu replici scurte între ghilimele pentru o sincronizare de studio.',
        items: [
          {
            title: 'Încarcă o referință vocală curată (@Audio1)',
            desc: 'Oferă o înregistrare vocală de 5–10 secunde fără zgomot sau muzică puternică pentru ca Seedance 2.5 să blocheze exact înălțimea, ritmul și timbrul.',
          },
          {
            title: 'Pune replicile între ghilimele și reglează ritmul',
            desc: 'Țintește aproximativ 2,5 cuvinte pe secundă. Pune textul vorbit între ghilimele și precizează emoția („calm, cald, încrezător”).',
          },
          {
            title: 'Încadrează clar gura și randează în 1080p',
            desc: 'Folosește un plan mediu-apropiat la nivelul ochilor cu buzele complet vizibile și separă efectele SFX ambientale de dialog pentru claritate maximă.',
          },
        ],
      },
      prompts: {
        title: '4 prompturi gata de copiat pentru voce & lip-sync',
        subtitle: 'Create pentru avataruri vorbitoare, drame scurte AI, reclame multilingve și montaj muzical ritmic.',
        items: [
          {
            category: 'Purtător de cuvânt',
            title: 'Prezentare clară de produs cu lip-sync',
            prompt: 'Plan mediu-apropiat la nivelul ochilor cu @Image1 într-un studio modern luminos. Cu timbrul vocal @Audio1, vorbind cald: „Descoperă cel mai rapid mod de a transforma fotografiile de produs în reclame de studio.” Ușoară încuviințare din cap, contact vizual natural, sunet curat de lavalieră.',
          },
          {
            category: 'Dramă scurtă AI',
            title: 'Schimb emoțional de replici între două personaje',
            prompt: 'Dialog peste umăr într-un vagon de metrou slab luminat. Femeia @Image1 (voce @Audio1) șoptește grăbită: „Mai avem o singură stație.” Bărbatul @Image2 răspunde calm: „Atunci nu te uita înapoi.” Zgomot discret de tren SFX.',
          },
          {
            category: 'Localizare multilingvă',
            title: 'Accent natural cu articulație precisă',
            prompt: 'Interviu cald într-o cafenea cu bucătarul @Image1 vorbind natural în japoneză pe un ton politicos și energic, articulație precisă a maxilarului și buzelor, sunet discret de cești și abur de espresso în fundal.',
          },
          {
            category: 'Beat-sync MV',
            title: 'Tăieturi și coregrafie ghidate de muzică',
            prompt: 'Interpretarea cântărețului @Image1 sub reflectoare volumetrice sincronizată strâns cu vocea și linia de bas din @Audio1, apropiere rapidă pe refren, reverberație clară de sală de concert.',
          },
        ],
      },
      pitfalls: {
        title: 'Capcane pentru voce AI & lip-sync și soluții dovedite',
        subtitle: 'Rezolvă buzele desincronizate, vocile schimbătoare și muzica prea tare.',
        items: [
          {
            problem: 'Vorbitorul grăbește cuvintele sau se taie la jumătatea frazei',
            cause: 'Prea multe cuvinte înghesuite într-un clip de 8 sau 10 secunde.',
            fix: 'Păstrează dialogul la ~20–25 cuvinte la 10 secunde sau extinde durata la 15–20 secunde pentru un ritm natural.',
          },
          {
            problem: 'Vocea personajului își schimbă timbrul în cadrul 2',
            cause: 'Utilizarea doar a descrierilor text („voce gravă de bărbat”) fără ancoră @Audio.',
            fix: 'Leagă exact același eșantion vocal curat de 5–8s ca @Audio1 în fiecare cadru al personajului.',
          },
          {
            problem: 'Muzica acoperă dialogul sau provoacă mișcări false ale buzelor',
            cause: 'Încărcarea unei mostre vocale amestecate cu muzică de fundal tare.',
            fix: 'Încarcă doar voce curată fără muzică ca @Audio1 și păstrează ambianța explicit „sunet discret de încăpere”.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'guide', slug: 'seedance2-multi-shot-voice-consistency' },
        { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
  },

  'free-online': {
    nl: {
      badge: 'Seedance 2.5 Gratis Online Web Studio',
      highlights: ['Geen download / geen GPU nodig', 'Gratis startcredits online', 'Bespaar 70% via Flash → Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Toegang tot de gratis online webstudio van Seedance 2.5 en gids voor het besparen van credits',
      builder: {
        placeholder: 'Typ je eerste testidee en start Seedance 2.5 gratis in je browser...',
        helperText: 'Test hieronder direct een snelle startprompt in de officiële webstudio — geen EXE-download of lokale GPU vereist.',
        modes: [
          {
            label: 'Snel concept (2.5 Flash)',
            tag: 'Laag creditverbruik',
            prompt: 'Gouden-uur luchtopname per drone die over een mistige vuurtoren aan de kust glijdt, brekende golven, filmische 16:9 kleurgradatie, zacht geluid van zeewind.',
          },
          {
            label: 'Fototest (I2V)',
            tag: 'Animeer 1 foto',
            prompt: 'Animeer @Image1 subtiel met natuurlijke windbeweging, zachte flikkering van zonlicht, langzame 5-seconden push-in van de camera, scherpe 1080p textuur.',
          },
          {
            label: 'Verticaal sociaal (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'Verticale 9:16 macro-opname van koffie die in een glas met ijs wordt geschonken op een zonnige bar, wervelende melkwolken in slow motion, helder ASMR-ijsgerinkel.',
          },
          {
            label: 'Topkwaliteit (Pro)',
            tag: 'Commercieel 1080p',
            prompt: 'Filmische 35mm volgopname van een cybernetische violist die ’s nachts speelt in een doorweekte glazen kas, volumetrische blauw-gouden reflecties, live vioolsolo-audio.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Gratis Online Toegang & Modelniveaus',
        subtitle: 'Kies voor elke productiefase het juiste modelniveau om gratis startcredits tot 3× verder op te rekken.',
        headers: ['Modelniveau', 'Beste toepassing', 'Relatieve kosten & snelheid', 'Max. duur & assets'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Snelle concepten & sociale batch-ideeën', flash25: 'Laagste creditverbruik • Snelste wachtrij', v20: '4–10s • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Prompt-iteratie, camera- & timingtests', flash25: '~40–60% goedkoper dan Pro • Zeer snel', v20: '4–15s • tot 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Eindoplevering 1080p/2K, 30s shots & complexe R2V', flash25: 'Topkwaliteit • Hoogste detailniveau', v20: '4–30s • 50 assets totaal' },
          { feature: 'Seedance 2.0 (Legacy)', pro25: 'Klassieke basisworkflows van 4–15s', flash25: 'Standaardkosten', v20: '4–15s • 12 assets' },
        ],
      },
      steps: {
        title: 'Gratis starten met Seedance 2.5 Online in 3 stappen',
        subtitle: 'Draai volledige cloud-GPU videogeneratie rechtstreeks in Chrome, Safari of mobiele browsers.',
        items: [
          {
            title: 'Open de officiële webstudio (geen download)',
            desc: 'Klik op een Seedance 2.5-knop op deze pagina om de cloudwerkruimte direct te openen. Vermijd onofficiële EXE-installers van derden die beweren cracks te zijn.',
          },
          {
            title: 'Claim startcredits & test eerst in 2.5 Flash',
            desc: 'Draai je eerste 2–3 promptvariaties in het snelle 2.5 Flash (of 2.5 Lite) op 5–8 seconden zodat je kadrering en fysica goedkoop controleert.',
          },
          {
            title: 'Upgrade winnende shots naar 2.5 Pro 1080p',
            desc: 'Zodra je prompt en @Image-ankers precies raken, render je de master in Seedance 2.5 Pro voor volle 1080p-scherpte en gesynchroniseerde audio.',
          },
        ],
      },
      prompts: {
        title: '4 betrouwbare startprompts voor je gratis credits',
        subtitle: 'Heldere, voorspelbare prompts die in één keer sterke resultaten opleveren zonder verspilde rerolls.',
        items: [
          {
            category: 'Eerste test (laag risico)',
            title: 'Sfeervolle dronevlucht met omgevingsgeluid',
            prompt: 'Vloeiende dronevlucht over herfstige tempeldaken in Kyoto bij zonsopgang, laaghangende mist, warm gouden zonlicht, subtiele ochtendtempelbel en wind, 1080p.',
          },
          {
            category: 'Productdemo',
            title: 'Minimalistische studio-onthulling van fles',
            prompt: 'Langzame 30-graden boogcamera rond het matte glazen serumflesje @Image1 op een natte marmeren sokkel, zachte lichtreflecties, scherp leesbaar etiket, kalm minimalistisch geluidslandschap.',
          },
          {
            category: 'Verticale short',
            title: '9:16 food & beverage slow-motion hook',
            prompt: 'Verticale 9:16 close-up van warme honing die over gouden pannenkoeken druppelt in helder ochtendlicht, subtiele stoom, langzame push-in, knapperig keukengeluid.',
          },
          {
            category: 'Storytelling',
            title: 'Entree van personage in één opname',
            prompt: 'Volgend medium shot van reiziger @Image1 die uit een vintage groene trein stapt op een mistig hooglandperron, rollende kofferwieltjes op steen, verre treinfluit.',
          },
        ],
      },
      pitfalls: {
        title: '3 manieren waarop beginners gratis credits verspillen (en hoe je ze voorkomt)',
        subtitle: 'Haal het maximale aantal publiceerbare 1080p-clips uit elke proefcredit.',
        items: [
          {
            problem: 'Direct 30-seconden Pro-clips genereren met een ongeteste prompt',
            cause: 'Lange hoge-resolutierenders kosten een veelvoud meer als de eerste kadrering niet klopt.',
            fix: 'Valideer camera en compositie altijd eerst met een 5–8s 2.5 Flash-test voordat je opschaalt naar 20–30s 2.5 Pro.',
          },
          {
            problem: 'Valse "Seedance 2.5 Free Cracked EXE / APK"-bestanden downloaden',
            cause: 'Kwaadaardige kloonsites profiteren van zoekopdrachten naar gratis downloads.',
            fix: 'Seedance 2.5 draait 100% in de cloud via je browser — installeer nooit onbetrouwbare uitvoerbare bestanden.',
          },
          {
            problem: 'De hele video opnieuw genereren als slechts één object of geluid niet klopt',
            cause: 'Vergeten dat Seedance 2.5 lokale Edit ondersteunt.',
            fix: 'Gebruik Seedance 2.5 Video Edit op je @Video1-concept om alleen het afwijkende detail goedkoop te vervangen.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
        { collection: 'blog', slug: 'seedance2-official-entry-guide' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    pl: {
      badge: 'Seedance 2.5 Darmowe Studio Online',
      highlights: ['Bez pobierania / bez GPU', 'Darmowe kredyty startowe online', 'Oszczędź 70% dzięki Flash → Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Dostęp do darmowego studia online Seedance 2.5 i poradnik oszczędzania kredytów',
      builder: {
        placeholder: 'Wpisz swój pierwszy pomysł testowy i uruchom Seedance 2.5 za darmo w przeglądarce...',
        helperText: 'Przetestuj poniższy prompt startowy bezpośrednio w oficjalnym studiu webowym — bez pobierania EXE i bez lokalnego GPU.',
        modes: [
          {
            label: 'Szybki szkic (2.5 Flash)',
            tag: 'Niski koszt',
            prompt: 'Ujęcie z drona o złotej godzinie szybujące nad zamgloną latarnią morską, rozbijające się fale, filmowa kolorystyka 16:9, delikatny szum morskiego wiatru.',
          },
          {
            label: 'Test zdjęcia (I2V)',
            tag: 'Ożyw 1 foto',
            prompt: 'Subtelnie ożyw @Image1 naturalnym ruchem wiatru, miękkim migotaniem słońca, powolnym 5-sekundowym najazdem kamery, ostrą teksturą 1080p.',
          },
          {
            label: 'Pionowe wideo (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'Pionowe 9:16 makro ujęcie kawy wlewanej do szklanki z lodem na słonecznym blacie kawiarni, wirujące chmury mleka w zwolnionym tempie, wyraźny dźwięk lodu ASMR.',
          },
          {
            label: 'Najwyższa jakość (Pro)',
            tag: 'Komercyjne 1080p',
            prompt: 'Filmowe ujęcie śledzące 35 mm cybernetycznej skrzypaczki grającej nocą w zalanej deszczem szklanej oranżerii, wolumetryczne niebiesko-złote odbicia, dźwięk solowych skrzypiec.',
          },
        ],
      },
      specs: {
        title: 'Dostęp online Seedance 2.5 za darmo & Porównanie modeli',
        subtitle: 'Wybierz odpowiedni poziom modelu dla każdego etapu produkcji, aby wykorzystać darmowe kredyty nawet 3× skuteczniej.',
        headers: ['Poziom modelu', 'Najlepsze zastosowanie', 'Względny koszt i szybkość', 'Maks. czas i zasoby'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Szybkie szkice pomysłów i serie do social media', flash25: 'Najniższe zużycie • Najszybsza kolejka', v20: '4–10s • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Iteracja promptów, testy kamery i tempa', flash25: '~40–60% taniej niż Pro • Bardzo szybko', v20: '4–15s • do 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Finał 1080p/2K, ujęcia 30s i złożone R2V', flash25: 'Najwyższa jakość • Maks. szczegółowość', v20: '4–30s • 50 zasobów łącznie' },
          { feature: 'Seedance 2.0 (Legacy)', pro25: 'Klasyczne procesy 4–15s', flash25: 'Standardowy koszt', v20: '4–15s • 12 zasobów' },
        ],
      },
      steps: {
        title: 'Jak zacząć korzystać z Seedance 2.5 za darmo w 3 krokach',
        subtitle: 'Uruchamiaj pełną generację wideo na chmurowym GPU bezpośrednio w Chrome, Safari lub na telefonie.',
        items: [
          {
            title: 'Otwórz oficjalne studio webowe (bez pobierania)',
            desc: 'Kliknij dowolny przycisk Seedance 2.5 na tej stronie, aby przejść bezpośrednio do chmurowego studia. Unikaj nieoficjalnych instalatorów EXE udających darmowe cracki.',
          },
          {
            title: 'Odbierz kredyty startowe i testuj w 2.5 Flash',
            desc: 'Wykonaj pierwsze 2–3 testy w szybkim 2.5 Flash (lub 2.5 Lite) na 5–8 sekund, aby sprawdzić kadr i fizykę przy minimalnym zużyciu kredytów.',
          },
          {
            title: 'Przenieś najlepsze ujęcia do 2.5 Pro 1080p',
            desc: 'Gdy prompt i kotwice @Image trafią w punkt, wyrenderuj finalny materiał w Seedance 2.5 Pro dla pełnej ostrości 1080p i zsynchronizowanego audio.',
          },
        ],
      },
      prompts: {
        title: '4 sprawdzone prompty startowe na darmowe kredyty',
        subtitle: 'Czyste, niezawodne prompty zaprojektowane tak, by dawać świetny efekt bez marnowania powtórek.',
        items: [
          {
            category: 'Pierwszy test (niskie ryzyko)',
            title: 'Malowniczy lot drona z dźwiękiem otoczenia',
            prompt: 'Płynny lot drona nad jesiennymi dachami świątyń w Kioto o wschodzie słońca, niska mgła, ciepłe złote światło, subtelny dźwięk porannego dzwonu i wiatru, 1080p.',
          },
          {
            category: 'Demo produktu',
            title: 'Minimalistyczna prezentacja butelki w studiu',
            prompt: 'Powolny ruch kamery po łuku 30 stopni wokół matowej szklanej butelki serum @Image1 na mokrym marmurowym cokole, delikatne odbicia światła, ostra czytelna etykieta, spokojny dźwięk.',
          },
          {
            category: 'Pionowy short',
            title: '9:16 kulinarny hook w zwolnionym tempie',
            prompt: 'Pionowe 9:16 zbliżenie ciepłego miodu spływającego po złotych naleśnikach w jasnym porannym słońcu, subtelna para, powolny najazd, wyraźne dźwięki kuchenne.',
          },
          {
            category: 'Storytelling',
            title: 'Wejście postaci w jednym ujęciu',
            prompt: 'Średnie ujęcie śledzące podróżnika @Image1 wysiadającego z zielonego pociągu retro na zamglony górski peron, toczące się kółka walizki po kamieniu, daleki gwizd lokomotywy.',
          },
        ],
      },
      pitfalls: {
        title: '3 sposoby, w jakie nowi użytkownicy marnują darmowe kredyty',
        subtitle: 'Zamień każdy próbny kredyt w klipy 1080p gotowe do publikacji.',
        items: [
          {
            problem: 'Generowanie 30-sekundowego klipu Pro z niesprawdzonego promptu',
            cause: 'Długie rendery w wysokiej rozdzielczości kosztują wielokrotnie więcej, jeśli kadr jest nieudany.',
            fix: 'Zawsze weryfikuj kamerę i kompozycję testem 5–8s w 2.5 Flash przed przejściem do 20–30s w 2.5 Pro.',
          },
          {
            problem: 'Pobieranie fałszywych plików „Seedance 2.5 Free Cracked EXE / APK”',
            cause: 'Szkodliwe strony wykorzystują wyszukiwania darmowych wersji do pobrania.',
            fix: 'Seedance 2.5 działa w 100% w chmurze przez przeglądarkę — nigdy nie instaluj podejrzanych plików wykonywalnych.',
          },
          {
            problem: 'Generowanie całego wideo od nowa, gdy zawiódł jeden rekwizyt lub dźwięk',
            cause: 'Pominięcie funkcji lokalnej edycji w Seedance 2.5.',
            fix: 'Użyj Seedance 2.5 Video Edit na szkicu @Video1, aby tanio podmienić wyłącznie błędny szczegół.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
        { collection: 'blog', slug: 'seedance2-official-entry-guide' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    tr: {
      badge: 'Seedance 2.5 Ücretsiz Online Web Studio',
      highlights: ['İndirme Yok / GPU Gerekmez', 'Online Başlangıç Kredileri', 'Flash → Pro ile %70 Tasarruf'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Seedance 2.5 ücretsiz online web stüdyo erişimi ve kredi tasarruf rehberi',
      builder: {
        placeholder: 'İlk test fikrinizi yazın ve Seedance 2.5’i tarayıcınızda ücretsiz başlatın...',
        helperText: 'Aşağıdaki hızlı başlangıç promptlarından birini resmi web stüdyoda deneyin — EXE indirme veya yerel GPU gerekmez.',
        modes: [
          {
            label: 'Hızlı Taslak (2.5 Flash)',
            tag: 'Düşük Kredi Testi',
            prompt: 'Altın saatte sisli bir sahil deniz feneri üzerinde süzülen hava drone çekimi, kırılan dalgalar, sinematik 16:9 renk tonu, hafif okyanus rüzgarı sesi.',
          },
          {
            label: 'Fotoğraf Testi (I2V)',
            tag: '1 Fotoğrafı Canlandır',
            prompt: '@Image1 görselini doğal hafif rüzgar hareketi, yumuşak güneş ışığı parlaması ve yavaş 5 saniyelik kamera yaklaşmasıyla canlandır, keskin 1080p doku.',
          },
          {
            label: 'Dikey Sosyal (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'Güneşli kafe tezgahında buzlu bardağa dökülen kahvenin dikey 9:16 makro çekimi, ağır çekimde dönen süt bulutları, net buz şıngırtısı ASMR sesi.',
          },
          {
            label: 'Amiral Kalite (Pro)',
            tag: 'Ticari 1080p',
            prompt: 'Gece yağmurla ıslanmış cam serada çalan sibernetik bir kemancının sinematik 35mm takip çekimi, hacimsel mavi-altın yansımalar, canlı keman solo sesi.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Ücretsiz Online Erişim & Model Seviyeleri',
        subtitle: 'Ücretsiz başlangıç kredilerini 3 kata kadar daha verimli kullanmak için her aşamada doğru model katmanını seçin.',
        headers: ['Model Katmanı', 'En İyi Kullanım', 'Göreli Maliyet & Hız', 'Maks. Süre & Varlık'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Hızlı konsept taslakları & toplu sosyal fikirler', flash25: 'En düşük kredi tüketimi • En hızlı sıra', v20: '4–10sn • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Prompt denemeleri, kamera & zamanlama testleri', flash25: 'Pro’dan ~%40–60 daha ucuz • Çok hızlı', v20: '4–15sn • 10’a kadar @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Final 1080p/2K çıktı, 30sn sahneler & R2V', flash25: 'Amiral kalite • En yüksek sadakat', v20: '4–30sn • toplam 50 varlık' },
          { feature: 'Seedance 2.0 (Legacy)', pro25: 'Klasik 4–15sn temel iş akışları', flash25: 'Standart maliyet', v20: '4–15sn • 12 varlık' },
        ],
      },
      steps: {
        title: 'Seedance 2.5 Online’ı 3 Adımda Ücretsiz Kullanmaya Başlayın',
        subtitle: 'Chrome, Safari veya mobil tarayıcılarda doğrudan bulut GPU video üretimini çalıştırın.',
        items: [
          {
            title: 'Resmi Web Stüdyoyu Açın (İndirme Yok)',
            desc: 'Bulut çalışma alanını doğrudan açmak için bu sayfadaki herhangi bir Seedance 2.5 düğmesine tıklayın. Masaüstü crack iddiasındaki resmi olmayan EXE kurulumlarından kaçının.',
          },
          {
            title: 'Başlangıç Kredilerini Alın ve Önce 2.5 Flash’ta Deneyin',
            desc: 'İlk 2–3 prompt denemenizi 5–8 saniyelik hızlı 2.5 Flash (veya 2.5 Lite) ile yaparak kadrajı ve fiziği minimum krediyle doğrulayın.',
          },
          {
            title: 'Beğendiğiniz Sahneleri 2.5 Pro 1080p’ye Yükseltin',
            desc: 'Promptunuz ve @Image çapalarınız tam oturduğunda, final çıktıyı tam 1080p netlik ve senkronize ses için Seedance 2.5 Pro’da render alın.',
          },
        ],
      },
      prompts: {
        title: 'Ücretsiz Kredileriniz İçin 4 Yüksek Başarılı Başlangıç Promptu',
        subtitle: 'Gereksiz tekrarlar olmadan ilk denemede güçlü sonuç veren sade ve güvenilir promptlar.',
        items: [
          {
            category: 'İlk Test (Düşük Risk)',
            title: 'Ortam Sesli Manzara Drone Çekimi',
            prompt: 'Gün doğumunda Kyoto’nun sonbahar tapınak çatıları üzerinde yumuşak drone uçuşu, süzülen alçak sis, sıcak altın güneş ışığı, hafif sabah tapınak çanı ve rüzgar sesi, 1080p.',
          },
          {
            category: 'Ürün Demosu',
            title: 'Minimalist Stüdyo Şişe Tanıtımı',
            prompt: 'Islak mermer kaide üzerindeki buzlu cam serum şişesi @Image1 etrafında yavaş 30 derecelik yay kamera hareketi, yumuşak ışık yansımaları, net okunaklı etiket, sakin minimalist ses ortamı.',
          },
          {
            category: 'Dikey Kısa Video',
            title: '9:16 Yiyecek & İçecek Ağır Çekim Giriş',
            prompt: 'Parlak sabah güneşinde altın pankek yığınının üzerine dökülen sıcak balın dikey 9:16 yakın planı, yükselen hafif buhar, yavaş yaklaşma, net mutfak foley sesleri.',
          },
          {
            category: 'Hikaye Anlatımı',
            title: 'Tek Çekimde Karakter Girişi',
            prompt: 'Sisli dağ peronunda nostaljik yeşil trenden inen yolcu @Image1’i takip eden orta çekim, taş üzerinde yuvarlanan bavul tekerlekleri, uzaktan gelen tren düdüğü.',
          },
        ],
      },
      pitfalls: {
        title: 'Yeni Kullanıcıların Ücretsiz Kredileri Harcadığı 3 Hata (Ve Çözümü)',
        subtitle: 'Her deneme kredisini yayınlanabilir 1080p kliplere dönüştürün.',
        items: [
          {
            problem: 'İlk doğrulanmamış promptta doğrudan 30 saniyelik Pro klip üretmek',
            cause: 'Temel kadraj veya kamera yönü yanlışsa uzun yüksek çözünürlüklü renderlar çok daha pahalıya mal olur.',
            fix: '20–30sn 2.5 Pro finaline geçmeden önce kamera ve kompozisyonu mutlaka 5–8sn 2.5 Flash testiyle doğrulayın.',
          },
          {
            problem: 'Sahte “Seedance 2.5 Free Cracked EXE / APK” dosyaları indirmek',
            cause: 'Zararlı klon siteler “ücretsiz indirme” aramalarını istismar eder.',
            fix: 'Seedance 2.5 tarayıcınız üzerinden %100 bulutta çalışır — asla güvenilmeyen masaüstü dosyaları kurmayın.',
          },
          {
            problem: 'Yalnızca tek bir nesne veya ses bozukken tüm videoyu yeniden üretmek',
            cause: 'Seedance 2.5’in yerel Edit özelliğini unutmak.',
            fix: '@Video1 taslağınızda yalnızca hatalı detayı çok daha ucuza değiştirmek için Seedance 2.5 Video Edit kullanın.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
        { collection: 'blog', slug: 'seedance2-official-entry-guide' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    sv: {
      badge: 'Seedance 2.5 Gratis Online Web Studio',
      highlights: ['Ingen nedladdning / ingen GPU krävs', 'Gratis startkrediter online', 'Spara 70% med Flash → Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Åtkomst till Seedance 2.5 gratis online webstudio och guide för att spara krediter',
      builder: {
        placeholder: 'Skriv din första testidé och starta Seedance 2.5 gratis i webbläsaren...',
        helperText: 'Testa en snabb startprompt nedan direkt i den officiella webstudion — ingen EXE-nedladdning eller lokal GPU behövs.',
        modes: [
          {
            label: 'Snabbt utkast (2.5 Flash)',
            tag: 'Låg kreditkostnad',
            prompt: 'Drönarbild i gyllene timmen som glider över en dimmig kustfyr, brytande vågor, filmisk 16:9 färggradering, mjukt ljud av havsvind.',
          },
          {
            label: 'Fototest (I2V)',
            tag: 'Animera 1 foto',
            prompt: 'Animera @Image1 försiktigt med naturlig vindrörelse, mjukt skiftande solljus, långsam 5-sekunders push-in, skarp 1080p-textur.',
          },
          {
            label: 'Vertikalt socialt (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'Vertikal 9:16 makrobild av kaffe som hälls i ett glas med is på en solig kafédisk, virvlande mjölkmoln i slow motion, krispigt isklirr ASMR.',
          },
          {
            label: 'Flaggskeppskvalitet (Pro)',
            tag: 'Kommersiell 1080p',
            prompt: 'Filmisk 35mm följtagning av en cybernetisk violinist som spelar på natten i ett regnigt växthus, volumetriska blå-guldiga reflektioner, live fiolsolo.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Gratis Online-åtkomst & Modellnivåer',
        subtitle: 'Välj rätt modellnivå i varje steg för att få dina gratis startkrediter att räcka upp till 3× längre.',
        headers: ['Modellnivå', 'Bästa användning', 'Relativ kostnad & hastighet', 'Max längd & resurser'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Snabba konceptutkast & sociala idéer', flash25: 'Lägst kreditförbrukning • Snabbast kö', v20: '4–10s • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Promptiteration, kamera- & timingtester', flash25: '~40–60% billigare än Pro • Mycket snabb', v20: '4–15s • upp till 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Slutlig 1080p/2K-leverans, 30s klipp & R2V', flash25: 'Flaggskeppskvalitet • Högst skärpa', v20: '4–30s • 50 resurser totalt' },
          { feature: 'Seedance 2.0 (Legacy)', pro25: 'Klassiska 4–15s arbetsflöden', flash25: 'Standardkostnad', v20: '4–15s • 12 resurser' },
        ],
      },
      steps: {
        title: 'Kom igång gratis med Seedance 2.5 Online i 3 steg',
        subtitle: 'Kör full molnbaserad GPU-videogenerering direkt i Chrome, Safari eller mobila webbläsare.',
        items: [
          {
            title: 'Öppna den officiella webstudion (ingen nedladdning)',
            desc: 'Klicka på valfri Seedance 2.5-knapp på den här sidan för att öppna molnarbetsytan direkt. Undvik inofficiella EXE-filer som påstår sig vara crackade versioner.',
          },
          {
            title: 'Hämta startkrediter & testa i 2.5 Flash först',
            desc: 'Kör dina första 2–3 variationer i snabba 2.5 Flash (eller 2.5 Lite) på 5–8 sekunder så att du testar bildutsnitt och fysik billigt.',
          },
          {
            title: 'Uppgradera vinnande tagningar till 2.5 Pro 1080p',
            desc: 'När prompten och @Image-ankarna sitter exakt renderar du slutversionen i Seedance 2.5 Pro för full 1080p-skärpa och synkat ljud.',
          },
        ],
      },
      prompts: {
        title: '4 säkra startpromptar för dina gratiskrediter',
        subtitle: 'Tydliga, pålitliga promptar framtagna för att ge bra resultat direkt utan onödiga omförsök.',
        items: [
          {
            category: 'Första test (låg risk)',
            title: 'Stämningsfull drönarflygning med miljöljud',
            prompt: 'Mjuk drönarflygning över höstliga tempeltak i Kyoto i soluppgång, låg dimma, varmt gyllene ljus, svag morgonklocka och vindbrus, 1080p.',
          },
          {
            category: 'Produktdemo',
            title: 'Minimalistisk studiopresentation av flaska',
            prompt: 'Långsam 30-graders bågrörelse runt den frostade serumflaskan @Image1 på en våt marmorsockel, mjuka ljusreflexer, skarp läsbar etikett, lugn minimalistisk ljudbild.',
          },
          {
            category: 'Vertikal short',
            title: '9:16 mat & dryck slow motion-hook',
            prompt: 'Vertikal 9:16 närbild av varm honung som ringlas över gyllene pannkakor i klart morgonljus, tunn ånga, långsam push-in, tydligt köksljud.',
          },
          {
            category: 'Storytelling',
            title: 'Karaktärsentré i en enda tagning',
            prompt: 'Följande medelbild på resenären @Image1 som kliver av ett grönt veterantåg på en dimmig perrong i höglandet, rullande resväskhjul mot sten, avlägsen tågvisselpipa.',
          },
        ],
      },
      pitfalls: {
        title: '3 misstag som bränner gratiskrediter (och hur du undviker dem)',
        subtitle: 'Få ut fler publicerbara 1080p-klipp av varje testkredit.',
        items: [
          {
            problem: 'Generera 30-sekunders Pro-klipp direkt med en otestad prompt',
            cause: 'Långa högupplösta renderingar kostar mångdubbelt mer om grundkompositionen är fel.',
            fix: 'Validera alltid kamera och komposition med ett 5–8s 2.5 Flash-test innan du skalar upp till 20–30s 2.5 Pro.',
          },
          {
            problem: 'Ladda ner falska "Seedance 2.5 Free Cracked EXE / APK"-filer',
            cause: 'Skadliga klonsidor utnyttjar sökningar efter gratis nedladdningar.',
            fix: 'Seedance 2.5 körs 100% i molnet via webbläsaren — installera aldrig opålitliga programfiler.',
          },
          {
            problem: 'Generera om hela videon när bara en detalj eller ljudet är fel',
            cause: 'Att glömma att Seedance 2.5 har inbyggd lokal Edit.',
            fix: 'Använd Seedance 2.5 Video Edit på ditt @Video1-utkast för att byta ut bara det felaktiga elementet till en bråkdel av kostnaden.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
        { collection: 'blog', slug: 'seedance2-official-entry-guide' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    uk: {
      badge: 'Seedance 2.5 Безкоштовна Онлайн Веб-Студія',
      highlights: ['Без завантажень / GPU не потрібна', 'Стартові кредити онлайн', 'Економія 70% через Flash → Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Доступ до безкоштовної онлайн-студії Seedance 2.5 та інструкція з економії кредитів',
      builder: {
        placeholder: 'Введіть свою першу тестову ідею та запустіть Seedance 2.5 безкоштовно у браузері...',
        helperText: 'Спробуйте будь-який стартовий промпт нижче напряму в офіційній веб-студії — без встановлення EXE чи локальної відеокарти.',
        modes: [
          {
            label: 'Швидка чернетка (2.5 Flash)',
            tag: 'Мінімум кредитів',
            prompt: 'Аерозйомка з дрона у золоту годину над туманним прибережним маяком, хвилі б’ються об берег, кінематографічний колір 16:9, легкий звук морського вітру.',
          },
          {
            label: 'Тест фото (I2V)',
            tag: 'Оживи 1 фото',
            prompt: 'Делікатно оживи @Image1 легким рухом вітру, м’яким мерехтінням сонячного світла, повільним 5-секундним наїздом камери, чіткою текстурою 1080p.',
          },
          {
            label: 'Вертикальне відео (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'Вертикальний 9:16 макро кадр кави, що ллється у склянку з льодом на сонячній стійці кав’ярні, завихрення молока у сповільненій зйомці, чіткий дзвін льоду ASMR.',
          },
          {
            label: 'Флагманська якість (Pro)',
            tag: 'Комерційне 1080p',
            prompt: 'Кінематографічне 35 мм супроводжувальне знімання кібернетичної скрипальки, що грає вночі у залитій дощем скляній оранжереї, синьо-золоті відблиски, живе соло скрипки.',
          },
        ],
      },
      specs: {
        title: 'Безкоштовний онлайн-доступ Seedance 2.5 & Рівні моделей',
        subtitle: 'Обирайте оптимальний рівень моделі на кожному етапі, щоб безкоштовних кредитів вистачило у 3× разів довше.',
        headers: ['Рівень моделі', 'Найкраще застосування', 'Відносна вартість і швидкість', 'Макс. тривалість і асети'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Швидкі концепти та пакетні ідеї для соцмереж', flash25: 'Найменша витрата • Найшвидша черга', v20: '4–10 с • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Ітерація промптів, тести камери й темпу', flash25: '~40–60% дешевше за Pro • Дуже швидко', v20: '4–15 с • до 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Фінал 1080p/2K, сцени 30 с і складний R2V', flash25: 'Флагманська якість • Найвища деталізація', v20: '4–30 с • 50 асетів разом' },
          { feature: 'Seedance 2.0 (Legacy)', pro25: 'Класичні базові сценарії 4–15 с', flash25: 'Стандартна вартість', v20: '4–15 с • 12 асетів' },
        ],
      },
      steps: {
        title: 'Почніть працювати в Seedance 2.5 онлайн безкоштовно за 3 кроки',
        subtitle: 'Генеруйте відео на хмарних GPU напряму у Chrome, Safari або мобільних браузерах.',
        items: [
          {
            title: 'Відкрийте офіційну веб-студію (без завантажень)',
            desc: 'Натисніть будь-яку кнопку Seedance 2.5 на цій сторінці, щоб одразу перейти до хмарного простору. Уникайте неофіційних EXE-файлів із «кряками».',
          },
          {
            title: 'Отримайте стартові кредити й тестуйте у 2.5 Flash',
            desc: 'Запустіть перші 2–3 варіації промпту у швидкому 2.5 Flash (або 2.5 Lite) на 5–8 секунд, щоб перевірити кадр і фізику з мінімальними витратами.',
          },
          {
            title: 'Оновіть вдалі кадри до 2.5 Pro 1080p',
            desc: 'Коли промпт і якорі @Image дали потрібний результат, відрендерте фінальний ролик у Seedance 2.5 Pro для повної чіткості 1080p і синхронного аудіо.',
          },
        ],
      },
      prompts: {
        title: '4 надійні стартові промпти для безкоштовних кредитів',
        subtitle: 'Прості та стабільні промпти, які дають якісний результат із першої спроби без зайвих витрат.',
        items: [
          {
            category: 'Перший тест (низький ризик)',
            title: 'Мальовничий проліт дрона з атмосферним звуком',
            prompt: 'Плавний політ дрона над осінніми дахами храмів у Кіото на світанку, низький туман, тепле золоте світло, тихий ранковий дзвін і вітер, 1080p.',
          },
          {
            category: 'Демо продукту',
            title: 'Мінімалістична студійна презентація флакона',
            prompt: 'Повільний рух камери по дузі 30 градусів навколо матового скляного флакона сироватки @Image1 на мокрому мармуровому подіумі, м’які відблиски, чітка етикетка, спокійний звук.',
          },
          {
            category: 'Вертикальний шорт',
            title: '9:16 кулінарний slow-motion гачок',
            prompt: 'Вертикальний 9:16 крупний план теплого меду, що ллється на золотисті панкейки у ранковому сонці, легка пара, повільний наїзд, чіткі кухонні звуки.',
          },
          {
            category: 'Сторітелінг',
            title: 'Поява персонажа в одному кадрі',
            prompt: 'Середній план за мандрівником @Image1, який виходить зі старого зеленого потяга на туманний гірський перон, колеса валізи котяться по каменю, далекий свисток поїзда.',
          },
        ],
      },
      pitfalls: {
        title: '3 помилки, через які новачки втрачають безкоштовні кредити',
        subtitle: 'Перетворіть кожен тестовий кредит на готове до публікації відео 1080p.',
        items: [
          {
            problem: 'Генерація 30-секундного Pro-кліпу на першому неперевіреному промпті',
            cause: 'Довгі рендери високої роздільної здатності коштують у рази дорожче, якщо композиція невдала.',
            fix: 'Завжди перевіряйте камеру й кадр тестом 5–8 с у 2.5 Flash перед масштабуванням до 20–30 с у 2.5 Pro.',
          },
          {
            problem: 'Завантаження фейкових файлів «Seedance 2.5 Free Cracked EXE / APK»',
            cause: 'Шкідливі сайти-клони використовують запити про безкоштовне завантаження.',
            fix: 'Seedance 2.5 працює на 100% у хмарі через браузер — ніколи не встановлюйте сторонні виконувані файли.',
          },
          {
            problem: 'Повна перегенерація відео, коли невдалим є лише один предмет чи звук',
            cause: 'Забування про вбудований локальний Edit у Seedance 2.5.',
            fix: 'Використовуйте Seedance 2.5 Video Edit на чернетці @Video1, щоб замінити лише потрібну деталь значно дешевше.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
        { collection: 'blog', slug: 'seedance2-official-entry-guide' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
    ro: {
      badge: 'Seedance 2.5 Studio Web Online Gratuit',
      highlights: ['Fără descărcare / fără GPU', 'Credite gratuite de pornire online', 'Economisești 70% prin Flash → Pro'],
      heroVisualImage: 'https://img.seedance22.com/aiweb/seedance2-260812-1.png',
      heroVisualAlt: 'Acces gratuit la studioul web online Seedance 2.5 și ghid pentru economisirea creditelor',
      builder: {
        placeholder: 'Introdu prima ta idee de test și pornește Seedance 2.5 gratuit în browser...',
        helperText: 'Testează oricare prompt rapid de mai jos direct în studioul web oficial — fără descărcare EXE sau GPU local.',
        modes: [
          {
            label: 'Schiță rapidă (2.5 Flash)',
            tag: 'Consum redus',
            prompt: 'Cadru aerian cu drona la ora de aur plutind deasupra unui far cețos pe coastă, valuri spărgându-se, colorizare cinematică 16:9, sunet blând de briza mării.',
          },
          {
            label: 'Test foto (I2V)',
            tag: 'Animează 1 foto',
            prompt: 'Animează ușor @Image1 cu mișcare naturală de vânt, lumină solară fină, push-in lent al camerei de 5 secunde, textură clară 1080p.',
          },
          {
            label: 'Vertical social (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'Cadru macro vertical 9:16 cu cafea turnată într-un pahar cu gheață pe o tejghea însorită de cafenea, nori de lapte în slow motion, sunet clar de gheață ASMR.',
          },
          {
            label: 'Calitate maximă (Pro)',
            tag: 'Comercial 1080p',
            prompt: 'Cadru cinematic urmărit 35 mm cu o violonistă cibernetică cântând noaptea într-o seră de sticlă plină de ploaie, reflexii volumetrice albastru-aurii, audio solo de vioară.',
          },
        ],
      },
      specs: {
        title: 'Acces gratuit online Seedance 2.5 & Niveluri de model',
        subtitle: 'Alege nivelul potrivit de model în fiecare etapă pentru a întinde creditele gratuite de până la 3× mai mult.',
        headers: ['Nivel model', 'Cea mai bună utilizare', 'Cost relativ și viteză', 'Durată max. & resurse'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Schițe rapide de concept & idei sociale în serie', flash25: 'Cel mai mic consum • Cea mai rapidă coadă', v20: '4–10s • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Iterație prompt, teste de cameră & ritm', flash25: '~40–60% mai ieftin ca Pro • Foarte rapid', v20: '4–15s • până la 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Livrare finală 1080p/2K, cadre 30s & R2V complex', flash25: 'Calitate flagship • Fidelitate maximă', v20: '4–30s • 50 resurse total' },
          { feature: 'Seedance 2.0 (Legacy)', pro25: 'Fluxuri clasice de bază 4–15s', flash25: 'Cost standard', v20: '4–15s • 12 resurse' },
        ],
      },
      steps: {
        title: 'Începe să folosești Seedance 2.5 Online gratuit în 3 pași',
        subtitle: 'Rulează generare video completă pe GPU în cloud direct din Chrome, Safari sau browsere mobile.',
        items: [
          {
            title: 'Deschide studioul web oficial (fără descărcare)',
            desc: 'Apasă orice buton Seedance 2.5 de pe această pagină pentru a deschide direct spațiul de lucru din cloud. Evită fișierele EXE neoficiale care promit versiuni piratate.',
          },
          {
            title: 'Revendică creditele de start și testează în 2.5 Flash',
            desc: 'Rulează primele 2–3 variații de prompt în 2.5 Flash (sau 2.5 Lite) la 5–8 secunde pentru a verifica încadrarea și fizica cu cost minim.',
          },
          {
            title: 'Treci cadrele reușite în 2.5 Pro 1080p',
            desc: 'După ce promptul și ancorele @Image nimeresc exact cadrul dorit, randează varianta finală în Seedance 2.5 Pro pentru claritate 1080p și audio sincronizat.',
          },
        ],
      },
      prompts: {
        title: '4 prompturi de pornire cu rată mare de succes',
        subtitle: 'Prompturi curate și de încredere concepute pentru rezultate bune din prima încercare, fără reluări inutile.',
        items: [
          {
            category: 'Primul test (risc scăzut)',
            title: 'Zbor scenic cu drona și sunet ambiental',
            prompt: 'Zbor lin cu drona peste acoperișurile templelor de toamnă din Kyoto la răsărit, ceață joasă, lumină caldă aurie, clopot subtil de templu și briză de dimineață, 1080p.',
          },
          {
            category: 'Demo de produs',
            title: 'Prezentare minimalistă de sticlă în studio',
            prompt: 'Mișcare lentă în arc de 30 de grade în jurul sticlei de ser din sticlă mată @Image1 pe un soclu de marmură umedă, reflexii fine de lumină, etichetă clară, peisaj sonor minimalist calm.',
          },
          {
            category: 'Short vertical',
            title: '9:16 hook culinar în slow motion',
            prompt: 'Prim-plan vertical 9:16 cu miere caldă turnată peste clătite aurii în lumina dimineții, abur subtil, push-in lent, efecte foley clare de bucătărie.',
          },
          {
            category: 'Storytelling',
            title: 'Intrarea personajului într-un singur cadru',
            prompt: 'Cadru mediu de urmărire a călătorului @Image1 coborând dintr-un tren verde vintage pe un peron cețos de munte, roți de valiză pe piatră, fluier îndepărtat de tren.',
          },
        ],
      },
      pitfalls: {
        title: '3 greșeli prin care noii utilizatori irosesc creditele gratuite',
        subtitle: 'Transformă fiecare credit de test într-un clip 1080p gata de publicat.',
        items: [
          {
            problem: 'Generarea de clipuri Pro de 30s la primul prompt netestat',
            cause: 'Randările lungi la rezoluție mare costă mult mai mult dacă încadrarea sau direcția camerei este greșită.',
            fix: 'Validează mereu camera și compoziția cu un test de 5–8s în 2.5 Flash înainte de a trece la 20–30s în 2.5 Pro.',
          },
          {
            problem: 'Descărcarea fișierelor false „Seedance 2.5 Free Cracked EXE / APK”',
            cause: 'Site-urile clonă malițioase profită de căutările pentru descărcări gratuite.',
            fix: 'Seedance 2.5 rulează 100% în cloud prin browser — nu instala niciodată executabile necunoscute.',
          },
          {
            problem: 'Regenerarea întregului clip când doar un obiect sau sunet nu e bun',
            cause: 'Uitarea faptului că Seedance 2.5 suportă Edit local nativ.',
            fix: 'Folosește Seedance 2.5 Video Edit pe schița @Video1 pentru a schimba doar detaliul defect la o fracțiune din cost.',
          },
        ],
      },
      relatedTargets: [
        { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
        { collection: 'blog', slug: 'seedance2-official-entry-guide' },
        { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
      ],
    },
  },
};
