import type { ModelVariant, SpecRow, PromptTemplate } from './seedance25Home';

export interface Seedance25CoreBody {
  presets: Array<{ label: string; prompt: string }>; // 4 items
  models: ModelVariant[]; // 4 items with ids 'pro', 'flash', 'lite', 'v20'
  rows: SpecRow[]; // 6 items
  templates: PromptTemplate[]; // 6 items
  showcaseVideos: Array<{ name: string; description: string }>; // 4 items
}

export const SEEDANCE25_HOME_CORE_BODIES: Record<
  'es' | 'fr' | 'de' | 'pt' | 'it' | 'ja' | 'ko' | 'ru' | 'th' | 'vi',
  Seedance25CoreBody
> = {
  es: {
    presets: [
      {
        label: 'Anuncio comercial de 30 s',
        prompt:
          'Anuncio de café de lujo de 30 s, 1080p 24fps. Botella de estudio de @Image1 sobre basalto oscuro. 0-10 s acercamiento macro lento mientras cae la crema de espresso; 10-20 s plano orbital con cálida luz de contorno; 20-30 s retroceso suave hasta el plano producto principal con sonido nítido del vertido.',
      },
      {
        label: 'Microdrama vertical',
        prompt:
          'Escena dramática vertical 9:16, plano secuencia de 20 s. La protagonista de @Image1 en un callejón de neón bajo la lluvia se gira hacia el detective de @Image2; sincronización labial natural en el diálogo, ligero acercamiento cámara en mano, identidad facial estable y textura húmeda en la gabardina.',
      },
      {
        label: 'R2V con @Image1 + @Video1',
        prompt:
          'Usa la apariencia del personaje de @Image1 y la coreografía de cámara de @Video1. Mantén el vestuario, la continuidad de iluminación y una física natural durante todo el plano de seguimiento de 24 s, con pasos sincronizados y ambiente urbano.',
      },
      {
        label: 'Edit local y Extend',
        prompt:
          'Edit @Video1: sustituye la chaqueta roja por un blazer gris antracita mate sin alterar la pose del actor, la multitud del fondo ni el paneo de cámara; después usa Extend durante 10 segundos mientras el actor entra en un vestíbulo acristalado bañado por el sol.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Insignia · 30 s · 50 refs',
        tagline:
          'Nivel insignia de máxima fidelidad para narrativa cinematográfica, consistencia compleja de varios personajes y edición localizada precisa.',
        specs: [
          'Generación continua en un solo plano de 4 a 30 s',
          'Hasta 50 referencias multimodales (30 imágenes + 10 videos + 10 audios)',
          'Flujos nativos en 1080p / 24fps y masterización 4K',
          'Edit local sin regrabar, Extend temporal y R2V con 3D o croma verde',
        ],
        bestFor: 'Anuncios comerciales, microdramas, previsualización cinematográfica y entregas finales',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Rápido)',
        badge: '2× más rápido · Baja latencia',
        tagline:
          'Versión 2.5 optimizada para velocidad con entregas ~2× más rápidas y menor coste por segundo, conservando la sincronización audio-video de 30 s.',
        specs: [
          'Clips continuos de 4 a 30 s con audio nativo cogenerado',
          'Hasta 20 referencias multimodales (10 imágenes + 5 videos + 5 audios)',
          'Previsualización rápida y storyboards en 480p / 720p',
          'Diseñado para iteración intensa y pruebas rápidas de prompts',
        ],
        bestFor: 'Storyboarding ágil, pruebas A/B de prompts y borradores sociales en volumen',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Económico · Alto volumen',
        tagline:
          'Variante ligera y rentable afinada para clips cortos a bajo coste, validaciones rápidas de concepto y flujos automatizados por lotes.',
        specs: [
          'Bajo consumo de tokens por segundo en 480p / 720p',
          'Entradas simplificadas de texto a video e imagen a video',
          'Cola ultrarrápida para lotes diarios de contenido',
          'Paso previo ideal antes de llevar los planos clave a 2.5 Pro',
        ],
        bestFor: 'Clips diarios para redes, ideación veloz y lotes con presupuesto ajustado',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Clásico)',
        badge: 'Estable · 15 s · 12 refs',
        tagline:
          'Modelo anterior probado en flujos de Jimeng y Dreamina para planos cinematográficos concisos de 4 a 15 s.',
        specs: [
          'Generación de 4 a 15 s con física de cámara fluida',
          'Hasta 12 recursos de referencia con sintaxis @Image / @Video',
          'Salida en 720p / 1080p con sincronización de audio nativa',
          'Comportamiento predecible para plantillas clásicas de Seedance 2.0',
        ],
        bestFor: 'Clips UGC breves, plantillas heredadas de 2.0 y escenas individuales rápidas',
      },
    ],
    rows: [
      {
        dimension: 'Duración en un solo plano',
        v25Flagship: '4–30 segundos en una sola pasada continua + función Extend',
        v25Fast: '4–30 s (Flash) / borradores cortos ultrarrápidos (Lite)',
        v20Classic: '4–15 segundos por generación',
      },
      {
        dimension: 'Referencias multimodales',
        v25Flagship: 'Hasta 50 activos (0–30 imágenes ≤30MB, 0–10 videos ≤200MB, 0–10 audios ≤15MB)',
        v25Fast: 'Hasta 20 activos (Flash: 10 img + 5 vid + 5 audio) / entrada ágil (Lite)',
        v20Classic: 'Hasta 12 referencias multimodales',
      },
      {
        dimension: 'Resolución y salida',
        v25Flagship: '1080p nativo (24fps), soporte de masterización 4K, MP4/MOV',
        v25Fast: 'Salida rápida de vista previa en 480p / 720p',
        v20Classic: 'Salida estándar en 720p / 1080p',
      },
      {
        dimension: 'Control de Edit y Extend',
        v25Flagship: 'Edit regional in situ (cambiar objeto/vestuario/audio) + Extend sin cortes',
        v25Fast: 'Regeneración rápida de borradores y extensión básica',
        v20Classic: 'Regeneración del clip completo; edición local limitada',
      },
      {
        dimension: 'Audio nativo y sincronización labial',
        v25Flagship: 'Diálogo con lip-sync en más de 10 idiomas, efectos, ambiente y referencia de solo audio',
        v25Fast: 'Audio sincronizado cogenerado',
        v20Classic: 'Generación estándar de audio nativo',
      },
      {
        dimension: 'Control de prompts y movimiento',
        v25Flagship: 'Sintaxis @Image1 / @Video1 / @Audio1 + R2V con bloques 3D y pantalla verde',
        v25Fast: 'Sintaxis @referencia + control ágil de cámara',
        v20Classic: 'Primer/último fotograma + sintaxis R2V básica',
      },
    ],
    templates: [
      {
        category: 'Comercial de 30 s',
        title: 'Spot de producto en tres actos (plano único)',
        prompt:
          'Comercial cinematográfico de cuidado facial de 30 s, 16:9 1080p. Frasco de sérum de vidrio esmerilado de @Image1 sobre mármol húmedo. [0-10s] Travellling macro de acercamiento mientras resbalan gotas de agua por el frasco. [10-20s] Arco fluido de 180 grados revelando sombras botánicas iluminadas por el sol. [20-30s] Retroceso lento hasta un plano producto limpio; sonido cristalino de gotas y piano minimalista suave.',
      },
      {
        category: 'Microdrama vertical',
        title: 'Diálogo bajo la lluvia de dos personajes (9:16)',
        prompt:
          'Clip dramático vertical 9:16 de 20 s. Mujer con gabardina beige de @Image1 y hombre de @Image2 bajo un toldo de neón. Plano medio cámara en mano que avanza despacio a primer plano. Sincronización labial natural y expresiva, rostros y vestuario constantes, lluvia intensa y tráfico urbano lejano.',
      },
      {
        category: 'Consistencia de 50 activos',
        title: 'Bloqueo multirreferencia de escena y vestuario',
        prompt:
          'Vincula la identidad protagonista a @Image1, los detalles del atuendo a @Image2, el interior de la cafetería a @Image3 y el desplazamiento de cámara a @Video1. Plano de seguimiento continuo de 25 s desde la entrada de la calle hasta la mesa junto a la ventana con iluminación estable y caída natural de las telas.',
      },
      {
        category: 'Edit local de clip',
        title: 'Cambiar el vestuario sin volver a rodar',
        prompt:
          'Edit @Video1: reemplaza la sudadera blanca del protagonista por el abrigo esmeralda a medida de @Image1. Conserva exactamente el movimiento corporal, las expresiones faciales, los peatones del fondo, la velocidad del travelling y la pista de audio ambiental original.',
      },
      {
        category: 'Extensión de clip',
        title: 'Continuación narrativa fluida de 15 s',
        prompt:
          'Extend @Video1 durante 15 segundos a partir del fotograma final. Mantén exactamente el rostro del personaje, la cálida luz de atardecer en contraluz y el grano de película de 35 mm mientras se asoma a la azotea mirando el horizonte urbano; el sonido del viento crece con suavidad.',
      },
      {
        category: 'Lip-sync guiado por audio',
        title: 'Ritmo y voz dirigidos desde el audio',
        prompt:
          'Dirige la animación facial, los giros de cabeza y el ritmo visual directamente a partir de la locución en @Audio1. Presentador de @Image1 sentado en un estudio de pódcast cálido con luz principal suave, 24fps con poca profundidad de campo, parpadeos naturales y gestos de manos sincronizados en cada acento.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Demo 1 de movimiento cinematográfico Seedance 2.5',
        description:
          'Muestra de video IA multimodal generada con movimientos de cámara de Seedance y física realista nativa.',
      },
      {
        name: 'Demo 2 de personaje e iluminación Seedance 2.5',
        description:
          'Retrato de personaje consistente y transición de iluminación cinematográfica renderizados con Seedance.',
      },
      {
        name: 'Demo 3 de acción y narrativa Seedance 2.5',
        description:
          'Continuidad dinámica en varios tiempos que demuestra el control de dirección de Seedance.',
      },
      {
        name: 'Demo 4 visual comercial Seedance 2.5',
        description:
          'Presentación de producto y atmósfera en alta fidelidad para producción publicitaria con IA.',
      },
    ],
  },
  fr: {
    presets: [
      {
        label: 'Spot pub de 30 s',
        prompt:
          'Publicité café haut de gamme de 30 s, 1080p 24fps. Flacon studio de @Image1 posé sur du basalte sombre. 0-10 s lent travelling avant macro pendant que la crema d’espresso s’écoule ; 10-20 s mouvement orbital avec contre-jour chaud ; 20-30 s recul fluide vers le packshot final avec son net du versement.',
      },
      {
        label: 'Micro-drame vertical',
        prompt:
          'Scène dramatique verticale 9:16, plan-séquence de 20 s. L’héroïne de @Image1 dans une ruelle néon sous la pluie se tourne vers le détective de @Image2 ; synchronisation labiale naturelle du dialogue, léger avant caméra portée, visage constant et texture humide du trench.',
      },
      {
        label: 'R2V @Image1 + @Video1',
        prompt:
          'Reprendre l’apparence du personnage de @Image1 et la chorégraphie caméra de @Video1. Préserver les vêtements, la continuité lumineuse et une physique naturelle sur tout le plan de suivi de 24 s avec pas synchronisés et ambiance urbaine.',
      },
      {
        label: 'Edit local et Extend',
        prompt:
          'Edit @Video1 : remplacer la veste rouge par un blazer anthracite mat sans toucher à la posture de l’acteur, à la foule en arrière-plan ni au panoramique, puis utiliser Extend sur 10 secondes alors que l’acteur entre dans un hall vitré ensoleillé.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Fleuron · 30 s · 50 réfs',
        tagline:
          'Modèle phare haute fidélité pour la narration cinéma, la cohérence multi-personnages complexe et la retouche locale de précision.',
        specs: [
          'Génération continue en un seul plan de 4 à 30 s',
          'Jusqu’à 50 références multimodales (30 images + 10 vidéos + 10 audios)',
          'Workflows natifs 1080p / 24fps et mastering 4K',
          'Edit local sur place, Extend temporel et R2V 3D / fond vert',
        ],
        bestFor: 'Films publicitaires, micro-drames, prévisualisation cinéma et livrables clients',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Rapide)',
        badge: '2× plus rapide · Faible latence',
        tagline:
          'Déclinaison 2.5 taillée pour la vitesse offrant un rendu ~2× plus rapide et un coût par seconde réduit tout en gardant la synchro audio-vidéo 30 s.',
        specs: [
          'Plans continus de 4 à 30 s avec audio natif co-généré',
          'Jusqu’à 20 références multimodales (10 images + 5 vidéos + 5 audios)',
          'Aperçu rapide et storyboard en 480p / 720p',
          'Conçu pour l’itération soutenue et les tests de prompts',
        ],
        bestFor: 'Storyboarding express, tests A/B de prompts et brouillons sociaux en volume',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Économique · Gros volume',
        tagline:
          'Variante légère et économique optimisée pour les clips courts à moindre coût, les essais rapides et les pipelines par lots.',
        specs: [
          'Faible consommation par seconde en 480p / 720p',
          'Entrées simplifiées texte-vers-vidéo et image-vers-vidéo',
          'File d’attente rapide pour les séries quotidiennes de contenus',
          'Étape brouillon idéale avant de passer les plans clés sur 2.5 Pro',
        ],
        bestFor: 'Clips sociaux quotidiens, idéation rapide et productions économiques par lots',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Classique)',
        badge: 'Stable · 15 s · 12 réfs',
        tagline:
          'Modèle de génération précédente éprouvé sur Jimeng et Dreamina pour des plans cinéma concis de 4 à 15 s.',
        specs: [
          'Génération de 4 à 15 s avec physique de caméra fluide',
          'Jusqu’à 12 références via la syntaxe @Image / @Video',
          'Sortie 720p / 1080p avec synchronisation audio native',
          'Prompting prévisible pour les modèles Seedance 2.0 existants',
        ],
        bestFor: 'Courts clips UGC, templates 2.0 existants et scènes uniques rapides',
      },
    ],
    rows: [
      {
        dimension: 'Durée en un seul plan',
        v25Flagship: '4 à 30 secondes en continu + fonction Extend',
        v25Fast: '4 à 30 s (Flash) / brouillons courts rapides (Lite)',
        v20Classic: '4 à 15 secondes par génération',
      },
      {
        dimension: 'Références multimodales',
        v25Flagship: 'Jusqu’à 50 fichiers (0–30 images ≤30MB, 0–10 vidéos ≤200MB, 0–10 audios ≤15MB)',
        v25Fast: 'Jusqu’à 20 fichiers (Flash : 10 img + 5 vid + 5 audio) / allégé (Lite)',
        v20Classic: 'Jusqu’à 12 références multimodales',
      },
      {
        dimension: 'Résolution et formats',
        v25Flagship: '1080p natif (24fps), prise en charge du mastering 4K, MP4/MOV',
        v25Fast: 'Sortie aperçu rapide en 480p / 720p',
        v20Classic: 'Sortie standard en 720p / 1080p',
      },
      {
        dimension: 'Contrôle Edit et Extend',
        v25Flagship: 'Edit local ciblé (objet/tenue/audio) + Extend sans raccord visible',
        v25Fast: 'Régénération rapide de brouillons et extension',
        v20Classic: 'Régénération complète du clip ; retouche locale limitée',
      },
      {
        dimension: 'Audio natif et synchro labiale',
        v25Flagship: 'Synchro labiale en 10+ langues, bruitages, ambiance et référence audio seule',
        v25Fast: 'Audio synchronisé co-généré',
        v20Classic: 'Génération audio native standard',
      },
      {
        dimension: 'Prompt et contrôle du mouvement',
        v25Flagship: 'Syntaxe @Image1 / @Video1 / @Audio1 + R2V maquette 3D et fond vert',
        v25Fast: 'Syntaxe @référence + contrôle caméra rapide',
        v20Classic: 'Première/dernière image + syntaxe R2V de base',
      },
    ],
    templates: [
      {
        category: 'Pub 30 s',
        title: 'Film produit en trois temps (plan unique)',
        prompt:
          'Publicité soin visage cinématographique de 30 s, 16:9 1080p. Flacon de sérum en verre dépoli de @Image1 sur marbre humide. [0-10s] Travelling avant macro pendant que des gouttes glissent sur le flacon. [10-20s] Arc fluide à 180 degrés révélant des ombres végétales ensoleillées. [20-30s] Recul lent vers un packshot épuré ; son cristallin de gouttes d’eau et piano minimaliste doux.',
      },
      {
        category: 'Micro-drame vertical',
        title: 'Dialogue sous la pluie à deux personnages (9:16)',
        prompt:
          'Extrait dramatique vertical 9:16 de 20 s. Femme en trench beige de @Image1 et homme de @Image2 sous un auvent néon. Plan moyen caméra portée avançant lentement en gros plan. Synchro labiale expressive et naturelle, visages et tenues stables, pluie battante et circulation lointaine.',
      },
      {
        category: 'Cohérence 50 actifs',
        title: 'Verrouillage scène et garde-robe multi-références',
        prompt:
          'Associer l’identité du personnage à @Image1, les détails vestimentaires à @Image2, l’intérieur du café à @Image3 et le glissement caméra à @Video1. Plan de suivi continu de 25 s de l’entrée sur rue jusqu’à la table près de la fenêtre avec éclairage constant et tombé naturel des tissus.',
      },
      {
        category: 'Edit local de clip',
        title: 'Changer une tenue sans tout retourner',
        prompt:
          'Edit @Video1 : remplacer le sweat blanc du protagoniste par le manteau émeraude cintré de @Image1. Conserver exactement la gestuelle, les expressions faciales, les passants en arrière-plan, la vitesse du travelling et la piste sonore ambiante d’origine.',
      },
      {
        category: 'Extension de clip',
        title: 'Suite narrative fluide de 15 s',
        prompt:
          'Extend @Video1 de 15 secondes à partir de la dernière image. Préserver exactement le visage du personnage, la lumière rasante chaude du coucher de soleil et le grain argentique 35 mm tandis qu’elle s’avance sur le rebord du toit face à la skyline ; le souffle du vent monte doucement.',
      },
      {
        category: 'Lip-sync piloté par audio',
        title: 'Rythme et voix synchronisés depuis la piste audio',
        prompt:
          'Piloter l’animation faciale, les mouvements de tête et le rythme directement depuis la voix off de @Audio1. Présentateur de @Image1 assis dans un studio podcast chaleureux sous une lumière douce, 24fps à faible profondeur de champ, clignements naturels et gestes des mains calés sur chaque temps.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Démo 1 Mouvement cinématographique Seedance 2.5',
        description:
          'Vitrine vidéo IA multimodale générée avec mouvements de caméra Seedance et physique réaliste native.',
      },
      {
        name: 'Démo 2 Personnage et lumière Seedance 2.5',
        description:
          'Portrait de personnage cohérent et transition d’éclairage cinématographique rendus par Seedance.',
      },
      {
        name: 'Démo 3 Action et narration Seedance 2.5',
        description:
          'Continuité dynamique en plusieurs temps illustrant le contrôle de mise en scène de Seedance.',
      },
      {
        name: 'Démo 4 Visuel publicitaire Seedance 2.5',
        description:
          'Démonstration produit et atmosphère haute fidélité pour la production publicitaire IA.',
      },
    ],
  },
  de: {
    presets: [
      {
        label: '30-s-Werbespot',
        prompt:
          '30-Sekunden-Werbespot für Luxuskaffee, 1080p 24fps. Studioflasche aus @Image1 auf dunklem Basalt. 0–10 s langsamer Makro-Push-in, während Espresso-Crema einfließt; 10–20 s ruhige Kreisfahrt mit warmem Kantenlicht; 20–30 s sanfter Pull-back zum Hero-Packshot mit klarem Einschenk-Sound.',
      },
      {
        label: 'Vertikales Mikro-Drama',
        prompt:
          'Vertikale 9:16-Dramaszene, 20 s One-Shot. Hauptdarstellerin aus @Image1 dreht sich in einer regennassen Neongasse zum Ermittler aus @Image2 um; natürliche Dialog-Lippensynchronisation, dezente Handkamera-Annäherung, konsistentes Gesicht und nasse Trenchcoat-Textur.',
      },
      {
        label: '@Image1 + @Video1 R2V',
        prompt:
          'Übernimm das Erscheinungsbild der Figur aus @Image1 und die Kamerachoreografie aus @Video1. Bewahre Kleidung, Lichtkontinuität und natürliche Physik über die gesamte 24-Sekunden-Kamerafahrt hinweg, inklusive synchroner Schritte und Stadtatmosphäre.',
      },
      {
        label: 'In-Place Edit & Extend',
        prompt:
          'Edit @Video1: Ersetze die rote Jacke durch einen matten anthrazitfarbenen Blazer, während Körperhaltung, Hintergrundmenge und Kameraschwenk unverändert bleiben; nutze danach Extend um 10 Sekunden, während der Darsteller eine lichtdurchflutete Glaslobby betritt.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Flaggschiff · 30 s · 50 Refs',
        tagline:
          'Hochwertiges Flaggschiff-Modell für filmreifes Storytelling, komplexe Mehrpersonen-Konsistenz und präzise lokale Bearbeitung.',
        specs: [
          '4–30 s durchgehende Einzelaufnahme ohne Schnitte',
          'Bis zu 50 multimodale Referenzen (30 Bilder + 10 Videos + 10 Audios)',
          'Natives 1080p / 24fps und 4K-Mastering-Workflows',
          'Lokales In-Place-Edit, zeitliches Extend sowie 3D-/Greenscreen-R2V',
        ],
        bestFor: 'Werbespots, Kurzserien, Film-Previs und finale Kundenabgaben',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Schnell)',
        badge: '2× schneller · Geringe Latenz',
        tagline:
          'Auf Tempo optimierte 2.5-Stufe mit rund 2× schnellerer Ausgabe und niedrigeren Sekundenkosten bei voller 30-s-Audio-Video-Synchronität.',
        specs: [
          '4–30 s durchgehende Clips mit nativ mitgeneriertem Ton',
          'Bis zu 20 multimodale Referenzen (10 Bilder + 5 Videos + 5 Audios)',
          'Schnelle Vorschau und Storyboards in 480p / 720p',
          'Ideal für häufige Iterationen und systematisches Prompt-Testing',
        ],
        bestFor: 'Schnelles Storyboarding, A/B-Prompt-Tests und Social-Entwürfe in Serie',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Budget · Hohes Volumen',
        tagline:
          'Schlanke, kosteneffiziente Variante für kurze Clips, schnelle Konzeptprüfungen und automatisierte Batch-Pipelines.',
        specs: [
          'Niedrige Token-Kosten pro Sekunde in 480p / 720p',
          'Verschlankte Text-zu-Video- und Bild-zu-Video-Eingaben',
          'Kurze Wartezeiten für tägliche Content-Batches',
          'Ideale Vorstufe vor dem Upgrade von Hero-Shots auf 2.5 Pro',
        ],
        bestFor: 'Tägliche Social-Clips, schnelle Ideenfindung und budgetbewusste Batch-Läufe',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Klassisch)',
        badge: 'Stabil · 15 s · 12 Refs',
        tagline:
          'Bewährtes Vorgängermodell in Jimeng- und Dreamina-Workflows für prägnante filmische Einstellungen von 4–15 s.',
        specs: [
          '4–15 s Generierung mit geschmeidiger Kameraphysik',
          'Bis zu 12 Referenz-Assets mit @Image- / @Video-Syntax',
          '720p / 1080p Ausgabe mit nativer Audiosynchronisation',
          'Verlässliches Verhalten für bestehende Seedance-2.0-Vorlagen',
        ],
        bestFor: 'Kurze UGC-Clips, bestehende 2.0-Prompt-Vorlagen und schnelle Einzelszenen',
      },
    ],
    rows: [
      {
        dimension: 'Einzelshot-Dauer',
        v25Flagship: '4–30 Sekunden am Stück + nahtloses Extend',
        v25Fast: '4–30 s (Flash) / kurze Schnell-Entwürfe (Lite)',
        v20Classic: '4–15 Sekunden pro Generierung',
      },
      {
        dimension: 'Multimodale Referenzen',
        v25Flagship: 'Bis zu 50 Assets (0–30 Bilder ≤30MB, 0–10 Videos ≤200MB, 0–10 Audios ≤15MB)',
        v25Fast: 'Bis zu 20 Assets (Flash: 10 Bilder + 5 Videos + 5 Audios) / schlank (Lite)',
        v20Classic: 'Bis zu 12 multimodale Referenzen',
      },
      {
        dimension: 'Auflösung & Ausgabe',
        v25Flagship: 'Natives 1080p (24fps), 4K-Mastering-Unterstützung, MP4/MOV',
        v25Fast: 'Schnelle Vorschau-Ausgabe in 480p / 720p',
        v20Classic: 'Standardausgabe in 720p / 1080p',
      },
      {
        dimension: 'Edit- & Extend-Steuerung',
        v25Flagship: 'Lokales In-Place-Edit (Objekt/Kleidung/Audio tauschen) + nahtloses Extend',
        v25Fast: 'Schnelle Entwurfs-Neugenerierung und Verlängerung',
        v20Classic: 'Nur komplette Neugenerierung; begrenzte lokale Änderungen',
      },
      {
        dimension: 'Natives Audio & Lippensynchronität',
        v25Flagship: 'Dialog-Lip-Sync in über 10 Sprachen, SFX, Atmo und reine Audio-Referenz',
        v25Fast: 'Mitgeneriertes synchronisiertes Audio',
        v20Classic: 'Standardmäßige native Audiogenerierung',
      },
      {
        dimension: 'Prompt- & Bewegungssteuerung',
        v25Flagship: '@Image1 / @Video1 / @Audio1 Syntax + 3D-Whitebox- & Greenscreen-R2V',
        v25Fast: '@Referenz-Syntax + schnelle Kamerasteuerung',
        v20Classic: 'Start-/Endframe + grundlegende R2V-Syntax',
      },
    ],
    templates: [
      {
        category: '30-s-Werbespot',
        title: 'Produktfilm in drei Akten (One-Take)',
        prompt:
          '30-Sekunden-Skincare-Werbespot in Kinoqualität, 16:9 1080p. Mattierte Serumflasche aus @Image1 auf feuchtem Marmor. [0-10s] Makro-Dolly-in, während Wassertropfen über das Glas perlen. [10-20s] Geschmeidiger 180-Grad-Bogen mit sonnigen Pflanzenschatten. [20-30s] Ruhiger Pull-back zum klaren Packshot; feine Wassertropfen-SFX und sanftes minimalistisches Klavier.',
      },
      {
        category: 'Vertikales Mikro-Drama',
        title: 'Zwei-Personen-Dialog im Regen (9:16)',
        prompt:
          'Vertikaler 9:16-Dramaclip, 20 s. Frau im beigen Trenchcoat aus @Image1 und Mann aus @Image2 unter einer Neon-Markise. Halbtotale aus der Hand fährt langsam in die Großaufnahme. Natürliche, ausdrucksstarke Lippensynchronität, konstante Gesichter und Outfits, dichter Regen und ferner Stadtverkehr.',
      },
      {
        category: '50-Asset-Konsistenz',
        title: 'Multi-Referenz für Szene & Garderobe',
        prompt:
          'Verknüpfe die Hauptfigur mit @Image1, die Outfit-Details mit @Image2, das Café-Interieur mit @Image3 und die Kamerafahrt mit @Video1. 25 s durchgehende Tracking-Aufnahme vom Straßeneingang bis zum Fenstertisch mit stabilem Licht und natürlicher Stoffphysik.',
      },
      {
        category: 'In-Place-Clip-Edit',
        title: 'Kleidung tauschen ohne Neudreh',
        prompt:
          'Edit @Video1: Ersetze den weißen Hoodie der Hauptfigur durch den taillierten smaragdgrünen Mantel aus @Image1. Behalte Körperbewegung, Mimik, Passanten im Hintergrund, Kamerafahrt-Tempo und die originale Umgebungs-Tonspur exakt bei.',
      },
      {
        category: 'Clip-Verlängerung',
        title: 'Nahtlose 15-s-Fortsetzung der Handlung',
        prompt:
          'Extend @Video1 ab dem letzten Frame um 15 Sekunden. Bewahre Gesicht der Figur, warmes Sonnenuntergangs-Kantenlicht und 35-mm-Filmkorn exakt, während sie an die Dachbrüstung tritt und über die Skyline blickt; der Wind schwillt sanft an.',
      },
      {
        category: 'Audio-gesteuertes Lip-Sync',
        title: 'Rhythmus & Stimme direkt aus der Tonspur',
        prompt:
          'Steuere Gesichtsanimation, Kopfdrehungen und Schnittrhythmus direkt über das Voiceover in @Audio1. Moderator aus @Image1 sitzt in einem warmen Podcast-Studio bei weichem Führungslicht, 24fps mit geringer Schärfentiefe, natürlichem Blinzeln und exakt abgestimmter Gestik.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 Demo 1: Filmische Bewegung',
        description:
          'Multimodale KI-Video-Demo mit dynamischer Seedance-Kameraführung und nativer Bewegungsphysik.',
      },
      {
        name: 'Seedance 2.5 Demo 2: Figur & Lichtstimmung',
        description:
          'Konsistentes Charakterporträt und filmischer Lichtwechsel, gerendert mit Seedance.',
      },
      {
        name: 'Seedance 2.5 Demo 3: Action & Storytelling',
        description:
          'Dynamische Szenenkontinuität über mehrere Beats hinweg als Nachweis der Regiekontrolle von Seedance.',
      },
      {
        name: 'Seedance 2.5 Demo 4: Commercial Visuals',
        description:
          'Detailreiche Produkt- und Atmosphärenstudie für professionelle KI-Werbeproduktionen.',
      },
    ],
  },
  pt: {
    presets: [
      {
        label: 'Comercial de 30 s',
        prompt:
          'Comercial de café de luxo de 30 s, 1080p 24fps. Frasco de estúdio de @Image1 sobre basalto escuro. 0-10 s aproximação macro lenta enquanto a crema do espresso escorre; 10-20 s movimento orbital com luz de recorte quente; 20-30 s recuo suave até o packshot principal com som nítido do líquido sendo servido.',
      },
      {
        label: 'Microdrama vertical',
        prompt:
          'Cena dramática vertical 9:16, plano-sequência de 20 s. Protagonista de @Image1 em um beco neon sob chuva vira-se para o detetive de @Image2; sincronização labial natural no diálogo, leve aproximação com câmera na mão, identidade facial estável e textura molhada do sobretudo.',
      },
      {
        label: 'R2V @Image1 + @Video1',
        prompt:
          'Use a aparência da personagem de @Image1 e a coreografia de câmera de @Video1. Mantenha figurino, continuidade de luz e física natural durante todo o plano de acompanhamento de 24 s com passos sincronizados e som ambiente urbano.',
      },
      {
        label: 'Edit local e Extend',
        prompt:
          'Edit @Video1: troque a jaqueta vermelha por um blazer grafite fosco mantendo intactos a postura do ator, a multidão ao fundo e o movimento panorâmico; em seguida faça Extend por 10 segundos enquanto o ator entra em um saguão envidraçado e ensolarado.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Principal · 30 s · 50 refs',
        tagline:
          'Nível principal de máxima fidelidade para narrativa cinematográfica, consistência complexa de múltiplos personagens e edição local precisa.',
        specs: [
          'Geração contínua em plano único de 4 a 30 s',
          'Até 50 referências multimodais (30 imagens + 10 vídeos + 10 áudios)',
          'Fluxos nativos em 1080p / 24fps e masterização 4K',
          'Edit local sem regravar, Extend temporal e R2V com 3D / chroma key',
        ],
        bestFor: 'Filmes publicitários, microdramas, pré-visualização e entregas finais a clientes',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Rápido)',
        badge: '2× mais rápido · Baixa latência',
        tagline:
          'Versão 2.5 otimizada para agilidade com entregas ~2× mais rápidas e menor custo por segundo, preservando a sincronia áudio-vídeo de 30 s.',
        specs: [
          'Clipes contínuos de 4 a 30 s com áudio nativo cogerado',
          'Até 20 referências multimodais (10 imagens + 5 vídeos + 5 áudios)',
          'Prévia rápida e storyboards em 480p / 720p',
          'Projetado para iteração frequente e testes rápidos de prompts',
        ],
        bestFor: 'Storyboarding ágil, testes A/B de prompts e rascunhos sociais em escala',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Econômico · Alto volume',
        tagline:
          'Variante leve e econômica calibrada para clipes curtos de baixo custo, validações rápidas de conceito e pipelines em lote.',
        specs: [
          'Baixo custo de tokens por segundo em 480p / 720p',
          'Entradas simplificadas de texto-para-vídeo e imagem-para-vídeo',
          'Fila veloz para lotes diários de conteúdo',
          'Etapa de rascunho ideal antes de levar cenas-chave ao 2.5 Pro',
        ],
        bestFor: 'Clipes diários para redes sociais, ideação rápida e lotes econômicos',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Clássico)',
        badge: 'Estável · 15 s · 12 refs',
        tagline:
          'Modelo consagrado da geração anterior usado no Jimeng e Dreamina para tomadas cinematográficas concisas de 4 a 15 s.',
        specs: [
          'Geração de 4 a 15 s com física de câmera fluida',
          'Até 12 ativos de referência com sintaxe @Image / @Video',
          'Saída em 720p / 1080p com sincronização de áudio nativa',
          'Comportamento previsível para templates legados do Seedance 2.0',
        ],
        bestFor: 'Clipes UGC curtos, templates 2.0 já prontos e cenas avulsas rápidas',
      },
    ],
    rows: [
      {
        dimension: 'Duração em plano único',
        v25Flagship: '4–30 segundos contínuos + recurso Extend',
        v25Fast: '4–30 s (Flash) / rascunhos curtos velozes (Lite)',
        v20Classic: '4–15 segundos por geração',
      },
      {
        dimension: 'Referências multimodais',
        v25Flagship: 'Até 50 ativos (0–30 imagens ≤30MB, 0–10 vídeos ≤200MB, 0–10 áudios ≤15MB)',
        v25Fast: 'Até 20 ativos (Flash: 10 img + 5 vid + 5 áudio) / simplificado (Lite)',
        v20Classic: 'Até 12 referências multimodais',
      },
      {
        dimension: 'Resolução e entrega',
        v25Flagship: '1080p nativo (24fps), suporte a masterização 4K, MP4/MOV',
        v25Fast: 'Prévia rápida em 480p / 720p',
        v20Classic: 'Saída padrão em 720p / 1080p',
      },
      {
        dimension: 'Controle de Edit e Extend',
        v25Flagship: 'Edit local regional (trocar objeto/figurino/áudio) + Extend contínuo',
        v25Fast: 'Regeneração rápida de rascunhos e extensão',
        v20Classic: 'Regeneração completa do clipe; edição local limitada',
      },
      {
        dimension: 'Áudio nativo e lip-sync',
        v25Flagship: 'Sincronia labial em 10+ idiomas, efeitos, ambiência e referência só de áudio',
        v25Fast: 'Áudio sincronizado cogerado',
        v20Classic: 'Geração padrão de áudio nativo',
      },
      {
        dimension: 'Controle de prompt e movimento',
        v25Flagship: 'Sintaxe @Image1 / @Video1 / @Audio1 + R2V com 3D white-box e fundo verde',
        v25Fast: 'Sintaxe @referência + controle rápido de câmera',
        v20Classic: 'Primeiro/último quadro + sintaxe R2V básica',
      },
    ],
    templates: [
      {
        category: 'Comercial 30 s',
        title: 'Filme de produto em três atos (tomada única)',
        prompt:
          'Comercial cinematográfico de skincare de 30 s, 16:9 1080p. Frasco de sérum em vidro fosco de @Image1 sobre mármore úmido. [0-10s] Dolly-in macro enquanto gotas de água deslizam pelo frasco. [10-20s] Arco suave de 180 graus revelando sombras botânicas iluminadas pelo sol. [20-30s] Recuo lento para packshot limpo; som cristalino de gotas e piano minimalista suave.',
      },
      {
        category: 'Microdrama vertical',
        title: 'Diálogo sob chuva entre dois personagens (9:16)',
        prompt:
          'Clipe dramático vertical 9:16 de 20 s. Mulher de sobretudo bege de @Image1 e homem de @Image2 sob toldo neon. Plano médio com câmera na mão aproximando-se devagar até close-up. Sincronia labial expressiva e natural, rostos e roupas estáveis, chuva forte e trânsito distante.',
      },
      {
        category: 'Consistência de 50 ativos',
        title: 'Trava multirreferência de cena e figurino',
        prompt:
          'Vincule a identidade principal a @Image1, os detalhes do figurino a @Image2, o interior da cafeteria a @Image3 e o deslize de câmera a @Video1. Plano de acompanhamento contínuo de 25 s da entrada na rua até a mesa junto à janela, com iluminação estável e caimento natural dos tecidos.',
      },
      {
        category: 'Edit local de clipe',
        title: 'Trocar figurino sem refilmar',
        prompt:
          'Edit @Video1: substitua o moletom branco do protagonista pelo casaco esmeralda de alfaiataria de @Image1. Preserve exatamente os movimentos do corpo, as expressões faciais, os pedestres ao fundo, a velocidade da câmera e a trilha de som ambiente original.',
      },
      {
        category: 'Extensão de clipe',
        title: 'Continuação narrativa contínua de 15 s',
        prompt:
          'Extend @Video1 em 15 segundos a partir do quadro final. Mantenha exatamente o rosto da personagem, a luz quente de pôr do sol no contorno e a granulação de filme 35 mm enquanto ela se aproxima da borda do terraço observando o horizonte; o som do vento cresce suavemente.',
      },
      {
        category: 'Lip-sync guiado por áudio',
        title: 'Ritmo e voz conduzidos pela faixa de áudio',
        prompt:
          'Conduza a animação facial, os movimentos de cabeça e o ritmo visual diretamente a partir da locução em @Audio1. Apresentador de @Image1 sentado em um estúdio de podcast acolhedor com luz principal suave, 24fps com pouca profundidade de campo, piscadas naturais e gestos das mãos sincronizados a cada tempo.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Demo 1 de movimento cinematográfico Seedance 2.5',
        description:
          'Demonstração de vídeo IA multimodal gerada com movimentação de câmera Seedance e física nativa.',
      },
      {
        name: 'Demo 2 de personagem e iluminação Seedance 2.5',
        description:
          'Retrato consistente de personagem e transição cinematográfica de luz renderizados pelo Seedance.',
      },
      {
        name: 'Demo 3 de ação e narrativa Seedance 2.5',
        description:
          'Continuidade dinâmica em múltiplos tempos exibindo controle de direção no Seedance.',
      },
      {
        name: 'Demo 4 visual publicitário Seedance 2.5',
        description:
          'Apresentação de produto e atmosfera em alta fidelidade para produção comercial com IA.',
      },
    ],
  },
  it: {
    presets: [
      {
        label: 'Spot pubblicitario 30 s',
        prompt:
          'Spot caffè di lusso da 30 s, 1080p 24fps. Bottiglia da studio di @Image1 su basalto scuro. 0-10 s lento push-in macro mentre la crema dell’espresso scende; 10-20 s movimento orbitale con calda luce di taglio; 20-30 s lento arretramento verso il packshot finale con suono nitido del versamento.',
      },
      {
        label: 'Micro-drama verticale',
        prompt:
          'Scena drammatica verticale 9:16, piano sequenza da 20 s. La protagonista di @Image1 in un vicolo neon sotto la pioggia si volta verso il detective di @Image2; lip-sync naturale nei dialoghi, leggero avanzamento a mano, volto coerente e trama bagnata del trench.',
      },
      {
        label: 'R2V @Image1 + @Video1',
        prompt:
          'Usa l’aspetto del personaggio da @Image1 e la coreografia di camera da @Video1. Mantieni abiti, continuità luminosa e fisica naturale lungo tutta la carrellata continua da 24 s, con passi sincronizzati e atmosfera urbana.',
      },
      {
        label: 'Edit locale ed Extend',
        prompt:
          'Edit @Video1: sostituisci la giacca rossa con un blazer grigio antracite opaco lasciando invariati posa dell’attore, folla sullo sfondo e panoramica di camera, poi usa Extend per 10 secondi mentre l’attore entra in una hall vetrata illuminata dal sole.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Ammiraglia · 30 s · 50 ref',
        tagline:
          'Livello di punta ad altissima fedeltà per narrazione cinematografica, coerenza complessa multi-personaggio e ritocco locale di precisione.',
        specs: [
          'Generazione continua in piano singolo da 4 a 30 s',
          'Fino a 50 riferimenti multimodali (30 immagini + 10 video + 10 audio)',
          'Flussi nativi 1080p / 24fps e mastering 4K',
          'Edit locale sul posto, Extend temporale e R2V 3D / green screen',
        ],
        bestFor: 'Spot commerciali, micro-drama, pre-visualizzazione cinematografica e consegne finali',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Veloce)',
        badge: '2× più veloce · Bassa latenza',
        tagline:
          'Livello 2.5 ottimizzato per la rapidità con tempi ~2× più brevi e costo al secondo ridotto, mantenendo la sincronia audio-video a 30 s.',
        specs: [
          'Clip continue da 4 a 30 s con audio nativo co-generato',
          'Fino a 20 riferimenti multimodali (10 immagini + 5 video + 5 audio)',
          'Anteprima rapida e storyboard in 480p / 720p',
          'Pensato per iterazioni frequenti e test rapidi dei prompt',
        ],
        bestFor: 'Storyboarding rapido, test A/B sui prompt e bozze social ad alto ritmo',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Mini)',
        badge: 'Conveniente · Alti volumi',
        tagline:
          'Variante leggera ed economica calibrata per clip brevi a basso costo, verifiche rapide di concept e pipeline automatizzate in blocco.',
        specs: [
          'Basso consumo di token al secondo in 480p / 720p',
          'Input essenziali testo-a-video e immagine-a-video',
          'Coda rapida per lotti quotidiani di contenuti',
          'Passaggio ideale in bozza prima di portare le inquadrature chiave su 2.5 Pro',
        ],
        bestFor: 'Clip social quotidiane, ideazione veloce e produzioni in blocco economiche',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Classico)',
        badge: 'Stabile · 15 s · 12 ref',
        tagline:
          'Collaudato modello precedente usato nei flussi Jimeng e Dreamina per riprese cinematografiche concise da 4 a 15 s.',
        specs: [
          'Generazione da 4 a 15 s con fisica di camera fluida',
          'Fino a 12 asset di riferimento con sintassi @Image / @Video',
          'Output 720p / 1080p con sincronizzazione audio nativa',
          'Prompting prevedibile per i template classici di Seedance 2.0',
        ],
        bestFor: 'Brevi clip UGC, template 2.0 già collaudati e singole scene rapide',
      },
    ],
    rows: [
      {
        dimension: 'Durata piano singolo',
        v25Flagship: '4–30 secondi continui + estensione Extend',
        v25Fast: '4–30 s (Flash) / bozze brevi rapide (Lite)',
        v20Classic: '4–15 secondi per generazione',
      },
      {
        dimension: 'Riferimenti multimodali',
        v25Flagship: 'Fino a 50 asset (0–30 immagini ≤30MB, 0–10 video ≤200MB, 0–10 audio ≤15MB)',
        v25Fast: 'Fino a 20 asset (Flash: 10 img + 5 vid + 5 audio) / essenziale (Lite)',
        v20Classic: 'Fino a 12 riferimenti multimodali',
      },
      {
        dimension: 'Risoluzione e output',
        v25Flagship: '1080p nativo (24fps), supporto mastering 4K, MP4/MOV',
        v25Fast: 'Output anteprima rapida in 480p / 720p',
        v20Classic: 'Output standard in 720p / 1080p',
      },
      {
        dimension: 'Controllo Edit ed Extend',
        v25Flagship: 'Edit locale mirato (oggetto/abito/audio) + Extend senza stacchi',
        v25Fast: 'Rigenerazione rapida bozze ed estensione',
        v20Classic: 'Rigenerazione completa della clip; modifiche locali limitate',
      },
      {
        dimension: 'Audio nativo e lip-sync',
        v25Flagship: 'Lip-sync dialoghi in oltre 10 lingue, SFX, ambiente e riferimento solo audio',
        v25Fast: 'Audio sincronizzato co-generato',
        v20Classic: 'Generazione audio nativa standard',
      },
      {
        dimension: 'Controllo prompt e movimento',
        v25Flagship: 'Sintassi @Image1 / @Video1 / @Audio1 + R2V 3D white-box e green screen',
        v25Fast: 'Sintassi @riferimento + controllo rapido di camera',
        v20Classic: 'Primo/ultimo fotogramma + sintassi R2V base',
      },
    ],
    templates: [
      {
        category: 'Spot 30 s',
        title: 'Film di prodotto in tre atti (piano unico)',
        prompt:
          'Spot skincare cinematografico da 30 s, 16:9 1080p. Flacone di siero in vetro satinato di @Image1 su marmo bagnato. [0-10s] Dolly-in macro mentre gocce d’acqua scivolano sul vetro. [10-20s] Arco fluido di 180 gradi che svela ombre botaniche al sole. [20-30s] Lento arretramento verso un packshot pulito; suono nitido di gocce d’acqua e pianoforte minimalista morbido.',
      },
      {
        category: 'Micro-drama verticale',
        title: 'Dialogo sotto la pioggia a due personaggi (9:16)',
        prompt:
          'Clip drammatica verticale 9:16 da 20 s. Donna in trench beige di @Image1 e uomo di @Image2 sotto una tenda al neon. Piano medio a mano che avanza lentamente fino al primo piano. Lip-sync espressivo e naturale, volti e abiti coerenti, pioggia battente e traffico lontano.',
      },
      {
        category: 'Coerenza 50 asset',
        title: 'Blocco scena e guardaroba multi-riferimento',
        prompt:
          'Associa l’identità del protagonista a @Image1, i dettagli dell’abito a @Image2, l’interno della caffetteria a @Image3 e lo scorrimento di camera a @Video1. Carrellata continua da 25 s dall’ingresso su strada al tavolo vicino alla finestra con luce stabile e drappeggio naturale dei tessuti.',
      },
      {
        category: 'Edit locale della clip',
        title: 'Cambiare guardaroba senza rigirare',
        prompt:
          'Edit @Video1: sostituisci la felpa bianca del protagonista con il cappotto smeraldo sartoriale di @Image1. Conserva esattamente movimenti del corpo, espressioni del volto, passanti sullo sfondo, velocità del carrello e traccia audio ambientale originale.',
      },
      {
        category: 'Estensione clip',
        title: 'Prosecuzione narrativa continua di 15 s',
        prompt:
          'Extend @Video1 di 15 secondi dal fotogramma finale. Mantieni identici il volto del personaggio, la calda luce radente del tramonto e la grana pellicola 35 mm mentre si affaccia sul parapetto del tetto osservando lo skyline; il suono del vento cresce con dolcezza.',
      },
      {
        category: 'Lip-sync guidato da audio',
        title: 'Ritmo e voce sincronizzati dall’audio',
        prompt:
          'Guida animazione facciale, movimenti del capo e ritmo di montaggio direttamente dalla voce fuori campo di @Audio1. Presentatore di @Image1 seduto in uno studio podcast caldo con luce principale morbida, 24fps a ridotta profondità di campo, battiti di ciglia naturali e gesti delle mani sincronizzati su ogni accento.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Demo 1 Movimento cinematografico Seedance 2.5',
        description:
          'Vetrina video IA multimodale generata con movimenti di camera Seedance e fisica nativa.',
      },
      {
        name: 'Demo 2 Personaggio e illuminazione Seedance 2.5',
        description:
          'Ritratto coerente del personaggio e transizione luminosa cinematografica realizzati con Seedance.',
      },
      {
        name: 'Demo 3 Azione e storytelling Seedance 2.5',
        description:
          'Continuità dinamica multi-tempo che dimostra il controllo registico di Seedance.',
      },
      {
        name: 'Demo 4 Visual pubblicitario Seedance 2.5',
        description:
          'Dimostrazione ad alta fedeltà di prodotto e atmosfera per la produzione video commerciale IA.',
      },
    ],
  },
  ja: {
    presets: [
      {
        label: '30秒コマーシャル広告',
        prompt:
          '30秒のラグジュアリーコーヒーCM、1080p 24fps。暗い玄武岩の上に置かれた @Image1 のスタジオボトル。0〜10秒はエスプレッソのクレマが注がれる様子へマクロでゆっくり寄り、10〜20秒は温かなリムライトの中で滑らかに回り込み、20〜30秒はクリアな注ぎ音とともにヒーローパックショットへ引く。',
      },
      {
        label: '縦型ショートドラマ',
        prompt:
          '9:16の縦型ドラマシーン、20秒ワンカット。雨に濡れたネオン路地で @Image1 のヒロインが @Image2 の刑事へ振り返る。自然なセリフのリップシンク、控えめな手持ちプッシュイン、一貫した顔立ちと濡れたトレンチコートの質感を維持。',
      },
      {
        label: '@Image1 + @Video1 R2V',
        prompt:
          '@Image1 のキャラクター外観と @Video1 のカメラワークを適用。衣装やライティングの連続性、自然な物理挙動を24秒のトラッキングショット全体で保ち、足音と街の環境音を同期させる。',
      },
      {
        label: '部分 Edit ＆ Extend',
        prompt:
          'Edit @Video1：赤いジャケットをマットなチャコールグレーのブレザーへ差し替え、俳優のポーズや背景の通行人、カメラパンは維持。その後 Extend で10秒延長し、陽光あふれるガラス張りのロビーへ歩いて入る。',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'フラッグシップ · 30秒 · 50参照',
        tagline:
          '映画品質のストーリーテリング、複数キャラクターの一貫性維持、高精度な部分編集に対応する最上位モデル。',
        specs: [
          '4〜30秒の連続ワンショット生成',
          '最大50件のマルチモーダル参照（画像30＋動画10＋音声10）',
          'ネイティブ 1080p / 24fps および 4K マスタリング対応',
          'インプレース部分 Edit、時系列 Extend、3D／グリーンバック R2V',
        ],
        bestFor: 'CM広告、ショートドラマ、映像プリビズ、クライアント最終納品',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash（高速版）',
        badge: '約2倍高速 · 低遅延',
        tagline:
          '30秒の音声同期を保ったまま約2倍の生成速度と低単価を実現する、高速検証向けの2.5モデル。',
        specs: [
          'ネイティブ同時音声付きの4〜30秒連続クリップ',
          '最大20件のマルチモーダル参照（画像10＋動画5＋音声5）',
          '480p / 720p での高速プレビュー＆絵コンテ出力',
          '高頻度な試行錯誤やプロンプト比較検証に最適',
        ],
        bestFor: '迅速な絵コンテ作成、プロンプトA/B検証、SNS向け量産ドラフト',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite（軽量版）',
        badge: '低コスト · 大量生成',
        tagline:
          'コスト重視の短尺クリップ制作、素早い企画検証、自動バッチ処理向けに調整された軽量モデル。',
        specs: [
          '480p / 720p で1秒あたりの消費トークンを抑制',
          'テキストから動画・画像から動画のシンプルな入力構成',
          '日々のバッチ制作を支える高速キュー応答',
          '本番カットを 2.5 Pro へ引き上げる前の試作段階に最適',
        ],
        bestFor: '毎日のSNSショート動画、素早いアイデア検証、低予算バッチ制作',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0（クラシック）',
        badge: '安定版 · 15秒 · 12参照',
        tagline:
          'Jimeng や Dreamina の制作現場で実績ある前世代モデル。4〜15秒の端的なシネマティックカットに好適。',
        specs: [
          '滑らかなカメラ物理を備えた4〜15秒生成',
          '@Image / @Video 構文による最大12件の参照素材',
          'ネイティブ音声同期付きの 720p / 1080p 出力',
          '既存の Seedance 2.0 テンプレートで安定した再現性',
        ],
        bestFor: '短尺UGCクリップ、既存2.0プロンプト資産の活用、単発カット生成',
      },
    ],
    rows: [
      {
        dimension: 'ワンショット尺',
        v25Flagship: '4〜30秒の連続生成＋シームレスな Extend',
        v25Fast: '4〜30秒（Flash）／短尺高速ドラフト（Lite）',
        v20Classic: '1回あたり4〜15秒',
      },
      {
        dimension: 'マルチモーダル参照上限',
        v25Flagship: '最大50素材（画像0〜30件 ≤30MB、動画0〜10件 ≤200MB、音声0〜10件 ≤15MB）',
        v25Fast: '最大20素材（Flash：画像10＋動画5＋音声5）／軽量入力（Lite）',
        v20Classic: '最大12件のマルチモーダル参照',
      },
      {
        dimension: '解像度と出力形式',
        v25Flagship: 'ネイティブ 1080p（24fps）、4K マスタリング対応、MP4/MOV',
        v25Fast: '480p / 720p 高速プレビュー出力',
        v20Classic: '720p / 1080p 標準出力',
      },
      {
        dimension: 'Edit ＆ Extend 制御',
        v25Flagship: '部分インプレース Edit（物体・衣装・音声の置換）＋継ぎ目ない Extend',
        v25Fast: 'ドラフトの高速再生成および延長',
        v20Classic: 'クリップ全体の再生成のみ（部分編集は限定的）',
      },
      {
        dimension: 'ネイティブ音声・リップシンク',
        v25Flagship: '10言語以上のセリフ口パク同期、効果音、環境音、音声単体参照',
        v25Fast: '映像と同時生成される同期音声',
        v20Classic: '標準のネイティブ音声生成',
      },
      {
        dimension: 'プロンプト・モーション制御',
        v25Flagship: '@Image1 / @Video1 / @Audio1 構文＋3Dホワイトボックス＆グリーンバック R2V',
        v25Fast: '@参照構文＋高速カメラワーク制御',
        v20Classic: '先頭／末尾フレーム指定＋基本 R2V 構文',
      },
    ],
    templates: [
      {
        category: '30秒コマーシャル',
        title: '三幕構成のプロダクト映像（ワンテイク）',
        prompt:
          '30秒のシネマティックなスキンケアCM、16:9 1080p。濡れた大理石の上に置いた @Image1 のすりガラス製美容液ボトル。[0-10s] 水滴がボトルを伝い落ちる様子へマクロドリーイン。[10-20s] 滑らかな180度回り込みで日差しと植物の影を映す。[20-30s] ゆっくり引いて端正なパックショットへ。澄んだ水滴音と繊細なミニマルピアノ。',
      },
      {
        category: '縦型ショートドラマ',
        title: '雨の夜の二人芝居（9:16）',
        prompt:
          '9:16の縦型20秒ドラマクリップ。ネオンの庇の下に立つベージュのトレンチコート姿の女性 @Image1 と男性 @Image2。手持ちミディアムショットからゆっくりクローズアップへ寄る。自然で豊かなリップシンク、ブレない顔と衣装、強い雨音と遠くの街の走行音。',
      },
      {
        category: '50素材一貫性',
        title: '複数参照によるシーン＆衣装固定',
        prompt:
          '主人公の顔立ちを @Image1、衣装ディテールを @Image2、カフェ内装を @Image3、カメラの滑らかな動きを @Video1 に紐付け。通りの入口から窓際の席までを25秒連続トラッキングで追い、安定した光と自然な布の揺れを維持。',
      },
      {
        category: '部分クリップ Edit',
        title: '撮り直さずに衣装だけを差し替え',
        prompt:
          'Edit @Video1：主人公の白いパーカーを @Image1 の仕立ての良いエメラルド色のコートに変更。身体の動き、表情、背景の歩行者、ドリー速度、元の環境音トラックは一切変えずに維持。',
      },
      {
        category: 'クリップ延長',
        title: 'シームレスな15秒ストーリー延長',
        prompt:
          'Extend @Video1 を最終フレームから15秒延長。キャラクターの顔立ち、夕暮れの温かなリムライト、35mmフィルム粒子をそのまま保ち、彼女が屋上の縁へ歩み出て街並みを見渡す。風の環境音が穏やかに高まる。',
      },
      {
        category: '音声主導リップシンク',
        title: '音声リズムに合わせた表情＆声同期',
        prompt:
          '@Audio1 のナレーションから直接、表情アニメーション、首の動き、カットテンポを駆動。温かみのあるポッドキャストスタジオで柔らかいキーライトに照らされた @Image1 の話し手を24fpsの浅い被写界深度で撮影し、自然な瞬きと手振りをすべての拍に同期。',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 シネマティックモーション デモ 1',
        description:
          'Seedance のカメラワークとネイティブな物理表現で生成したマルチモーダルAI動画ショーケース。',
      },
      {
        name: 'Seedance 2.5 キャラクター＆ライティング デモ 2',
        description:
          '一貫した人物描写と映画的な光の移ろいを Seedance でレンダリングした実例。',
      },
      {
        name: 'Seedance 2.5 アクション＆ストーリーテリング デモ 3',
        description:
          '複数ビートにわたるダイナミックな連続性で Seedance の演出制御力を実証。',
      },
      {
        name: 'Seedance 2.5 コマーシャルビジュアル デモ 4',
        description:
          'AI商用映像制作に向けた高精細なプロダクト表現と空間演出のショーケース。',
      },
    ],
  },
  ko: {
    presets: [
      {
        label: '30초 상업 광고',
        prompt:
          '30초 럭셔리 커피 광고, 1080p 24fps. 어두운 현무암 위의 @Image1 스튜디오 보틀. 0-10초 에스프레소 크레마가 흐르며 느린 매크로 푸시인, 10-20초 따뜻한 림라이트 속 오르빗 샷, 20-30초 또렷한 따르는 효과음과 함께 히어로 팩샷으로 부드럽게 풀백.',
      },
      {
        label: '세로형 숏폼 드라마',
        prompt:
          '9:16 세로형 드라마 장면, 20초 원테이크. 비 젖은 네온 골목에서 @Image1 여주인공이 @Image2 형사를 향해 돌아본다. 자연스러운 대사 립싱크, 절제된 핸드헬드 푸시인, 일관된 얼굴 정체성과 젖은 트렌치코트 질감 유지.',
      },
      {
        label: '@Image1 + @Video1 R2V',
        prompt:
          '@Image1 의 캐릭터 외형과 @Video1 의 카메라 동선을 그대로 결합. 24초 연속 트래킹 샷 전반에 걸쳐 의상, 조명 연속성, 자연스러운 물리 움직임을 유지하고 발소리와 도시 환경음을 동기화.',
      },
      {
        label: '부분 Edit 및 Extend',
        prompt:
          'Edit @Video1: 배우의 포즈, 배경 인파, 카메라 패닝은 그대로 둔 채 빨간 재킷만 매트한 차콜 블레이저로 교체하고, 이어서 Extend 로 10초 연장해 배우가 햇살 가득한 유리 로비로 걸어 들어가는 장면을 생성.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: '플래그십 · 30초 · 50개 참조',
        tagline:
          '시네마급 스토리텔링, 복잡한 다중 인물 일관성, 정밀한 부분 편집을 위한 최고 사양 플래그십 등급.',
        specs: [
          '4~30초 끊김 없는 단일 샷 연속 생성',
          '최대 50개 멀티모달 참조(이미지 30 + 비디오 10 + 오디오 10)',
          '네이티브 1080p / 24fps 및 4K 마스터링 워크플로',
          '인플레이스 부분 Edit, 시간축 Extend 및 3D/그린스크린 R2V',
        ],
        bestFor: '상업 광고, 숏폼 드라마, 영화 프리비즈, 최종 클라이언트 납품',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (고속)',
        badge: '2배 고속 · 저지연',
        tagline:
          '30초 오디오-비디오 동기화를 유지하면서 약 2배 빠른 생성 속도와 낮은 초당 비용을 제공하는 고속 2.5 등급.',
        specs: [
          '네이티브 동시 오디오가 포함된 4~30초 연속 클립',
          '최대 20개 멀티모달 참조(이미지 10 + 비디오 5 + 오디오 5)',
          '480p / 720p 고속 프리뷰 및 스토리보드 출력',
          '빈번한 반복 작업과 프롬프트 검증에 최적화',
        ],
        bestFor: '빠른 스토리보딩, 프롬프트 A/B 테스트, 대량 소셜 시안 제작',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (미니)',
        badge: '경제형 · 대량 생성',
        tagline:
          '저비용 숏클립, 신속한 콘셉트 검증, 자동화 배치 파이프라인에 맞춰 설계된 경량 경제 모델.',
        specs: [
          '480p / 720p 기준 낮은 초당 토큰 비용',
          '간소화된 텍스트-투-비디오 및 이미지-투-비디오 입력',
          '일일 콘텐츠 대량 생산을 위한 빠른 대기열 처리',
          '핵심 컷을 2.5 Pro로 업그레이드하기 전 이상적인 시안 단계',
        ],
        bestFor: '데일리 소셜 클립, 빠른 아이디어 검증, 예산 중심 배치 작업',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (클래식)',
        badge: '안정형 · 15초 · 12개 참조',
        tagline:
          'Jimeng 과 Dreamina 워크플로에서 검증된 이전 세대 모델로, 4~15초의 간결한 시네마틱 컷에 적합.',
        specs: [
          '부드러운 카메라 물리를 갖춘 4~15초 생성',
          '@Image / @Video 구문 기반 최대 12개 참조 에셋',
          '네이티브 오디오 동기화 지원 720p / 1080p 출력',
          '기존 Seedance 2.0 프롬프트 템플릿과의 안정적 호환',
        ],
        bestFor: '짧은 UGC 클립, 기존 2.0 프롬프트 재사용, 빠른 단일 장면',
      },
    ],
    rows: [
      {
        dimension: '단일 샷 길이',
        v25Flagship: '4~30초 연속 생성 + 매끄러운 Extend',
        v25Fast: '4~30초(Flash) / 짧은 초고속 시안(Lite)',
        v20Classic: '회당 4~15초 생성',
      },
      {
        dimension: '멀티모달 참조 한도',
        v25Flagship: '최대 50개 에셋(이미지 0~30 ≤30MB, 비디오 0~10 ≤200MB, 오디오 0~10 ≤15MB)',
        v25Fast: '최대 20개 에셋(Flash: 이미지 10 + 비디오 5 + 오디오 5) / 경량 입력(Lite)',
        v20Classic: '최대 12개 멀티모달 참조',
      },
      {
        dimension: '해상도 및 출력',
        v25Flagship: '네이티브 1080p(24fps), 4K 마스터링 지원, MP4/MOV',
        v25Fast: '480p / 720p 빠른 프리뷰 출력',
        v20Classic: '720p / 1080p 표준 출력',
      },
      {
        dimension: 'Edit 및 Extend 제어',
        v25Flagship: '부분 인플레이스 Edit(사물/의상/오디오 교체) + 자연스러운 Extend',
        v25Fast: '빠른 시안 재생성 및 구간 연장',
        v20Classic: '클립 전체 재생성 중심, 부분 편집 제한적',
      },
      {
        dimension: '네이티브 오디오 및 립싱크',
        v25Flagship: '10개 이상 언어 대사 립싱크, 효과음, 환경음, 오디오 단독 참조',
        v25Fast: '동시 생성되는 동기화 오디오',
        v20Classic: '표준 네이티브 오디오 생성',
      },
      {
        dimension: '프롬프트 및 모션 제어',
        v25Flagship: '@Image1 / @Video1 / @Audio1 구문 + 3D 화이트박스 및 그린스크린 R2V',
        v25Fast: '@참조 구문 + 빠른 카메라 제어',
        v20Classic: '첫/끝 프레임 지정 + 기본 R2V 구문',
      },
    ],
    templates: [
      {
        category: '30초 상업 광고',
        title: '3막 구성 제품 필름(원테이크)',
        prompt:
          '30초 시네마틱 스킨케어 광고, 16:9 1080p. 젖은 대리석 위의 @Image1 반투명 유리 세럼 병. [0-10s] 물방울이 병 표면을 타고 흐르는 매크로 돌리인. [10-20s] 햇살과 식물 그림자를 드러내는 부드러운 180도 아크 샷. [20-30s] 깔끔한 팩샷으로 느린 풀백, 청량한 물방울 효과음과 잔잔한 미니멀 피아노.',
      },
      {
        category: '세로형 숏폼 드라마',
        title: '빗속 2인 대화 장면(9:16)',
        prompt:
          '9:16 세로 20초 드라마 클립. 네온 차양 아래 베이지 트렌치코트를 입은 @Image1 여성과 @Image2 남성. 핸드헬드 미디엄 샷에서 클로즈업으로 천천히 전진. 자연스럽고 풍부한 립싱크, 흔들림 없는 얼굴과 의상, 굵은 빗소리와 먼 도시 차량 소음.',
      },
      {
        category: '50개 에셋 일관성',
        title: '다중 참조 장면 및 의상 고정',
        prompt:
          '주인공 외형은 @Image1, 의상 디테일은 @Image2, 카페 내부는 @Image3, 카메라 이동은 @Video1 에 고정. 거리 입구에서 창가 테이블까지 인물을 따라가는 25초 연속 트래킹 샷으로 안정적인 조명과 자연스러운 옷감 물리를 유지.',
      },
      {
        category: '부분 클립 Edit',
        title: '재촬영 없이 인물 의상만 교체',
        prompt:
          'Edit @Video1: 주인공의 흰색 후드티를 @Image1 의 테일러드 에메랄드 코트로 교체. 신체 움직임, 표정, 배경 행인, 카메라 돌리 속도, 원본 주변 오디오 트랙은 그대로 유지.',
      },
      {
        category: '클립 연장',
        title: '끊김 없는 15초 서사 이어가기',
        prompt:
          'Extend @Video1 의 마지막 프레임에서 15초 연장. 캐릭터의 얼굴, 따뜻한 노을 림라이트, 35mm 필름 그레인을 동일하게 유지하며 그녀가 옥상 난간으로 걸어가 스카이라인을 바라보고 바람 소리가 은은하게 커진다.',
      },
      {
        category: '오디오 기반 립싱크',
        title: '오디오 리듬 및 음성 맞춤 연출',
        prompt:
          '@Audio1 보이스오버에 맞춰 얼굴 표정, 고개 움직임, 컷 호흡을 직접 구동. 부드러운 키라이트가 비추는 따뜻한 팟캐스트 스튜디오의 @Image1 진행자를 24fps 얕은 피사계 심도로 담아 자연스러운 눈 깜빡임과 손동작을 모든 박자에 동기화.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5 시네마틱 모션 데모 1',
        description:
          'Seedance 의 카메라 워크와 네이티브 물리 엔진으로 제작한 멀티모달 AI 영상 쇼케이스.',
      },
      {
        name: 'Seedance 2.5 캐릭터 및 조명 데모 2',
        description:
          '일관된 인물 포트레이트와 영화 같은 조명 전환을 구현한 Seedance 렌더링 예시.',
      },
      {
        name: 'Seedance 2.5 액션 및 스토리텔링 데모 3',
        description:
          '여러 전개 박자를 매끄럽게 잇는 역동적 연속성으로 Seedance 연출 제어력을 증명.',
      },
      {
        name: 'Seedance 2.5 상업 비주얼 데모 4',
        description:
          'AI 상업 영상 제작을 위한 고선명 제품 디테일과 분위기 연출 쇼케이스.',
      },
    ],
  },
  ru: {
    presets: [
      {
        label: '30-сек. рекламный ролик',
        prompt:
          '30-секундная реклама премиального кофе, 1080p 24fps. Студийный флакон из @Image1 на тёмном базальте. 0–10 с медленный макро-наезд, пока стекает крема эспрессо; 10–20 с плавный облёт с тёплым контровым светом; 20–30 с мягкий отъезд к финальному пэкшоту с чётким звуком налива.',
      },
      {
        label: 'Вертикальная микро-драма',
        prompt:
          'Вертикальная драматическая сцена 9:16, один непрерывный дубль 20 с. Героиня из @Image1 в дождливом неоновом переулке оборачивается к детективу из @Image2; естественный липсинк диалога, деликатный наезд с рук, стабильные черты лица и мокрая фактура тренча.',
      },
      {
        label: 'R2V @Image1 + @Video1',
        prompt:
          'Возьми внешность персонажа из @Image1 и хореографию камеры из @Video1. Сохрани одежду, непрерывность освещения и естественную физику на всём протяжении 24-секундной проводки с синхронными шагами и шумом города.',
      },
      {
        label: 'Локальный Edit и Extend',
        prompt:
          'Edit @Video1: замени красную куртку на матовый угольно-серый блейзер, не меняя позу актёра, толпу на фоне и панораму камеры, а затем примени Extend на 10 секунд, пока актёр входит в залитый солнцем стеклянный холл.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Флагман · 30 с · 50 реф.',
        tagline:
          'Флагманский уровень максимального качества для кинематографичного сторителлинга, сложной согласованности персонажей и точечного редактирования.',
        specs: [
          'Непрерывная генерация одним кадром от 4 до 30 с',
          'До 50 мультимодальных референсов (30 изображений + 10 видео + 10 аудио)',
          'Нативный 1080p / 24fps и пайплайны мастеринга в 4K',
          'Локальный Edit без пересъёмки, плавный Extend и R2V с 3D/хромакеем',
        ],
        bestFor: 'Рекламные ролики, микро-сериалы, кино-превиз и финальные клиентские сдачи',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Быстрый)',
        badge: 'В 2× быстрее · Низкая задержка',
        tagline:
          'Ускоренная версия 2.5 с примерно двукратным выигрышем по времени и меньшей стоимостью секунды при сохранении 30-секундной синхронизации звука.',
        specs: [
          'Непрерывные ролики 4–30 с с нативной синхронной озвучкой',
          'До 20 мультимодальных референсов (10 изображений + 5 видео + 5 аудио)',
          'Быстрый предпросмотр и раскадровки в 480p / 720p',
          'Создан для частых итераций и быстрого тестирования промптов',
        ],
        bestFor: 'Быстрый сторибординг, A/B-тесты промптов и потоковые черновики для соцсетей',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Мини)',
        badge: 'Эконом · Высокий объём',
        tagline:
          'Облегчённая экономичная модель для коротких роликов, оперативной проверки концепций и автоматизированных пакетных запусков.',
        specs: [
          'Низкий расход токенов за секунду в 480p / 720p',
          'Упрощённый ввод текст-в-видео и изображение-в-видео',
          'Быстрая очередь для ежедневных пакетных генераций',
          'Идеальный черновой шаг перед финальным рендером в 2.5 Pro',
        ],
        bestFor: 'Ежедневные соцсети, быстрый поиск идей и бюджетные пакетные прогоны',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Классика)',
        badge: 'Стабильный · 15 с · 12 реф.',
        tagline:
          'Проверенная модель прошлого поколения из Jimeng и Dreamina для лаконичных кинематографичных сцен длиной 4–15 с.',
        specs: [
          'Генерация 4–15 с с плавной физикой движения камеры',
          'До 12 референсных файлов с синтаксисом @Image / @Video',
          'Вывод 720p / 1080p с нативной синхронизацией аудио',
          'Предсказуемый результат для готовых шаблонов Seedance 2.0',
        ],
        bestFor: 'Короткие UGC-клипы, проверенные шаблоны 2.0 и быстрые одиночные сцены',
      },
    ],
    rows: [
      {
        dimension: 'Длительность одного кадра',
        v25Flagship: '4–30 секунд непрерывно + функция Extend',
        v25Fast: '4–30 с (Flash) / короткие быстрые черновики (Lite)',
        v20Classic: '4–15 секунд за генерацию',
      },
      {
        dimension: 'Мультимодальные референсы',
        v25Flagship: 'До 50 файлов (0–30 фото ≤30MB, 0–10 видео ≤200MB, 0–10 аудио ≤15MB)',
        v25Fast: 'До 20 файлов (Flash: 10 фото + 5 видео + 5 аудио) / облегчённый ввод (Lite)',
        v20Classic: 'До 12 мультимодальных референсов',
      },
      {
        dimension: 'Разрешение и вывод',
        v25Flagship: 'Нативный 1080p (24fps), поддержка мастеринга 4K, MP4/MOV',
        v25Fast: 'Быстрый предпросмотр в 480p / 720p',
        v20Classic: 'Стандартный вывод в 720p / 1080p',
      },
      {
        dimension: 'Управление Edit и Extend',
        v25Flagship: 'Локальный Edit (замена объекта/одежды/звука) + бесшовный Extend',
        v25Fast: 'Быстрая перегенерация черновиков и продление',
        v20Classic: 'Только полная перегенерация; ограниченные локальные правки',
      },
      {
        dimension: 'Нативный звук и липсинк',
        v25Flagship: 'Липсинк диалогов на 10+ языках, SFX, атмосфера и референс только по аудио',
        v25Fast: 'Совместно генерируемый синхронный звук',
        v20Classic: 'Стандартная генерация нативного аудио',
      },
      {
        dimension: 'Контроль промптов и движения',
        v25Flagship: 'Синтаксис @Image1 / @Video1 / @Audio1 + R2V с 3D-макетом и хромакеем',
        v25Fast: 'Синтаксис @референсов + быстрый контроль камеры',
        v20Classic: 'Первый/последний кадр + базовый синтаксис R2V',
      },
    ],
    templates: [
      {
        category: 'Реклама 30 с',
        title: 'Трёхактный продуктовый ролик (один дубль)',
        prompt:
          '30-секундный кинематографичный ролик уходовой косметики, 16:9 1080p. Матовый флакон сыворотки из @Image1 на влажном мраморе. [0-10s] Макро-наезд, пока капли воды скользят по стеклу. [10-20s] Плавная дуга на 180 градусов, открывающая солнечные тени листвы. [20-30s] Медленный отъезд к чистому пэкшоту; звонкие капли воды и мягкое минималистичное пианино.',
      },
      {
        category: 'Вертикальная микро-драма',
        title: 'Диалог двух героев под дождём (9:16)',
        prompt:
          'Вертикальный драматический клип 9:16 на 20 с. Женщина в бежевом тренче из @Image1 и мужчина из @Image2 под неоновым козырьком. Средний план с рук медленно переходит в крупный. Выразительный естественный липсинк, стабильные лица и одежда, сильный дождь и далёкий городской трафик.',
      },
      {
        category: 'Консистентность 50 файлов',
        title: 'Фиксация сцены и гардероба по референсам',
        prompt:
          'Привяжи внешность героя к @Image1, детали образа к @Image2, интерьер кофейни к @Image3, а скольжение камеры к @Video1. Непрерывная 25-секундная проводка от уличного входа к столику у окна со стабильным светом и естественной физикой ткани.',
      },
      {
        category: 'Локальный Edit клипа',
        title: 'Замена одежды без повторной съёмки',
        prompt:
          'Edit @Video1: замени белое худи героя на приталенное изумрудное пальто из @Image1. Полностью сохрани пластику тела, мимику, прохожих на фоне, скорость наезда камеры и оригинальную дорожку фонового звука.',
      },
      {
        category: 'Продление клипа',
        title: 'Бесшовное продолжение сюжета на 15 с',
        prompt:
          'Extend @Video1 на 15 секунд от последнего кадра. Сохрани точное лицо героини, тёплый закатный контровой свет и плёночное зерно 35 мм, пока она подходит к краю крыши и смотрит на панораму города; шум ветра плавно нарастает.',
      },
      {
        category: 'Липсинк по аудио',
        title: 'Ритм и мимика, ведомые озвучкой',
        prompt:
          'Управляй мимикой, поворотами головы и ритмом монтажа напрямую по дикторской дорожке @Audio1. Ведущий из @Image1 в уютной подкаст-студии с мягким рисующим светом, 24fps, малая глубина резкости, естественное моргание и жесты рук в такт каждой фразе.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Seedance 2.5: Демо 1 — Кинематографичное движение',
        description:
          'Мультимодальное ИИ-видео с фирменным движением камеры Seedance и реалистичной физикой.',
      },
      {
        name: 'Seedance 2.5: Демо 2 — Персонаж и свет',
        description:
          'Устойчивый портрет персонажа и кинематографичный переход освещения, созданные в Seedance.',
      },
      {
        name: 'Seedance 2.5: Демо 3 — Экшен и режиссура',
        description:
          'Динамичная непрерывность многотактной сцены, демонстрирующая режиссёрский контроль Seedance.',
      },
      {
        name: 'Seedance 2.5: Демо 4 — Коммерческий визуал',
        description:
          'Высокодетализированная подача продукта и атмосферы для коммерческого ИИ-видеопроизводства.',
      },
    ],
  },
  th: {
    presets: [
      {
        label: 'โฆษณาเชิงพาณิชย์ 30 วินาที',
        prompt:
          'โฆษณากาแฟระดับลักชัวรีความยาว 30 วินาที 1080p 24fps ขวดผลิตภัณฑ์สตูดิโอจาก @Image1 บนหินบะซอลต์สีเข้ม 0-10 วินาที ดันกล้องมาโครช้าๆ ขณะครีมาเอสเปรสโซไหลริน 10-20 วินาที เคลื่อนกล้องโอบรอบพร้อมแสงขอบโทนอุ่น 20-30 วินาที ถอยกล้องนุ่มนวลสู่ช็อตโชว์ผลิตภัณฑ์หลักพร้อมเสียงรินกาแฟคมชัด',
      },
      {
        label: 'ไมโครดราม่าแนวตั้ง',
        prompt:
          'ฉากดราม่าแนวตั้ง 9:16 ลองเทกต่อเนื่อง 20 วินาที นางเอกจาก @Image1 ในตรอกไฟนีออนท่ามกลางสายฝนหันมามองนักสืบจาก @Image2 ลิปซิงก์บทสนทนาเป็นธรรมชาติ ดันกล้องแฮนด์เฮลด์เบาๆ คงใบหน้าและพื้นผิวเสื้อโค้ตเปียกฝนอย่างสม่ำเสมอ',
      },
      {
        label: 'R2V @Image1 + @Video1',
        prompt:
          'ใช้รูปลักษณ์ตัวละครจาก @Image1 และจังหวะการเคลื่อนกล้องจาก @Video1 รักษาชุดแต่งกาย ความต่อเนื่องของแสง และฟิสิกส์ธรรมชาติตลอดช็อตติดตามยาว 24 วินาที พร้อมเสียงฝีเท้าและบรรยากาศเมืองที่ซิงก์ตรงจังหวะ',
      },
      {
        label: 'Edit เฉพาะจุดและ Extend',
        prompt:
          'Edit @Video1: เปลี่ยนแจ็กเก็ตสีแดงเป็นเบลเซอร์สีเทาชาร์โคลเนื้อด้าน โดยคงท่าทางนักแสดง ฝูงชนด้านหลัง และการแพนกล้องเดิมทั้งหมด จากนั้นใช้ Extend ต่อเนื่องอีก 10 วินาทีขณะที่นักแสดงเดินเข้าสู่ล็อบบี้กระจกรับแสงแดด',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'เรือธง · 30 วิ · 50 อ้างอิง',
        tagline:
          'รุ่นเรือธงความละเอียดสูงสำหรับการเล่าเรื่องระดับภาพยนตร์ ความสม่ำเสมอของหลายตัวละคร และการแก้ไขเฉพาะจุดที่แม่นยำ',
        specs: [
          'สร้างช็อตเดียวต่อเนื่องยาว 4–30 วินาทีแบบไร้รอยต่อ',
          'รองรับไฟล์อ้างอิงมัลติโหมดสูงสุด 50 รายการ (ภาพ 30 + วิดีโอ 10 + เสียง 10)',
          'รองรับเวิร์กโฟลว์ 1080p / 24fps เนทีฟ และการมาสเตอร์ระดับ 4K',
          'รองรับการ Edit เฉพาะจุด, Extend ต่อเวลา และ R2V แบบ 3D / กรีนสกรีน',
        ],
        bestFor: 'หนังโฆษณา ละครสั้นแนวตั้ง พรีวิชวลไลเซชันภาพยนตร์ และงานส่งมอบลูกค้า',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (รุ่นเร็ว)',
        badge: 'เร็วขึ้น 2× · ความหน่วงต่ำ',
        tagline:
          'รุ่น 2.5 ที่ปรับแต่งเพื่อความเร็ว ให้ผลลัพธ์ไวขึ้นราว 2 เท่าและประหยัดต้นทุนต่อวินาที โดยยังซิงก์ภาพและเสียงครบ 30 วินาที',
        specs: [
          'คลิปต่อเนื่อง 4–30 วินาทีพร้อมเสียงเนทีฟที่สร้างควบคู่กัน',
          'รองรับไฟล์อ้างอิงมัลติโหมดสูงสุด 20 รายการ (ภาพ 10 + วิดีโอ 5 + เสียง 5)',
          'แสดงผลพรีวิวเร็วและสตอรีบอร์ดที่ความละเอียด 480p / 720p',
          'ออกแบบมาเพื่อการปรับแก้วนซ้ำและทดสอบพรอมต์อย่างรวดเร็ว',
        ],
        bestFor: 'ทำสตอรีบอร์ดเร่งด่วน ทดสอบพรอมต์ A/B และร่างคอนเทนต์โซเชียลจำนวนมาก',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (มินิ)',
        badge: 'คุ้มค่า · ผลิตจำนวนมาก',
        tagline:
          'รุ่นน้ำหนักเบาสุดคุ้มสำหรับการสร้างคลิปสั้นต้นทุนต่ำ การเช็กไอเดียอย่างรวดเร็ว และไปป์ไลน์ผลิตแบบแบตช์อัตโนมัติ',
        specs: [
          'ใช้โทเค็นต่อวินาทีต่ำในความละเอียด 480p / 720p',
          'อินพุตข้อความเป็นวิดีโอและภาพเป็นวิดีโอแบบกระชับใช้งานง่าย',
          'คิวประมวลผลรวดเร็วสำหรับชุดคอนเทนต์รายวัน',
          'เหมาะเป็นขั้นร่างก่อนอัปเกรดช็อตสำคัญขึ้นสู่ 2.5 Pro',
        ],
        bestFor: 'คลิปโซเชียลรายวัน ทดลองไอเดียไว และงานแบตช์ที่คุมงบประมาณ',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (คลาสสิก)',
        badge: 'เสถียร · 15 วิ · 12 อ้างอิง',
        tagline:
          'โมเดลรุ่นก่อนหน้าที่พิสูจน์แล้วบน Jimeng และ Dreamina เหมาะกับช็อตภาพยนตร์กระชับความยาว 4–15 วินาที',
        specs: [
          'สร้างวิดีโอ 4–15 วินาทีพร้อมฟิสิกส์การเคลื่อนกล้องที่ลื่นไหล',
          'รองรับไฟล์อ้างอิงสูงสุด 12 รายการด้วยไวยากรณ์ @Image / @Video',
          'ส่งออก 720p / 1080p พร้อมซิงก์เสียงเนทีฟ',
          'ผลลัพธ์คาดการณ์ได้สำหรับเทมเพลต Seedance 2.0 เดิม',
        ],
        bestFor: 'คลิป UGC สั้นๆ เทมเพลต 2.0 ที่มีอยู่เดิม และฉากเดี่ยวที่ต้องการความไว',
      },
    ],
    rows: [
      {
        dimension: 'ความยาวช็อตเดียวต่อเนื่อง',
        v25Flagship: 'ต่อเนื่อง 4–30 วินาทีในครั้งเดียว + ฟังก์ชัน Extend',
        v25Fast: '4–30 วินาที (Flash) / คลิปร่างสั้นความเร็วสูง (Lite)',
        v20Classic: '4–15 วินาทีต่อการสร้างหนึ่งครั้ง',
      },
      {
        dimension: 'จำนวนไฟล์อ้างอิงมัลติโหมด',
        v25Flagship: 'สูงสุด 50 ไฟล์ (ภาพ 0–30 ≤30MB, วิดีโอ 0–10 ≤200MB, เสียง 0–10 ≤15MB)',
        v25Fast: 'สูงสุด 20 ไฟล์ (Flash: ภาพ 10 + วิดีโอ 5 + เสียง 5) / อินพุตกระชับ (Lite)',
        v20Classic: 'สูงสุด 12 ไฟล์อ้างอิงมัลติโหมด',
      },
      {
        dimension: 'ความละเอียดและไฟล์ส่งออก',
        v25Flagship: '1080p เนทีฟ (24fps), รองรับการมาสเตอร์ 4K, MP4/MOV',
        v25Fast: 'พรีวิวความเร็วสูง 480p / 720p',
        v20Classic: 'มาตรฐาน 720p / 1080p',
      },
      {
        dimension: 'การควบคุม Edit และ Extend',
        v25Flagship: 'Edit เฉพาะจุด (เปลี่ยนวัตถุ/ชุด/เสียง) + Extend ต่อเนื่องไร้รอยต่อ',
        v25Fast: 'สร้างร่างใหม่รวดเร็วและต่อความยาวเบื้องต้น',
        v20Classic: 'ต้องสร้างใหม่ทั้งคลิป การแก้เฉพาะจุดมีข้อจำกัด',
      },
      {
        dimension: 'เสียงเนทีฟและลิปซิงก์',
        v25Flagship: 'ลิปซิงก์บทพูดกว่า 10 ภาษา, SFX, เสียงบรรยากาศ และอ้างอิงด้วยเสียงล้วน',
        v25Fast: 'สร้างเสียงซิงก์ควบคู่วิดีโออัตโนมัติ',
        v20Classic: 'สร้างเสียงเนทีฟมาตรฐาน',
      },
      {
        dimension: 'การควบคุมพรอมต์และการเคลื่อนไหว',
        v25Flagship: 'ไวยากรณ์ @Image1 / @Video1 / @Audio1 + R2V โมเดล 3D และกรีนสกรีน',
        v25Fast: 'ไวยากรณ์ @อ้างอิง + ควบคุมมุมกล้องอย่างรวดเร็ว',
        v20Classic: 'เฟรมแรก/เฟรมสุดท้าย + ไวยากรณ์ R2V พื้นฐาน',
      },
    ],
    templates: [
      {
        category: 'โฆษณา 30 วินาที',
        title: 'หนังเปิดตัวสินค้าสามองก์ (เทกเดียวจบ)',
        prompt:
          'โฆษณาสกินแคร์สไตล์ภาพยนตร์ 30 วินาที 16:9 1080p ขวดเซรั่มแก้วฝ้าจาก @Image1 บนหินอ่อนเปียกน้ำ [0-10s] ดอลลี่อินระยะมาโครขณะที่หยดน้ำไหลผ่านผิวขวด [10-20s] เคลื่อนกล้องโค้ง 180 องศาอย่างนุ่มนวลเผยเงาใบไม้ต้องแสงแดด [20-30s] ถอยกล้องช้าๆ สู่แพ็กช็อตสะอาดตา พร้อมเสียงหยดน้ำใสและเปียโนมินิมอลนุ่มนวล',
      },
      {
        category: 'ไมโครดราม่าแนวตั้ง',
        title: 'บทสนทนาสองตัวละครกลางสายฝน (9:16)',
        prompt:
          'คลิปดราม่าแนวตั้ง 9:16 ยาว 20 วินาที หญิงสาวในเสื้อเทรนช์โค้ตสีเบจจาก @Image1 และชายหนุ่มจาก @Image2 ใต้กันสาดไฟนีออน ช็อตกลางแฮนด์เฮลด์ค่อยๆ เคลื่อนเข้าใกล้เป็นโคลสอัป ลิปซิงก์สื่ออารมณ์เป็นธรรมชาติ ใบหน้าและเสื้อผ้าสม่ำเสมอ พร้อมเสียงฝนตกหนักและเสียงรถเมืองระยะไกล',
      },
      {
        category: 'ความสม่ำเสมอ 50 ไฟล์',
        title: 'ล็อกฉากและชุดแต่งกายด้วยหลายไฟล์อ้างอิง',
        prompt:
          'ผูกอัตลักษณ์ตัวเอกกับ @Image1 รายละเอียดชุดแต่งกายกับ @Image2 บรรยากาศภายในคาเฟ่กับ @Image3 และการเคลื่อนกล้องกับ @Video1 ช็อตติดตามต่อเนื่อง 25 วินาทีตั้งแต่ทางเข้าริมถนนจนถึงโต๊ะริมหน้าต่าง รักษาแสงคงที่และพลิ้วไหวของเนื้อผ้าอย่างสมจริง',
      },
      {
        category: 'Edit คลิปเฉพาะจุด',
        title: 'เปลี่ยนชุดนักแสดงโดยไม่ต้องถ่ายใหม่',
        prompt:
          'Edit @Video1: เปลี่ยนเสื้อฮู้ดสีขาวของตัวเอกเป็นเสื้อโค้ตสีเขียวมรกตทรงเนี้ยบจาก @Image1 คงการเคลื่อนไหวร่างกาย สีหน้า ผู้คนเดินผ่านด้านหลัง ความเร็วดอลลี่กล้อง และแทร็กเสียงบรรยากาศต้นฉบับไว้ทั้งหมด',
      },
      {
        category: 'ต่อความยาวคลิป',
        title: 'ต่อยอดเรื่องราวไร้รอยต่ออีก 15 วินาที',
        prompt:
          'Extend @Video1 ออกไปอีก 15 วินาทีจากเฟรมสุดท้าย คงใบหน้าตัวละคร แสงขอบยามอาทิตย์ตกโทนอุ่น และเกรนฟิล์ม 35 มม. ไว้อย่างแม่นยำขณะที่เธอก้าวสู่ขอบดาดฟ้ามองเส้นขอบฟ้าเมือง เสียงลมค่อยๆ ดังขึ้นอย่างนุ่มนวล',
      },
      {
        category: 'ลิปซิงก์คุมด้วยเสียง',
        title: 'กำหนดจังหวะภาพและสีหน้าจากแทร็กเสียง',
        prompt:
          'ขับเคลื่อนแอนิเมชันใบหน้า การหันศีรษะ และจังหวะการตัดภาพโดยตรงจากเสียงพากย์ใน @Audio1 ผู้ดำเนินรายการจาก @Image1 นั่งในสตูดิโอพอดแคสต์โทนอุ่นใต้แสงหลักนุ่มนวล 24fps ระยะชัดตื้น การกะพริบตาและภาษามือเป็นธรรมชาติตรงทุกจังหวะพูด',
      },
    ],
    showcaseVideos: [
      {
        name: 'เดโม 1 การเคลื่อนไหวระดับภาพยนตร์ Seedance 2.5',
        description:
          'ตัวอย่างวิดีโอ AI มัลติโหมดที่สร้างด้วยการเคลื่อนกล้องของ Seedance และฟิสิกส์เสมือนจริงแบบเนทีฟ',
      },
      {
        name: 'เดโม 2 ตัวละครและการจัดแสง Seedance 2.5',
        description:
          'ภาพพอร์ตเทรตตัวละครที่สม่ำเสมอและการเปลี่ยนผ่านของแสงระดับภาพยนตร์ที่เรนเดอร์ด้วย Seedance',
      },
      {
        name: 'เดโม 3 แอ็กชันและการเล่าเรื่อง Seedance 2.5',
        description:
          'ความต่อเนื่องของฉากหลายจังหวะที่ทรงพลัง สะท้อนการควบคุมระดับผู้กำกับของ Seedance',
      },
      {
        name: 'เดโม 4 ภาพโฆษณาเชิงพาณิชย์ Seedance 2.5',
        description:
          'ตัวอย่างงานนำเสนอผลิตภัณฑ์และบรรยากาศความละเอียดสูงสำหรับงานผลิตโฆษณาด้วย AI',
      },
    ],
  },
  vi: {
    presets: [
      {
        label: 'Quảng cáo thương mại 30 giây',
        prompt:
          'TVC cà phê cao cấp dài 30 giây, 1080p 24fps. Chai studio từ @Image1 đặt trên nền đá bazan tối màu. 0-10 giây đẩy máy macro chậm khi lớp crema espresso rót xuống; 10-20 giây quay vòng cung với ánh sáng viền ấm; 20-30 giây lùi máy mượt về khung hình sản phẩm chủ đạo cùng âm thanh rót sắc nét.',
      },
      {
        label: 'Phim ngắn dọc 9:16',
        prompt:
          'Cảnh phim tâm lý khung dọc 9:16, một cú máy liền mạch 20 giây. Nữ chính từ @Image1 trong con hẻm đèn neon dưới mưa quay lại nhìn thám tử từ @Image2; khẩu hình thoại tự nhiên, máy cầm tay tiến chậm tinh tế, giữ ổn định gương mặt và chất liệu áo khoác ướt mưa.',
      },
      {
        label: 'R2V @Image1 + @Video1',
        prompt:
          'Dùng ngoại hình nhân vật từ @Image1 và quỹ đạo máy quay từ @Video1. Giữ nguyên trang phục, tính nhất quán ánh sáng và chuyển động vật lý tự nhiên suốt cú máy bám theo 24 giây cùng tiếng bước chân và âm thanh phố phường đồng bộ.',
      },
      {
        label: 'Edit cục bộ & Extend',
        prompt:
          'Edit @Video1: thay áo khoác đỏ bằng áo blazer xám than lì trong khi giữ nguyên tư thế diễn viên, đám đông phía sau và cú lia máy, sau đó dùng Extend thêm 10 giây khi diễn viên bước vào sảnh kính ngập nắng.',
      },
    ],
    models: [
      {
        id: 'pro',
        name: 'Seedance 2.5 / 2.5 Pro',
        badge: 'Đầu bảng · 30 giây · 50 tham chiếu',
        tagline:
          'Phiên bản cao cấp nhất cho kể chuyện điện ảnh, đồng nhất nhiều nhân vật phức tạp và chỉnh sửa cục bộ chuẩn xác.',
        specs: [
          'Tạo một cú máy liền mạch từ 4–30 giây',
          'Tối đa 50 tham chiếu đa phương thức (30 ảnh + 10 video + 10 âm thanh)',
          'Quy trình 1080p / 24fps gốc và xuất master 4K',
          'Edit cục bộ tại chỗ, Extend nối cảnh và R2V 3D / phông xanh',
        ],
        bestFor: 'Phim quảng cáo, phim ngắn dọc, tiền kỳ điện ảnh và bàn giao thương mại',
      },
      {
        id: 'flash',
        name: 'Seedance 2.5 Flash (Tốc độ cao)',
        badge: 'Nhanh gấp 2× · Độ trễ thấp',
        tagline:
          'Bản 2.5 tối ưu tốc độ cho thời gian dựng nhanh gấp ~2 lần và chi phí mỗi giây thấp hơn, vẫn giữ đồng bộ hình tiếng 30 giây.',
        specs: [
          'Clip liền mạch 4–30 giây kèm âm thanh gốc tạo đồng thời',
          'Tối đa 20 tham chiếu đa phương thức (10 ảnh + 5 video + 5 âm thanh)',
          'Xem trước nhanh và dựng storyboard ở 480p / 720p',
          'Tối ưu cho thử nghiệm lặp lại tần suất cao và kiểm thử prompt',
        ],
        bestFor: 'Lên storyboard nhanh, thử nghiệm A/B prompt và bản nháp mạng xã hội số lượng lớn',
      },
      {
        id: 'lite',
        name: 'Seedance 2.5 Lite (Nhẹ)',
        badge: 'Tiết kiệm · Số lượng lớn',
        tagline:
          'Biến thể gọn nhẹ, tối ưu chi phí cho clip ngắn, kiểm chứng ý tưởng nhanh và dây chuyền xuất hàng loạt tự động.',
        specs: [
          'Chi phí token mỗi giây thấp ở độ phân giải 480p / 720p',
          'Đầu vào văn bản-sang-video và ảnh-sang-video tinh gọn',
          'Hàng đợi xử lý nhanh cho các lô nội dung hằng ngày',
          'Bước dựng nháp lý tưởng trước khi nâng cấp cảnh chính lên 2.5 Pro',
        ],
        bestFor: 'Clip mạng xã hội hằng ngày, thử ý tưởng nhanh và chạy lô tiết kiệm ngân sách',
      },
      {
        id: 'v20',
        name: 'Seedance 2.0 (Cổ điển)',
        badge: 'Ổn định · 15 giây · 12 tham chiếu',
        tagline:
          'Mô hình thế hệ trước đã được kiểm chứng trên Jimeng và Dreamina cho các cú máy điện ảnh gọn gàng 4–15 giây.',
        specs: [
          'Tạo video 4–15 giây với vật lý máy quay mượt mà',
          'Tối đa 12 tệp tham chiếu theo cú pháp @Image / @Video',
          'Đầu ra 720p / 1080p có đồng bộ âm thanh gốc',
          'Hành vi ổn định, tương thích tốt với các mẫu prompt Seedance 2.0 cũ',
        ],
        bestFor: 'Clip UGC ngắn, mẫu prompt 2.0 có sẵn và các cảnh đơn nhanh gọn',
      },
    ],
    rows: [
      {
        dimension: 'Thời lượng một cú máy',
        v25Flagship: '4–30 giây liên tục + tính năng Extend nối cảnh',
        v25Fast: '4–30 giây (Flash) / bản nháp ngắn siêu tốc (Lite)',
        v20Classic: '4–15 giây mỗi lượt tạo',
      },
      {
        dimension: 'Tham chiếu đa phương thức',
        v25Flagship: 'Tối đa 50 tệp (0–30 ảnh ≤30MB, 0–10 video ≤200MB, 0–10 âm thanh ≤15MB)',
        v25Fast: 'Tối đa 20 tệp (Flash: 10 ảnh + 5 video + 5 âm thanh) / tinh gọn (Lite)',
        v20Classic: 'Tối đa 12 tham chiếu đa phương thức',
      },
      {
        dimension: 'Độ phân giải & đầu ra',
        v25Flagship: '1080p gốc (24fps), hỗ trợ master 4K, MP4/MOV',
        v25Fast: 'Xuất xem trước nhanh 480p / 720p',
        v20Classic: 'Đầu ra tiêu chuẩn 720p / 1080p',
      },
      {
        dimension: 'Điều khiển Edit & Extend',
        v25Flagship: 'Edit vùng cục bộ (đổi vật thể/trang phục/âm thanh) + Extend liền mạch',
        v25Fast: 'Tạo lại bản nháp nhanh và nối cảnh cơ bản',
        v20Classic: 'Tạo lại toàn bộ clip; chỉnh sửa cục bộ hạn chế',
      },
      {
        dimension: 'Âm thanh gốc & khớp khẩu hình',
        v25Flagship: 'Khớp khẩu hình thoại hơn 10 ngôn ngữ, SFX, âm nền và tham chiếu thuần âm thanh',
        v25Fast: 'Âm thanh đồng bộ được tạo song song',
        v20Classic: 'Tạo âm thanh gốc tiêu chuẩn',
      },
      {
        dimension: 'Điều khiển prompt & chuyển động',
        v25Flagship: 'Cú pháp @Image1 / @Video1 / @Audio1 + R2V khối 3D & phông xanh',
        v25Fast: 'Cú pháp @tham chiếu + điều khiển máy quay nhanh',
        v20Classic: 'Khung đầu/cuối + cú pháp R2V cơ bản',
      },
    ],
    templates: [
      {
        category: 'Quảng cáo 30 giây',
        title: 'Phim sản phẩm ba hồi (một cú máy)',
        prompt:
          'TVC dưỡng da phong cách điện ảnh 30 giây, 16:9 1080p. Chai tinh chất thủy tinh mờ từ @Image1 đặt trên nền cẩm thạch ẩm nước. [0-10s] Đẩy máy macro tiến gần khi những giọt nước trượt dọc thân chai. [10-20s] Quét vòng cung 180 độ mượt mà để lộ bóng lá cây dưới nắng. [20-30s] Lùi chậm về khung hình sản phẩm gọn sạch; tiếng giọt nước trong trẻo hòa cùng piano tối giản dịu nhẹ.',
      },
      {
        category: 'Phim ngắn dọc',
        title: 'Đối thoại hai nhân vật dưới mưa (9:16)',
        prompt:
          'Đoạn phim tâm lý khung dọc 9:16 dài 20 giây. Cô gái mặc áo măng tô be từ @Image1 và chàng trai từ @Image2 dưới mái hiên đèn neon. Cú máy trung cảnh cầm tay tiến chậm vào cận cảnh. Khớp khẩu hình biểu cảm tự nhiên, gương mặt và trang phục nhất quán, tiếng mưa rào nặng hạt và xe cộ từ xa.',
      },
      {
        category: 'Đồng nhất 50 tài nguyên',
        title: 'Khóa bối cảnh & trang phục đa tham chiếu',
        prompt:
          'Gắn diện mạo nhân vật chính với @Image1, chi tiết trang phục với @Image2, không gian quán cà phê với @Image3 và đường máy trượt với @Video1. Cú máy bám theo liên tục 25 giây từ cửa phố đến bàn cạnh cửa sổ với ánh sáng ổn định và độ rủ vải tự nhiên.',
      },
      {
        category: 'Edit cục bộ trong clip',
        title: 'Đổi trang phục mà không cần quay lại',
        prompt:
          'Edit @Video1: thay áo hoodie trắng của nhân vật chính bằng chiếc áo khoác dáng dài màu xanh ngọc lục bảo từ @Image1. Giữ nguyên hoàn toàn chuyển động cơ thể, biểu cảm khuôn mặt, người đi bộ phía sau, tốc độ đẩy máy và âm thanh hiện trường gốc.',
      },
      {
        category: 'Nối dài clip',
        title: 'Mở rộng mạch truyện mượt mà thêm 15 giây',
        prompt:
          'Extend @Video1 thêm 15 giây từ khung hình cuối. Giữ nguyên gương mặt nhân vật, ánh sáng viền hoàng hôn ấm áp và hạt phim 35mm khi cô bước tới lan can sân thượng nhìn ra đường chân trời thành phố; tiếng gió nhẹ nhàng dâng lên.',
      },
      {
        category: 'Khớp khẩu hình theo âm thanh',
        title: 'Dẫn nhịp hình và biểu cảm trực tiếp từ giọng đọc',
        prompt:
          'Điều khiển chuyển động khuôn mặt, góc xoay đầu và nhịp cắt cảnh trực tiếp từ lời thoại @Audio1. Người dẫn chương trình từ @Image1 ngồi trong phòng thu podcast ấm cúng với ánh sáng chính dịu, 24fps độ sâu trường ảnh mỏng, chớp mắt tự nhiên và cử chỉ tay khớp từng nhịp nhấn.',
      },
    ],
    showcaseVideos: [
      {
        name: 'Demo 1 Chuyển động điện ảnh Seedance 2.5',
        description:
          'Video AI đa phương thức minh họa kỹ thuật chuyển động máy quay Seedance cùng vật lý gốc chân thực.',
      },
      {
        name: 'Demo 2 Nhân vật & ánh sáng Seedance 2.5',
        description:
          'Chân dung nhân vật đồng nhất và chuyển tiếp ánh sáng điện ảnh được kết xuất bằng Seedance.',
      },
      {
        name: 'Demo 3 Hành động & kể chuyện Seedance 2.5',
        description:
          'Tính liên tục sống động qua nhiều nhịp cảnh, thể hiện khả năng kiểm soát cấp đạo diễn của Seedance.',
      },
      {
        name: 'Demo 4 Hình ảnh thương mại Seedance 2.5',
        description:
          'Trình diễn sản phẩm và không khí độ trung thực cao cho sản xuất video quảng cáo bằng AI.',
      },
    ],
  },
};
