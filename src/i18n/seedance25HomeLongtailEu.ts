import type { Seedance25CoreBody } from './seedance25HomeCoreLocales';

export const SEEDANCE25_HOME_LONGTAIL_EU: Record<
  'nl' | 'pl' | 'tr' | 'sv' | 'uk' | 'ro',
  Seedance25CoreBody
> = {
  nl: {
    presets: [
      {
        label: 'Reclamespot van 30 s',
        prompt:
          'Luxe koffiereclame van 30 s, 1080p 24fps. Studiofles van @Image1 op donker basalt. 0-10 s langzame macro-inzoom terwijl espressocrema wordt uitgeschonken; 10-20 s orbitshot met warm tegenlicht; 20-30 s zachte zoom-out naar het hoofdproductshot met helder schenkgeluid.',
      },
      {
        label: 'Verticale microdrama',
        prompt:
          'Verticale 9:16-dramascène, één opname van 20 s. De vrouwelijke hoofdrol uit @Image1 in een door regen verlichte neonsteeg draait zich om naar de detective uit @Image2; natuurlijke lipsynchronisatie bij de dialoog, subtiele handheld-inzoom, stabiele gezichtsidentiteit en natte trenchcoattextuur.',
      },
      {
        label: 'R2V met @Image1 + @Video1',
        prompt:
          'Gebruik het uiterlijk van het personage uit @Image1 en de camerachoreografie uit @Video1. Behoud kleding, belichtingscontinuïteit en natuurlijke fysica tijdens het volledige volgend shot van 24 s met gesynchroniseerde voetstappen en stadsgeluid.',
      },
      {
        label: 'Lokale Edit en Extend',
        prompt:
          'Edit @Video1: vervang het rode jack door een matte antracietkleurige blazer zonder de houding van de acteur, de menigte op de achtergrond of de camerapan te wijzigen; gebruik daarna Extend voor 10 seconden terwijl de acteur een zonovergoten glazen lobby binnenloopt.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Vlaggenschip · 30 s · 50 refs',
        tagline:
          'Vlaggenschipniveau met maximale beeldkwaliteit voor filmische verhalen, complexe consistentie van meerdere personages en nauwkeurige lokale bewerking.',
        specs: [
          'Continue generatie in één opname van 4 tot 30 s',
          'Tot 50 multimodale referenties (30 afbeeldingen + 10 video’s + 10 audiofragmenten)',
          'Native 1080p / 24fps- en 4K-masteringworkflows',
          'Lokale Edit ter plekke, temporele Extend en R2V met 3D of greenscreen',
        ],
        bestFor: 'Reclamespots, korte drama’s, filmprevisualisatie en eindoplevering voor klanten',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Snel)',
        badge: '2× sneller · Lage latentie',
        tagline:
          'Voor snelheid geoptimaliseerde 2.5-variant met circa 2× snellere oplevering en lagere kosten per seconde, met behoud van 30 s audio-videosynchronisatie.',
        specs: [
          'Continue clips van 4 tot 30 s met native mee-gegenereerde audio',
          'Tot 20 multimodale referenties (10 afbeeldingen + 5 video’s + 5 audiofragmenten)',
          'Snelle voorvertoning en storyboards in 480p / 720p',
          'Ontworpen voor intensieve iteratie en snelle prompttests',
        ],
        bestFor: 'Snel storyboarden, A/B-tests van prompts en grote volumes social drafts',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Voordelig · Hoog volume',
        tagline:
          'Lichte, kostenefficiënte variant afgestemd op korte clips tegen lage kosten, snelle conceptcontroles en geautomatiseerde batchworkflows.',
        specs: [
          'Lage tokenkosten per seconde op 480p / 720p',
          'Gestroomlijnde invoer voor tekst-naar-video en afbeelding-naar-video',
          'Snelle wachtrijverwerking voor dagelijkse contentbatches',
          'Ideale conceptstap voordat hero-shots naar 2.5 Pro gaan',
        ],
        bestFor: 'Dagelijkse social clips, snelle ideevorming en budgetvriendelijke batches',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Klassiek)',
        badge: 'Stabiel · 15 s · 12 refs',
        tagline:
          'Bewezen model van de vorige generatie dat veel wordt gebruikt in Jimeng- en Dreamina-workflows voor korte filmische shots van 4–15 s.',
        specs: [
          'Generatie van 4–15 s met vloeiende camerafysica',
          'Tot 12 referentiebestanden met @Image / @Video-syntaxis',
          '720p / 1080p-uitvoer met native audiosynchronisatie',
          'Voorspelbare prompts voor bestaande Seedance 2.0-sjablonen',
        ],
        bestFor: 'Korte UGC-clips, bestaande 2.0-promptsjablonen en snelle losse scènes',
      },
    ],
    rows: [
      {
        dimension: 'Duur per shot',
        v25Flagship: '4–30 seconden continue opname + clipverlenging',
        v25Fast: '4–30 s (Flash) / korte snelle concepten (Lite)',
        v20Classic: '4–15 seconden per generatie',
      },
      {
        dimension: 'Multimodale referenties',
        v25Flagship: 'Tot 50 assets (0–30 afb. ≤30MB, 0–10 video’s ≤200MB, 0–10 audio ≤15MB)',
        v25Fast: 'Tot 20 assets (Flash: 10 afb. + 5 video + 5 audio) / vereenvoudigd (Lite)',
        v20Classic: 'Tot 12 multimodale referenties',
      },
      {
        dimension: 'Resolutie en uitvoer',
        v25Flagship: 'Native 1080p (24fps), ondersteuning voor 4K-mastering, MP4/MOV',
        v25Fast: '480p / 720p snelle voorvertoningsuitvoer',
        v20Classic: '720p / 1080p standaarduitvoer',
      },
      {
        dimension: 'Edit- en Extend-regeling',
        v25Flagship: 'Lokale Edit ter plekke (object/kleding/audio wisselen) + naadloze Extend',
        v25Fast: 'Snelle regeneratie en verlenging van concepten',
        v20Classic: 'Volledige clipregeneratie; beperkte lokale bewerkingen',
      },
      {
        dimension: 'Native audio en lipsynchronisatie',
        v25Flagship: 'Dialoog-lipsync in 10+ talen, SFX, ambiance en pure audioreferentie',
        v25Fast: 'Mee-gegenereerde gesynchroniseerde audio',
        v20Classic: 'Standaard native audiogeneratie',
      },
      {
        dimension: 'Prompt- en bewegingsregeling',
        v25Flagship: '@Image1 / @Video1 / @Audio1-syntaxis + 3D-whitebox en greenscreen-R2V',
        v25Fast: '@reference-syntaxis + snelle camerabediening',
        v20Classic: 'Eerste/laatste frame + basis-R2V-syntaxis',
      },
    ],
    templates: [
      {
        category: '30 s reclamespot',
        title: 'Productfilm in drie bedrijven (één opname)',
        prompt:
          'Filmische huidverzorgingsreclame van 30 s, 16:9 1080p. Matglazen serumfles van @Image1 op nat marmer. [0-10s] Macro dolly-in terwijl waterdruppels langs de fles glijden. [10-20s] Vloeiende boog van 180 graden die zonverlichte botanische schaduwen onthult. [20-30s] Langzame zoom-out naar strak productshot; heldere waterdruppelgeluiden en zachte minimalistische piano.',
      },
      {
        category: 'Verticale microdrama',
        title: 'Regendialoog tussen twee personages (9:16)',
        prompt:
          'Verticale 9:16-dramaclip van 20 s. Vrouw uit @Image1 in beige trenchcoat en man uit @Image2 onder een neonluifel. Handheld medium shot trekt langzaam naar close-up. Natuurlijke, expressieve lipsynchronisatie, consistente gezichten en kleding, hevige regengeluiden en ver stadsverkeer.',
      },
      {
        category: 'Consistentie met 50 assets',
        title: 'Scène- en kledingvergrendeling met meerdere referenties',
        prompt:
          'Koppel de identiteit van de hoofdpersoon aan @Image1, outfitdetails aan @Image2, het café-interieur aan @Image3 en de camerabeweging aan @Video1. Continue tracking shot van 25 s dat het personage volgt van de straatdeur tot het raamtafeltje met stabiele belichting en natuurlijke stoffysica.',
      },
      {
        category: 'Lokale clip-Edit',
        title: 'Kleding van onderwerp wisselen zonder opnieuw te filmen',
        prompt:
          'Edit @Video1: vervang de witte hoodie van de hoofdpersoon door de getailleerde smaragdgroene jas uit @Image1. Behoud exacte lichaamsbeweging, gezichtsuitdrukkingen, voetgangers op de achtergrond, dollysnelheid en het originele omgevingsgeluid.',
      },
      {
        category: 'Clipverlenging',
        title: 'Naadloos vervolgverhaal van 15 s',
        prompt:
          'Extend @Video1 met 15 seconden vanaf het laatste frame. Behoud exact het gezicht van het personage, warm tegenlicht bij zonsondergang en 35mm-filmkorrel terwijl zij op de dakrand stapt en over de skyline uitkijkt; de windambiance zwelt zachtjes aan.',
      },
      {
        category: 'Audiogestuurde lipsync',
        title: 'Audio-eerst ritme en stemafstemming',
        prompt:
          'Stuur gezichtsanimatie, hoofddraaiingen en montageritme rechtstreeks aan via de voice-over in @Audio1. Presentator uit @Image1 zit in een warme podcaststudio met zacht hoofdlicht, 24fps geringe scherptediepte, natuurlijk knipperen en handgebaren synchroon met elke beat.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 Filmische Beweging Demo 1',
        description:
          'Multimodale AI-videoshowcase gegenereerd met Seedance-camerabeweging en native fysica.',
      },
      {
        name: 'Seedance 2.5 Personage & Belichting Demo 2',
        description:
          'Consistent personageportret en filmische belichtingsovergang gerenderd door Seedance.',
      },
      {
        name: 'Seedance 2.5 Actie & Storytelling Demo 3',
        description:
          'Dynamische continuïteit over meerdere scènes die de regiecontrole van Seedance toont.',
      },
      {
        name: 'Seedance 2.5 Commerciële Visuals Demo 4',
        description:
          'Hoogwaardige product- en sfeershowcase voor commerciële AI-videoproductie.',
      },
    ],
  },
  pl: {
    presets: [
      {
        label: 'Spot reklamowy 30 s',
        prompt:
          'Luksusowa reklama kawy 30 s, 1080p 24fps. Studyjna butelka z @Image1 na ciemnym bazalcie. 0-10 s wolne zbliżenie makro podczas wylewania cremy z espresso; 10-20 s ujęcie orbitalne z ciepłym światłem kontrowym; 20-30 s płynne oddalenie do głównego ujęcia produktu z wyraźnym dźwiękiem nalewania.',
      },
      {
        label: 'Pionowy mikrodramat',
        prompt:
          'Pionowa scena dramatyczna 9:16, jedno ujęcie 20 s. Bohaterka z @Image1 w deszczowej neonowej alejce odwraca się do detektywa z @Image2; naturalna synchronizacja ruchu warg w dialogu, subtelny najazd z ręki, stabilna tożsamość twarzy i faktura mokrego trencza.',
      },
      {
        label: 'R2V z @Image1 + @Video1',
        prompt:
          'Użyj wyglądu postaci z @Image1 oraz choreografii kamery z @Video1. Zachowaj ubiór, spójność oświetlenia i naturalną fizykę przez całe ujęcie śledzące 24 s z zsynchronizowanymi krokami i odgłosami miasta.',
      },
      {
        label: 'Lokalne Edit i Extend',
        prompt:
          'Edit @Video1: zamień czerwoną kurtkę na matową grafitową marynarkę bez zmiany pozy aktora, tłumu w tle ani panoramy kamery; następnie użyj Extend o 10 sekund, gdy aktor wchodzi do nasłonecznionego szklanego lobby.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Flagowy · 30 s · 50 ref.',
        tagline:
          'Flagowy poziom najwyższej wierności do narracji kinowej, złożonej spójności wielu postaci i precyzyjnej edycji lokalnej.',
        specs: [
          'Ciągłe generowanie w jednym ujęciu od 4 do 30 s',
          'Do 50 referencji multimodalnych (30 obrazów + 10 wideo + 10 audio)',
          'Natywne przepływy pracy 1080p / 24fps oraz mastering 4K',
          'Lokalne Edit w miejscu, czasowe Extend oraz R2V z 3D lub greenscreenem',
        ],
        bestFor: 'Reklamy, krótkie dramaty, prewizualizacje filmowe i finalne materiały dla klientów',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Szybki)',
        badge: '2× szybciej · Niskie opóźnienie',
        tagline:
          'Wariant 2.5 zoptymalizowany pod kątem szybkości: około 2× krótszy czas realizacji i niższy koszt na sekundę przy zachowaniu 30 s synchronizacji audio-wideo.',
        specs: [
          'Ciągłe klipy 4–30 s z natywnym współgenerowanym dźwiękiem',
          'Do 20 referencji multimodalnych (10 obrazów + 5 wideo + 5 audio)',
          'Szybki podgląd i storyboardy w 480p / 720p',
          'Stworzony do intensywnej iteracji i szybkiego testowania promptów',
        ],
        bestFor: 'Szybkie storyboardy, testy A/B promptów i masowe szkice do social mediów',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Ekonomiczny · Duży wolumen',
        tagline:
          'Lekki i opłacalny wariant dostrojony do tanich krótkich klipów, szybkiej weryfikacji koncepcji i zautomatyzowanych potoków wsadowych.',
        specs: [
          'Niski koszt tokenów na sekundę w 480p / 720p',
          'Uproszczone wejścia tekst-na-wideo i obraz-na-wideo',
          'Szybka kolejka dla codziennych partii treści',
          'Idealny krok szkicowy przed przeniesieniem głównych ujęć do 2.5 Pro',
        ],
        bestFor: 'Codzienne klipy społecznościowe, szybkie pomysły i ekonomiczne serie wsadowe',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Klasyczny)',
        badge: 'Stabilny · 15 s · 12 ref.',
        tagline:
          'Sprawdzony model poprzedniej generacji szeroko stosowany w Jimeng i Dreamina do zwięzłych ujęć filmowych 4–15 s.',
        specs: [
          'Generowanie 4–15 s z płynną fizyką kamery',
          'Do 12 zasobów referencyjnych ze składnią @Image / @Video',
          'Wyjście 720p / 1080p z natywną synchronizacją dźwięku',
          'Przewidywalne promptowanie dla starszych szablonów Seedance 2.0',
        ],
        bestFor: 'Krótkie klipy UGC, istniejące szablony promptów 2.0 i szybkie pojedyncze sceny',
      },
    ],
    rows: [
      {
        dimension: 'Długość jednego ujęcia',
        v25Flagship: '4–30 sekund ciągłego przejścia + przedłużenie klipu',
        v25Fast: '4–30 s (Flash) / krótkie szybkie szkice (Lite)',
        v20Classic: '4–15 sekund na generację',
      },
      {
        dimension: 'Referencje multimodalne',
        v25Flagship: 'Do 50 zasobów (0–30 obrazów ≤30MB, 0–10 wideo ≤200MB, 0–10 audio ≤15MB)',
        v25Fast: 'Do 20 zasobów (Flash: 10 obr. + 5 wideo + 5 audio) / uproszczone (Lite)',
        v20Classic: 'Do 12 referencji multimodalnych',
      },
      {
        dimension: 'Rozdzielczość i wyjście',
        v25Flagship: 'Natywne 1080p (24fps), obsługa masteringu 4K, MP4/MOV',
        v25Fast: '480p / 720p szybki podgląd wyjściowy',
        v20Classic: '720p / 1080p standardowe wyjście',
      },
      {
        dimension: 'Kontrola Edit i Extend',
        v25Flagship: 'Lokalne Edit w miejscu (zamiana obiektu/stroju/audio) + płynne Extend',
        v25Fast: 'Szybka regeneracja i przedłużanie szkiców',
        v20Classic: 'Pełna regeneracja klipu; ograniczona edycja lokalna',
      },
      {
        dimension: 'Natywne audio i lipsync',
        v25Flagship: 'Synchronizacja warg w 10+ językach, SFX, ambient i referencja audio',
        v25Fast: 'Współgenerowany zsynchronizowany dźwięk',
        v20Classic: 'Standardowe natywne generowanie audio',
      },
      {
        dimension: 'Kontrola promptu i ruchu',
        v25Flagship: 'Składnia @Image1 / @Video1 / @Audio1 + R2V 3D white-box i greenscreen',
        v25Fast: 'Składnia @reference + szybka kontrola kamery',
        v20Classic: 'Pierwsza/ostatnia klatka + podstawowa składnia R2V',
      },
    ],
    templates: [
      {
        category: 'Reklama 30 s',
        title: 'Trzyaktowy film produktowy (jedno ujęcie)',
        prompt:
          'Kinowa reklama kosmetyków 30 s, 16:9 1080p. Matowa szklana butelka serum z @Image1 na mokrym marmurze. [0-10s] Makro najazd dolly, gdy krople wody spływają po butelce. [10-20s] Płynny łuk 180 stopni odsłaniający słoneczne cienie roślin. [20-30s] Powolne oddalenie do czystego packshotu; wyraźny dźwięk kropli i delikatne minimalistyczne pianino.',
      },
      {
        category: 'Pionowy mikrodramat',
        title: 'Dialog dwojga bohaterów w deszczu (9:16)',
        prompt:
          'Pionowy klip dramatyczny 9:16, 20 s. Kobieta z @Image1 w beżowym trenczu i mężczyzna z @Image2 pod neonowym zadaszeniem. Ujęcie średnie z ręki powoli przechodzi w zbliżenie. Naturalna ekspresyjna synchronizacja warg, spójne twarze i stroje, odgłos ulewnego deszczu i odległego ruchu ulicznego.',
      },
      {
        category: 'Spójność 50 zasobów',
        title: 'Blokada sceny i garderoby z wieloma referencjami',
        prompt:
          'Powiąż tożsamość bohatera z @Image1, detale stroju z @Image2, wnętrze kawiarni z @Image3, a ruch kamery z @Video1. Ciągłe ujęcie śledzące 25 s od wejścia z ulicy do stolika przy oknie ze stabilnym oświetleniem i naturalną fizyką tkanin.',
      },
      {
        category: 'Lokalne Edit klipu',
        title: 'Zmiana stroju postaci bez powtórnych zdjęć',
        prompt:
          'Edit @Video1: zamień białą bluzę z kapturem bohatera na dopasowany szmaragdowy płaszcz z @Image1. Zachowaj dokładny ruch ciała, mimikę twarzy, przechodniów w tle, prędkość jazdy kamery oraz oryginalną ścieżkę dźwiękową otoczenia.',
      },
      {
        category: 'Przedłużenie klipu',
        title: 'Płynna 15-sekundowa kontynuacja narracji',
        prompt:
          'Extend @Video1 o 15 sekund od ostatniej klatki. Zachowaj dokładnie twarz bohaterki, ciepłe światło zachodzącego słońca i ziarno filmu 35mm, gdy wchodzi na krawędź dachu i spogląda na panoramę miasta; szum wiatru łagodnie narasta.',
      },
      {
        category: 'Lipsync sterowany audio',
        title: 'Rytm i dopasowanie głosu oparte na audio',
        prompt:
          'Napędzaj animację twarzy, obroty głowy i tempo cięć bezpośrednio lektorem z @Audio1. Prezenter z @Image1 siedzi w ciepłym studiu podcastowym z miękkim światłem głównym, 24fps płytka głębia ostrości, naturalne mruganie i gesty dłoni zsynchronizowane z każdym uderzeniem.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 Demo Ruchu Filmowego 1',
        description:
          'Multimodalny pokaz wideo AI wygenerowany z ruchem kamery i natywną fizyką Seedance.',
      },
      {
        name: 'Seedance 2.5 Demo Postaci i Światła 2',
        description:
          'Spójny portret postaci i filmowe przejście oświetlenia wyrenderowane przez Seedance.',
      },
      {
        name: 'Seedance 2.5 Demo Akcji i Narracji 3',
        description:
          'Dynamiczna ciągłość wieloetapowej sceny pokazująca reżyserską kontrolę Seedance.',
      },
      {
        name: 'Seedance 2.5 Demo Reklamowe 4',
        description:
          'Wysokiej jakości prezentacja produktu i atmosfery do komercyjnej produkcji wideo AI.',
      },
    ],
  },
  tr: {
    presets: [
      {
        label: '30 sn reklam filmi',
        prompt:
          '30 saniyelik lüks kahve reklamı, 1080p 24fps. Koyu bazalt üzerinde @Image1 stüdyo şişesi. 0-10 sn espresso kreması dökülürken yavaş makro yaklaşma; 10-20 sn sıcak kenar ışığıyla yörünge çekimi; 20-30 sn net dökülme sesiyle ana ürün planına yumuşak uzaklaşma.',
      },
      {
        label: 'Dikey mikro drama',
        prompt:
          '9:16 dikey drama sahnesi, 20 sn tek plan. Yağmur altındaki neon sokakta @Image1 kadın başrol @Image2 dedektife döner; diyalogda doğal dudak senkronizasyonu, hafif elde kamera yaklaşması, tutarlı yüz kimliği ve ıslak trençkot dokusu.',
      },
      {
        label: '@Image1 + @Video1 ile R2V',
        prompt:
          '@Image1 karakter görünümünü ve @Video1 kamera koreografisini kullan. Senkronize ayak sesleri ve şehir ambiyansıyla 24 saniyelik takip çekimi boyunca kıyafet, ışık sürekliliği ve doğal fiziği koru.',
      },
      {
        label: 'Yerinde Edit ve Extend',
        prompt:
          'Edit @Video1: oyuncunun pozunu, arka plandaki kalabalığı ve kamera hareketini bozmadan kırmızı ceketi mat kömür grisi blazer ile değiştir; ardından oyuncu güneşli cam lobiye yürürken Extend ile 10 saniye uzat.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Amiral gemisi · 30 sn · 50 ref.',
        tagline:
          'Sinema kalitesinde hikaye anlatımı, karmaşık çoklu karakter tutarlılığı ve hassas yerel düzenleme için en yüksek doğrulukta amiral gemisi seviyesi.',
        specs: [
          '4–30 sn kesintisiz tek plan video üretimi',
          '50 adede kadar çok modlu referans (30 görsel + 10 video + 10 ses)',
          'Yerel 1080p / 24fps ve 4K mastering iş akışları',
          'Yerinde yerel Edit, zamansal Extend ve 3D/yeşil perde R2V',
        ],
        bestFor: 'Reklam filmleri, kısa dramalar, film ön görselleştirme ve nihai müşteri teslimatları',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Hızlı)',
        badge: '2× daha hızlı · Düşük gecikme',
        tagline:
          '30 sn ses-video senkronizasyonunu koruyarak yaklaşık 2× daha hızlı teslimat ve saniye başına daha düşük maliyet sunan hız odaklı 2.5 seviyesi.',
        specs: [
          'Yerel eş zamanlı sesle 4–30 sn kesintisiz klipler',
          '20 adede kadar çok modlu referans (10 görsel + 5 video + 5 ses)',
          '480p / 720p hızlı önizleme ve storyboard çıktısı',
          'Yüksek sıklıklı iterasyon ve hızlı prompt testleri için tasarlandı',
        ],
        bestFor: 'Hızlı storyboard, A/B prompt testleri ve yüksek hacimli sosyal taslaklar',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Ekonomik · Yüksek hacim',
        tagline:
          'Düşük maliyetli kısa klipler, hızlı konsept kontrolleri ve otomatik toplu iş akışları için ayarlanmış hafif ve ekonomik varyant.',
        specs: [
          '480p / 720p’de saniye başına düşük token maliyeti',
          'Sadeleştirilmiş metinden videoya ve görselden videoya girişler',
          'Günlük içerik paketleri için hızlı kuyruk dönüşü',
          'Ana planları 2.5 Pro’ya yükseltmeden önce ideal taslak adımı',
        ],
        bestFor: 'Günlük sosyal klipler, hızlı fikir üretimi ve bütçe dostu toplu üretimler',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Klasik)',
        badge: 'Kararlı · 15 sn · 12 ref.',
        tagline:
          'Özlü 4–15 sn sinematik planlar için Jimeng ve Dreamina iş akışlarında yaygın olarak kullanılan kanıtlanmış önceki nesil model.',
        specs: [
          'Akıcı kamera fiziğiyle 4–15 sn üretim',
          '@Image / @Video sözdizimiyle 12 adede kadar referans dosyası',
          'Yerel ses senkronizasyonuyla 720p / 1080p çıkış',
          'Mevcut Seedance 2.0 şablonları için öngörülebilir promptlama',
        ],
        bestFor: 'Kısa UGC klipler, mevcut 2.0 prompt şablonları ve hızlı tek sahneler',
      },
    ],
    rows: [
      {
        dimension: 'Tek Plan Süresi',
        v25Flagship: '4–30 saniye kesintisiz geçiş + klip uzatma',
        v25Fast: '4–30 sn (Flash) / kısa hızlı taslaklar (Lite)',
        v20Classic: 'Üretim başına 4–15 saniye',
      },
      {
        dimension: 'Çok Modlu Referanslar',
        v25Flagship: '50 adede kadar (0–30 görsel ≤30MB, 0–10 video ≤200MB, 0–10 ses ≤15MB)',
        v25Fast: '20 adede kadar (Flash: 10 görsel + 5 video + 5 ses) / sadeleştirilmiş (Lite)',
        v20Classic: '12 adede kadar çok modlu referans',
      },
      {
        dimension: 'Çözünürlük ve Çıktı',
        v25Flagship: 'Yerel 1080p (24fps), 4K mastering desteği, MP4/MOV',
        v25Fast: '480p / 720p hızlı önizleme çıktısı',
        v20Classic: '720p / 1080p standart çıktı',
      },
      {
        dimension: 'Edit ve Extend Kontrolü',
        v25Flagship: 'Yerinde bölgesel Edit (nesne/kıyafet/ses değişimi) + kesintisiz Extend',
        v25Fast: 'Hızlı taslak yenileme ve uzatma',
        v20Classic: 'Tam klip yenileme; sınırlı yerel düzenleme',
      },
      {
        dimension: 'Yerel Ses ve Dudak Senkronizasyonu',
        v25Flagship: '10+ dilde diyalog dudak senkronu, SFX, ambiyans ve yalnızca ses referansı',
        v25Fast: 'Eş zamanlı üretilen senkronize ses',
        v20Classic: 'Standart yerel ses üretimi',
      },
      {
        dimension: 'Prompt ve Hareket Kontrolü',
        v25Flagship: '@Image1 / @Video1 / @Audio1 sözdizimi + 3D beyaz kutu ve yeşil perde R2V',
        v25Fast: '@reference sözdizimi + hızlı kamera kontrolü',
        v20Classic: 'İlk/son kare + temel R2V sözdizimi',
      },
    ],
    templates: [
      {
        category: '30 sn Reklam',
        title: 'Üç Perdelik Ürün Filmi (Tek Plan)',
        prompt:
          '30 sn sinematik cilt bakımı reklamı, 16:9 1080p. Islak mermer üzerinde @Image1 buzlu cam serum şişesi. [0-10s] Su damlaları şişeden süzülürken makro dolly-in. [10-20s] Güneşli botanik gölgeleri ortaya çıkaran akıcı 180 derecelik yay hareketi. [20-30s] Temiz ürün planına yavaş uzaklaşma; net su damlası SFX ve yumuşak minimalist piyano.',
      },
      {
        category: 'Dikey Mikro Drama',
        title: 'İki Karakterli Yağmur Diyaloğu (9:16)',
        prompt:
          '9:16 dikey 20 sn drama klibi. Neon tente altında bej trençkotlu @Image1 kadın ve @Image2 erkek. Elde orta plan yavaşça yakın plana yaklaşır. Doğal ifadeli dudak senkronizasyonu, tutarlı yüzler ve kıyafetler, yoğun yağmur ambiyansı ve uzaktan gelen şehir trafiği.',
      },
      {
        category: '50 Referans Tutarlılığı',
        title: 'Çoklu Referansla Sahne ve Kıyafet Kilidi',
        prompt:
          'Ana karakter kimliğini @Image1, kıyafet detaylarını @Image2, kafe iç mekanını @Image3 ve kamera kayışını @Video1 ile bağla. Sabit ışık ve doğal kumaş fiziğiyle karakteri sokak girişinden pencere kenarı masaya takip eden 25 sn kesintisiz takip çekimi.',
      },
      {
        category: 'Yerinde Klip Edit',
        title: 'Yeniden Çekmeden Kıyafet Değiştir',
        prompt:
          'Edit @Video1: başrolün beyaz kapüşonlusunu @Image1 içindeki özel dikim zümrüt yeşili palto ile değiştir. Vücut hareketini, yüz ifadelerini, arka plandaki yayaları, kamera dolly hızını ve orijinal ortam sesini aynen koru.',
      },
      {
        category: 'Klip Uzatma',
        title: 'Kesintisiz 15 sn Hikaye Devamı',
        prompt:
          'Extend @Video1 son kareden itibaren 15 saniye. Çatı kenarına adım atıp şehir silüetine bakarken karakterin yüzünü, sıcak gün batımı kenar ışığını ve 35mm film grenini birebir koru; rüzgar ambiyansı yumuşakça yükselsin.',
      },
      {
        category: 'Ses Odaklı Dudak Senkronu',
        title: 'Ses Öncelikli Ritim ve Ses Eşleştirme',
        prompt:
          'Yüz animasyonunu, kafa dönüşlerini ve kesme temposunu doğrudan @Audio1 dış sesiyle sür. @Image1 sunucu yumuşak ana ışıklı sıcak bir podcast stüdyosunda oturuyor, 24fps sığ alan derinliği, her vuruşla senkronize doğal göz kırpma ve el hareketleri.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 Sinematik Hareket Demosu 1',
        description:
          'Seedance kamera hareketi ve yerel fiziğiyle üretilmiş çok modlu AI video vitrini.',
      },
      {
        name: 'Seedance 2.5 Karakter ve Işık Demosu 2',
        description:
          'Seedance tarafından işlenen tutarlı karakter portresi ve sinematik ışık geçişi.',
      },
      {
        name: 'Seedance 2.5 Aksiyon ve Hikaye Demosu 3',
        description:
          'Seedance yönetmen düzeyinde kontrolünü gösteren dinamik çok aşamalı sahne sürekliliği.',
      },
      {
        name: 'Seedance 2.5 Ticari Görsel Demosu 4',
        description:
          'Ticari AI video üretimi için yüksek kaliteli ürün ve atmosfer vitrini.',
      },
    ],
  },
  sv: {
    presets: [
      {
        label: '30 s reklamfilm',
        prompt:
          'Lyxig kaffereklam på 30 s, 1080p 24fps. Studioflaska från @Image1 på mörk basalt. 0-10 s långsam makroinzoomning medan espressocrema hälls upp; 10-20 s omloppsbild med varmt kantljus; 20-30 s mjuk utzoomning till huvudproduktbild med klart upphällningsljud.',
      },
      {
        label: 'Vertikalt mikrodrama',
        prompt:
          'Vertikal 9:16-dramascen, 20 s i en enda tagning. Kvinnlig huvudroll från @Image1 i en regnupplyst neon gränd vänder sig mot detektiven från @Image2; naturlig läppsynk i dialogen, diskret handhållen inzoomning, stabil ansiktsidentitet och våt trenchcoattextur.',
      },
      {
        label: 'R2V med @Image1 + @Video1',
        prompt:
          'Använd karaktärens utseende från @Image1 och kamerakoreografin från @Video1. Behåll kläder, ljuskontinuitet och naturlig fysik genom hela den 24 s långa följeåkningen med synkroniserade fotsteg och stadsljud.',
      },
      {
        label: 'Lokal Edit och Extend',
        prompt:
          'Edit @Video1: byt ut den röda jackan mot en matt antracitgrå kavaj utan att ändra skådespelarens pose, bakgrundspubliken eller kamerapanoreringen; använd sedan Extend i 10 sekunder när skådespelaren går in i en solbelyst glaslobby.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Flaggskepp · 30 s · 50 ref.',
        tagline:
          'Flaggskeppsnivå med maximal detaljrikedom för filmiskt berättande, komplex konsistens mellan flera karaktärer och precis lokal redigering.',
        specs: [
          'Kontinuerlig generering i en tagning på 4 till 30 s',
          'Upp till 50 multimodala referenser (30 bilder + 10 videor + 10 ljudklipp)',
          'Nativa 1080p / 24fps- och 4K-masteringarbetsflöden',
          'Lokal Edit på plats, temporal Extend och R2V med 3D eller greenscreen',
        ],
        bestFor: 'Reklamfilmer, korta dramer, filmförvisualisering och slutleverans till kund',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Snabb)',
        badge: '2× snabbare · Låg latens',
        tagline:
          'Hastighetsoptimerad 2.5-nivå med cirka 2× snabbare leverans och lägre kostnad per sekund med bibehållen 30 s ljud- och bildsynkronisering.',
        specs: [
          'Kontinuerliga klipp på 4–30 s med nativt samgenererat ljud',
          'Upp till 20 multimodala referenser (10 bilder + 5 videor + 5 ljudklipp)',
          'Snabb förhandsvisning och storyboards i 480p / 720p',
          'Byggd för tät iteration och snabb prompttestning',
        ],
        bestFor: 'Snabba storyboards, A/B-tester av prompter och stora volymer sociala utkast',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Budget · Hög volym',
        tagline:
          'Lätt, kostnadseffektiv variant anpassad för billiga korta klipp, snabba konceptkontroller och automatiserade batchflöden.',
        specs: [
          'Låg tokenkostnad per sekund i 480p / 720p',
          'Strömlinjeformad inmatning för text-till-video och bild-till-video',
          'Snabb köhantering för dagliga innehållsbatchar',
          'Perfekt utkaststeg innan huvudscener uppgraderas till 2.5 Pro',
        ],
        bestFor: 'Dagliga sociala klipp, snabb idéutveckling och budgetvänliga batchkörningar',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Klassisk)',
        badge: 'Stabil · 15 s · 12 ref.',
        tagline:
          'Beprövad modell från föregående generation som ofta används i Jimeng- och Dreamina-flöden för korta filmiska bilder på 4–15 s.',
        specs: [
          'Generering på 4–15 s med mjuk kamerafysik',
          'Upp till 12 referensfiler med @Image / @Video-syntax',
          '720p / 1080p-utdata med nativ ljudsynkronisering',
          'Förutsägbar promptning för äldre Seedance 2.0-mallar',
        ],
        bestFor: 'Korta UGC-klipp, befintliga 2.0-promptmallar och snabba enskilda scener',
      },
    ],
    rows: [
      {
        dimension: 'Längd per tagning',
        v25Flagship: '4–30 sekunders kontinuerligt pass + klippsförlängning',
        v25Fast: '4–30 s (Flash) / korta snabba utkast (Lite)',
        v20Classic: '4–15 sekunder per generering',
      },
      {
        dimension: 'Multimodala referenser',
        v25Flagship: 'Upp till 50 tillgångar (0–30 bilder ≤30MB, 0–10 videor ≤200MB, 0–10 ljud ≤15MB)',
        v25Fast: 'Upp till 20 tillgångar (Flash: 10 bilder + 5 videor + 5 ljud) / förenklat (Lite)',
        v20Classic: 'Upp till 12 multimodala referenser',
      },
      {
        dimension: 'Upplösning och utdata',
        v25Flagship: 'Nativ 1080p (24fps), stöd för 4K-mastering, MP4/MOV',
        v25Fast: '480p / 720p snabb förhandsvisning',
        v20Classic: '720p / 1080p standardutdata',
      },
      {
        dimension: 'Edit- och Extend-kontroll',
        v25Flagship: 'Lokal Edit på plats (byt objekt/kläder/ljud) + sömlös Extend',
        v25Fast: 'Snabb omgenerering och förlängning av utkast',
        v20Classic: 'Fullständig omgenerering av klipp; begränsad lokal redigering',
      },
      {
        dimension: 'Nativt ljud och läppsynk',
        v25Flagship: 'Dialogläppsynk på 10+ språk, SFX, ambiens och ren ljudreferens',
        v25Fast: 'Samgenererat synkroniserat ljud',
        v20Classic: 'Standard nativ ljudgenerering',
      },
      {
        dimension: 'Prompt- och rörelsekontroll',
        v25Flagship: '@Image1 / @Video1 / @Audio1-syntax + 3D white-box och greenscreen-R2V',
        v25Fast: '@reference-syntax + snabb kamerakontroll',
        v20Classic: 'Första/sista bildruta + grundläggande R2V-syntax',
      },
    ],
    templates: [
      {
        category: '30 s reklamfilm',
        title: 'Produktfilm i tre akter (en tagning)',
        prompt:
          'Filmisk hudvårdsreklam på 30 s, 16:9 1080p. Frostad glasserumflaska från @Image1 på våt marmor. [0-10s] Makro dolly-in medan vattendroppar glider nerför flaskan. [10-20s] Mjuk 180-gradersbåge som avslöjar solbelysta botaniska skuggor. [20-30s] Långsam utzoomning till ren packshot; krispiga vattendroppsljud och mjuk minimalistisk piano.',
      },
      {
        category: 'Vertikalt mikrodrama',
        title: 'Regndialog mellan två karaktärer (9:16)',
        prompt:
          'Vertikalt 9:16-dramaklipp på 20 s. Kvinna från @Image1 i beige trenchcoat och man från @Image2 under en neonskylt. Handhållen halvbild glider långsamt in i närbild. Naturlig uttrycksfull läppsynk, konsekventa ansikten och kläder, tungt regnljud och avlägsen stadstrafik.',
      },
      {
        category: '50-referenskonsistens',
        title: 'Låsning av scen och garderob med flera referenser',
        prompt:
          'Knyta hjältens identitet till @Image1, outfitdetaljer till @Image2, kaféinteriören till @Image3 och kamerarörelsen till @Video1. Kontinuerlig 25 s följeåkning från gatuentrén till fönsterbordet med stabilt ljus och naturlig tygfysik.',
      },
      {
        category: 'Lokal klipp-Edit',
        title: 'Byt kläder på motivet utan ny inspelning',
        prompt:
          'Edit @Video1: ersätt huvudpersonens vita huvtröja med den skräddarsydda smaragdgröna kappan från @Image1. Behåll exakt kroppsrörelse, ansiktsuttryck, fotgängare i bakgrunden, kamerans dollyhastighet och originalljudspåret.',
      },
      {
        category: 'Klippsförlängning',
        title: 'Sömlös 15 s fortsättning på berättelsen',
        prompt:
          'Extend @Video1 med 15 sekunder från den sista bildrutan. Behåll exakt karaktärens ansikte, varmt solnedgångsljus och 35mm-filmkorn när hon kliver ut på takkanten och ser ut över silhuetten; vindbruset tilltar försiktigt.',
      },
      {
        category: 'Ljudstyrd läppsynk',
        title: 'Ljud-först rytm och röstmatchning',
        prompt:
          'Styr ansiktsanimation, huvudrörelser och klipptempo direkt från voiceovern i @Audio1. Presentatör från @Image1 sitter i en varm podcaststudio med mjukt huvudljus, 24fps kort skärpedjup, naturliga blinkningar och handgester synkroniserade med varje takt.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 Filmisk Rörelse Demo 1',
        description:
          'Multimodal AI-videoshowcase genererad med Seedance-kamerarörelse och nativ fysik.',
      },
      {
        name: 'Seedance 2.5 Karaktär & Ljus Demo 2',
        description:
          'Konsekvent karaktärsporträtt och filmisk ljusövergång renderad av Seedance.',
      },
      {
        name: 'Seedance 2.5 Action & Berättande Demo 3',
        description:
          'Dynamisk kontinuitet genom flera scener som visar Seedance reginivåkontroll.',
      },
      {
        name: 'Seedance 2.5 Kommersiell Visuals Demo 4',
        description:
          'Högkvalitativ produkt- och stämningsvisning för kommersiell AI-videoproduktion.',
      },
    ],
  },
  uk: {
    presets: [
      {
        label: 'Рекламний ролик 30 с',
        prompt:
          'Преміальна реклама кави 30 с, 1080p 24fps. Студійна пляшка з @Image1 на темному базальті. 0-10 с повільний макронаїзд під час наливання еспресо з кремою; 10-20 с орбітальний план із теплим контровим світлом; 20-30 с плавний від’їзд до головного продуктового кадру з чітким звуком наливання.',
      },
      {
        label: 'Вертикальна мікродрама',
        prompt:
          'Вертикальна драматична сцена 9:16, один безперервний кадр 20 с. Головна героїня з @Image1 у залитому дощем неоновому провулку повертається до детектива з @Image2; природна синхронізація губ у діалозі, легкий ручний наїзд камери, стабільна ідентичність обличчя та текстура мокрого тренча.',
      },
      {
        label: 'R2V з @Image1 + @Video1',
        prompt:
          'Використовуй зовнішність персонажа з @Image1 та хореографію камери з @Video1. Зберігай одяг, безперервність освітлення і природну фізику впродовж усього 24-секундного кадру супроводу із синхронізованими кроками та атмосферою міста.',
      },
      {
        label: 'Локальне Edit та Extend',
        prompt:
          'Edit @Video1: заміни червону куртку на матовий антрацитовий блейзер, не змінюючи позу актора, натовп на фоні чи панораму камери; потім застосуй Extend на 10 секунд, коли актор заходить у залитий сонцем скляний вестибюль.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Флагман · 30 с · 50 реф.',
        tagline:
          'Флагманський рівень максимальної точності для кінематографічної оповіді, складної узгодженості кількох персонажів і точного локального редагування.',
        specs: [
          'Безперервна генерація одним кадром від 4 до 30 с',
          'До 50 мультимодальних референсів (30 зображень + 10 відео + 10 аудіо)',
          'Нативні робочі процеси 1080p / 24fps та мастеринг 4K',
          'Локальне Edit на місці, часове Extend і R2V із 3D або хромакеєм',
        ],
        bestFor: 'Рекламні ролики, короткі драми, кінопревізуалізація та фінальна здача клієнту',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Швидкий)',
        badge: 'У 2× швидше · Низька затримка',
        tagline:
          'Оптимізована за швидкістю версія 2.5, що забезпечує приблизно у 2× швидший результат і нижчу вартість секунди зі збереженням 30 с аудіо-відео синхронізації.',
        specs: [
          'Безперервні кліпи 4–30 с із нативним співгенерованим звуком',
          'До 20 мультимодальних референсів (10 зображень + 5 відео + 5 аудіо)',
          'Швидкий перегляд і розкадровки у 480p / 720p',
          'Створено для інтенсивної ітерації та швидкого тестування промптів',
        ],
        bestFor: 'Швидке розкадрування, A/B-тести промптів та масові чернетки для соцмереж',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Бюджетний · Великий обсяг',
        tagline:
          'Легкий та економічний варіант для недорогих коротких кліпів, швидкої перевірки концептів та автоматизованих пакетних конвеєрів.',
        specs: [
          'Низька вартість токенів за секунду в 480p / 720p',
          'Спрощені входи текст-у-відео та зображення-у-відео',
          'Швидка черга для щоденних пакетів контенту',
          'Ідеальний чорновий крок перед перенесенням головних планів у 2.5 Pro',
        ],
        bestFor: 'Щоденні кліпи для соцмереж, швидкий пошук ідей та економні пакетні запуски',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Класичний)',
        badge: 'Стабільний · 15 с · 12 реф.',
        tagline:
          'Перевірена модель попереднього покоління, що широко використовується у Jimeng і Dreamina для стислих кінематографічних кадрів 4–15 с.',
        specs: [
          'Генерація 4–15 с із плавною фізикою камери',
          'До 12 референсних файлів із синтаксисом @Image / @Video',
          'Вихід 720p / 1080p із нативною синхронізацією аудіо',
          'Передбачувані промпти для наявних шаблонів Seedance 2.0',
        ],
        bestFor: 'Короткі UGC-кліпи, існуючі шаблони промптів 2.0 та швидкі окремі сцени',
      },
    ],
    rows: [
      {
        dimension: 'Тривалість одного кадру',
        v25Flagship: '4–30 секунд безперервного проходу + подовження кліпу',
        v25Fast: '4–30 с (Flash) / короткі швидкі чернетки (Lite)',
        v20Classic: '4–15 секунд на генерацію',
      },
      {
        dimension: 'Мультимодальні референси',
        v25Flagship: 'До 50 файлів (0–30 зображень ≤30MB, 0–10 відео ≤200MB, 0–10 аудіо ≤15MB)',
        v25Fast: 'До 20 файлів (Flash: 10 зобр. + 5 відео + 5 аудіо) / спрощено (Lite)',
        v20Classic: 'До 12 мультимодальних референсів',
      },
      {
        dimension: 'Роздільна здатність і вихід',
        v25Flagship: 'Нативний 1080p (24fps), підтримка мастерингу 4K, MP4/MOV',
        v25Fast: '480p / 720p швидкий попередній перегляд',
        v20Classic: '720p / 1080p стандартний вихід',
      },
      {
        dimension: 'Керування Edit та Extend',
        v25Flagship: 'Локальне Edit на місці (заміна об’єкта/одягу/аудіо) + безшовне Extend',
        v25Fast: 'Швидка регенерація та подовження чернеток',
        v20Classic: 'Повна регенерація кліпу; обмежені локальні правки',
      },
      {
        dimension: 'Нативне аудіо і ліпсинк',
        v25Flagship: 'Синхронізація губ 10+ мовами, SFX, ембієнт і чистий аудіореференс',
        v25Fast: 'Співгенерований синхронізований звук',
        v20Classic: 'Стандартна нативна генерація аудіо',
      },
      {
        dimension: 'Керування промптом і рухом',
        v25Flagship: 'Синтаксис @Image1 / @Video1 / @Audio1 + R2V 3D white-box і хромакей',
        v25Fast: 'Синтаксис @reference + швидке керування камерою',
        v20Classic: 'Перший/останній кадр + базовий синтаксис R2V',
      },
    ],
    templates: [
      {
        category: 'Реклама 30 с',
        title: 'Трьохактний продуктовий фільм (один кадр)',
        prompt:
          'Кінематографічна реклама догляду за шкірою 30 с, 16:9 1080p. Матовий скляний флакон сироватки з @Image1 на мокрому мармурі. [0-10s] Макро dolly-in, коли краплі води стікають по пляшці. [10-20s] Плавна дуга на 180 градусів, що відкриває сонячні ботанічні тіні. [20-30s] Повільний від’їзд до чистого пекшоту; чіткий звук крапель і м’яке мінімалістичне піаніно.',
      },
      {
        category: 'Вертикальна мікродрама',
        title: 'Діалог двох персонажів під дощем (9:16)',
        prompt:
          'Вертикальний драматичний кліп 9:16, 20 с. Жінка з @Image1 у бежевому тренчі та чоловік з @Image2 під неоновим навісом. Ручний середній план повільно переходить у крупний. Природна виразна синхронізація губ, узгоджені обличчя й одяг, сильний дощ і далекий міський трафік.',
      },
      {
        category: 'Узгодженість 50 референсів',
        title: 'Фіксація сцени та гардеробу з кількома референсами',
        prompt:
          'Прив’яжи зовнішність героя до @Image1, деталі образу до @Image2, інтер’єр кав’ярні до @Image3, а рух камери до @Video1. Безперервний кадр супроводу 25 с від входу з вулиці до столика біля вікна зі стабільним світлом і природною фізикою тканини.',
      },
      {
        category: 'Локальне Edit кліпу',
        title: 'Заміна одягу персонажа без перезйомки',
        prompt:
          'Edit @Video1: заміни біле худі головного героя на приталене смарагдове пальто з @Image1. Збережи точні рухи тіла, міміку обличчя, пішоходів на фоні, швидкість dolly камери та оригінальну звукову доріжку оточення.',
      },
      {
        category: 'Подовження кліпу',
        title: 'Безшовне 15-секундне продовження сюжету',
        prompt:
          'Extend @Video1 на 15 секунд від останнього кадру. Збережи точне обличчя героїні, тепле контрове світло заходу сонця та зерно плівки 35mm, поки вона ступає на край даху і дивиться на панораму міста; шум вітру м’яко наростає.',
      },
      {
        category: 'Аудіокерований ліпсинк',
        title: 'Ритм і підбір голосу від аудіо',
        prompt:
          'Керуй анімацією обличчя, поворотами голови та темпом монтажу безпосередньо з дикторської доріжки @Audio1. Ведучий з @Image1 сидить у теплій подкаст-студії з м’яким ключовим світлом, 24fps мала глибина різкості, природне кліпання і жести рук, синхронізовані з кожним акцентом.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 Демо кінематографічного руху 1',
        description:
          'Мультимодальний AI-відеопоказ, створений із рухом камери та нативною фізикою Seedance.',
      },
      {
        name: 'Seedance 2.5 Демо персонажа і світла 2',
        description:
          'Узгоджений портрет персонажа і кінематографічний перехід освітлення від Seedance.',
      },
      {
        name: 'Seedance 2.5 Демо екшену та історії 3',
        description:
          'Динамічна безперервність багатоетапної сцени, що демонструє режисерський контроль Seedance.',
      },
      {
        name: 'Seedance 2.5 Комерційне демо 4',
        description:
          'Високоякісний показ продукту та атмосфери для комерційного виробництва AI-відео.',
      },
    ],
  },
  ro: {
    presets: [
      {
        label: 'Reclamă comercială 30 s',
        prompt:
          'Reclamă de lux la cafea de 30 s, 1080p 24fps. Sticlă de studio din @Image1 pe bazalt închis. 0-10 s apropiere macro lentă în timp ce se toarnă crema de espresso; 10-20 s cadru orbital cu lumină caldă de contur; 20-30 s retragere lină spre cadrul principal de produs cu sunet clar de turnare.',
      },
      {
        label: 'Microdramă verticală',
        prompt:
          'Scenă dramatică verticală 9:16, un singur cadru de 20 s. Protagonista din @Image1 într-o alee cu neon sub ploaie se întoarce spre detectivul din @Image2; sincronizare labială naturală în dialog, ușoară apropiere din mână, identitate facială stabilă și textură umedă a trenciului.',
      },
      {
        label: 'R2V cu @Image1 + @Video1',
        prompt:
          'Folosește aspectul personajului din @Image1 și coregrafia camerei din @Video1. Păstrează hainele, continuitatea luminii și fizica naturală pe tot parcursul cadrului de urmărire de 24 s cu pași sincronizați și ambianță urbană.',
      },
      {
        label: 'Edit local și Extend',
        prompt:
          'Edit @Video1: înlocuiește geaca roșie cu un sacou gri antracit mat fără a altera postura actorului, mulțimea din fundal sau panoramarea camerei; apoi aplică Extend cu 10 secunde în timp ce actorul intră într-un hol din sticlă inundat de soare.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Vârf de gamă · 30 s · 50 ref.',
        tagline:
          'Nivelul de vârf cu fidelitate maximă pentru narațiune cinematografică, consistență complexă cu mai multe personaje și editare locală precisă.',
        specs: [
          'Generare continuă într-un singur cadru între 4 și 30 s',
          'Până la 50 de referințe multimodale (30 imagini + 10 video + 10 audio)',
          'Fluxuri native 1080p / 24fps și mastering 4K',
          'Edit local pe loc, Extend temporal și R2V cu 3D sau ecran verde',
        ],
        bestFor: 'Reclame comerciale, drame scurte, previzualizare film și livrare finală pentru clienți',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Rapid)',
        badge: '2× mai rapid · Latență redusă',
        tagline:
          'Versiune 2.5 optimizată pentru viteză, cu livrare de ~2× mai rapidă și cost mai mic pe secundă, păstrând sincronizarea audio-video de 30 s.',
        specs: [
          'Clipuri continue de 4–30 s cu audio nativ cogenerat',
          'Până la 20 de referințe multimodale (10 imagini + 5 video + 5 audio)',
          'Previzualizare rapidă și storyboard-uri în 480p / 720p',
          'Construit pentru iterații rapide și testarea intensă a prompturilor',
        ],
        bestFor: 'Storyboard rapid, testare A/B a prompturilor și ciorne sociale în volum mare',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Buget redus · Volum mare',
        tagline:
          'Variantă ușoară și economică optimizată pentru clipuri scurte la cost redus, verificări rapide de concept și fluxuri automate în lot.',
        specs: [
          'Cost scăzut de tokeni pe secundă la 480p / 720p',
          'Intrări simplificate text-la-video și imagine-la-video',
          'Coadă rapidă pentru loturile zilnice de conținut',
          'Pas ideal de schiță înainte de a trece cadrele cheie în 2.5 Pro',
        ],
        bestFor: 'Clipuri zilnice pentru rețele sociale, ideare rapidă și loturi cu buget optimizat',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Clasic)',
        badge: 'Stabil · 15 s · 12 ref.',
        tagline:
          'Model consacrat din generația anterioară, utilizat pe scară largă în fluxurile Jimeng și Dreamina pentru cadre cinematografice scurte de 4–15 s.',
        specs: [
          'Generare de 4–15 s cu fizică fluidă a camerei',
          'Până la 12 fișiere de referință cu sintaxa @Image / @Video',
          'Ieșire 720p / 1080p cu sincronizare audio nativă',
          'Promptare predictibilă pentru șabloanele existente Seedance 2.0',
        ],
        bestFor: 'Clipuri scurte UGC, șabloane de prompt 2.0 existente și scene rapide individuale',
      },
    ],
    rows: [
      {
        dimension: 'Durata per cadru',
        v25Flagship: '4–30 secunde trecere continuă + extinderea clipului',
        v25Fast: '4–30 s (Flash) / ciorne scurte rapide (Lite)',
        v20Classic: '4–15 secunde per generare',
      },
      {
        dimension: 'Referințe multimodale',
        v25Flagship: 'Până la 50 de resurse (0–30 imagini ≤30MB, 0–10 video ≤200MB, 0–10 audio ≤15MB)',
        v25Fast: 'Până la 20 de resurse (Flash: 10 img + 5 vid + 5 audio) / simplificat (Lite)',
        v20Classic: 'Până la 12 referințe multimodale',
      },
      {
        dimension: 'Rezoluție și ieșire',
        v25Flagship: 'Nativ 1080p (24fps), suport mastering 4K, MP4/MOV',
        v25Fast: '480p / 720p ieșire rapidă de previzualizare',
        v20Classic: '720p / 1080p ieșire standard',
      },
      {
        dimension: 'Control Edit și Extend',
        v25Flagship: 'Edit regional pe loc (schimb obiect/ținută/audio) + Extend fără întreruperi',
        v25Fast: 'Regenerare și extindere rapidă a ciornelor',
        v20Classic: 'Regenerare completă a clipului; editări locale limitate',
      },
      {
        dimension: 'Audio nativ și lip-sync',
        v25Flagship: 'Sincronizare labială în 10+ limbi, SFX, ambianță și referință doar audio',
        v25Fast: 'Audio sincronizat cogenerat',
        v20Classic: 'Generare audio nativă standard',
      },
      {
        dimension: 'Control prompt și mișcare',
        v25Flagship: 'Sintaxa @Image1 / @Video1 / @Audio1 + R2V 3D white-box și ecran verde',
        v25Fast: 'Sintaxa @reference + control rapid al camerei',
        v20Classic: 'Primul/ultimul cadru + sintaxă R2V de bază',
      },
    ],
    templates: [
      {
        category: 'Reclamă 30 s',
        title: 'Film de produs în trei acte (un singur cadru)',
        prompt:
          'Reclamă cinematografică de îngrijire a pielii 30 s, 16:9 1080p. Sticlă mată de ser din @Image1 pe marmură umedă. [0-10s] Apropiere macro dolly-in în timp ce picăturile de apă alunecă pe sticlă. [10-20s] Arc fluid de 180 de grade care dezvăluie umbre botanice însorite. [20-30s] Retragere lentă spre cadrul curat de produs; sunet clar de picături și pian minimalist discret.',
      },
      {
        category: 'Microdramă verticală',
        title: 'Dialog între două personaje în ploaie (9:16)',
        prompt:
          'Clip dramatic vertical 9:16 de 20 s. Femeia din @Image1 în trenci bej și bărbatul din @Image2 sub o copertină cu neon. Cadru mediu din mână care avansează lent spre prim-plan. Sincronizare labială expresivă naturală, fețe și ținute consecvente, ambianță de ploaie torențială și trafic urban îndepărtat.',
      },
      {
        category: 'Consistență cu 50 resurse',
        title: 'Blocarea scenei și a garderobei cu mai multe referințe',
        prompt:
          'Leagă identitatea eroului de @Image1, detaliile ținutei de @Image2, interiorul cafenelei de @Image3 și mișcarea camerei de @Video1. Cadru continuu de urmărire de 25 s de la intrarea din stradă până la masa de la fereastră cu lumină stabilă și fizică naturală a materialului.',
      },
      {
        category: 'Edit local de clip',
        title: 'Schimbă ținuta subiectului fără refilmări',
        prompt:
          'Edit @Video1: înlocuiește hanoracul alb al protagonistului cu paltonul smarald croit pe măsură din @Image1. Păstrează exact mișcarea corpului, expresiile faciale, pietonii din fundal, viteza de deplasare a camerei și pista audio ambientală originală.',
      },
      {
        category: 'Extindere de clip',
        title: 'Continuare narativă fluentă de 15 s',
        prompt:
          'Extend @Video1 cu 15 secunde de la ultimul cadru. Păstrează exact chipul personajului, lumina caldă de apus și granulația de film 35mm în timp ce pășește pe marginea acoperișului privind orizontul; ambianța vântului crește ușor.',
      },
      {
        category: 'Lip-sync ghidat de audio',
        title: 'Ritm și potrivire vocală pe bază de audio',
        prompt:
          'Condu animația facială, întoarcerile capului și ritmul tăieturilor direct din vocea de pe @Audio1. Prezentatorul din @Image1 stă într-un studio cald de podcast cu lumină principală moale, 24fps profunzime redusă de câmp, clipit natural și gesturi ale mâinilor sincronizate pe fiecare accent.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 Demo Mișcare Cinematografică 1',
        description:
          'Prezentare video AI multimodală generată cu mișcarea camerei și fizica nativă Seedance.',
      },
      {
        name: 'Seedance 2.5 Demo Personaj și Lumină 2',
        description:
          'Portret de personaj consecvent și tranziție cinematografică de iluminare randată de Seedance.',
      },
      {
        name: 'Seedance 2.5 Demo Acțiune și Poveste 3',
        description:
          'Continuitate dinamică a scenei în mai multe momente demonstrând controlul regizoral Seedance.',
      },
      {
        name: 'Seedance 2.5 Demo Vizual Comercial 4',
        description:
          'Prezentare de produs și atmosferă de înaltă fidelitate pentru producția video comercială AI.',
      },
    ],
  },
};
