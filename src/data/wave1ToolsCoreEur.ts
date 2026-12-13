import type { ToolBodyPack, ToolRelatedTarget, Wave1ToolSlug } from './wave1Tools';

const IMG_I2V_AUDIO = 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png';
const IMG_EDIT_FREE = 'https://img.seedance22.com/aiweb/seedance2-260812-1.png';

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

export const WAVE1_TOOLS_CORE_EUR: Record<
  Wave1ToolSlug,
  Record<'es' | 'fr' | 'de' | 'pt' | 'it', ToolBodyPack>
> = {
  'image-to-video': {
    es: {
      badge: 'Seedance 2.5 Imagen a Video y R2V',
      highlights: [
        'Hasta 30 referencias @Image',
        'Bloqueo de primer y último fotograma',
        '1080p nativo • 4–30 s',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Vista previa del flujo multimodal de Imagen a Video con 30 referencias en Seedance 2.5',
      builder: {
        placeholder:
          'Describe el movimiento de cámara, la acción del sujeto y las referencias @Image1 / @Image2...',
        helperText:
          'Elige una plantilla de abajo o ajusta tu prompt: al pulsar abrir, se enviará directamente a Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Retrato I2V',
            tag: 'Foto única',
            prompt:
              'Anima @Image1 con una brisa suave en el cabello, parpadeo natural, contraluz cálido de hora dorada y acercamiento lento con lente de 35 mm; mantén la identidad facial 100 % bloqueada, acabado cinematográfico 1080p.',
          },
          {
            label: 'Producto E-Commerce',
            tag: 'Etiqueta nítida',
            prompt:
              'Conserva intactas la geometría del frasco de perfume de @Image1 y todas las letras de la etiqueta frontal; giro orbital lento de 45 grados sobre pizarra negra húmeda, finas gotas de rocío iluminadas y luz de contorno de estudio.',
          },
          {
            label: 'Primer → Último fotograma',
            tag: 'Transición clave',
            prompt:
              'Movimiento continuo y fluido de cámara desde @Image1 en un dormitorio al amanecer hasta @Image2 en una azotea urbana al anochecer, transición lumínica sin cortes, 12 segundos de movimiento orgánico.',
          },
          {
            label: 'R2V Multirreferencia',
            tag: '30 @Image',
            prompt:
              'El personaje de @Image1 vistiendo el conjunto de @Image2 camina por el callejón lluvioso de neón de @Image3 sosteniendo el paraguas de @Image4, plano de seguimiento cámara en mano con audio natural de pasos bajo la lluvia.',
          },
        ],
      },
      specs: {
        title: 'Especificaciones de Imagen a Video y Referencias en Seedance 2.5',
        subtitle:
          'Compara límites de imágenes multimodales, control de fotogramas clave y nitidez de salida entre Seedance 2.5 Pro, 2.5 Flash y 2.0.',
        headers: ['Capacidad', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Máx. imágenes de referencia',
            pro25: 'Hasta 30 @Image (≤30 MB c/u)',
            flash25: 'Hasta 10 @Image',
            v20: 'Hasta 9 imágenes',
          },
          {
            feature: 'Total de activos multimodales',
            pro25: '50 activos (Imagen + Video + Audio)',
            flash25: 'Hasta 12 activos',
            v20: 'Hasta 12 activos',
          },
          {
            feature: 'Control de fotogramas clave',
            pro25: 'Primer fotograma + Último fotograma + Ancla @Image',
            flash25: 'Primer / Último fotograma',
            v20: 'Primer / Último fotograma',
          },
          {
            feature: 'Duración por toma',
            pro25: '4 s – 30 s continuos',
            flash25: '4 s – 15 s borrador rápido',
            v20: '4 s – 15 s',
          },
          {
            feature: 'Resolución y fidelidad de texto',
            pro25: '1080p / 2K nativo (texto de envase nítido)',
            flash25: '720p / 1080p vista rápida',
            v20: '1080p estándar',
          },
        ],
      },
      steps: {
        title: 'Cómo animar fotos con Seedance 2.5 en 3 pasos',
        subtitle:
          'Fija primero la identidad del sujeto y dirige después la física de cámara con instrucciones claras y directas.',
        items: [
          {
            title: 'Sube fotos ancla limpias (@Image1–@Image30)',
            desc: 'Elige retratos frontales bien iluminados sin recortes o fotografías de producto en alta resolución. Asigna cada rol de forma explícita: @Image1 para el rostro, @Image2 para el vestuario y @Image3 para el escenario.',
          },
          {
            title: 'Indica el movimiento de cámara y lo que no cambia',
            desc: 'Define un solo movimiento de cámara claro (acercamiento lento, trípode fijo u órbita suave) junto con los elementos invariables: tipografía del envase, rasgos faciales o textura textil.',
          },
          {
            title: 'Prueba en 2.5 Flash y renderiza final en 2.5 Pro 1080p',
            desc: 'Valida encuadre y ritmo de acción en 2.5 Flash a bajo costo; cuando la toma funcione, cambia a 2.5 Pro 1080p para lograr nitidez comercial y máxima estabilidad en planos largos.',
          },
        ],
      },
      prompts: {
        title: '4 plantillas de prompts listas para copiar en Imagen a Video',
        subtitle:
          'Estructuras probadas con referencias @Image para retratos, anuncios de e-commerce, storyboards y transiciones fluidas.',
        items: [
          {
            category: 'Animación de retrato',
            title: 'Respiración sutil y microexpresión cinematográfica',
            prompt:
              'Usando @Image1 como sujeto exacto, gira lentamente el rostro hacia la ventana mientras la luz cálida de la tarde recorre su mejilla, sonrisa sutil, mechones finos moviéndose con la brisa, poca profundidad de campo, acercamiento lento con lente de 50 mm.',
          },
          {
            category: 'Anuncio E-Commerce',
            title: 'Giro de producto sin deformar la etiqueta',
            prompt:
              'Bloqueo estricto de identidad sobre el frasco cosmético de @Image1 y todo el texto impreso en su etiqueta. Colocado sobre piedra travertino soleada con suaves ondas de agua, movimiento de cámara en arco de 30 grados, gotas macro con luz de perfil, estética publicitaria de lujo.',
          },
          {
            category: 'R2V Multirreferencia',
            title: 'Bloqueo de personaje, vestuario y entorno',
            prompt:
              'El protagonista de @Image1 vestido con la gabardina de @Image2 cruza con paso firme el paso peatonal mojado de Tokio de @Image3 de noche, reflejos sobre el asfalto, plano medio de seguimiento estable y sonido ambiente de lluvia.',
          },
          {
            category: 'Primer / Último fotograma',
            title: 'Transición arquitectónica del día a la noche',
            prompt:
              'Timelapse continuo sin cortes con elevación lenta de grúa desde la terraza matinal de @Image1 hasta la calle iluminada con faroles de @Image2, ligero desenfoque natural de peatones y encendido progresivo de luces cálidas.',
          },
        ],
      },
      pitfalls: {
        title: 'Errores frecuentes en Imagen a Video y soluciones exactas',
        subtitle:
          'Evita la deriva facial, los logotipos deformados y las sacudidas bruscas de cámara antes de gastar créditos.',
        items: [
          {
            problem: 'El texto de la etiqueta se derrite o se vuelve ilegible a mitad del plano',
            cause: 'Los barridos rápidos de cámara o los borradores en 480p superan el límite de legibilidad.',
            fix: 'Cambia a 2.5 Pro en 1080p nativo, limita la cámara a un acercamiento lento o un arco de 30° y escribe explícitamente «conserva intacta la tipografía frontal de @Image1».',
          },
          {
            problem: 'El rostro del personaje cambia pasados 10 segundos en tomas largas',
            cause: 'Solo se proporcionó una foto de perfil o con contraluz muy oscuro.',
            fix: 'Sube 2 o 3 ángulos del mismo rostro (@Image1 frontal y @Image2 tres cuartos) y evita giros bruscos de cabeza.',
          },
          {
            problem: 'Fusión no deseada entre objetos distintos',
            cause: 'Cargar más de 15 imágenes con estilos opuestos sin indicar qué rol cumple cada @Image.',
            fix: 'Asigna cada archivo de forma directa: «rostro de @Image1, chaqueta de @Image2, iluminación de @Image3».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },

    fr: {
      badge: 'Seedance 2.5 Image vers Vidéo & R2V',
      highlights: [
        'Jusqu’à 30 références @Image',
        'Verrouillage 1re et dernière image',
        '1080p natif • 4–30 s',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Aperçu du flux multimodal Image vers Vidéo avec 30 références @Image dans Seedance 2.5',
      builder: {
        placeholder:
          'Décrivez le mouvement de caméra, l’action du sujet et les références @Image1 / @Image2...',
        helperText:
          'Choisissez un modèle ci-dessous ou personnalisez votre prompt : un clic l’ouvre directement dans Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Portrait I2V',
            tag: 'Photo unique',
            prompt:
              'Animer @Image1 avec une légère brise dans les cheveux, un clignement d’yeux naturel, un contre-jour doré doux et un lent travelling avant au 35 mm ; garder l’identité faciale verrouillée à 100 %, rendu cinéma 1080p.',
          },
          {
            label: 'Vitrine Produit',
            tag: 'E-Commerce',
            prompt:
              'Conserver la géométrie du flacon de parfum de @Image1 et toute la typographie de l’étiquette parfaitement intactes ; lent mouvement orbital de 45 degrés sur ardoise noire humide, fine brume scintillante et éclairage studio en contour.',
          },
          {
            label: '1re → Dernière image',
            tag: 'Transition clé',
            prompt:
              'Glissement continu et fluide de la caméra de @Image1 dans une chambre au lever du jour vers @Image2 sur un toit urbain au crépuscule, bascule lumineuse sans raccord visible, mouvement organique de 12 secondes.',
          },
          {
            label: 'R2V Multi-actifs',
            tag: '30 @Image',
            prompt:
              'Le personnage de @Image1 portant la tenue de @Image2 traverse la ruelle néon sous la pluie de @Image3 en tenant le parapluie de @Image4, travelling latéral caméra à l’épaule et bruitage naturel de pas sur le bitume mouillé.',
          },
        ],
      },
      specs: {
        title: 'Spécifications Image vers Vidéo et Références Seedance 2.5',
        subtitle:
          'Comparez les limites d’images multimodales, le contrôle des images clés et la fidélité des textes entre Seedance 2.5 Pro, 2.5 Flash et 2.0.',
        headers: ['Capacité', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Images de référence max.',
            pro25: 'Jusqu’à 30 @Image (≤30 Mo chacune)',
            flash25: 'Jusqu’à 10 @Image',
            v20: 'Jusqu’à 9 images',
          },
          {
            feature: 'Total d’actifs multimodaux',
            pro25: '50 actifs (Image + Vidéo + Audio)',
            flash25: 'Jusqu’à 12 actifs',
            v20: 'Jusqu’à 12 actifs',
          },
          {
            feature: 'Contrôle d’images clés',
            pro25: '1re image + Dernière image + Ancre @Image',
            flash25: '1re / Dernière image',
            v20: '1re / Dernière image',
          },
          {
            feature: 'Durée en un seul plan',
            pro25: '4 s – 30 s en continu',
            flash25: '4 s – 15 s brouillon rapide',
            v20: '4 s – 15 s',
          },
          {
            feature: 'Définition et lisibilité texte',
            pro25: '1080p / 2K natif (textes produits nets)',
            flash25: '720p / 1080p aperçu rapide',
            v20: '1080p standard',
          },
        ],
      },
      steps: {
        title: 'Animer vos photos avec Seedance 2.5 en 3 étapes',
        subtitle:
          'Verrouillez d’abord l’identité visuelle, puis dirigez la caméra par des consignes simples et précises.',
        items: [
          {
            title: 'Importez des photos ancre nettes (@Image1–@Image30)',
            desc: 'Sélectionnez des portraits de face bien éclairés ou des packshots haute résolution. Attribuez chaque rôle sans ambiguïté : @Image1 pour le visage, @Image2 pour la tenue, @Image3 pour le décor.',
          },
          {
            title: 'Précisez le mouvement caméra et les éléments figés',
            desc: 'Indiquez un seul mouvement caméra lisible (travelling avant lent, plan fixe, orbite douce) ainsi que ce qui doit rester strictement identique : typographie, traits du visage ou texture de tissu.',
          },
          {
            title: 'Testez en 2.5 Flash, finalisez en 2.5 Pro 1080p',
            desc: 'Validez cadrage et rythme à moindre coût en 2.5 Flash, puis passez sur 2.5 Pro 1080p pour obtenir un piqué commercial et une cohérence irréprochable sur les plans longs.',
          },
        ],
      },
      prompts: {
        title: '4 modèles de prompts Image vers Vidéo prêts à copier',
        subtitle:
          'Structures @Image éprouvées pour portraits animés, publicités e-commerce, storyboards et transitions d’images clés.',
        items: [
          {
            category: 'Animation de portrait',
            title: 'Respiration naturelle et micro-expression cinéma',
            prompt:
              'En conservant strictement le sujet de @Image1, elle tourne doucement la tête vers la fenêtre tandis qu’une lumière chaude de fin d’après-midi effleure son visage, léger sourire, mèches soulevées par l’air, faible profondeur de champ, lent travelling avant au 50 mm.',
          },
          {
            category: 'Pub E-Commerce',
            title: 'Rotation produit sans aucune déformation d’étiquette',
            prompt:
              'Verrouillage strict du flacon de soin @Image1 et de toutes les inscriptions imprimées. Posé sur une pierre travertin ensoleillée entourée de légères ondulations d’eau, arc caméra lent de 30 degrés, gouttelettes en contre-jour, esthétique publicitaire haut de gamme.',
          },
          {
            category: 'R2V Multi-références',
            title: 'Cohérence personnage + tenue + décor',
            prompt:
              'Le protagoniste de @Image1 vêtu du trench-coat de @Image2 traverse d’un pas assuré le carrefour humide de Tokyo de @Image3 la nuit, reflets néon sur le bitume, plan moyen en suivi fluide et ambiance sonore de pluie.',
          },
          {
            category: '1re / Dernière image',
            title: 'Transition architecturale du jour à la nuit',
            prompt:
              'Timelapse fluide en un seul plan avec élévation lente sur grue depuis la terrasse matinale de @Image1 jusqu’à la rue illuminée de lanternes de @Image2, léger flou de foule naturel et allumage progressif des lampes chaudes.',
          },
        ],
      },
      pitfalls: {
        title: 'Pièges courants en Image vers Vidéo et correctifs précis',
        subtitle:
          'Éliminez les dérives faciales, les logos illisibles et les tremblements de caméra avant de consommer vos crédits.',
        items: [
          {
            problem: 'Le texte de l’étiquette se déforme ou devient illisible en cours de plan',
            cause: 'Un panoramique trop rapide ou un brouillon 480p dépasse la finesse de rendu du texte.',
            fix: 'Passez en 2.5 Pro 1080p natif, limitez la caméra à un travelling avant lent ou un arc de 30° et écrivez explicitement « conserver intacte la typographie frontale de @Image1 ».',
          },
          {
            problem: 'Le visage du personnage dérive après 10 secondes',
            cause: 'Une seule image de profil ou en fort contre-jour a été fournie.',
            fix: 'Fournissez 2 à 3 angles du même visage (@Image1 de face, @Image2 trois-quarts) et évitez les rotations rapides de tête.',
          },
          {
            problem: 'Fusion indésirable entre des objets sans rapport',
            cause: 'Empiler plus de 15 photos aux styles contradictoires sans préciser le rôle de chaque @Image.',
            fix: 'Mappez chaque fichier clairement : « visage de @Image1, veste de @Image2, lumière de @Image3 ».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },

    de: {
      badge: 'Seedance 2.5 Bild-zu-Video & R2V',
      highlights: [
        'Bis zu 30 @Image-Referenzen',
        'Start- & Endbild-Fixierung',
        'Natives 1080p • 4–30 Sek.',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Vorschau des multimodalen Bild-zu-Video-Workflows mit 30 @Image-Referenzen in Seedance 2.5',
      builder: {
        placeholder:
          'Beschreibe Kamerafahrt, Motivbewegung und @Image1 / @Image2-Referenzen...',
        helperText:
          'Wähle unten eine Vorlage oder passe deinen Prompt an – ein Klick öffnet ihn direkt in Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Porträt I2V',
            tag: 'Einzelfoto',
            prompt:
              'Animiere @Image1 mit sanfter Brise im Haar, natürlichem Lidschlag, warmem Gegenlicht zur goldenen Stunde und langsamer 35-mm-Dolly-Fahrt nach vorn; Gesichtsidentität zu 100 % konstant halten, filmisches 1080p.',
          },
          {
            label: 'Produkt-Showcase',
            tag: 'E-Commerce',
            prompt:
              'Form des Parfumflakons aus @Image1 und sämtliche Schriftzüge auf dem Etikett exakt unverändert lassen; langsame 45-Grad-Umkreisung auf nassem schwarzem Schiefer, feiner Sprühnebel, Studio-Kantenlicht.',
          },
          {
            label: 'Start- → Endbild',
            tag: 'Keyframe-Übergang',
            prompt:
              'Fließende, schnittlose Kamerafahrt von @Image1 im Schlafzimmer bei Sonnenaufgang zu @Image2 auf einer Dachterrasse in der Abenddämmerung, nahtloser Lichtwechsel, 12 Sekunden organische Bewegung.',
          },
          {
            label: 'Multi-Asset R2V',
            tag: '30 @Image-Lock',
            prompt:
              'Figur aus @Image1 im Outfit aus @Image2 geht durch die regnerische Neongasse aus @Image3 mit dem Regenschirm aus @Image4, ruhige Handkamera im Mitziehen, natürliche Schritt- und Regengeräusche.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Bild-zu-Video- & Referenz-Spezifikationen',
        subtitle:
          'Vergleiche Bildlimits, Keyframe-Steuerung und Ausgabeschärfe zwischen Seedance 2.5 Pro, 2.5 Flash und 2.0.',
        headers: ['Funktion', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Max. Referenzbilder',
            pro25: 'Bis zu 30 @Image (je ≤30 MB)',
            flash25: 'Bis zu 10 @Image',
            v20: 'Bis zu 9 Bilder',
          },
          {
            feature: 'Multimodale Assets gesamt',
            pro25: '50 Assets (Bild + Video + Audio)',
            flash25: 'Bis zu 12 Assets',
            v20: 'Bis zu 12 Assets',
          },
          {
            feature: 'Keyframe-Kontrolle',
            pro25: 'Startbild + Endbild + @Image-Anker',
            flash25: 'Start- / Endbild',
            v20: 'Start- / Endbild',
          },
          {
            feature: 'Länge pro Einzelclip',
            pro25: '4 – 30 Sek. durchgehend',
            flash25: '4 – 15 Sek. Schnellentwurf',
            v20: '4 – 15 Sek.',
          },
          {
            feature: 'Auflösung & Etikettentreue',
            pro25: '1080p / 2K nativ (scharfer Produkttext)',
            flash25: '720p / 1080p Schnellvorschau',
            v20: '1080p Standard',
          },
        ],
      },
      steps: {
        title: 'Fotos in 3 Schritten mit Seedance 2.5 animieren',
        subtitle:
          'Verankere zuerst die Motividentität und steuere dann Kameraphysik mit klaren, natürlichen Anweisungen.',
        items: [
          {
            title: 'Saubere Ankerfotos hochladen (@Image1–@Image30)',
            desc: 'Nutze unbeschnittene, gleichmäßig beleuchtete Frontalporträts oder hochauflösende Produktfotos. Weise jede Rolle eindeutig zu: @Image1 für das Gesicht, @Image2 für die Kleidung, @Image3 für die Umgebung.',
          },
          {
            title: 'Kamerabewegung und unveränderliche Details festlegen',
            desc: 'Nenne genau eine ruhige Kamerabewegung (langsames Heranfahren, Stativ, sanfter Bogen) sowie alles, was stabil bleiben muss – etwa Verpackungstypografie, Gesichtszüge oder Stoffstruktur.',
          },
          {
            title: 'In 2.5 Flash testen, in 2.5 Pro 1080p finalisieren',
            desc: 'Prüfe Bildaufbau und Timing zuerst günstig in 2.5 Flash und wechsle für kommerzielle Detailschärfe und lange Einstellungen anschließend auf 2.5 Pro 1080p.',
          },
        ],
      },
      prompts: {
        title: '4 kopierfertige Bild-zu-Video-Prompt-Vorlagen',
        subtitle:
          'Praxiserprobte @Image-Strukturen für Porträts, E-Commerce-Spots, Storyboards und nahtlose Keyframe-Übergänge.',
        items: [
          {
            category: 'Porträt-Animation',
            title: 'Filmische Atmung & feine Mikro-Mimik',
            prompt:
              'Mit @Image1 als exaktem Motiv dreht sie den Kopf langsam Richtung Fenster, während warmes Nachmittagslicht über ihr Gesicht wandert; sanftes Lächeln, feine Haarsträhnen bewegen sich im Luftzug, geringe Schärfentiefe, langsames 50-mm-Push-in.',
          },
          {
            category: 'E-Commerce-Spot',
            title: 'Verzerrungsfreie Produkt-Umkreisung',
            prompt:
              'Strikte Identitätsbindung an die Pflegeflasche aus @Image1 inklusive aller gedruckten Schriftzüge. Platziert auf sonnigem Travertinstein mit sanften Wasserwellen, langsamer 30-Grad-Kamerabogen, feine Wassertropfen im Streiflicht, edler Werbelook.',
          },
          {
            category: 'Multi-Referenz R2V',
            title: 'Figur + Outfit + Szene stabil kombinieren',
            prompt:
              'Protagonist aus @Image1 im Trenchcoat aus @Image2 überquert zügig den nassen Tokioter Zebrastreifen aus @Image3 bei Nacht, Neonreflexionen auf dem Asphalt, ruhige mittlere Verfolgungsfahrt, authentisches Regengeräusch.',
          },
          {
            category: 'Start- / Endbild',
            title: 'Nahtloser Tag-zu-Nacht-Architekturwechsel',
            prompt:
              'Durchgehender Zeitraffer mit langsamer Kranfahrt nach oben von der morgendlichen Café-Terrasse in @Image1 bis zur laternenbeleuchteten Abendstraße in @Image2, natürliche Bewegungsunschärfe der Passanten, warmes Aufglühen der Lichter.',
          },
        ],
      },
      pitfalls: {
        title: 'Häufige Bild-zu-Video-Fehler & exakte Lösungen',
        subtitle:
          'Behebe Gesichtsdrift, verzerrte Logos und unruhige Kamerafahrten, bevor Credits verloren gehen.',
        items: [
          {
            problem: 'Etikettentext verschwimmt oder zerfällt mitten im Clip',
            cause: 'Zu schnelle Reißschwenks oder niedrig aufgelöste 480p-Entwürfe überfordern die Textschärfe.',
            fix: 'Wechsle zu 2.5 Pro in nativem 1080p, begrenze die Kamera auf langsames Push-in oder einen 30°-Bogen und schreibe explizit „Front-Typografie aus @Image1 exakt erhalten“.',
          },
          {
            problem: 'Gesichtszüge weichen nach 10 Sekunden spürbar ab',
            cause: 'Es wurde nur ein einzelnes Profilbild oder eine dunkle Gegenlichtaufnahme hochgeladen.',
            fix: 'Lade 2–3 Ansichten desselben Gesichts hoch (@Image1 frontal, @Image2 Dreiviertelprofil) und vermeide abrupte Kopfwendungen.',
          },
          {
            problem: 'Unerwünschtes Verschmelzen unabhängiger Objekte',
            cause: 'Über 15 stilistisch widersprüchliche Bilder ohne klare Rollenzuweisung je @Image.',
            fix: 'Ordne jede Datei knapp und eindeutig zu: „Gesicht aus @Image1, Jacke aus @Image2, Lichtstimmung aus @Image3“.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },

    pt: {
      badge: 'Seedance 2.5 Imagem para Vídeo & R2V',
      highlights: [
        'Até 30 referências @Image',
        'Trava de quadro inicial e final',
        '1080p nativo • 4–30 s',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Prévia do fluxo multimodal de Imagem para Vídeo com 30 referências @Image no Seedance 2.5',
      builder: {
        placeholder:
          'Descreva o movimento de câmera, a ação do sujeito e as referências @Image1 / @Image2...',
        helperText:
          'Escolha uma predefinição abaixo ou ajuste seu prompt: ao clicar em abrir, ele segue direto para o Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Retrato I2V',
            tag: 'Foto única',
            prompt:
              'Anime @Image1 com brisa leve nos cabelos, piscar natural, contraluz dourado suave e aproximação lenta com lente 35 mm; mantenha a identidade facial 100% travada, visual cinematográfico 1080p.',
          },
          {
            label: 'Vitrine de Produto',
            tag: 'E-Commerce',
            prompt:
              'Mantenha intactas a geometria do frasco de perfume de @Image1 e toda a tipografia do rótulo frontal; órbita lenta de 45 graus sobre ardósia preta úmida, névoa brilhante sutil e luz de recorte de estúdio.',
          },
          {
            label: 'Primeiro → Último quadro',
            tag: 'Transição chave',
            prompt:
              'Deslizamento contínuo de câmera saindo de @Image1 no quarto ao amanhecer até @Image2 no terraço urbano ao entardecer, mudança suave de iluminação sem cortes, 12 segundos de movimento fluido.',
          },
          {
            label: 'R2V Multirreferência',
            tag: '30 @Image',
            prompt:
              'Personagem de @Image1 vestindo o look de @Image2 caminha pelo beco chuvoso de néon de @Image3 segurando o guarda-chuva de @Image4, plano de acompanhamento com câmera na mão e som natural de passos na chuva.',
          },
        ],
      },
      specs: {
        title: 'Especificações de Imagem para Vídeo e Referências no Seedance 2.5',
        subtitle:
          'Compare limites de imagens multimodais, controle de quadros-chave e nitidez entre Seedance 2.5 Pro, 2.5 Flash e 2.0.',
        headers: ['Recurso', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Máx. imagens de referência',
            pro25: 'Até 30 @Image (≤30 MB cada)',
            flash25: 'Até 10 @Image',
            v20: 'Até 9 imagens',
          },
          {
            feature: 'Total de ativos multimodais',
            pro25: '50 ativos (Imagem + Vídeo + Áudio)',
            flash25: 'Até 12 ativos',
            v20: 'Até 12 ativos',
          },
          {
            feature: 'Controle de quadros-chave',
            pro25: 'Quadro inicial + Quadro final + Âncora @Image',
            flash25: 'Quadro inicial / final',
            v20: 'Quadro inicial / final',
          },
          {
            feature: 'Duração por clipe',
            pro25: '4 s – 30 s contínuos',
            flash25: '4 s – 15 s rascunho rápido',
            v20: '4 s – 15 s',
          },
          {
            feature: 'Resolução e fidelidade de rótulo',
            pro25: '1080p / 2K nativo (textos nítidos)',
            flash25: '720p / 1080p prévia rápida',
            v20: '1080p padrão',
          },
        ],
      },
      steps: {
        title: 'Como animar fotos com o Seedance 2.5 em 3 passos',
        subtitle:
          'Trave primeiro a identidade do sujeito e depois conduza a câmera com instruções claras e objetivas.',
        items: [
          {
            title: 'Envie fotos-âncora limpas (@Image1–@Image30)',
            desc: 'Prefira retratos frontais bem iluminados ou fotos de produto em alta resolução. Defina cada papel de forma explícita: @Image1 para o rosto, @Image2 para a roupa e @Image3 para o cenário.',
          },
          {
            title: 'Defina o movimento de câmera e o que não pode mudar',
            desc: 'Peça um único movimento limpo de câmera (aproximação lenta, tripé fixo ou arco suave) e deixe claro o que deve permanecer preservado, como tipografia da embalagem, feições ou textura do tecido.',
          },
          {
            title: 'Teste no 2.5 Flash e finalize em 2.5 Pro 1080p',
            desc: 'Valide enquadramento e ritmo no 2.5 Flash com baixo consumo de créditos e, com a cena aprovada, renderize no 2.5 Pro 1080p para nitidez comercial e estabilidade em planos longos.',
          },
        ],
      },
      prompts: {
        title: '4 modelos de prompts prontos para Imagem para Vídeo',
        subtitle:
          'Estruturas testadas com @Image para retratos, anúncios de e-commerce, storyboards e transições de quadros-chave.',
        items: [
          {
            category: 'Animação de retrato',
            title: 'Respiração natural e microexpressão cinematográfica',
            prompt:
              'Usando @Image1 como sujeito exato, ela vira lentamente o rosto para a janela enquanto a luz dourada da tarde percorre seu rosto, sorriso suave, fios de cabelo balançando na brisa leve, profundidade de campo rasa, aproximação lenta em 50 mm.',
          },
          {
            category: 'Anúncio E-Commerce',
            title: 'Giro de produto sem distorcer o rótulo',
            prompt:
              'Trava rígida de identidade no frasco de skincare de @Image1 e em todo o texto impresso no rótulo. Posicionado sobre pedra travertino iluminada pelo sol com suaves ondulações de água, arco lento de câmera de 30 graus, gotículas macro com luz de contorno, tom comercial de luxo.',
          },
          {
            category: 'R2V Multirreferência',
            title: 'Consistência de personagem + roupa + cenário',
            prompt:
              'Protagonista de @Image1 vestindo o sobretudo de @Image2 atravessa com passo firme a faixa molhada de Tóquio em @Image3 à noite, reflexos no asfalto, plano médio de acompanhamento estável e som ambiente de chuva.',
          },
          {
            category: 'Quadro inicial/final',
            title: 'Transição arquitetônica do dia para a noite',
            prompt:
              'Timelapse contínuo sem cortes com subida lenta de grua da varanda de café pela manhã em @Image1 até a rua iluminada por lanternas em @Image2, movimento natural de pedestres e luzes quentes se acendendo.',
          },
        ],
      },
      pitfalls: {
        title: 'Erros comuns em Imagem para Vídeo e soluções exatas',
        subtitle:
          'Evite mudança de rosto, logotipos borrados e câmera tremida antes de gastar créditos.',
        items: [
          {
            problem: 'O texto do rótulo distorce ou fica ilegível no meio da cena',
            cause: 'Panorâmicas muito rápidas ou prévias em 480p comprometem a leitura de letras pequenas.',
            fix: 'Mude para 2.5 Pro em 1080p nativo, limite a câmera a uma aproximação lenta ou arco de 30° e escreva explicitamente "preservar intacta a tipografia frontal de @Image1".',
          },
          {
            problem: 'O rosto do personagem muda após 10 segundos',
            cause: 'Foi enviada apenas uma foto de perfil ou em contraluz escuro.',
            fix: 'Envie 2 a 3 ângulos do mesmo rosto (@Image1 frontal, @Image2 três-quartos) e evite giros bruscos de cabeça.',
          },
          {
            problem: 'Fusão indesejada entre elementos diferentes',
            cause: 'Misturar mais de 15 referências com estilos conflitantes sem atribuir a função de cada @Image.',
            fix: 'Mapeie cada arquivo de forma direta: "rosto de @Image1, jaqueta de @Image2, iluminação de @Image3".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },

    it: {
      badge: 'Seedance 2.5 Immagine in Video & R2V',
      highlights: [
        'Fino a 30 riferimenti @Image',
        'Blocco primo e ultimo fotogramma',
        '1080p nativo • 4–30 s',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Anteprima del flusso multimodale da Immagine a Video con 30 riferimenti @Image in Seedance 2.5',
      builder: {
        placeholder:
          'Descrivi il movimento di camera, l’azione del soggetto e i riferimenti @Image1 / @Image2...',
        helperText:
          'Scegli un preset qui sotto o personalizza il prompt: cliccando per avviare verrà aperto direttamente in Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Ritratto I2V',
            tag: 'Foto singola',
            prompt:
              'Anima @Image1 con leggera brezza tra i capelli, battito di ciglia naturale, controluce dorato morbido e lenta carrellata in avanti con obiettivo 35 mm; mantieni l’identità del volto bloccata al 100%, resa cinematografica 1080p.',
          },
          {
            label: 'Vetrina Prodotto',
            tag: 'E-Commerce',
            prompt:
              'Mantieni completamente intatte la geometria del flacone di profumo in @Image1 e ogni lettera dell’etichetta frontale; lenta orbita di 45 gradi su ardesia nera umida, sottile nebbia luminosa e luce di contorno da studio.',
          },
          {
            label: 'Primo → Ultimo fotogramma',
            tag: 'Transizione chiave',
            prompt:
              'Scorrimento continuo e fluido della camera da @Image1 in una camera da letto all’alba fino a @Image2 su una terrazza urbana al crepuscolo, passaggio di luce senza stacchi, movimento organico di 12 secondi.',
          },
          {
            label: 'R2V Multi-asset',
            tag: '30 @Image',
            prompt:
              'Il personaggio di @Image1 con l’abito di @Image2 cammina nel vicolo piovoso al neon di @Image3 reggendo l’ombrello di @Image4, ripresa a mano in movimento con audio naturale di passi sotto la pioggia.',
          },
        ],
      },
      specs: {
        title: 'Specifiche Immagine in Video e Riferimenti Seedance 2.5',
        subtitle:
          'Confronta limiti di immagini multimodali, controllo dei fotogrammi chiave e nitidezza tra Seedance 2.5 Pro, 2.5 Flash e 2.0.',
        headers: ['Funzionalità', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Max immagini di riferimento',
            pro25: 'Fino a 30 @Image (≤30 MB ciascuna)',
            flash25: 'Fino a 10 @Image',
            v20: 'Fino a 9 immagini',
          },
          {
            feature: 'Asset multimodali totali',
            pro25: '50 asset (Immagine + Video + Audio)',
            flash25: 'Fino a 12 asset',
            v20: 'Fino a 12 asset',
          },
          {
            feature: 'Controllo fotogrammi chiave',
            pro25: 'Primo fotogramma + Ultimo fotogramma + Ancora @Image',
            flash25: 'Primo / Ultimo fotogramma',
            v20: 'Primo / Ultimo fotogramma',
          },
          {
            feature: 'Durata singola clip',
            pro25: '4 s – 30 s continui',
            flash25: '4 s – 15 s bozza rapida',
            v20: '4 s – 15 s',
          },
          {
            feature: 'Uscita nativa e fedeltà etichette',
            pro25: '1080p / 2K nativo (testi prodotto nitidi)',
            flash25: '720p / 1080p anteprima rapida',
            v20: '1080p standard',
          },
        ],
      },
      steps: {
        title: 'Come animare foto con Seedance 2.5 in 3 passaggi',
        subtitle:
          'Blocca prima l’identità del soggetto, poi guida la fisica della camera con istruzioni chiare e naturali.',
        items: [
          {
            title: 'Carica foto ancora pulite (@Image1–@Image30)',
            desc: 'Scegli ritratti frontali ben illuminati o packshot di prodotto ad alta risoluzione. Assegna ogni ruolo in modo esplicito: @Image1 per il volto, @Image2 per l’outfit, @Image3 per l’ambiente.',
          },
          {
            title: 'Specifica movimento di camera e dettagli invariati',
            desc: 'Indica un solo movimento pulito (carrellata lenta, cavalletto fisso o arco morbido) insieme a ciò che deve restare immutato: tipografia del packaging, lineamenti o trama dei tessuti.',
          },
          {
            title: 'Testa in 2.5 Flash e finalizza in 2.5 Pro 1080p',
            desc: 'Verifica inquadratura e tempi con il rapido ed economico 2.5 Flash, poi passa a 2.5 Pro 1080p per nitidezza commerciale e stabilità impeccabile nei piani lunghi.',
          },
        ],
      },
      prompts: {
        title: '4 template di prompt pronti per Immagine in Video',
        subtitle:
          'Strutture @Image collaudate per ritratti, spot e-commerce, storyboard e transizioni fluide fra fotogrammi chiave.',
        items: [
          {
            category: 'Animazione ritratto',
            title: 'Respiro naturale e micro-espressione cinematografica',
            prompt:
              'Usando @Image1 come soggetto esatto, lei volta lentamente lo sguardo verso la finestra mentre la luce calda del pomeriggio scivola sul viso, sorriso discreto, sottili ciocche mosse dalla brezza, ridotta profondità di campo, lenta carrellata con 50 mm.',
          },
          {
            category: 'Spot E-Commerce',
            title: 'Rotazione prodotto senza deformare l’etichetta',
            prompt:
              'Blocco rigoroso sul flacone skincare di @Image1 e su tutto il testo stampato. Appoggiato su pietra travertino illuminata dal sole con leggere increspature d’acqua, arco lento di camera a 30 gradi, gocce macro in controluce, tono pubblicitario di lusso.',
          },
          {
            category: 'R2V Multi-riferimento',
            title: 'Coerenza di personaggio, abito e ambientazione',
            prompt:
              'Il protagonista di @Image1 con il trench di @Image2 attraversa a passo deciso le strisce bagnate di Tokyo in @Image3 di notte, riflessi sull’asfalto, campo medio a seguire stabile e audio ambientale di pioggia.',
          },
          {
            category: 'Primo / Ultimo fotogramma',
            title: 'Transizione architettonica dal giorno alla notte',
            prompt:
              'Timelapse continuo senza tagli con salita lenta su gru dalla terrazza mattutina di @Image1 fino alla strada serale illuminata da lanterne di @Image2, leggero mosso naturale dei passanti e luci calde che si accendono.',
          },
        ],
      },
      pitfalls: {
        title: 'Errori comuni in Immagine in Video e soluzioni mirate',
        subtitle:
          'Previeni alterazioni del volto, loghi illeggibili e camera instabile prima di sprecare crediti.',
        items: [
          {
            problem: 'Il testo sull’etichetta si scioglie o diventa illeggibile a metà clip',
            cause: 'Panoramiche troppo rapide o bozze a 480p non reggono la micro-leggibilità.',
            fix: 'Passa a 2.5 Pro in 1080p nativo, limita la camera a una carrellata lenta o un arco di 30° e scrivi esplicitamente «mantieni intatta la tipografia frontale di @Image1».',
          },
          {
            problem: 'Il volto del personaggio cambia dopo 10 secondi',
            cause: 'È stata caricata una sola foto di profilo o in forte controluce.',
            fix: 'Fornisci 2–3 angolazioni dello stesso volto (@Image1 frontale, @Image2 tre quarti) ed evita rotazioni rapide della testa.',
          },
          {
            problem: 'Fusione indesiderata tra oggetti scollegati',
            cause: 'Caricare oltre 15 immagini con stili contrastanti senza spiegare il ruolo di ciascuna @Image.',
            fix: 'Assegna ogni file in modo netto: «volto da @Image1, giacca da @Image2, illuminazione da @Image3».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
  },

  'video-editor': {
    es: {
      badge: 'Seedance 2.5 Edición de Video (Edit) y Extend',
      highlights: [
        'Edición local precisa (Edit)',
        'Extend fluido hasta 30 s',
        'Cámara e iluminación intactas',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Vista previa del editor de video IA Seedance 2.5 con edición local Edit y extensión fluida Extend',
      builder: {
        placeholder:
          'Describe qué cambiar dentro de @Video1 o cómo continuar la escena desde el último fotograma...',
        helperText:
          'Elige un preset de Edit o Extend abajo, ajusta el prompt y ábrelo directamente en Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Cambiar ropa / objeto',
            tag: 'Edit local',
            prompt:
              'Mantén exactos el movimiento de cámara, la postura del sujeto y la iluminación de @Video1; sustituye únicamente la chaqueta por la cazadora de cuero rojo de @Image1, con pliegues naturales acordes al movimiento.',
          },
          {
            label: 'Sustituir fondo',
            tag: 'Cambio de escena',
            prompt:
              'Conserva el movimiento, el ritmo y la sincronización labial del presentador de @Video1; reemplaza sin cortes el fondo de oficina por el estudio minimalista soleado de @Image1 igualando la luz de contorno.',
          },
          {
            label: 'Extend fluido a 30 s',
            tag: 'Video Extend',
            prompt:
              'Extiende @Video1 sin cortes durante 10 segundos más desde su fotograma final: la cámara sigue retrocediendo suavemente para revelar el puerto bullicioso al atardecer, manteniendo la colorimetría y el sonido ambiente del mar.',
          },
          {
            label: 'Nueva música y SFX',
            tag: 'Edición de audio',
            prompt:
              'Deja intactas todas las imágenes de @Video1; reemplaza la banda sonora por el ritmo lo-fi animado de @Audio1 y añade efectos nítidos de café sirviéndose y murmullo de cafetería sincronizados con las acciones.',
          },
        ],
      },
      specs: {
        title: 'Capacidades de Edición (Edit) y Extensión (Extend) en Seedance 2.5',
        subtitle:
          'Por qué la edición localizada y la extensión nativa sustituyen los costosos regenerados desde cero.',
        headers: ['Flujo de trabajo', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Edición local (Edit)',
            pro25: 'Cambia vestuario, objetos, fondo o audio sobre @Video1',
            flash25: 'Vistas previas rápidas de edición local',
            v20: 'Suele exigir regenerar todo el clip',
          },
          {
            feature: 'Extensión fluida (Extend)',
            pro25: 'Amplía clips limpiamente hasta 30 s de continuidad',
            flash25: 'Extiende hasta 15 s',
            v20: 'Encadenado básico de fotogramas',
          },
          {
            feature: 'Transferencia de cámara y movimiento',
            pro25: 'Hasta 10 @Video de referencia de cámara y coreografía',
            flash25: 'Hasta 3 referencias @Video',
            v20: 'Hasta 3 referencias @Video',
          },
          {
            feature: 'Continuidad de luz y color',
            pro25: 'Ajuste automático de iluminación y grano fílmico',
            flash25: 'Continuidad estándar',
            v20: 'A menudo requiere etalonaje manual',
          },
          {
            feature: 'Resincronización audiovisual',
            pro25: 'Cambia SFX / música sin romper el lip-sync',
            flash25: 'Sincronización básica de SFX',
            v20: 'Requiere postproducción externa',
          },
        ],
      },
      steps: {
        title: 'Edita o extiende cualquier clip de video en 3 pasos',
        subtitle:
          'Corrige un detalle puntual en lugar de volver a jugarte toda la escena desde cero.',
        items: [
          {
            title: 'Carga tu clip base como @Video1',
            desc: 'Importa una generación previa de Seedance o metraje real (hasta 15 s de segmento base) como @Video1, junto con el recurso de reemplazo en @Image1 o @Audio1.',
          },
          {
            title: 'Declara qué «se mantiene» y qué «cambia»',
            desc: 'Bloquea primero la estabilidad («Mantén exactos el recorrido de cámara, el rostro y la luz de @Video1») y después nombra un único cambio específico («reemplaza solo la taza por @Image1»).',
          },
          {
            title: 'Aplica Extend hasta 30 s o exporta en 1080p',
            desc: 'Cuando el ajuste local sea perfecto, encadena un pase de Extend desde el último fotograma para cerrar la acción sin saltos de eje ni cambios de color.',
          },
        ],
      },
      prompts: {
        title: '4 prompts listos para Edit y Extend en video',
        subtitle:
          'Fórmulas probadas para cambio de vestuario, emplazamiento de producto, extensión de escena y copia de movimiento de cámara.',
        items: [
          {
            category: 'Cambio de vestuario',
            title: 'Sustituir prenda sin alterar la coreografía',
            prompt:
              'Mantén al 100 % el movimiento corporal del bailarín, su rostro, la luz de estudio y la cámara en mano de @Video1; cambia únicamente la sudadera por la chaqueta bomber metálica plateada de @Image1.',
          },
          {
            category: 'Cambio de producto',
            title: 'Reemplazo comercial de objeto en metraje real',
            prompt:
              'Conserva cada gesto de la mano y el reflejo sobre la mesa de @Video1; sustituye la botella blanca sin marca que sostiene el actor por el frasco con marca de @Image1, manteniendo la etiqueta legible y las sombras realistas.',
          },
          {
            category: 'Extend fluido',
            title: 'Continuar la historia más allá de los 15 s',
            prompt:
              'Continúa @Video1 sin cortes desde el fotograma final: el protagonista abre la pesada puerta de madera y sale al balcón nevado de montaña mientras la cámara lo sigue por encima del hombro, manteniendo el grano fílmico y el viento frío.',
          },
          {
            category: 'Transferencia de cámara',
            title: 'Replicar una coreografía de cámara en otro sujeto',
            prompt:
              'Replica el ritmo exacto de barrido en contrapicado y zoom rápido de @Video1, pero sustituye sujeto y escenario por el deportivo de @Image1 acelerando dentro del túnel de neón de @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Errores al editar y extender video (y cómo resolverlos)',
        subtitle:
          'Evita saltos bruscos, cambios de colorimetría y alteraciones no deseadas del fondo.',
        items: [
          {
            problem: 'Se regenera toda la escena en lugar de editar solo un objeto',
            cause: 'El prompt describe el objeto nuevo pero no bloquea la cámara ni el encuadre de @Video1.',
            fix: 'Empieza siempre con «Mantén sin cambios el movimiento de cámara, la iluminación y el fondo de @Video1; cambia ÚNICAMENTE...».',
          },
          {
            problem: 'Se nota un corte o un salto de brillo al aplicar Extend',
            cause: 'Se pidió un cambio brusco de luz o de hora del día justo en el fotograma de unión.',
            fix: 'Conserva idéntica dirección de luz y distancia focal durante el relevo y deja que la cámara avance de forma continua sin cortes.',
          },
          {
            problem: 'La transferencia de movimiento se ve rígida en otro cuerpo',
            cause: 'El clip base @Video1 tiene demasiado desenfoque de movimiento o extremidades tapadas.',
            fix: 'Elige una referencia @Video1 nítida, con siluetas despejadas y 1 o 2 acciones principales claras.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },

    fr: {
      badge: 'Seedance 2.5 Édition Vidéo (Edit) & Extend',
      highlights: [
        'Édition locale précise (Edit)',
        'Extend fluide jusqu’à 30 s',
        'Caméra et lumière préservées',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Aperçu de l’éditeur vidéo IA Seedance 2.5 pour l’édition locale Edit et le prolongement Extend',
      builder: {
        placeholder:
          'Décrivez l’élément à modifier dans @Video1 ou la suite à prolonger après la dernière image...',
        helperText:
          'Sélectionnez un modèle Edit ou Extend ci-dessous, ajustez le prompt et ouvrez-le directement dans Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Changer tenue / objet',
            tag: 'Edit local',
            prompt:
              'Conserver à l’identique le mouvement de caméra, la posture du sujet et l’éclairage de @Video1 ; remplacer uniquement la veste par le blouson en cuir rouge de @Image1 avec des plis de matière naturels.',
          },
          {
            label: 'Remplacer le décor',
            tag: 'Changement de fond',
            prompt:
              'Préserver exactement les gestes, le rythme et le mouvement des lèvres de l’intervenant dans @Video1 ; remplacer sans raccord le bureau en arrière-plan par le studio minimaliste ensoleillé de @Image1 avec lumière de contour accordée.',
          },
          {
            label: 'Extend fluide 30 s',
            tag: 'Video Extend',
            prompt:
              'Prolonger @Video1 sans coupure sur 10 secondes depuis la dernière image : la caméra poursuit son lent recul pour révéler le port animé au coucher du soleil, en conservant l’étalonnage et l’ambiance sonore marine.',
          },
          {
            label: 'Refaire musique & SFX',
            tag: 'Édition audio',
            prompt:
              'Laisser toutes les images de @Video1 inchangées ; remplacer la bande-son par le rythme lo-fi dynamique de @Audio1 et ajouter des bruitages précis d’espresso versé et de murmures de café synchronisés à l’image.',
          },
        ],
      },
      specs: {
        title: 'Capacités d’Édition (Edit) et de Prolongement (Extend) Seedance 2.5',
        subtitle:
          'Pourquoi la retouche ciblée et l’extension native remplacent les régénérations complètes coûteuses.',
        headers: ['Flux de travail', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Édition locale (Edit)',
            pro25: 'Remplace tenue, objet, décor ou audio sur @Video1',
            flash25: 'Aperçus rapides d’édition locale',
            v20: 'Régénération complète souvent requise',
          },
          {
            feature: 'Prolongement fluide (Extend)',
            pro25: 'Prolonge proprement jusqu’à 30 s de continuité',
            flash25: 'Prolongement jusqu’à 15 s',
            v20: 'Enchaînement basique d’images',
          },
          {
            feature: 'Transfert de caméra / mouvement',
            pro25: 'Jusqu’à 10 références @Video de caméra et chorégraphie',
            flash25: 'Jusqu’à 3 références @Video',
            v20: 'Jusqu’à 3 références @Video',
          },
          {
            feature: 'Continuité lumière & couleur',
            pro25: 'Harmonisation auto de la lumière et du grain',
            flash25: 'Continuité standard',
            v20: 'Étalonnage manuel souvent nécessaire',
          },
          {
            feature: 'Resynchronisation audio-vidéo',
            pro25: 'Remplace SFX / musique sans casser le lip-sync',
            flash25: 'Synchro SFX basique',
            v20: 'Post-production séparée',
          },
        ],
      },
      steps: {
        title: 'Modifiez ou prolongez n’importe quel clip en 3 étapes',
        subtitle:
          'Corrigez un seul détail au lieu de rejouer toute la génération au hasard.',
        items: [
          {
            title: 'Importez votre clip de base en @Video1',
            desc: 'Chargez une génération Seedance existante ou une prise réelle (jusqu’à 15 s) comme @Video1, plus l’élément de remplacement en @Image1 ou @Audio1.',
          },
          {
            title: 'Spécifiez clairement « garder » vs « modifier »',
            desc: 'Verrouillez d’abord la base (« Conserver exactement le trajet caméra, le visage et la lumière de @Video1 »), puis demandez une seule modification ciblée (« remplacer uniquement la tasse par @Image1 »).',
          },
          {
            title: 'Prolongez jusqu’à 30 s ou exportez en 1080p',
            desc: 'Une fois la retouche validée, enchaînez une passe Extend depuis la dernière image pour conclure la séquence sans faux raccord ni dérive colorimétrique.',
          },
        ],
      },
      prompts: {
        title: '4 prompts prêts à copier pour Edit et Extend vidéo',
        subtitle:
          'Structures éprouvées pour changer une tenue, placer un produit, prolonger un plan ou copier un mouvement de caméra.',
        items: [
          {
            category: 'Changement de tenue',
            title: 'Remplacer un vêtement sans briser le mouvement',
            prompt:
              'Conserver à 100 % la gestuelle du danseur, son visage, l’éclairage studio et le mouvement caméra à l’épaule de @Video1 ; remplacer uniquement le sweat par le blouson bomber argenté métallisé de @Image1.',
          },
          {
            category: 'Placement produit',
            title: 'Remplacement d’objet dans une prise réelle',
            prompt:
              'Préserver chaque mouvement de main et reflet sur la table dans @Video1 ; remplacer le flacon blanc neutre tenu par l’acteur par la bouteille de marque de @Image1 avec étiquette nette et ombres crédibles.',
          },
          {
            category: 'Extend fluide',
            title: 'Poursuivre l’action au-delà des 15 secondes',
            prompt:
              'Poursuivre @Video1 sans coupure depuis la dernière image : le protagoniste ouvre la lourde porte en bois et sort sur un balcon enneigé en montagne tandis que la caméra suit par-dessus l’épaule, grain cinéma constant et vent glacé.',
          },
          {
            category: 'Transfert caméra',
            title: 'Copier une chorégraphie caméra sur un autre sujet',
            prompt:
              'Reproduire exactement le panoramique filé en contre-plongée et le zoom nerveux de @Video1, mais remplacer le sujet et le lieu par la voiture de sport de @Image1 filant dans le tunnel néon de @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Pièges d’édition et de prolongement vidéo & correctifs',
        subtitle:
          'Évitez les faux raccords, sautes d’exposition et déformations involontaires du décor.',
        items: [
          {
            problem: 'Toute la scène se régénère au lieu d’éditer un seul élément',
            cause: 'Le prompt décrit le nouvel objet sans verrouiller la caméra ni la composition de @Video1.',
            fix: 'Commencez systématiquement par « Conserver intacts le mouvement caméra, la lumière et le décor de @Video1 ; modifier UNIQUEMENT... ».',
          },
          {
            problem: 'Saute de luminosité ou raccord visible lors d’un Extend',
            cause: 'Changement brutal d’éclairage ou d’heure de la journée demandé dès l’image de jonction.',
            fix: 'Maintenez exactement la même lumière et focale au passage de relais, en laissant la caméra glisser en continu.',
          },
          {
            problem: 'Le transfert de mouvement paraît raide sur une autre silhouette',
            cause: 'Le clip source @Video1 comporte trop de flou de mouvement ou des membres masqués.',
            fix: 'Choisissez un @Video1 net, aux silhouettes bien dégagées, centré sur 1 ou 2 actions principales.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },

    de: {
      badge: 'Seedance 2.5 Video-Edit & Extend',
      highlights: [
        'Präzises lokales Edit',
        'Nahtloses Extend bis 30 Sek.',
        'Kamera & Licht bleiben erhalten',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Vorschau des Seedance 2.5 KI-Video-Editors für lokales Edit und nahtloses Clip-Extend',
      builder: {
        placeholder:
          'Beschreibe, was in @Video1 ersetzt oder wie das Ende nahtlos fortgesetzt werden soll...',
        helperText:
          'Wähle unten eine Edit- oder Extend-Vorlage, passe den Prompt an und starte direkt in Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Outfit / Objekt tauschen',
            tag: 'Lokales Edit',
            prompt:
              'Kamerabewegung, Körperhaltung und Ausleuchtung von @Video1 exakt beibehalten; ersetze ausschließlich die Jacke durch die rote Lederjacke aus @Image1 mit natürlichem Faltenwurf.',
          },
          {
            label: 'Hintergrund ersetzen',
            tag: 'Szenentausch',
            prompt:
              'Bewegung, Timing und Lippenbewegung der sprechenden Person aus @Video1 exakt erhalten; tausche den Büro-Hintergrund nahtlos gegen das sonnige minimalistische Studio aus @Image1 inklusive passendem Kantenlicht.',
          },
          {
            label: 'Nahtloses 30-Sek.-Extend',
            tag: 'Video Extend',
            prompt:
              'Verlängere @Video1 ab dem letzten Bild nahtlos um weitere 10 Sekunden: Die Kamera fährt ruhig weiter zurück und öffnet den Blick auf den belebten Hafen im Sonnenuntergang, mit konstantem Farblook und Meeresrauschen.',
          },
          {
            label: 'Musik & SFX neu vertonen',
            tag: 'Audio-Edit',
            prompt:
              'Alle Bilder von @Video1 unverändert lassen; ersetze die Musik durch den schwungvollen Lo-Fi-Beat aus @Audio1 und ergänze präzise Geräusche von eingegossenem Espresso und Café-Atmosphäre synchron zur Handlung.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Video-Edit & Extend im Überblick',
        subtitle:
          'Warum gezielte Detailbearbeitung und natives Verlängern teure Komplett-Neugenerierungen ersetzen.',
        headers: ['Workflow', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Lokales Edit',
            pro25: 'Kleidung, Objekte, Hintergrund oder Audio über @Video1 tauschen',
            flash25: 'Schnelle lokale Vorschau-Edits',
            v20: 'Meist kompletter Neu-Render nötig',
          },
          {
            feature: 'Nahtloses Video Extend',
            pro25: 'Clips sauber bis auf 30 Sek. Gesamtlänge fortsetzen',
            flash25: 'Extend bis 15 Sek.',
            v20: 'Einfache Einzelbild-Verkettung',
          },
          {
            feature: 'Kamera- & Bewegungstransfer',
            pro25: 'Bis zu 10 @Video-Referenzen für Kamera & Choreografie',
            flash25: 'Bis zu 3 @Video-Referenzen',
            v20: 'Bis zu 3 @Video-Referenzen',
          },
          {
            feature: 'Licht- & Farbkontinuität',
            pro25: 'Automatisch angeglichenes Licht & Filmkorn',
            flash25: 'Standard-Kontinuität',
            v20: 'Oft manuelles Color Grading nötig',
          },
          {
            feature: 'Audio-Video-Resync',
            pro25: 'SFX / Musik tauschen ohne Lip-Sync zu zerstören',
            flash25: 'Basis-SFX-Synchronisation',
            v20: 'Externe Nachbearbeitung nötig',
          },
        ],
      },
      steps: {
        title: 'Jeden Videoclip in 3 Schritten bearbeiten oder verlängern',
        subtitle:
          'Korrigiere gezielt ein Detail statt einen gelungenen Shot komplett neu auszuwürfeln.',
        items: [
          {
            title: 'Basisclip als @Video1 hochladen',
            desc: 'Importiere einen bestehenden Seedance-Clip oder Realfilm (bis 15 Sek. Quellsegment) als @Video1 sowie das gewünschte Ersatz-Asset als @Image1 oder @Audio1.',
          },
          {
            title: '„Behalten“ und „Ändern“ klar trennen',
            desc: 'Fixiere zuerst die Basis („Kamerafahrt, Gesicht und Licht aus @Video1 exakt beibehalten“) und benenne anschließend genau eine gezielte Änderung („nur die Tasse durch @Image1 ersetzen“).',
          },
          {
            title: 'Auf 30 Sek. erweitern oder in 1080p exportieren',
            desc: 'Sobald der Edit sitzt, hängst du ab dem letzten Frame einen nahtlosen Extend-Durchlauf an, um die Szene ohne harten Schnitt oder Farbsprung abzuschließen.',
          },
        ],
      },
      prompts: {
        title: '4 kopierfertige Video-Edit- & Extend-Prompts',
        subtitle:
          'Bewährte Formulierungen für Kleidungswechsel, Produktplatzierung, Szenenverlängerung und Kamera-Transfer.',
        items: [
          {
            category: 'Outfit-Tausch',
            title: 'Kleidung ändern ohne Bewegungsbruch',
            prompt:
              'Körperbewegung des Tänzers, Gesicht, Studiobeleuchtung und Handkamera aus @Video1 zu 100 % unverändert lassen; ersetze ausschließlich den Hoodie durch die silberne Metallic-Bomberjacke aus @Image1.',
          },
          {
            category: 'Produkttausch',
            title: 'Werbe-Requisite in Realfilm ersetzen',
            prompt:
              'Jede Handbewegung und Tischspiegelung in @Video1 bewahren; tausche die neutrale weiße Flasche in der Hand des Schauspielers gegen die Markenflasche aus @Image1 mit klar lesbarem Etikett und realistischem Schattenwurf.',
          },
          {
            category: 'Nahtloses Extend',
            title: 'Handlung über 15 Sek. hinaus fortsetzen',
            prompt:
              'Setze @Video1 nahtlos ab dem letzten Frame fort: Der Protagonist öffnet die schwere Holztür und tritt auf einen verschneiten Bergbalkon, während die Kamera über die Schulter folgt, gleichbleibendes Filmkorn und kalter Windton.',
          },
          {
            category: 'Kamera-Transfer',
            title: 'Profi-Kamerachoreografie auf neues Motiv übertragen',
            prompt:
              'Übernehme exakt den tiefen Reißschwenk- und Zoom-Rhythmus aus @Video1, aber ersetze Motiv und Schauplatz durch den Sportwagen aus @Image1 bei voller Fahrt durch den Neontunnel aus @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Typische Fehler bei Video Edit & Extend – und ihre Lösung',
        subtitle:
          'Vermeide sichtbare Übergänge, Farbsprünge und ungewollte Hintergrund-Änderungen.',
        items: [
          {
            problem: 'Statt eines Objekts wird die gesamte Szene neu generiert',
            cause: 'Der Prompt beschreibt nur das neue Objekt, fixiert aber Kamera und Layout von @Video1 nicht.',
            fix: 'Beginne immer mit „Kamerabewegung, Beleuchtung und Hintergrund von @Video1 unverändert lassen; ändere AUSSCHLIESSLICH…“.',
          },
          {
            problem: 'Sichtbarer Übergang oder Helligkeitssprung beim Extend',
            cause: 'Direkt am Übergangs-Frame wurde ein abrupter Licht- oder Tageszeitwechsel verlangt.',
            fix: 'Halte Lichtstimmung und Brennweite über die Übergabe hinweg identisch und führe die Kamera fließend weiter statt zu schneiden.',
          },
          {
            problem: 'Bewegungstransfer wirkt bei anderem Körperbau steif',
            cause: 'Das Quellvideo @Video1 enthält starke Bewegungsunschärfe oder verdeckte Gliedmaßen.',
            fix: 'Nutze ein scharfes, klares @Video1 mit freier Silhouette und 1–2 eindeutigen Hauptbewegungen.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },

    pt: {
      badge: 'Seedance 2.5 Editor de Vídeo (Edit) & Extend',
      highlights: [
        'Edição local precisa (Edit)',
        'Extend fluido até 30 s',
        'Câmera e iluminação preservadas',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Prévia do editor de vídeo IA Seedance 2.5 com edição local Edit e extensão contínua Extend',
      builder: {
        placeholder:
          'Descreva o que trocar em @Video1 ou como estender a cena a partir do quadro final...',
        helperText:
          'Escolha uma predefinição de Edit ou Extend abaixo, ajuste o prompt e abra direto no Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Trocar roupa / objeto',
            tag: 'Edit local',
            prompt:
              'Mantenha exatos o movimento de câmera, a postura do sujeito e a iluminação de @Video1; substitua apenas a jaqueta pela jaqueta de couro vermelha de @Image1, com dobras naturais acompanhando o movimento.',
          },
          {
            label: 'Substituir cenário',
            tag: 'Troca de fundo',
            prompt:
              'Preserve o movimento, o ritmo e a movimentação labial do apresentador de @Video1; troque sem cortes o fundo de escritório pelo estúdio minimalista ensolarado de @Image1 com luz de recorte combinando.',
          },
          {
            label: 'Extend fluido até 30 s',
            tag: 'Video Extend',
            prompt:
              'Estenda @Video1 sem cortes por mais 10 segundos a partir do último quadro: a câmera continua recuando suavemente para revelar o porto movimentado ao pôr do sol, mantendo a coloração e o som ambiente do mar.',
          },
          {
            label: 'Nova trilha e SFX',
            tag: 'Edição de áudio',
            prompt:
              'Deixe todas as imagens de @Video1 intactas; substitua a trilha pela batida lo-fi animada de @Audio1 e adicione efeitos nítidos de café sendo servido e burburinho de cafeteria sincronizados às ações.',
          },
        ],
      },
      specs: {
        title: 'Recursos de Edição (Edit) e Extensão (Extend) no Seedance 2.5',
        subtitle:
          'Por que a edição localizada e a extensão nativa substituem renderizações completas do zero.',
        headers: ['Fluxo', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Edição local (Edit)',
            pro25: 'Troque roupas, objetos, cenário ou áudio sobre @Video1',
            flash25: 'Prévias rápidas de edição local',
            v20: 'Normalmente exige regerar tudo',
          },
          {
            feature: 'Extensão contínua (Extend)',
            pro25: 'Estenda clipes com fluidez até 30 s totais',
            flash25: 'Estenda até 15 s',
            v20: 'Encadeamento básico de quadros',
          },
          {
            feature: 'Transferência de câmera / movimento',
            pro25: 'Até 10 referências @Video de câmera e coreografia',
            flash25: 'Até 3 referências @Video',
            v20: 'Até 3 referências @Video',
          },
          {
            feature: 'Continuidade de luz e cor',
            pro25: 'Ajuste automático de luz e granulação fílmica',
            flash25: 'Continuidade padrão',
            v20: 'Costuma exigir correção de cor manual',
          },
          {
            feature: 'Ressincronização audiovisual',
            pro25: 'Troca SFX / música sem quebrar o lip-sync',
            flash25: 'Sincronização básica de SFX',
            v20: 'Pós-produção separada',
          },
        ],
      },
      steps: {
        title: 'Edite ou estenda qualquer clipe de vídeo em 3 passos',
        subtitle:
          'Corrija um único detalhe em vez de arriscar uma geração nova do zero.',
        items: [
          {
            title: 'Envie seu clipe base como @Video1',
            desc: 'Importe uma geração anterior do Seedance ou filmagem real (até 15 s de trecho base) como @Video1, junto com o ativo substituto em @Image1 ou @Audio1.',
          },
          {
            title: 'Deixe explícito o que «fica» e o que «muda»',
            desc: 'Trave primeiro a base ("Mantenha exatos o trajeto da câmera, o rosto e a luz de @Video1") e só então indique uma alteração específica ("substitua apenas a caneca por @Image1").',
          },
          {
            title: 'Estenda até 30 s ou exporte em 1080p',
            desc: 'Com o ajuste local aprovado, aplique um passe de Extend a partir do último quadro para concluir a cena sem cortes secos ou variação de cor.',
          },
        ],
      },
      prompts: {
        title: '4 prompts prontos para Edit e Extend em vídeo',
        subtitle:
          'Modelos testados para troca de figurino, inserção de produto, extensão de cena e cópia de movimento de câmera.',
        items: [
          {
            category: 'Troca de figurino',
            title: 'Alterar roupa sem quebrar a coreografia',
            prompt:
              'Mantenha 100% inalterados os movimentos do dançarino, o rosto, a luz de estúdio e a câmera na mão de @Video1; troque apenas o moletom pela jaqueta bomber prata metálica mostrada em @Image1.',
          },
          {
            category: 'Troca de produto',
            title: 'Substituição comercial de item em filmagem real',
            prompt:
              'Preserve cada gesto das mãos e o reflexo sobre a mesa em @Video1; substitua o frasco branco sem marca segurado pelo ator pelo frasco com marca de @Image1, mantendo o rótulo legível e sombras realistas.',
          },
          {
            category: 'Extend contínuo',
            title: 'Continuar a ação além dos 15 segundos',
            prompt:
              'Continue @Video1 sem cortes a partir do último quadro: o protagonista abre a pesada porta de madeira e sai para uma sacada nevada na montanha enquanto a câmera acompanha por cima do ombro, granulação consistente e som de vento frio.',
          },
          {
            category: 'Transferência de câmera',
            title: 'Replicar coreografia de câmera em novo sujeito',
            prompt:
              'Replique exatamente o ritmo de panorâmica baixa rápida e zoom de @Video1, substituindo sujeito e cenário pelo carro esportivo de @Image1 acelerando pelo túnel de néon de @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Erros ao editar e estender vídeo (e como corrigir)',
        subtitle:
          'Evite cortes secos, saltos de coloração e deformações indesejadas no fundo.',
        items: [
          {
            problem: 'A cena inteira é recriada em vez de alterar apenas um objeto',
            cause: 'O prompt descreve só o novo elemento sem travar a câmera e o enquadramento de @Video1.',
            fix: 'Comece sempre com "Mantenha intactos o movimento de câmera, a iluminação e o cenário de @Video1; altere APENAS...".',
          },
          {
            problem: 'Emenda visível ou salto de brilho ao usar Extend',
            cause: 'Mudança brusca de luz ou horário pedida logo no quadro de emenda.',
            fix: 'Mantenha a mesma direção de luz e distância focal na transição e deixe a câmera fluir continuamente sem cortes.',
          },
          {
            problem: 'Transferência de movimento fica rígida em outro biotipo',
            cause: 'O vídeo base @Video1 tem muito desfoque de movimento ou membros encobertos.',
            fix: 'Escolha uma referência @Video1 nítida, com silhueta desobstruída e 1 ou 2 ações principais bem definidas.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },

    it: {
      badge: 'Seedance 2.5 Video Edit & Extend',
      highlights: [
        'Modifica locale precisa (Edit)',
        'Extend fluido fino a 30 s',
        'Camera e luci preservate',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Anteprima dell’editor video IA Seedance 2.5 con modifica locale Edit ed estensione fluida Extend',
      builder: {
        placeholder:
          'Descrivi cosa sostituire in @Video1 o come proseguire la scena dall’ultimo fotogramma...',
        helperText:
          'Scegli un preset Edit o Extend qui sotto, adatta il prompt e aprilo subito in Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Cambia abito / oggetto',
            tag: 'Edit locale',
            prompt:
              'Mantieni identici il movimento di camera, la posa del soggetto e l’illuminazione di @Video1; sostituisci solo la giacca con il giubbotto in pelle rossa di @Image1, con pieghe naturali coerenti col movimento.',
          },
          {
            label: 'Sostituisci sfondo',
            tag: 'Cambio scena',
            prompt:
              'Conserva esattamente movimenti, tempi e labiale del presentatore in @Video1; sostituisci senza stacchi lo sfondo dell’ufficio con lo studio minimalista assolato di @Image1 abbinando la luce di contorno.',
          },
          {
            label: 'Extend fluido a 30 s',
            tag: 'Video Extend',
            prompt:
              'Estendi @Video1 senza tagli per altri 10 secondi dall’ultimo fotogramma: la camera continua ad arretrare dolcemente svelando il porto animato al tramonto, mantenendo color grading e audio marino.',
          },
          {
            label: 'Nuova musica e SFX',
            tag: 'Audio Edit',
            prompt:
              'Lascia invariate tutte le immagini di @Video1; sostituisci la colonna sonora con il beat lo-fi vivace di @Audio1 e aggiungi effetti nitidi di caffè versato e voci soffuse di caffetteria sincronizzati all’azione.',
          },
        ],
      },
      specs: {
        title: 'Funzionalità di Video Edit ed Extend in Seedance 2.5',
        subtitle:
          'Perché l’editing mirato e l’estensione nativa sostituiscono costose rigenerazioni integrali.',
        headers: ['Flusso', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Modifica locale (Edit)',
            pro25: 'Cambia abiti, oggetti, sfondo o audio su @Video1',
            flash25: 'Anteprime rapide di modifica locale',
            v20: 'Spesso richiede rigenerazione completa',
          },
          {
            feature: 'Estensione fluida (Extend)',
            pro25: 'Estende le clip in modo continuo fino a 30 s',
            flash25: 'Estensione fino a 15 s',
            v20: 'Concatenazione base di fotogrammi',
          },
          {
            feature: 'Trasferimento camera / movimento',
            pro25: 'Fino a 10 riferimenti @Video per camera e coreografia',
            flash25: 'Fino a 3 riferimenti @Video',
            v20: 'Fino a 3 riferimenti @Video',
          },
          {
            feature: 'Continuità di luce e colore',
            pro25: 'Allineamento automatico di luci e grana pellicola',
            flash25: 'Continuità standard',
            v20: 'Spesso serve color grading manuale',
          },
          {
            feature: 'Risincronizzazione audio-video',
            pro25: 'Sostituisce SFX / musica senza rompere il lip-sync',
            flash25: 'Sincronizzazione SFX di base',
            v20: 'Post-produzione separata',
          },
        ],
      },
      steps: {
        title: 'Modifica o estendi qualsiasi clip video in 3 passaggi',
        subtitle:
          'Sistema un singolo dettaglio invece di rigiocarti l’intera scena da zero.',
        items: [
          {
            title: 'Carica la clip di base come @Video1',
            desc: 'Importa una generazione Seedance esistente o una ripresa reale (fino a 15 s di segmento base) come @Video1, insieme all’asset sostitutivo in @Image1 o @Audio1.',
          },
          {
            title: 'Dichiara cosa «resta» e cosa «cambia»',
            desc: 'Blocca prima la stabilità («Mantieni identici percorso camera, volto e luci di @Video1») e poi indica un solo intervento mirato («sostituisci solo la tazza con @Image1»).',
          },
          {
            title: 'Applica Extend fino a 30 s o esporta in 1080p',
            desc: 'Una volta approvato l’Edit locale, concatena un passaggio Extend dall’ultimo fotogramma per chiudere la sequenza senza stacchi o sbalzi di colore.',
          },
        ],
      },
      prompts: {
        title: '4 prompt pronti per Video Edit ed Extend',
        subtitle:
          'Strutture testate per cambio abiti, product placement, estensione di scena e replica dei movimenti di camera.',
        items: [
          {
            category: 'Cambio abito',
            title: 'Cambiare vestito senza alterare la danza',
            prompt:
              'Mantieni al 100% inalterati i movimenti del ballerino, il volto, le luci da studio e la camera a mano di @Video1; sostituisci solo la felpa con il bomber argento metallizzato mostrato in @Image1.',
          },
          {
            category: 'Cambio prodotto',
            title: 'Sostituzione commerciale in ripresa reale',
            prompt:
              'Preserva ogni gesto della mano e il riflesso sul tavolo di @Video1; sostituisci il flacone bianco neutro tenuto dall’attore con la bottiglia brandizzata di @Image1, mantenendo etichetta leggibile e ombre realistiche.',
          },
          {
            category: 'Extend fluido',
            title: 'Continuare la scena oltre i 15 secondi',
            prompt:
              'Prosegui @Video1 senza tagli dall’ultimo fotogramma: il protagonista apre la pesante porta di legno ed esce su un balcone innevato in montagna mentre la camera lo segue di spalla, grana costante e suono di vento gelido.',
          },
          {
            category: 'Trasferimento camera',
            title: 'Copiare una coreografia camera su un nuovo soggetto',
            prompt:
              'Replica esattamente il ritmo di panoramica rapida dal basso e zoom di @Video1, ma sostituisci soggetto e luogo con l’auto sportiva di @Image1 che sfreccia nel tunnel al neon di @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Errori comuni in Video Edit ed Extend e come evitarli',
        subtitle:
          'Elimina stacchi visibili, sbalzi di esposizione e distorsioni indesiderate dello sfondo.',
        items: [
          {
            problem: 'L’intera scena viene rigenerata invece di cambiare un solo oggetto',
            cause: 'Il prompt descrive il nuovo oggetto senza bloccare camera e composizione di @Video1.',
            fix: 'Apri sempre con «Mantieni invariati movimento camera, illuminazione e sfondo di @Video1; modifica ESCLUSIVAMENTE…».',
          },
          {
            problem: 'Giunzione visibile o salto di luminosità durante Extend',
            cause: 'È stato richiesto un cambio brusco di luce o ora del giorno proprio sul fotogramma di aggancio.',
            fix: 'Mantieni identiche direzione luce e focale nel passaggio e lascia scorrere la camera con continuità senza tagli.',
          },
          {
            problem: 'Il trasferimento di movimento appare rigido su un’altra corporatura',
            cause: 'Il video sorgente @Video1 presenta forte motion blur o arti coperti.',
            fix: 'Usa un riferimento @Video1 nitido, con sagome ben visibili e 1–2 azioni principali chiare.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
  },

  'ai-voice-lip-sync': {
    es: {
      badge: 'Seedance 2.5 Audio Nativo y Lip-Sync',
      highlights: [
        'Lip-Sync en más de 10 idiomas',
        'Hasta 10 bloqueos de voz @Audio',
        'Diálogo + efectos Foley en 1 pase',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Vista previa de audio nativo IA, sincronización labial multilingüe y bloqueo de voz @Audio en Seedance 2.5',
      builder: {
        placeholder:
          'Escribe el diálogo exacto entre comillas, tono, idioma y referencia de voz @Audio1...',
        helperText:
          'Prueba una plantilla de diálogo, doblaje o sincronización musical y ábrela al instante en Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Diálogo hablado',
            tag: 'Lip-Sync nativo',
            prompt:
              'Plano medio corto del presentador de @Image1 en un estudio de pódcast cálido. Habla con claridad en español usando el timbre de @Audio1: «Seedance 2.5 genera diálogo sincronizado e imagen de cine en un solo pase.» Gestos sutiles con las manos, sincronización labial precisa y acústica nítida de micrófono de estudio.',
          },
          {
            label: 'Bloqueo de voz multiplano',
            tag: 'Serie de personajes',
            prompt:
              'Plano conjunto narrativo con el protagonista @Image1 (voz bloqueada en @Audio1) y su mentora @Image2 (voz bloqueada en @Audio2) conversando en una cafetería con lluvia en las ventanas. Turnos de diálogo claros, jazz suave de fondo y gotas golpeando el cristal.',
          },
          {
            label: 'Videoclip al ritmo',
            tag: 'Ritmo @Audio',
            prompt:
              'Actuación urbana de estética neón con cortes rápidos protagonizada por @Image1, sincronizada con precisión a los golpes de batería y la cadencia vocal de @Audio1, empujes dinámicos de gimbal en cada caja, 1080p de contraste vibrante.',
          },
          {
            label: 'ASMR y efectos Foley',
            tag: 'Audio espacial',
            prompt:
              'Plano macro culinario de mantequilla con ajo chisporroteando al verterse sobre un filete sellado en sartén de hierro, chisporroteo binaural ultranítido, sonido de corte con cuchillo y vapor elevándose bajo luz cenital dramática, sin música de fondo.',
          },
        ],
      },
      specs: {
        title: 'Especificaciones de Audio Nativo y Lip-Sync en Seedance 2.5',
        subtitle:
          'La síntesis audiovisual conjunta elimina el doblaje robótico posterior en clips individuales y dramas de varios planos.',
        headers: ['Capacidad de audio', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Referencias de audio',
            pro25: 'Hasta 10 clips @Audio (voz, música, SFX)',
            flash25: 'Hasta 3 clips @Audio',
            v20: 'Hasta 3 archivos de audio',
          },
          {
            feature: 'Idiomas de sincronización labial',
            pro25: 'Más de 10 idiomas y acentos regionales (ES/EN/ZH/JA/KO/FR...)',
            flash25: 'Principales idiomas globales',
            v20: 'Sincronización básica EN/ZH',
          },
          {
            feature: 'Consistencia vocal entre planos',
            pro25: 'Bloquea el timbre del hablante entre cortes vía @Audio1',
            flash25: 'Consistencia en plano único',
            v20: 'Propenso a variar el timbre al cortar',
          },
          {
            feature: 'Estéreo dual y Foley',
            pro25: 'Diálogo + SFX espaciales + música en un solo pase',
            flash25: 'Pase conjunto de audio y video',
            v20: 'Audio conjunto básico',
          },
          {
            feature: 'Diálogo continuo máximo',
            pro25: 'Hasta 30 s de locución ininterrumpida',
            flash25: 'Hasta 15 s',
            v20: 'Hasta 15 s',
          },
        ],
      },
      steps: {
        title: 'Crea videos IA con sincronización labial perfecta en 3 pasos',
        subtitle:
          'Combina referencias vocales limpias con frases breves entre comillas para lograr una articulación de estudio.',
        items: [
          {
            title: 'Sube una muestra vocal limpia (@Audio1)',
            desc: 'Aporta un clip de voz de 5–10 segundos sin ruido ni música fuerte para que Seedance 2.5 fije con precisión tono, cadencia y timbre.',
          },
          {
            title: 'Escribe las líneas exactas entre comillas y mide el ritmo',
            desc: 'Calcula unas 2,5 palabras por segundo en español o inglés. Encierra cada frase hablada entre comillas e indica el registro («sereno, cercano, seguro»).',
          },
          {
            title: 'Encuadra bien la boca y renderiza en 1080p',
            desc: 'Usa plano medio corto a la altura de los ojos con los labios despejados y separa el ambiente sonoro del diálogo para mantener la voz cristalina.',
          },
        ],
      },
      prompts: {
        title: '4 plantillas listas de voz y sincronización labial',
        subtitle:
          'Diseñadas para avatares hablantes, microdramas IA, anuncios multilingües y montajes musicales al compás.',
        items: [
          {
            category: 'Portavoz de marca',
            title: 'Presentación comercial con lip-sync impecable',
            prompt:
              'Plano medio corto a la altura de los ojos de la portavoz @Image1 en un estudio luminoso y moderno. Usando el timbre @Audio1, habla con cercanía en español: «Descubre la forma más rápida de convertir fotos de producto en anuncios de estudio.» Asentimiento sutil, mirada natural y audio limpio de micrófono de solapa.',
          },
          {
            category: 'Microdrama IA',
            title: 'Diálogo emocional entre dos personajes',
            prompt:
              'Diálogo en plano y contraplano por encima del hombro dentro de un vagón de metro con luz tenue. La mujer @Image1 (voz @Audio1) susurra con urgencia: «Solo nos queda una parada.» El hombre @Image2 responde en voz baja: «Entonces no mires atrás.» Leve traqueteo del tren de fondo.',
          },
          {
            category: 'Localización multilingüe',
            title: 'Locución con acento natural en japonés o francés',
            prompt:
              'Entrevista en una cafetería cálida al chef @Image1 hablando con naturalidad en japonés en tono amable y entusiasta, articulación exacta de mandíbula y labios, suaves tintineos de tazas y vapor de espresso a lo lejos.',
          },
          {
            category: 'Videoclip al ritmo',
            title: 'Cortes y coreografía guiados por el audio',
            prompt:
              'Actuación de la cantante @Image1 bajo focos escénicos volumétricos sincronizada al milímetro con la voz y el bajo de @Audio1, acercamiento brusco de cámara al entrar el estribillo y reverberación real de sala de conciertos.',
          },
        ],
      },
      pitfalls: {
        title: 'Fallos comunes en voz IA y lip-sync (con solución probada)',
        subtitle:
          'Corrige bocas desfasadas, cambios de timbre entre tomas y música que tapa la voz.',
        items: [
          {
            problem: 'El hablante acelera demasiado o se corta a mitad de frase',
            cause: 'Demasiadas palabras comprimidas en una ventana de 8 o 10 segundos.',
            fix: 'Mantén el guion en torno a 20–25 palabras por cada 10 segundos, o amplía la duración del clip a 15–20 segundos para que la locución respire.',
          },
          {
            problem: 'La voz del personaje cambia de timbre en el segundo plano',
            cause: 'Confiar solo en descripciones de texto («voz grave masculina») sin ancla @Audio.',
            fix: 'Vincula exactamente la misma muestra vocal limpia de 5–8 s como @Audio1 en cada toma de ese personaje.',
          },
          {
            problem: 'La música tapa el diálogo o provoca movimientos falsos de boca',
            cause: 'Se cargó una muestra de voz mezclada con música de fondo alta.',
            fix: 'Sube audio solo de voz seca como @Audio1 y especifica explícitamente «ambiente de sala muy suave a bajo volumen».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },

    fr: {
      badge: 'Seedance 2.5 Audio Natif & Synchronisation Labiale',
      highlights: [
        'Synchro labiale 10+ langues',
        'Jusqu’à 10 verrous vocaux @Audio',
        'Dialogue + bruitages Foley en 1 passe',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Aperçu de la génération audio native IA, de la synchronisation labiale multilingue et du verrou vocal @Audio dans Seedance 2.5',
      builder: {
        placeholder:
          'Saisissez le dialogue exact entre guillemets, le ton, la langue et la référence vocale @Audio1...',
        helperText:
          'Essayez un modèle de dialogue, doublage ou montage rythmé ci-dessous et lancez-le directement dans Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Dialogue parlé',
            tag: 'Lip-Sync natif',
            prompt:
              'Plan rapproché poitrine du présentateur @Image1 dans un studio podcast chaleureux. Parle clairement en français avec le timbre de @Audio1 : « Seedance 2.5 génère des dialogues synchronisés et des images cinéma en une seule passe. » Gestes mesurés, synchronisation labiale précise et son micro studio cristallin.',
          },
          {
            label: 'Voix verrouillée multi-plans',
            tag: 'Série de personnages',
            prompt:
              'Plan à deux mettant en scène le héros @Image1 (voix verrouillée sur @Audio1) et sa mentore @Image2 (voix verrouillée sur @Audio2) discutant dans un diner sous la pluie. Prises de parole nettes, fond jazz feutré et pluie contre la vitre.',
          },
          {
            label: 'Clip calé sur le beat',
            tag: 'Rythme @Audio',
            prompt:
              'Performance streetwear sous néons au montage nerveux avec @Image1 parfaitement calée sur les impacts de batterie et la cadence vocale de @Audio1, avancées dynamiques au stabilisateur sur chaque caisse claire, 1080p contrasté.',
          },
          {
            label: 'ASMR & bruitages Foley',
            tag: 'Audio spatial',
            prompt:
              'Plan macro culinaire de beurre à l’ail grésillant versé sur un steak saisi dans une poêle en fonte, grésillement binaural ultra net, découpe au couteau et vapeur s’élevant sous un éclairage zénithal dramatique, sans musique de fond.',
          },
        ],
      },
      specs: {
        title: 'Spécifications Audio Natif et Synchronisation Labiale Seedance 2.5',
        subtitle:
          'La synthèse audiovisuelle conjointe supprime le post-doublage robotique sur les clips courts comme sur les fictions multi-plans.',
        headers: ['Capacité audio', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Références audio',
            pro25: 'Jusqu’à 10 clips @Audio (voix, musique, SFX)',
            flash25: 'Jusqu’à 3 clips @Audio',
            v20: 'Jusqu’à 3 fichiers audio',
          },
          {
            feature: 'Langues en synchro labiale',
            pro25: '10+ langues et accents régionaux (FR/EN/ZH/JA/KO/ES...)',
            flash25: 'Grandes langues internationales',
            v20: 'Synchro standard EN/ZH',
          },
          {
            feature: 'Constance vocale multi-plans',
            pro25: 'Verrouille le timbre entre les coupes via @Audio1',
            flash25: 'Constance sur un plan',
            v20: 'Dérive de timbre fréquente aux raccords',
          },
          {
            feature: 'Stéréo double canal & Foley',
            pro25: 'Dialogue + SFX spatiaux + musique en une passe',
            flash25: 'Passe audio-vidéo conjointe',
            v20: 'Audio conjoint basique',
          },
          {
            feature: 'Dialogue continu max.',
            pro25: 'Jusqu’à 30 s d’élocution continue',
            flash25: 'Jusqu’à 15 s',
            v20: 'Jusqu’à 15 s',
          },
        ],
      },
      steps: {
        title: 'Créer des vidéos IA au lip-sync impeccable en 3 étapes',
        subtitle:
          'Associez des ancres vocales propres à des répliques concises entre guillemets pour une articulation naturelle.',
        items: [
          {
            title: 'Importez une référence vocale propre (@Audio1)',
            desc: 'Fournissez un extrait vocal de 5 à 10 secondes sans bruit ni musique forte afin que Seedance 2.5 capture exactement hauteur, rythme et timbre.',
          },
          {
            title: 'Placez les répliques entre guillemets et dosez le débit',
            desc: 'Visez environ 2,5 mots par seconde en français ou en anglais. Encadrez le texte parlé par des guillemets et précisez l’intention (« calme, chaleureux, assuré »).',
          },
          {
            title: 'Cadrez clairement la bouche et rendez en 1080p',
            desc: 'Privilégiez un plan rapproché à hauteur des yeux avec des lèvres bien visibles, et gardez les bruitages en retrait pour une voix limpide.',
          },
        ],
      },
      prompts: {
        title: '4 modèles de prompts Voix & Lip-Sync prêts à copier',
        subtitle:
          'Conçus pour avatars parlants, micro-séries IA, publicités multilingues et clips musicaux rythmés.',
        items: [
          {
            category: 'Porte-parole marque',
            title: 'Présentation produit nette avec lip-sync studio',
            prompt:
              'Plan rapproché à hauteur des yeux de la porte-parole @Image1 dans un studio lumineux contemporain. Avec le timbre vocal @Audio1, elle dit chaleureusement en français : « Découvrez la façon la plus rapide de transformer vos photos produit en spots studio. » Léger hochement de tête, regard caméra naturel, son micro-cravate propre.',
          },
          {
            category: 'Micro-série IA',
            title: 'Échange émotionnel à deux personnages',
            prompt:
              'Champ-contrechamp par-dessus l’épaule dans une rame de métro faiblement éclairée. La femme @Image1 (voix @Audio1) murmure avec urgence : « Il ne nous reste qu’un seul arrêt. » L’homme @Image2 répond doucement : « Alors ne te retourne pas. » Léger grondement du train en fond.',
          },
          {
            category: 'Localisation multilingue',
            title: 'Élocution naturelle en japonais ou espagnol',
            prompt:
              'Interview dans un café chaleureux du chef @Image1 s’exprimant naturellement en japonais d’un ton poli et dynamique, articulation fidèle de la mâchoire et des lèvres, légers tintements de tasses et vapeur d’espresso au loin.',
          },
          {
            category: 'Clip calé au beat',
            title: 'Coupes et chorégraphie pilotées par l’audio',
            prompt:
              'Prestation de la chanteuse @Image1 sous projecteurs volumétriques calée au millimètre sur la voix et la ligne de basse de @Audio1, poussée franche de caméra sur le refrain et réverbération authentique de salle de concert.',
          },
        ],
      },
      pitfalls: {
        title: 'Pièges Voix IA & Lip-Sync et solutions éprouvées',
        subtitle:
          'Corrigez les lèvres décalées, les changements de voix et les musiques qui couvrent le dialogue.',
        items: [
          {
            problem: 'L’orateur parle trop vite ou se coupe avant la fin de la phrase',
            cause: 'Trop de mots compressés dans une séquence de 8 ou 10 secondes.',
            fix: 'Limitez le dialogue à environ 20–25 mots pour 10 secondes, ou allongez la durée à 15–20 secondes pour laisser le débit respirer.',
          },
          {
            problem: 'Le timbre du personnage change dès le plan 2',
            cause: 'S’appuyer uniquement sur un descriptif texte (« voix grave masculine ») sans ancre @Audio.',
            fix: 'Réutilisez exactement le même extrait vocal sec de 5–8 s en @Audio1 sur tous les plans du personnage.',
          },
          {
            problem: 'La musique couvre la voix ou déclenche des mouvements de bouche parasites',
            cause: 'Import d’un échantillon vocal mixé avec une musique de fond trop présente.',
            fix: 'Importez uniquement une piste voix sèche en @Audio1 et précisez « ambiance de pièce très discrète à faible volume ».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },

    de: {
      badge: 'Seedance 2.5 Natives Audio & Lip-Sync',
      highlights: [
        'Lip-Sync in 10+ Sprachen',
        'Bis zu 10 @Audio-Stimmanker',
        'Dialog + Foley-SFX in 1 Durchlauf',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Vorschau auf native KI-Audiogenerierung, mehrsprachige Lippensynchronisation und @Audio-Stimmfixierung in Seedance 2.5',
      builder: {
        placeholder:
          'Schreibe den genauen Dialog in Anführungszeichen, Tonfall, Sprache und @Audio1-Stimmreferenz...',
        helperText:
          'Teste unten eine Vorlage für Dialog, Synchronisation oder Beat-Sync und öffne sie direkt in Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Gesprochener Dialog',
            tag: 'Natives Lip-Sync',
            prompt:
              'Halbnahe Einstellung des Moderators aus @Image1 in einem warm beleuchteten Podcast-Studio. Spricht klar auf Deutsch mit der Stimmfarbe von @Audio1: „Seedance 2.5 erzeugt synchronen Dialog und Kinobilder in einem Durchlauf.“ Dezente Handgestik, präzise Lippenbewegung, sauberer Studiomikrofon-Klang.',
          },
          {
            label: 'Multi-Shot-Stimmanker',
            tag: 'Charakterserie',
            prompt:
              'Zweier-Einstellung mit Hauptfigur @Image1 (Stimme fixiert auf @Audio1) und Mentorin @Image2 (Stimme fixiert auf @Audio2) im Gespräch in einem regennassen Diner. Klarer Sprecherwechsel, leiser Jazz im Hintergrund und Regentropfen am Fenster.',
          },
          {
            label: 'Beat-Sync Musikvideo',
            tag: '@Audio-Rhythmus',
            prompt:
              'Schnell geschnittene Neon-Streetwear-Performance mit @Image1, punktgenau getaktet auf Drum-Drops und Gesangsphrasierung von @Audio1, dynamische Gimbal-Push-ins auf jeder Snare, kontrastreiches 1080p.',
          },
          {
            label: 'ASMR & Foley-SFX',
            tag: 'Raumklang',
            prompt:
              'Makro-Kochaufnahme von brutzelnder Knoblauchbutter über einem angebratenen Steak in der Gusseisenpfanne, gestochen scharfes binaurales Zischen, Messerschnitt-Akustik und aufsteigender Dampf im dramatischen Oberlicht, ohne Hintergrundmusik.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Natives Audio & Lip-Sync Spezifikationen',
        subtitle:
          'Gemeinsame Audio-Video-Synthese macht roboterhafte Nachvertonung in Einzelclips und Mehr-Shot-Szenen überflüssig.',
        headers: ['Audio-Funktion', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Audio-Referenzeingaben',
            pro25: 'Bis zu 10 @Audio-Clips (Stimme, Musik, SFX)',
            flash25: 'Bis zu 3 @Audio-Clips',
            v20: 'Bis zu 3 Audiodateien',
          },
          {
            feature: 'Lip-Sync-Sprachen',
            pro25: '10+ Sprachen & regionale Akzente (DE/EN/ZH/JA/KO/ES/FR...)',
            flash25: 'Wichtigste Weltsprachen',
            v20: 'Standard-Sync EN/ZH',
          },
          {
            feature: 'Stimmkonstanz über Schnitte',
            pro25: 'Hält die Stimmfarbe über Szenenwechsel per @Audio1 stabil',
            flash25: 'Konstanz im Einzelclip',
            v20: 'Neigt bei Schnitten zu Stimmwechseln',
          },
          {
            feature: 'Zweikanal-Stereo & Foley',
            pro25: 'Dialog + räumliche SFX + Musik in einem Durchlauf',
            flash25: 'Kombinierter Audio-Video-Pass',
            v20: 'Einfaches Kombiaudio',
          },
          {
            feature: 'Max. durchgehender Dialog',
            pro25: 'Bis zu 30 Sek. unterbrechungsfrei',
            flash25: 'Bis zu 15 Sek.',
            v20: 'Bis zu 15 Sek.',
          },
        ],
      },
      steps: {
        title: 'In 3 Schritten zu perfekt lippensynchronen KI-Videos',
        subtitle:
          'Kombiniere saubere Sprachanker mit präzise dosierten Textzeilen in Anführungszeichen für Studioqualität.',
        items: [
          {
            title: 'Saubere Stimmreferenz hochladen (@Audio1)',
            desc: 'Nutze einen 5–10 Sekunden langen, rauschfreien Sprachclip ohne laute Musik, damit Seedance 2.5 Tonlage, Sprechtempo und Timbre exakt erfasst.',
          },
          {
            title: 'Text in Anführungszeichen setzen & Tempo bemessen',
            desc: 'Plane rund 2 bis 2,5 Wörter pro Sekunde ein. Setze gesprochene Sätze in Anführungszeichen und benenne die Stimmung („ruhig, warm, souverän“).',
          },
          {
            title: 'Mund klar ins Bild rücken & in 1080p rendern',
            desc: 'Wähle eine halbnahe Einstellung auf Augenhöhe mit unverdeckten Lippen und halte Umgebungsgeräusche bewusst dezent, damit die Sprache glasklar bleibt.',
          },
        ],
      },
      prompts: {
        title: '4 kopierfertige Sprach- & Lip-Sync-Prompt-Vorlagen',
        subtitle:
          'Ideal für sprechende Avatare, KI-Kurzserien, mehrsprachige Werbespots und rhythmische Musik-Edits.',
        items: [
          {
            category: 'Markensprecherin',
            title: 'Klarer Produkt-Erklärclip mit präzisem Lip-Sync',
            prompt:
              'Halbnahe Einstellung auf Augenhöhe von Sprecherin @Image1 in einem hellen, modernen Studio. Mit Stimmfarbe @Audio1 spricht sie warm auf Deutsch: „Verwandle Produktfotos in Sekunden in fertige Werbespots mit Studio-Sound.“ Leichtes Nicken, natürlicher Blickkontakt, sauberer Ansteckmikro-Klang.',
          },
          {
            category: 'KI-Kurzserie',
            title: 'Emotionaler Dialog zwischen zwei Figuren',
            prompt:
              'Schuss-Gegenschuss über die Schulter in einem schwach beleuchteten U-Bahn-Waggon. Frau @Image1 (Stimme @Audio1) flüstert dringlich: „Uns bleibt nur noch eine Station.“ Mann @Image2 antwortet leise: „Dann schau nicht zurück.“ Dezentes Fahrgeräusch der Bahn.',
          },
          {
            category: 'Mehrsprachige Lokalisierung',
            title: 'Akzentgetreue Aussprache auf Japanisch oder Spanisch',
            prompt:
              'Warmes Café-Interview mit Koch @Image1, der natürlich und höflich auf Japanisch spricht, präzise Kiefer- und Lippenartikulation, feines Klappern von Keramiktassen und leises Espresso-Zischen im Hintergrund.',
          },
          {
            category: 'Beat-Sync MV',
            title: 'Audiogesteuerte Schnitte & Choreografie',
            prompt:
              'Bühnenauftritt von Sängerin @Image1 unter volumetrischen Scheinwerfern, exakt synchron zu Gesang und Bassline aus @Audio1, schnelles Dolly-Push-in beim Refrain und authentischer Konzerthall.',
          },
        ],
      },
      pitfalls: {
        title: 'Typische KI-Sprach- & Lip-Sync-Fehler und sichere Fixes',
        subtitle:
          'Behebe asynchrone Lippen, springende Stimmen und übersteuernde Hintergrundmusik.',
        items: [
          {
            problem: 'Die Figur hetzt durch den Text oder wird mitten im Satz abgeschnitten',
            cause: 'Zu viele Wörter wurden in ein 8- oder 10-Sekunden-Zeitfenster gepackt.',
            fix: 'Begrenze den Dialog auf ca. 18–22 deutsche Wörter pro 10 Sekunden oder erhöhe die Cliplänge auf 15–20 Sekunden für natürliches Sprechtempo.',
          },
          {
            problem: 'Die Stimme der Figur ändert sich in Einstellung 2',
            cause: 'Nur Textbeschreibung („tiefe Männerstimme“) ohne festen @Audio-Anker verwendet.',
            fix: 'Verbinde dieselbe saubere 5–8-Sekunden-Sprachprobe in jedem Shot der Figur als @Audio1.',
          },
          {
            problem: 'Musik übertönt den Dialog oder löst falsche Mundbewegungen aus',
            cause: 'Die hochgeladene Stimmprobe enthielt laute Hintergrundmusik.',
            fix: 'Lade eine trockene, reine Sprachaufnahme als @Audio1 hoch und fordere ausdrücklich „sehr leiser, ruhiger Raumton“.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },

    pt: {
      badge: 'Seedance 2.5 Áudio Nativo e Lip-Sync',
      highlights: [
        'Lip-Sync em mais de 10 idiomas',
        'Até 10 travas de voz @Audio',
        'Diálogo + efeitos Foley em 1 passe',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Prévia de geração nativa de áudio IA, sincronização labial multilíngue e trava de voz @Audio no Seedance 2.5',
      builder: {
        placeholder:
          'Escreva a fala exata entre aspas, tom, idioma e a referência de voz @Audio1...',
        helperText:
          'Teste um modelo de diálogo, dublagem ou sincronização musical abaixo e abra direto no Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Diálogo falado',
            tag: 'Lip-Sync nativo',
            prompt:
              'Plano médio fechado do apresentador de @Image1 em um estúdio de podcast acolhedor. Falando com clareza em português usando o timbre de @Audio1: "O Seedance 2.5 gera diálogo sincronizado e visual de cinema em um único passe." Gestos naturais com as mãos, lip-sync preciso e acústica limpa de microfone de estúdio.',
          },
          {
            label: 'Voz travada em várias cenas',
            tag: 'Série de personagens',
            prompt:
              'Plano conjunto narrativo com o protagonista @Image1 (voz travada em @Audio1) e a mentora @Image2 (voz travada em @Audio2) conversando em uma lanchonete sob chuva. Turnos de fala bem definidos, jazz suave ao fundo e gotas batendo no vidro.',
          },
          {
            label: 'Clipe no ritmo da batida',
            tag: 'Ritmo @Audio',
            prompt:
              'Performance urbana em neon com cortes rápidos estrelando @Image1, sincronizada com precisão às batidas de bateria e cadência vocal de @Audio1, aproximações dinâmicas de gimbal a cada caixa, 1080p de contraste vibrante.',
          },
          {
            label: 'ASMR e efeitos Foley',
            tag: 'Áudio espacial',
            prompt:
              'Plano macro culinário de manteiga de alho chiando ao ser despejada sobre bife selado na frigideira de ferro, chiado binaural ultranítido, som real de faca cortando e vapor subindo sob luz zenital dramática, sem música de fundo.',
          },
        ],
      },
      specs: {
        title: 'Especificações de Áudio Nativo e Lip-Sync no Seedance 2.5',
        subtitle:
          'A síntese audiovisual conjunta elimina dublagens artificiais em clipes curtos e dramas multicenas.',
        headers: ['Recurso de áudio', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Referências de áudio',
            pro25: 'Até 10 clipes @Audio (voz, trilha, SFX)',
            flash25: 'Até 3 clipes @Audio',
            v20: 'Até 3 arquivos de áudio',
          },
          {
            feature: 'Idiomas com lip-sync',
            pro25: '10+ idiomas e sotaques regionais (PT/EN/ZH/JA/KO/ES/FR...)',
            flash25: 'Principais idiomas globais',
            v20: 'Sincronização básica EN/ZH',
          },
          {
            feature: 'Consistência vocal entre cenas',
            pro25: 'Trava o timbre do falante entre cortes via @Audio1',
            flash25: 'Consistência em clipe único',
            v20: 'Tendência a mudar timbre nos cortes',
          },
          {
            feature: 'Estéreo duplo e Foley',
            pro25: 'Diálogo + SFX espaciais + música em um só passe',
            flash25: 'Passe conjunto de áudio e vídeo',
            v20: 'Áudio conjunto básico',
          },
          {
            feature: 'Diálogo contínuo máximo',
            pro25: 'Até 30 s de fala ininterrupta',
            flash25: 'Até 15 s',
            v20: 'Até 15 s',
          },
        ],
      },
      steps: {
        title: 'Crie vídeos de IA com sincronização labial perfeita em 3 passos',
        subtitle:
          'Combine âncoras vocais limpas com falas enxutas entre aspas para sincronismo de estúdio.',
        items: [
          {
            title: 'Envie uma referência vocal limpa (@Audio1)',
            desc: 'Use um trecho de voz de 5–10 segundos sem ruído nem música alta para que o Seedance 2.5 fixe tom, ritmo e timbre com exatidão.',
          },
          {
            title: 'Coloque a fala exata entre aspas e controle o ritmo',
            desc: 'Mire em cerca de 2,5 palavras por segundo em português ou inglês. Coloque o texto falado entre aspas e indique a emoção ("calmo, caloroso, confiante").',
          },
          {
            title: 'Enquadre a boca com clareza e renderize em 1080p',
            desc: 'Escolha plano médio fechado na altura dos olhos, sem obstrução nos lábios, e mantenha o som ambiente suave para preservar a nitidez da voz.',
          },
        ],
      },
      prompts: {
        title: '4 modelos prontos de Voz e Sincronização Labial',
        subtitle:
          'Feitos para avatares falantes, minisséries de IA, anúncios multilíngues e clipes musicais sincronizados.',
        items: [
          {
            category: 'Porta-voz de marca',
            title: 'Apresentação comercial com lip-sync limpo',
            prompt:
              'Plano médio fechado na altura dos olhos da porta-voz @Image1 em um estúdio moderno iluminado. Usando o timbre @Audio1, fala de forma acolhedora em português: "Conheça o jeito mais rápido de transformar fotos de produto em comerciais de estúdio." Leve aceno de cabeça, contato visual natural, áudio limpo de lapela.',
          },
          {
            category: 'Minissérie IA',
            title: 'Diálogo dramático entre dois personagens',
            prompt:
              'Plano e contraplano por cima do ombro dentro de um vagão de metrô com meia-luz. A mulher @Image1 (voz @Audio1) sussurra com urgência: "Só temos mais uma estação." O homem @Image2 responde baixo: "Então não olhe para trás." Som sutil do trem nos trilhos.',
          },
          {
            category: 'Localização multilíngue',
            title: 'Fala natural com sotaque em japonês ou espanhol',
            prompt:
              'Entrevista em cafeteria aconchegante com o chef @Image1 falando naturalmente em japonês em tom educado e animado, articulação fiel de mandíbula e lábios, tilintar suave de xícaras e vapor de espresso ao fundo.',
          },
          {
            category: 'Clipe Beat-Sync',
            title: 'Cortes e coreografia guiados pela música',
            prompt:
              'Apresentação da cantora @Image1 sob holofotes volumétricos sincronizada com precisão à voz e ao baixo de @Audio1, aproximação rápida de câmera na entrada do refrão e reverberação autêntica de casa de shows.',
          },
        ],
      },
      pitfalls: {
        title: 'Erros comuns de Voz IA e Lip-Sync (e soluções testadas)',
        subtitle:
          'Corrija lábios fora de sincronia, troca de voz entre planos e música abafando o diálogo.',
        items: [
          {
            problem: 'O falante corre demais ou a fala corta no meio da frase',
            cause: 'Palavras demais espremidas em uma geração de 8 ou 10 segundos.',
            fix: 'Mantenha o texto em cerca de 20–25 palavras a cada 10 segundos, ou aumente a duração do clipe para 15–20 segundos para um ritmo natural.',
          },
          {
            problem: 'O timbre do personagem muda na segunda cena',
            cause: 'Depender apenas de descrição em texto ("voz masculina grave") sem âncora @Audio.',
            fix: 'Vincule exatamente a mesma amostra vocal seca de 5–8 s como @Audio1 em todas as cenas daquele personagem.',
          },
          {
            problem: 'A música encobre o diálogo ou gera movimentos falsos de boca',
            cause: 'Foi enviada uma amostra de voz misturada com trilha sonora alta.',
            fix: 'Envie áudio apenas com voz seca como @Audio1 e peça explicitamente "som ambiente discreto em baixo volume".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },

    it: {
      badge: 'Seedance 2.5 Audio Nativo e Lip-Sync',
      highlights: [
        'Lip-Sync in oltre 10 lingue',
        'Fino a 10 blocchi vocali @Audio',
        'Dialogo + effetti Foley in 1 passata',
      ],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt:
        'Anteprima di audio nativo IA, sincronizzazione labiale multilingue e blocco voce @Audio in Seedance 2.5',
      builder: {
        placeholder:
          'Scrivi il dialogo esatto tra virgolette, tono, lingua e riferimento vocale @Audio1...',
        helperText:
          'Prova un preset di dialogo, doppiaggio o montaggio a tempo qui sotto e aprilo subito in Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Dialogo parlato',
            tag: 'Lip-Sync nativo',
            prompt:
              'Mezzo primo piano del presentatore @Image1 in uno studio podcast caldo. Parla chiaramente in italiano usando il timbro di @Audio1: «Seedance 2.5 genera dialoghi sincronizzati e immagini cinematografiche in un solo passaggio.» Gesti naturali, labiale preciso e resa limpida da microfono da studio.',
          },
          {
            label: 'Voce bloccata multi-piano',
            tag: 'Serie di personaggi',
            prompt:
              'Inquadratura a due con il protagonista @Image1 (voce bloccata su @Audio1) e la mentore @Image2 (voce bloccata su @Audio2) che conversano in un diner sotto la pioggia. Alternanza chiara delle battute, jazz soffuso e pioggia sui vetri.',
          },
          {
            label: 'Videoclip a tempo',
            tag: 'Ritmo @Audio',
            prompt:
              'Performance streetwear al neon con tagli serrati interpretata da @Image1, sincronizzata con precisione ai colpi di batteria e alla cadenza vocale di @Audio1, spinte dinamiche di gimbal su ogni rullante, 1080p dal contrasto deciso.',
          },
          {
            label: 'ASMR ed effetti Foley',
            tag: 'Audio spaziale',
            prompt:
              'Ripresa macro culinaria di burro all’aglio sfrigolante versato su una bistecca scottata in padella di ghisa, sfrigolio binaurale nitidissimo, taglio netto del coltello e vapore che sale sotto luce zenitale drammatica, senza musica.',
          },
        ],
      },
      specs: {
        title: 'Specifiche Audio Nativo e Lip-Sync di Seedance 2.5',
        subtitle:
          'La sintesi audiovisiva congiunta elimina il doppiaggio artificiale in post-produzione su clip singole e serie multi-piano.',
        headers: ['Funzione audio', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          {
            feature: 'Riferimenti audio',
            pro25: 'Fino a 10 clip @Audio (voce, musica, SFX)',
            flash25: 'Fino a 3 clip @Audio',
            v20: 'Fino a 3 file audio',
          },
          {
            feature: 'Lingue per lip-sync',
            pro25: 'Oltre 10 lingue e accenti regionali (IT/EN/ZH/JA/KO/ES/FR...)',
            flash25: 'Principali lingue globali',
            v20: 'Sincronia base EN/ZH',
          },
          {
            feature: 'Coerenza vocale tra piani',
            pro25: 'Blocca il timbro del parlante tra gli stacchi via @Audio1',
            flash25: 'Coerenza su singola clip',
            v20: 'Tendenza a variare timbro agli stacchi',
          },
          {
            feature: 'Stereo duale e Foley',
            pro25: 'Dialogo + SFX spaziali + musica in una sola passata',
            flash25: 'Passata audio-video congiunta',
            v20: 'Audio congiunto di base',
          },
          {
            feature: 'Dialogo continuo massimo',
            pro25: 'Fino a 30 s di parlato ininterrotto',
            flash25: 'Fino a 15 s',
            v20: 'Fino a 15 s',
          },
        ],
      },
      steps: {
        title: 'Crea video IA con lip-sync perfetto in 3 passaggi',
        subtitle:
          'Unisci ancore vocali pulite a battute brevi tra virgolette per un labiale da studio.',
        items: [
          {
            title: 'Carica un campione vocale pulito (@Audio1)',
            desc: 'Fornisci una clip vocale di 5–10 secondi senza rumori né musica alta, così Seedance 2.5 fissa con precisione tono, cadenza e timbro.',
          },
          {
            title: 'Metti le battute tra virgolette e calibra il ritmo',
            desc: 'Calcola circa 2,5 parole al secondo in italiano o inglese. Racchiudi il parlato tra virgolette e specifica l’intonazione («calmo, caldo, sicuro»).',
          },
          {
            title: 'Inquadra bene la bocca e renderizza in 1080p',
            desc: 'Usa un mezzo primo piano ad altezza occhi con labbra ben visibili e tieni i suoni d’ambiente discreti per mantenere la voce cristallina.',
          },
        ],
      },
      prompts: {
        title: '4 template pronti per Voce e Lip-Sync',
        subtitle:
          'Pensati per avatar parlanti, micro-serie IA, spot multilingue e montaggi musicali a tempo.',
        items: [
          {
            category: 'Testimonial brand',
            title: 'Spiegazione prodotto con lip-sync da studio',
            prompt:
              'Mezzo primo piano ad altezza occhi della presentatrice @Image1 in uno studio moderno e luminoso. Usando il timbro vocale @Audio1, parla con calore in italiano: «Scopri il modo più rapido per trasformare le foto di prodotto in spot da studio.» Leggero cenno del capo, sguardo naturale, audio pulito da microfono lavalier.',
          },
          {
            category: 'Micro-serie IA',
            title: 'Scambio emotivo tra due personaggi',
            prompt:
              'Campo e controcampo di spalla in un vagone della metropolitana poco illuminato. La donna @Image1 (voce @Audio1) sussurra con urgenza: «Ci resta solo una fermata.» L’uomo @Image2 risponde piano: «Allora non voltarti.» Lieve rombo del treno sui binari.',
          },
          {
            category: 'Localizzazione multilingue',
            title: 'Parlato naturale in giapponese o spagnolo',
            prompt:
              'Intervista in una caffetteria calda allo chef @Image1 che parla con naturalezza in giapponese con tono cortese ed energico, articolazione fedele di mascella e labbra, delicati tintinnii di tazze e vapore dell’espresso in lontananza.',
          },
          {
            category: 'Videoclip Beat-Sync',
            title: 'Tagli e coreografia guidati dall’audio',
            prompt:
              'Esibizione della cantante @Image1 sotto riflettori volumetrici sincronizzata al millisecondo con voce e basso di @Audio1, spinta rapida di camera sull’esplosione del ritornello e riverbero autentico da sala concerti.',
          },
        ],
      },
      pitfalls: {
        title: 'Errori comuni con Voce IA e Lip-Sync (e come risolverli)',
        subtitle:
          'Correggi labiali fuori tempo, cambi di voce fra inquadrature e musica che copre il parlato.',
        items: [
          {
            problem: 'Chi parla accelera troppo o si tronca a metà frase',
            cause: 'Troppe parole compresse in una finestra di 8 o 10 secondi.',
            fix: 'Mantieni il testo intorno a 20–25 parole ogni 10 secondi, oppure porta la durata della clip a 15–20 secondi per un respiro naturale.',
          },
          {
            problem: 'Il timbro del personaggio cambia nella seconda inquadratura',
            cause: 'Affidarsi solo a descrizioni testuali («voce maschile profonda») senza ancora @Audio.',
            fix: 'Associa esattamente lo stesso campione vocale pulito di 5–8 s come @Audio1 in ogni inquadratura di quel personaggio.',
          },
          {
            problem: 'La musica copre il dialogo o genera falsi movimenti della bocca',
            cause: 'Caricamento di un campione vocale già mixato con musica alta.',
            fix: 'Carica solo voce pulita senza base come @Audio1 e richiedi esplicitamente «sottofondo d’ambiente molto soffuso a basso volume».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
  },

  'free-online': {
    es: {
      badge: 'Seedance 2.5 Estudio Web Gratis Online',
      highlights: [
        'Sin descargas ni GPU local',
        'Créditos iniciales gratis online',
        'Ahorra 70 % con Flash → Pro',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Acceso online gratuito al estudio web de Seedance 2.5 y guía de ahorro de créditos por modelo',
      builder: {
        placeholder:
          'Escribe tu primera idea de prueba y abre Seedance 2.5 gratis directamente en tu navegador...',
        helperText:
          'Prueba cualquier prompt inicial de abajo en el estudio web oficial: sin archivos EXE ni tarjeta gráfica local.',
        modes: [
          {
            label: 'Borrador rápido (2.5 Flash)',
            tag: 'Prueba de bajo consumo',
            prompt:
              'Plano aéreo con dron al atardecer dorado sobrevolando un faro costero entre bruma, olas rompiendo, etalonaje cinematográfico 16:9 y suave sonido de brisa marina.',
          },
          {
            label: 'Prueba con foto (I2V)',
            tag: 'Animar 1 foto',
            prompt:
              'Anima suavemente @Image1 con movimiento sutil de brisa natural, destellos suaves de luz solar, acercamiento lento de 5 segundos y textura nítida en 1080p.',
          },
          {
            label: 'Vertical social (9:16)',
            tag: 'TikTok / Reels',
            prompt:
              'Plano vertical 9:16 macro de café vertiéndose en un vaso con hielo sobre una barra soleada, nubes de leche arremolinándose a cámara lenta y sonido ASMR nítido de hielos.',
          },
          {
            label: 'Calidad insignia (Pro)',
            tag: 'Comercial 1080p',
            prompt:
              'Plano de seguimiento cinematográfico en 35 mm de un violinista cibernético tocando de noche en un invernadero de cristal bajo la lluvia, reflejos azul y oro volumétricos y solo de violín en directo.',
          },
        ],
      },
      specs: {
        title: 'Acceso Online Gratis a Seedance 2.5 y Matriz de Modelos',
        subtitle:
          'Elige el nivel de modelo adecuado en cada fase para estirar hasta 3× tus créditos iniciales.',
        headers: [
          'Nivel de modelo',
          'Mejor caso de uso',
          'Costo relativo y velocidad',
          'Duración y activos máx.',
        ],
        rows: [
          {
            feature: 'Seedance 2.5 Lite',
            pro25: 'Borradores rápidos de concepto e ideación social por lotes',
            flash25: 'Menor consumo de créditos • Cola más rápida',
            v20: '4–10 s • 720p',
          },
          {
            feature: 'Seedance 2.5 Flash',
            pro25: 'Ajuste de prompts, pruebas de cámara y ritmo',
            flash25: '~40–60 % más económico que Pro • Muy rápido',
            v20: '4–15 s • hasta 10 @Image',
          },
          {
            feature: 'Seedance 2.5 / Pro',
            pro25: 'Entrega final 1080p/2K, tomas de 30 s y R2V complejo',
            flash25: 'Calidad insignia • Máxima fidelidad',
            v20: '4–30 s • 50 activos en total',
          },
          {
            feature: 'Seedance 2.0 (Clásico)',
            pro25: 'Flujos clásicos estándar de 4–15 s',
            flash25: 'Costo estándar',
            v20: '4–15 s • 12 activos',
          },
        ],
      },
      steps: {
        title: 'Empieza a usar Seedance 2.5 online gratis en 3 pasos',
        subtitle:
          'Ejecuta generación de video con GPU en la nube desde Chrome, Safari o tu navegador móvil.',
        items: [
          {
            title: 'Abre el estudio web oficial (sin descargar nada)',
            desc: 'Pulsa cualquier botón de Seedance 2.5 en esta página para entrar directo al espacio de trabajo en la nube. Evita instaladores EXE de terceros que prometen versiones pirateadas.',
          },
          {
            title: 'Usa tus créditos iniciales y prueba primero en 2.5 Flash',
            desc: 'Lanza tus primeras 2 o 3 variantes de prompt en 2.5 Flash (o 2.5 Lite) de 5–8 segundos para validar encuadre y física gastando muy pocos créditos.',
          },
          {
            title: 'Escala las mejores tomas a 2.5 Pro 1080p',
            desc: 'Cuando tu prompt y tus anclas @Image den exactamente el plano que buscas, renderiza el máster final en Seedance 2.5 Pro para máxima nitidez 1080p y audio sincronizado.',
          },
        ],
      },
      prompts: {
        title: '4 prompts iniciales de alto acierto para tus créditos gratis',
        subtitle:
          'Prompts limpios y fiables a la primera para conseguir grandes resultados sin desperdiciar intentos.',
        items: [
          {
            category: 'Primera prueba (bajo riesgo)',
            title: 'Vuelo de dron panorámico con audio ambiente',
            prompt:
              'Vuelo suave con dron sobre tejados de templos de Kioto en otoño al amanecer, bruma baja deslizándose, cálida luz dorada, sutil campana matinal y brisa ambiente, 1080p.',
          },
          {
            category: 'Demo de producto',
            title: 'Presentación minimalista de frasco en estudio',
            prompt:
              'Arco lento de cámara de 30 grados alrededor del frasco de sérum de vidrio esmerilado de @Image1 sobre pedestal de mármol húmedo, reflejos cáusticos suaves, etiqueta nítida y paisaje sonoro minimalista.',
          },
          {
            category: 'Short vertical',
            title: 'Gancho gastronómico 9:16 a cámara lenta',
            prompt:
              'Primer plano vertical 9:16 de miel tibia cayendo sobre una torre de tortitas doradas bajo luz matinal brillante, vapor sutil elevándose, acercamiento lento y Foley nítido de cocina.',
          },
          {
            category: 'Narrativa',
            title: 'Entrada de personaje en plano secuencia',
            prompt:
              'Plano medio de seguimiento acompañando a la viajera @Image1 al bajar de un tren verde clásico hacia un andén de montaña con niebla, ruedas de maleta sobre piedra y silbato lejano de tren.',
          },
        ],
      },
      pitfalls: {
        title: '3 formas de malgastar créditos gratis (y cómo evitarlas)',
        subtitle:
          'Convierte cada crédito de prueba en clips 1080p listos para publicar.',
        items: [
          {
            problem: 'Generar clips Pro de 30 segundos con el primer prompt sin probar',
            cause: 'Los renders largos en alta resolución cuestan varias veces más si el encuadre base falla.',
            fix: 'Valida siempre cámara y composición con una prueba de 5–8 s en 2.5 Flash antes de pasar a un final de 20–30 s en 2.5 Pro.',
          },
          {
            problem: 'Descargar archivos falsos «Seedance 2.5 Free Cracked EXE / APK»',
            cause: 'Sitios maliciosos clonan búsquedas de «descarga gratis» para distribuir malware.',
            fix: 'Seedance 2.5 funciona 100 % en la nube desde tu navegador: nunca instales ejecutables no oficiales.',
          },
          {
            problem: 'Volver a generar todo el video cuando solo falla un objeto o el audio',
            cause: 'Olvidar que Seedance 2.5 incluye edición local nativa (Edit).',
            fix: 'Aplica Seedance 2.5 Video Edit sobre tu borrador @Video1 para cambiar solo el detalle fallido por una fracción del costo.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },

    fr: {
      badge: 'Seedance 2.5 Studio Web Gratuit en Ligne',
      highlights: [
        'Zéro téléchargement / Sans GPU local',
        'Crédits de départ gratuits en ligne',
        'Économisez 70 % via Flash → Pro',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Accès gratuit en ligne au studio web Seedance 2.5 et guide d’optimisation des crédits par modèle',
      builder: {
        placeholder:
          'Saisissez votre première idée de test et lancez Seedance 2.5 gratuitement dans votre navigateur...',
        helperText:
          'Testez un prompt de démarrage ci-dessous directement dans le studio web officiel — aucun fichier EXE ni GPU local requis.',
        modes: [
          {
            label: 'Brouillon rapide (2.5 Flash)',
            tag: 'Test économique',
            prompt:
              'Plan aérien au drone à l’heure dorée glissant au-dessus d’un phare côtier dans la brume, vagues déferlantes, étalonnage cinéma 16:9 et léger souffle marin.',
          },
          {
            label: 'Test Photo (I2V)',
            tag: 'Animer 1 photo',
            prompt:
              'Animer délicatement @Image1 avec un léger mouvement de brise naturelle, fins scintillements de soleil, lent travelling avant de 5 secondes et texture nette en 1080p.',
          },
          {
            label: 'Vertical Social (9:16)',
            tag: 'TikTok / Reels',
            prompt:
              'Plan macro vertical 9:16 de café versé dans un verre glacé sur un comptoir ensoleillé, volutes de lait au ralenti et son ASMR net des glaçons.',
          },
          {
            label: 'Qualité phare (Pro)',
            tag: 'Commercial 1080p',
            prompt:
              'Travelling cinéma 35 mm suivant un violoniste cybernétique jouant la nuit dans une serre en verre battue par la pluie, reflets volumétriques bleu et or et solo de violon en direct.',
          },
        ],
      },
      specs: {
        title: 'Accès Gratuit en Ligne Seedance 2.5 & Comparatif des Niveaux',
        subtitle:
          'Choisissez le bon niveau de modèle à chaque étape pour faire durer vos crédits de départ jusqu’à 3× plus longtemps.',
        headers: [
          'Niveau de modèle',
          'Usage idéal',
          'Coût relatif & vitesse',
          'Durée & actifs max.',
        ],
        rows: [
          {
            feature: 'Seedance 2.5 Lite',
            pro25: 'Esquisses rapides et idéation sociale en série',
            flash25: 'Coût minimal • File la plus rapide',
            v20: '4–10 s • 720p',
          },
          {
            feature: 'Seedance 2.5 Flash',
            pro25: 'Mise au point du prompt, tests caméra et rythme',
            flash25: '~40–60 % moins cher que Pro • Très rapide',
            v20: '4–15 s • jusqu’à 10 @Image',
          },
          {
            feature: 'Seedance 2.5 / Pro',
            pro25: 'Rendu final 1080p/2K, plans 30 s et R2V avancé',
            flash25: 'Qualité phare • Fidélité maximale',
            v20: '4–30 s • 50 actifs au total',
          },
          {
            feature: 'Seedance 2.0 (Classique)',
            pro25: 'Workflows classiques standards de 4 à 15 s',
            flash25: 'Coût standard',
            v20: '4–15 s • 12 actifs',
          },
        ],
      },
      steps: {
        title: 'Démarrer Seedance 2.5 gratuitement en ligne en 3 étapes',
        subtitle:
          'Profitez du rendu GPU dans le cloud directement sur Chrome, Safari ou navigateur mobile.',
        items: [
          {
            title: 'Ouvrez le studio web officiel (sans téléchargement)',
            desc: 'Cliquez sur n’importe quel bouton Seedance 2.5 de cette page pour accéder au studio cloud. Évitez les faux installateurs EXE prétendant proposer une version craquée.',
          },
          {
            title: 'Activez vos crédits de départ et testez d’abord en 2.5 Flash',
            desc: 'Lancez vos 2 à 3 premières variantes en 2.5 Flash (ou 2.5 Lite) sur 5–8 secondes afin de valider cadrage et physique à moindre coût.',
          },
          {
            title: 'Passez les meilleurs plans en 2.5 Pro 1080p',
            desc: 'Dès que votre prompt et vos ancres @Image donnent exactement le rendu visé, générez le master final sur Seedance 2.5 Pro en 1080p natif avec audio synchronisé.',
          },
        ],
      },
      prompts: {
        title: '4 prompts de départ fiables pour optimiser vos crédits gratuits',
        subtitle:
          'Des prompts propres et prévisibles pour réussir dès le premier essai sans gaspiller de relances.',
        items: [
          {
            category: 'Premier test (risque faible)',
            title: 'Survol au drone avec ambiance naturelle',
            prompt:
              'Vol fluide de drone au-dessus des toits de temples de Kyoto en automne au lever du soleil, brume basse dérivante, lumière dorée chaude, cloche matinale discrète et brise douce, 1080p.',
          },
          {
            category: 'Démo produit',
            title: 'Révélation minimaliste d’un flacon en studio',
            prompt:
              'Arc caméra lent de 30 degrés autour du flacon de sérum en verre dépoli @Image1 posé sur un socle en marbre humide, reflets caustiques doux, étiquette parfaitement lisible et ambiance sonore minimaliste.',
          },
          {
            category: 'Format vertical',
            title: 'Accroche culinaire 9:16 au ralenti',
            prompt:
              'Gros plan vertical 9:16 de miel chaud coulant sur une pile de pancakes dorés sous une vive lumière matinale, fine vapeur montante, lent travelling avant et bruitage cuisine net.',
          },
          {
            category: 'Narration',
            title: 'Entrée de personnage en plan-séquence',
            prompt:
              'Plan moyen en suivi accompagnant la voyageuse @Image1 descendant d’un train vert vintage sur un quai de montagne brumeux, roulettes de valise sur la pierre et sifflet de train lointain.',
          },
        ],
      },
      pitfalls: {
        title: '3 erreurs qui épuisent vos crédits gratuits (et comment les éviter)',
        subtitle:
          'Transformez chaque crédit d’essai en clips 1080p prêts à publier.',
        items: [
          {
            problem: 'Lancer un clip Pro de 30 secondes sur un premier prompt non vérifié',
            cause: 'Les rendus longs haute définition coûtent plusieurs fois plus cher si le cadrage échoue.',
            fix: 'Validez toujours la caméra et la composition par un test de 5–8 s en 2.5 Flash avant de passer en 2.5 Pro 20–30 s.',
          },
          {
            problem: 'Télécharger de faux fichiers « Seedance 2.5 Free Cracked EXE / APK »',
            cause: 'Des sites clones malveillants exploitent les recherches de téléchargement gratuit.',
            fix: 'Seedance 2.5 tourne à 100 % dans le cloud via votre navigateur : n’installez jamais d’exécutable non officiel.',
          },
          {
            problem: 'Tout régénérer alors qu’un seul détail ou son ne convient pas',
            cause: 'Oublier que Seedance 2.5 propose l’édition locale native (Edit).',
            fix: 'Utilisez Seedance 2.5 Video Edit sur votre brouillon @Video1 pour corriger uniquement l’élément gênant à moindre coût.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },

    de: {
      badge: 'Seedance 2.5 Kostenloses Online-Webstudio',
      highlights: [
        'Kein Download / Keine lokale GPU',
        'Kostenlose Start-Credits online',
        '70 % sparen mit Flash → Pro',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Kostenloser Online-Zugang zum Seedance 2.5 Webstudio und Leitfaden zum Credit-Sparen nach Modellstufe',
      builder: {
        placeholder:
          'Gib deine erste Testidee ein und starte Seedance 2.5 kostenlos direkt im Browser...',
        helperText:
          'Teste unten einen schnellen Starter-Prompt direkt im offiziellen Webstudio – ohne EXE-Download oder lokale Grafikkarte.',
        modes: [
          {
            label: 'Schnellentwurf (2.5 Flash)',
            tag: 'Sparsamer Test',
            prompt:
              'Luftaufnahme per Drohne zur goldenen Stunde über einem nebelumhüllten Küstenleuchtturm, brechende Wellen, filmisches 16:9-Color-Grading und sanftes Meeresrauschen.',
          },
          {
            label: 'Fototest (I2V)',
            tag: '1 Foto animieren',
            prompt:
              'Animiere @Image1 dezent mit natürlicher Windbewegung, sanftem Sonnenflimmern, langsamem 5-Sekunden-Push-in und gestochen scharfer 1080p-Textur.',
          },
          {
            label: 'Social Hochformat (9:16)',
            tag: 'TikTok / Reels',
            prompt:
              'Vertikale 9:16-Makroaufnahme von Kaffee, der auf einem sonnigen Café-Tresen in ein Glas voller Eiswürfel gegossen wird, wirbelnde Milchwolken in Zeitlupe und klares Eis-ASMR.',
          },
          {
            label: 'Flaggschiff-Qualität (Pro)',
            tag: 'Kommerziell 1080p',
            prompt:
              'Filmische 35-mm-Verfolgungsfahrt eines kybernetischen Violinisten, der nachts in einem regennassen Glasgewächshaus spielt, volumetrische Blau-Gold-Reflexionen und authentisches Violinsolo.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 Online-Zugang & Modellstufen im Vergleich',
        subtitle:
          'Wähle für jede Produktionsphase die passende Modellstufe und hole bis zu 3× mehr aus deinen Start-Credits heraus.',
        headers: [
          'Modellstufe',
          'Bester Einsatzzweck',
          'Relative Kosten & Tempo',
          'Max. Länge & Assets',
        ],
        rows: [
          {
            feature: 'Seedance 2.5 Lite',
            pro25: 'Schnelle Konzeptentwürfe & Social-Ideen in Serie',
            flash25: 'Geringster Credit-Verbrauch • Schnellste Warteschlange',
            v20: '4–10 Sek. • 720p',
          },
          {
            feature: 'Seedance 2.5 Flash',
            pro25: 'Prompt-Feinschliff, Kamera- & Timing-Tests',
            flash25: '~40–60 % günstiger als Pro • Sehr schnell',
            v20: '4–15 Sek. • bis zu 10 @Image',
          },
          {
            feature: 'Seedance 2.5 / Pro',
            pro25: 'Finale 1080p/2K-Ausspielung, 30-Sek.-Shots & komplexes R2V',
            flash25: 'Flaggschiff-Qualität • Höchste Detailtreue',
            v20: '4–30 Sek. • 50 Assets gesamt',
          },
          {
            feature: 'Seedance 2.0 (Klassisch)',
            pro25: 'Klassische Standard-Workflows von 4–15 Sek.',
            flash25: 'Standardkosten',
            v20: '4–15 Sek. • 12 Assets',
          },
        ],
      },
      steps: {
        title: 'In 3 Schritten kostenlos online mit Seedance 2.5 starten',
        subtitle:
          'Nutze volle Cloud-GPU-Videogenerierung direkt in Chrome, Safari oder im mobilen Browser.',
        items: [
          {
            title: 'Offizielles Webstudio öffnen (kein Download nötig)',
            desc: 'Klicke auf einen beliebigen Seedance 2.5-Button auf dieser Seite, um direkt in den Cloud-Workspace zu gelangen. Meide unseriöse EXE-Downloads oder angebliche Cracks.',
          },
          {
            title: 'Start-Credits nutzen & zuerst in 2.5 Flash testen',
            desc: 'Starte deine ersten 2–3 Prompt-Varianten mit 5–8 Sekunden im schnellen 2.5 Flash (oder 2.5 Lite), um Bildaufbau und Physik bei minimalem Credit-Einsatz zu prüfen.',
          },
          {
            title: 'Gelungene Shots auf 2.5 Pro 1080p hochstufen',
            desc: 'Sobald Prompt und @Image-Anker exakt sitzen, renderst du das finale Master in Seedance 2.5 Pro für volle 1080p-Schärfe und synchrones Audio.',
          },
        ],
      },
      prompts: {
        title: '4 treffsichere Starter-Prompts für deine kostenlosen Credits',
        subtitle:
          'Klar strukturierte Einstiegs-Prompts für starke Ergebnisse im ersten Anlauf ohne unnötige Fehlversuche.',
        items: [
          {
            category: 'Erster Test (risikoarm)',
            title: 'Landschafts-Drohnenflug mit Naturton',
            prompt:
              'Ruhiger Drohnenflug über herbstliche Tempeldächer in Kyoto bei Sonnenaufgang, sanft ziehender Bodennebel, warmes Morgenlicht, ferner Tempelgong und leichte Brise, 1080p.',
          },
          {
            category: 'Produkt-Demo',
            title: 'Minimalistische Studio-Flakon-Präsentation',
            prompt:
              'Langsamer 30-Grad-Kamerabogen um die satinierte Glas-Serumflasche aus @Image1 auf nassem Marmorsockel, sanfte Lichtkaustiken, gestochen scharfes Etikett und ruhige Studio-Klangkulisse.',
          },
          {
            category: 'Hochformat-Short',
            title: '9:16 Food-Zeitlupe als Blickfang',
            prompt:
              'Vertikale 9:16-Nahaufnahme von warmem Honig, der im hellen Morgenlicht über gestapelte goldbraune Pancakes fließt, feiner Dampf steigt auf, langsames Push-in, klares Küchen-Foley.',
          },
          {
            category: 'Storytelling',
            title: 'Charakter-Auftritt als One-Take',
            prompt:
              'Halbnahe Verfolgungsfahrt der Reisenden @Image1, wie sie aus einem historischen grünen Zug auf einen nebligen Hochland-Bahnsteig tritt, Rollkoffer auf Steinplatten und ferner Zugpfiff.',
          },
        ],
      },
      pitfalls: {
        title: '3 typische Credit-Fallen für Einsteiger (und wie du sie vermeidest)',
        subtitle:
          'Hole aus jedem Test-Credit veröffentlichungsreife 1080p-Clips heraus.',
        items: [
          {
            problem: 'Direkt beim ersten ungetesteten Prompt 30 Sekunden in Pro rendern',
            cause: 'Lange High-Res-Renderings kosten ein Vielfaches, falls Kamera oder Ausschnitt noch nicht passen.',
            fix: 'Prüfe Bildaufbau und Kamera immer erst 5–8 Sek. lang in 2.5 Flash, bevor du auf 20–30 Sek. in 2.5 Pro skalierst.',
          },
          {
            problem: 'Gefälschte „Seedance 2.5 Free Cracked EXE / APK“-Dateien herunterladen',
            cause: 'Dubiose Klon-Webseiten missbrauchen Suchanfragen nach kostenlosen Downloads.',
            fix: 'Seedance 2.5 läuft zu 100 % in der Cloud im Browser – installiere niemals ungeprüfte Desktop-Programme.',
          },
          {
            problem: 'Den gesamten Clip neu generieren, wenn nur ein Detail oder Ton stört',
            cause: 'Vergessen, dass Seedance 2.5 natives lokales Edit unterstützt.',
            fix: 'Nutze Seedance 2.5 Video Edit auf deinem @Video1-Entwurf und tausche nur das fehlerhafte Detail zum Bruchteil der Kosten.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },

    pt: {
      badge: 'Seedance 2.5 Estúdio Web Grátis Online',
      highlights: [
        'Sem download / Sem GPU local',
        'Créditos iniciais grátis online',
        'Economize 70% com Flash → Pro',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Acesso online gratuito ao estúdio web Seedance 2.5 e guia para economizar créditos entre os modelos',
      builder: {
        placeholder:
          'Digite sua primeira ideia de teste e abra o Seedance 2.5 grátis direto no navegador...',
        helperText:
          'Teste qualquer prompt inicial abaixo direto no estúdio web oficial — sem instalar EXE nem precisar de placa de vídeo.',
        modes: [
          {
            label: 'Rascunho rápido (2.5 Flash)',
            tag: 'Teste econômico',
            prompt:
              'Tomada aérea de drone na hora dourada deslizando sobre um farol costeiro envolto em névoa, ondas quebrando, coloração cinematográfica 16:9 e som suave de brisa do mar.',
          },
          {
            label: 'Teste com foto (I2V)',
            tag: 'Animar 1 foto',
            prompt:
              'Anime suavemente @Image1 com movimento sutil de vento natural, leves reflexos de luz solar, aproximação lenta de 5 segundos e textura nítida em 1080p.',
          },
          {
            label: 'Vertical social (9:16)',
            tag: 'TikTok / Reels',
            prompt:
              'Plano macro vertical 9:16 de café sendo servido em copo com gelo sobre balcão ensolarado, nuvens de leite se misturando em câmera lenta e som ASMR nítido de gelo.',
          },
          {
            label: 'Qualidade topo (Pro)',
            tag: 'Comercial 1080p',
            prompt:
              'Plano de acompanhamento cinematográfico 35 mm de um violinista cibernético tocando à noite em uma estufa de vidro sob chuva, reflexos volumétricos azul e dourado e solo de violino ao vivo.',
          },
        ],
      },
      specs: {
        title: 'Acesso Grátis Online ao Seedance 2.5 e Matriz de Modelos',
        subtitle:
          'Escolha a camada certa para cada etapa da produção e faça seus créditos iniciais renderem até 3× mais.',
        headers: [
          'Nível do modelo',
          'Melhor uso',
          'Custo relativo e velocidade',
          'Duração e ativos máx.',
        ],
        rows: [
          {
            feature: 'Seedance 2.5 Lite',
            pro25: 'Rascunhos rápidos de conceito e ideias em lote para redes sociais',
            flash25: 'Menor gasto de créditos • Fila mais rápida',
            v20: '4–10 s • 720p',
          },
          {
            feature: 'Seedance 2.5 Flash',
            pro25: 'Ajuste de prompts, testes de câmera e ritmo',
            flash25: '~40–60% mais barato que Pro • Muito rápido',
            v20: '4–15 s • até 10 @Image',
          },
          {
            feature: 'Seedance 2.5 / Pro',
            pro25: 'Entrega final 1080p/2K, cenas de 30 s e R2V avançado',
            flash25: 'Qualidade máxima • Fidelidade superior',
            v20: '4–30 s • 50 ativos no total',
          },
          {
            feature: 'Seedance 2.0 (Legado)',
            pro25: 'Fluxos clássicos padrão de 4–15 s',
            flash25: 'Custo padrão',
            v20: '4–15 s • 12 ativos',
          },
        ],
      },
      steps: {
        title: 'Comece a usar o Seedance 2.5 grátis online em 3 passos',
        subtitle:
          'Gere vídeos com GPU na nuvem diretamente no Chrome, Safari ou navegador do celular.',
        items: [
          {
            title: 'Abra o estúdio web oficial (sem downloads)',
            desc: 'Clique em qualquer botão do Seedance 2.5 nesta página para abrir o ambiente na nuvem. Fuja de instaladores EXE de terceiros que prometem versões crackeadas.',
          },
          {
            title: 'Use créditos iniciais e valide primeiro no 2.5 Flash',
            desc: 'Rode suas primeiras 2 ou 3 variações de prompt no 2.5 Flash (ou 2.5 Lite) com 5–8 segundos para testar enquadramento e física gastando o mínimo.',
          },
          {
            title: 'Leve as cenas aprovadas para o 2.5 Pro 1080p',
            desc: 'Quando prompt e âncoras @Image entregarem exatamente o resultado desejado, renderize a versão final no Seedance 2.5 Pro com nitidez 1080p e áudio sincronizado.',
          },
        ],
      },
      prompts: {
        title: '4 prompts iniciais certeiros para seus créditos grátis',
        subtitle:
          'Estruturas limpas e confiáveis para acertar logo de primeira sem desperdiçar tentativas.',
        items: [
          {
            category: 'Primeiro teste (baixo risco)',
            title: 'Voo de drone panorâmico com som ambiente',
            prompt:
              'Voo suave de drone sobre telhados de templos de Quioto no outono ao nascer do sol, névoa baixa deslizando, luz dourada quente, sino matinal suave e brisa leve, 1080p.',
          },
          {
            category: 'Demo de produto',
            title: 'Revelação minimalista de frasco em estúdio',
            prompt:
              'Arco lento de câmera de 30 graus ao redor do frasco de sérum de vidro fosco de @Image1 sobre base de mármore úmido, reflexos cáusticos sutis, rótulo nítido e trilha ambiente calma.',
          },
          {
            category: 'Short vertical',
            title: 'Gancho gastronômico 9:16 em câmera lenta',
            prompt:
              'Close vertical 9:16 de mel morno escorrendo sobre panquecas douradas sob luz matinal vibrante, vapor sutil subindo, aproximação lenta e Foley nítido de cozinha.',
          },
          {
            category: 'Narrativa',
            title: 'Entrada de personagem em plano-sequência',
            prompt:
              'Plano médio acompanhando a viajante @Image1 descendo de um trem verde clássico para uma plataforma serrana enevoada, rodinhas da mala na pedra e apito distante de trem.',
          },
        ],
      },
      pitfalls: {
        title: '3 formas de desperdiçar créditos grátis (e como evitar)',
        subtitle:
          'Transforme cada crédito de teste em clipes 1080p prontos para publicar.',
        items: [
          {
            problem: 'Gerar clipes Pro de 30 segundos logo no primeiro prompt não testado',
            cause: 'Renders longos em alta resolução consomem muito mais se o enquadramento inicial falhar.',
            fix: 'Valide sempre câmera e composição em 5–8 s no 2.5 Flash antes de escalar para 20–30 s no 2.5 Pro.',
          },
          {
            problem: 'Baixar arquivos falsos "Seedance 2.5 Free Cracked EXE / APK"',
            cause: 'Sites maliciosos exploram buscas por "download grátis" para distribuir vírus.',
            fix: 'O Seedance 2.5 roda 100% na nuvem pelo navegador — nunca instale executáveis desconhecidos.',
          },
          {
            problem: 'Regerar o vídeo inteiro quando só um objeto ou áudio ficou fora',
            cause: 'Esquecer que o Seedance 2.5 oferece edição local nativa (Edit).',
            fix: 'Use o Seedance 2.5 Video Edit sobre seu rascunho @Video1 para ajustar apenas o detalhe específico por uma fração do custo.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },

    it: {
      badge: 'Seedance 2.5 Studio Web Gratis Online',
      highlights: [
        'Zero download / Nessuna GPU locale',
        'Crediti iniziali gratis online',
        'Risparmia 70% con Flash → Pro',
      ],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt:
        'Accesso online gratuito allo studio web Seedance 2.5 e guida al risparmio crediti per fascia di modello',
      builder: {
        placeholder:
          'Inserisci la tua prima idea di prova e avvia Seedance 2.5 gratis nel browser...',
        helperText:
          'Prova uno dei prompt iniziali qui sotto direttamente nello studio web ufficiale — nessun EXE da scaricare e nessuna GPU locale.',
        modes: [
          {
            label: 'Bozza rapida (2.5 Flash)',
            tag: 'Test economico',
            prompt:
              'Ripresa aerea con drone all’ora d’oro sopra un faro costiero avvolto nella foschia, onde che si infrangono, color grading cinematografico 16:9 e dolce vento marino.',
          },
          {
            label: 'Test Foto (I2V)',
            tag: 'Anima 1 foto',
            prompt:
              'Anima delicatamente @Image1 con leggero movimento naturale del vento, morbidi riflessi di luce solare, lenta carrellata di 5 secondi e texture nitida 1080p.',
          },
          {
            label: 'Verticale social (9:16)',
            tag: 'TikTok / Reels',
            prompt:
              'Ripresa macro verticale 9:16 di caffè versato in un bicchiere con ghiaccio su bancone assolato, nuvole di latte al rallentatore e nitido audio ASMR del ghiaccio.',
          },
          {
            label: 'Qualità flagship (Pro)',
            tag: 'Commerciale 1080p',
            prompt:
              'Carrellata cinematografica 35 mm su un violinista cibernetico che suona di notte in una serra di vetro sotto la pioggia, riflessi volumetrici blu e oro e assolo di violino dal vivo.',
          },
        ],
      },
      specs: {
        title: 'Accesso Online Gratis a Seedance 2.5 e Matrice Modelli',
        subtitle:
          'Scegli la fascia di modello ideale per ogni fase produttiva e fai durare i crediti iniziali fino a 3× di più.',
        headers: [
          'Fascia modello',
          'Uso migliore',
          'Costo relativo e velocità',
          'Durata e asset max',
        ],
        rows: [
          {
            feature: 'Seedance 2.5 Lite',
            pro25: 'Bozze rapide di concept e ideazione social in serie',
            flash25: 'Consumo minimo • Coda più veloce',
            v20: '4–10 s • 720p',
          },
          {
            feature: 'Seedance 2.5 Flash',
            pro25: 'Affinamento prompt, test di camera e tempistiche',
            flash25: '~40–60% meno caro di Pro • Molto rapido',
            v20: '4–15 s • fino a 10 @Image',
          },
          {
            feature: 'Seedance 2.5 / Pro',
            pro25: 'Consegna finale 1080p/2K, piani da 30 s e R2V complesso',
            flash25: 'Qualità di punta • Massima fedeltà',
            v20: '4–30 s • 50 asset totali',
          },
          {
            feature: 'Seedance 2.0 (Classico)',
            pro25: 'Flussi standard classici da 4–15 s',
            flash25: 'Costo standard',
            v20: '4–15 s • 12 asset',
          },
        ],
      },
      steps: {
        title: 'Inizia a usare Seedance 2.5 gratis online in 3 passaggi',
        subtitle:
          'Genera video su GPU cloud direttamente da Chrome, Safari o browser mobile.',
        items: [
          {
            title: 'Apri lo studio web ufficiale (senza download)',
            desc: 'Clicca su qualsiasi pulsante Seedance 2.5 in questa pagina per aprire subito lo spazio cloud. Evita falsi installer EXE o APK che promettono versioni craccate.',
          },
          {
            title: 'Usa i crediti iniziali e testa prima in 2.5 Flash',
            desc: 'Esegui le prime 2–3 varianti di prompt in 2.5 Flash (o 2.5 Lite) da 5–8 secondi per verificare inquadratura e fisica spendendo il minimo.',
          },
          {
            title: 'Porta gli scatti migliori su 2.5 Pro 1080p',
            desc: 'Quando prompt e ancore @Image centrano esattamente la scena voluta, renderizza il master finale su Seedance 2.5 Pro in 1080p nativo con audio sincronizzato.',
          },
        ],
      },
      prompts: {
        title: '4 prompt iniziali affidabili per i tuoi crediti gratuiti',
        subtitle:
          'Strutture pulite e collaudate per ottenere ottimi risultati al primo colpo senza sprecare tentativi.',
        items: [
          {
            category: 'Primo test (basso rischio)',
            title: 'Volo panoramico con drone e audio naturale',
            prompt:
              'Volo fluido di drone sui tetti dei templi di Kyoto in autunno all’alba, foschia bassa in movimento, calda luce dorata, delicata campana mattutina e brezza leggera, 1080p.',
          },
          {
            category: 'Demo prodotto',
            title: 'Presentazione minimalista di flacone in studio',
            prompt:
              'Lento arco di camera a 30 gradi attorno al flacone di siero in vetro satinato @Image1 su base di marmo umido, tenui riflessi caustici, etichetta nitida e atmosfera sonora minimalista.',
          },
          {
            category: 'Short verticale',
            title: 'Hook culinario 9:16 al rallentatore',
            prompt:
              'Primo piano verticale 9:16 di miele caldo che cola su una pila di pancake dorati nella luce viva del mattino, leggero vapore che sale, carrellata lenta e Foley nitido da cucina.',
          },
          {
            category: 'Storytelling',
            title: 'Ingresso del personaggio in piano sequenza',
            prompt:
              'Campo medio a seguire sulla viaggiatrice @Image1 che scende da un treno verde d’epoca su una banchina montana avvolta nella nebbia, rotelle della valigia sulla pietra e fischio lontano del treno.',
          },
        ],
      },
      pitfalls: {
        title: '3 errori con cui si sprecano i crediti gratis (e come evitarli)',
        subtitle:
          'Trasforma ogni credito di prova in clip 1080p pronte per la pubblicazione.',
        items: [
          {
            problem: 'Generare clip Pro da 30 secondi al primissimo prompt non verificato',
            cause: 'I render lunghi ad alta risoluzione costano molto di più se l’inquadratura base non funziona.',
            fix: 'Convalida sempre camera e composizione con un test da 5–8 s in 2.5 Flash prima di passare a 20–30 s in 2.5 Pro.',
          },
          {
            problem: 'Scaricare falsi file «Seedance 2.5 Free Cracked EXE / APK»',
            cause: 'Siti clone malevoli sfruttano le ricerche di «download gratis».',
            fix: 'Seedance 2.5 gira al 100% nel cloud dal browser: non installare mai eseguibili non ufficiali.',
          },
          {
            problem: 'Rigenerare l’intero video quando stona solo un oggetto o l’audio',
            cause: 'Dimenticare che Seedance 2.5 offre la modifica locale nativa (Edit).',
            fix: 'Usa Seedance 2.5 Video Edit sulla bozza @Video1 per sostituire solo il dettaglio fuori posto a una frazione del costo.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
  },
};
