---
title: "Guide Seedance 2.5 : Éditer et Étendre une Vidéo (@Video1)"
appendBrandToTitle: false
description: "Tutoriel complet Seedance 2.5 : remplacez tenues, décors, objets et audio avec @Video1, et prolongez vos plans sans coupure jusqu'à 30 secondes en 1080p."
pubDate: 2026-12-14
lastModified: 2026-12-14
author: "Seedance22 Editorial"
image: "/images/guides/seedance-2-5-video-edit-and-extend-tutorial-cover.jpg"
---

Lorsque vous disposez déjà d'une excellente séquence vidéo — tournée sur plateau ou générée par IA — et que vous souhaitez changer la veste du personnage, remplacer un flacon sur un bureau par votre propre produit ou prolonger une scène de dix secondes juste avant son point culminant, tout régénérer depuis zéro gaspille vos crédits et reproduit rarement la même justesse de jeu. Avec **Seedance 2.5**, vous pouvez importer votre plan en tant que `@Video1` dans la **bibliothèque multimodale de 50 ressources** afin d'exécuter une **édition locale sur place (Edit Mode)** ou une **extension temporelle bidirectionnelle (Extend Mode)** jusqu'à **30 secondes** en **1080p natif** avec audio synchronisé.

Ce guide détaille la méthode complète en studio, les limites techniques officielles, six modèles de prompts prêts à copier et les réflexes de dépannage indispensables pour réussir vos retouches du premier coup.

<figure>
  <img src="/images/guides/charts/seedance-2-5-video-edit-and-extend-tutorial-step1.svg" alt="Schéma du flux d'édition locale @Video1 dans Seedance 2.5" loading="lazy" />
  <figcaption>Étape 1 : Verrouillez la durée et la trajectoire de @Video1 en Edit Mode, puis associez une liste d'éléments figés à une seule modification ciblée.</figcaption>
</figure>

## 1. Edit Mode vs Extend Mode : Capacités et Limites Officielles

Avant d'ouvrir le [Studio d'Édition Vidéo Seedance 2.5](https://app.seedance22.com/fr/generate/video-tools/seedance/?model=seedance-2.5&utm_source=seedance22&utm_medium=seo&utm_campaign=fr_guide_detail&utm_content=seedance-2-5-video-edit-and-extend-tutorial), vérifiez comment **Edit Mode** et **Extend Mode** gèrent la durée, les références et l'audio afin d'éviter toute instruction contradictoire :

| Paramètre / Capacité | Édition Locale (Edit Mode) | Extension Continue (Extend Mode) | Bonne Pratique Terrain |
| :--- | :--- | :--- | :--- |
| **Usage principal** | Modifier tenue, objet, décor ou son sans altérer le mouvement | Prolonger après la dernière image (Forward) ou avant la première (Backward) | Ne demandez jamais un changement complet de décor et +20 s d'extension en un seul jet |
| **Gestion de la durée** | Conserve la durée exacte de la source (`duration = -1`) | Accepte un clip de 2–30 s et ajoute **4–30 secondes** par passe | Procédez par paliers de 8–15 s pour garder un contrôle strict sur le rythme et les couleurs |
| **Pool multimodal** | Jusqu'à **50 ressources** (30 `@Image` + 10 `@Video` + 10 `@Audio`) | Même quota de 50 ressources ; ajoutez `@Image1` pour verrouiller le visage | N'importez que les références actives ; les images contradictoires créent des dérives chromatiques |
| **Format & résolution** | Hérite automatiquement du ratio de `@Video1` ; **1080p** natif | Hérite du cadrage et de la colorimétrie de `@Video1` ; **1080p** natif | Travaillez à partir de rushes propres en 720p/1080p sans artefacts de compression |
| **Audio synchronisé** | Préserve le dialogue et le lip-sync ou les remplace via `@Audio1` | Prolonge naturellement l'ambiance sonore, les pas et l'acoustique de la pièce | Précisez « conserver les dialogues d'origine » si la voix ne doit pas changer |

## 2. Étape 1 : Édition Locale sur Place avec `@Video1`

La règle d'or d'une retouche `@Video1` propre tient en une phrase : **« Liste de conservation d'abord, modification unique ensuite. »** Seedance 2.5 s'appuie sur `@Video1` comme squelette spatio-temporel. Si vous écrivez simplement « remplace le pull par un blouson noir », le modèle risque de recalculer aussi la lumière ambiante ou la coiffure. En verrouillant explicitement ce qui reste inchangé dès le début du prompt, les raccords d'ombre et les micro-expressions restent parfaitement stables.

### Procédure étape par étape dans le studio

1. **Importez votre vidéo source en `@Video1`** : Choisissez un plan de 2 à 30 secondes aux contours nets, sans flou de bougé excessif.
2. **Ajoutez vos références cibles** : Importez une photo frontale nette du vêtement ou du produit en `@Image1`, ou une piste vocale/bruitage de remplacement en `@Audio1`.
3. **Vérifiez le mode Edit et le ratio** : Conservez un ratio de sortie strictement identique à `@Video1` pour éviter tout recadrage intempestif.
4. **Testez en 2.5 Flash, finalisez en 2.5 Pro 1080p** : Validez la fusion des bords sur un brouillon rapide en Flash, puis lancez le rendu master en **2.5 Pro 1080p**.

### Quatre modèles de prompts prêts à copier pour `@Video1`

#### Modèle 1 : Changement de tenue (visage, gestes et décor verrouillés)
```text
Préserver strictement à l'identique l'identité faciale, la coiffure, la gestuelle, les micro-expressions, l'arrière-plan urbain et la trajectoire de caméra de @Video1. Remplacer uniquement le pull en maille beige par le blouson motard en cuir noir mat de @Image1, en adaptant naturellement les plis du tissu aux mouvements d'épaules sous le contre-jour chaud de fin d'après-midi et le grain film d'origine, édition sur place en 1080p.
```

#### Modèle 2 : Remplacement de produit e-commerce (typographie préservée)
```text
Conserver intacts les gestes de la main, le grain de la table en bois, la direction de l'éclairage studio et le cadrage exact de @Video1. Remplacer le verre transparent tenu dans la main droite par le flacon de sérum vert foncé dépoli de @Image1, en maintenant toute la typographie imprimée en façade et le logo doré parfaitement nets et sans distorsion, avec occlusion naturelle des doigts.
```

#### Modèle 3 : Changement d'arrière-plan en gardant le jeu et le lip-sync
```text
Préserver intégralement le visage du présentateur, sa tenue, ses gestes, la synchronisation labiale et la voix parlée d'origine de @Video1. Remplacer le mur uni du studio derrière le sujet par la façade vitrée de café moderne de @Image1 rendue avec une douce faible profondeur de champ, en intégrant de légers reflets chauds sur les contours des cheveux et des épaules.
```

#### Modèle 4 : Réenregistrement audio et bruitage avec image figée
```text
Conserver chaque image, mouvement du personnage et rythme de montage de @Video1 strictement identiques. Supprimer le bruit sourd de la pièce, réenregistrer les répliques avec le timbre baryton chaleureux de @Audio1 en synchronisation labiale précise, et superposer uniquement des frappes nettes de clavier mécanique et une pluie douce contre la vitre, sans musique de fond.
```

## 3. Étape 2 : Prolonger vos Clips sans Coupure jusqu'à 30 Secondes

Lorsqu'un plan réussi de 5 à 10 secondes s'arrête juste avant l'action clé — ou qu'il lui manque un plan d'approche avant la première image — **Extend Mode** prolonge l'univers physique de `@Video1` au lieu de repartir de zéro. Seedance 2.5 gère l'extension **vers l'avant (Forward)** comme **vers l'arrière (Backward)** sur **4 à 30 secondes** par passe, avec chaînage multi-tours.

<figure>
  <img src="/images/guides/charts/seedance-2-5-video-edit-and-extend-tutorial-step2.svg" alt="Schéma de la timeline Extend Mode jusqu'à 30 secondes dans Seedance 2.5" loading="lazy" />
  <figcaption>Étape 2 : Ancrez l'image de raccord de @Video1 avec des références personnage @Image1 pour enchaîner des extensions continues jusqu'à 30 secondes.</figcaption>
</figure>

### Cinq règles pour des extensions fluides sans dérive

1. **Contrôlez l'image de raccord** : Vérifiez que la dernière image (extension Forward) ou la première (extension Backward) présente une posture nette, sans flou de panoramique rapide ni fondu au noir.
2. **Épinglez toujours `@Image1` comme ancre d'identité** : Même si votre personnage figure déjà dans `@Video1`, garder un portrait frontal net en `@Image1` empêche toute dérive du visage au-delà de 20–30 secondes.
3. **Ouvrez par un pont temporel explicite** : Commencez votre prompt par « Poursuivre sans coupure à partir de la dernière image de `@Video1`… », suivi d'une seule action claire et d'une évolution de cadre.
4. **Découpez les longues extensions par paliers** : Même si une passe accepte 4–30 secondes, prolonger un clip de 10 s en deux étapes de +10 s offre un meilleur contrôle narratif et colorimétrique qu'un bond brutal de +20 s.
5. **Assurez la continuité sonore** : Demandez explicitement de prolonger la pluie, les pas ou l'acoustique de `@Video1` afin d'éviter une coupure de son soudaine.

### Deux modèles de prompts prêts à copier pour Extend Mode

#### Modèle 5 : Extension vers l'avant (Forward) — Sortie du café sous la pluie
```text
Poursuivre sans coupure vers l'avant pendant 10 secondes à partir de la dernière image de @Video1, en maintenant l'identité faciale et le trench-coat beige strictement verrouillés sur @Image1 et @Video1. Le personnage hoche légèrement la tête, se tourne vers la porte en bois du café, l'ouvre et sort dans une rue nocturne mouillée éclairée aux néons tandis que la caméra passe en douceur du gros plan au plan moyen en travelling, en prolongeant la pluie fine et les pas.
```

#### Modèle 6 : Extension vers l'arrière (Backward) — Approche aérienne d'introduction
```text
Étendre vers l'arrière pendant 6 secondes avant la première image de @Video1, en respectant exactement la palette néon cyberpunk et le design d'armure mecha de @Video1. Ouvrir sur une vue aérienne en haute altitude au-dessus d'une voie rapide détrempée, plonger rapidement à travers des nuages bas et se stabiliser en douceur sur le gros plan en contre-plongée de l'atterrissage à l'image une de @Video1, accompagné d'un grondement croissant de turbines basse fréquence.
```

## 4. Foire aux Questions et Dépannage (FAQ)

**Pourquoi l'expression du visage a-t-elle légèrement changé après un changement de tenue sur `@Video1` ?**
Cela arrive généralement lorsque les consignes de préservation sont placées trop loin dans le prompt ou lorsque vous modifiez tenue et décor en même temps. Joignez un portrait frontal `@Image1`, placez « Préserver strictement le visage et les expressions de `@Video1` » en tête de prompt et ne modifiez qu'un élément par passe.

**Comment éviter l'assombrissement des couleurs ou la perte de détails après 20 secondes en multi-extension ?**
Lors des extensions suivantes, ne fournissez jamais uniquement la vidéo de la passe précédente. Conservez toujours la fiche personnage `@Image1` et la référence couleur/tenue `@Image2` dans la limite des 50 ressources et citez-les à nouveau.

**Quand préférer Edit Mode à Image-to-Video ?**
La fonction [Image vers Vidéo](/fr/tools/image-to-video/) génère un mouvement neuf à partir d'une image fixe. À l'inverse, **Edit Mode** recalcule uniquement les zones ciblées par-dessus les vecteurs de mouvement réels de `@Video1`, préservant gestes, rythme labial et trajectoire de caméra : idéal pour les retouches clients et remplacements de produits.

**Puis-je tester l'édition et l'extension `@Video1` gratuitement en ligne ?**
Oui, rendez-vous sur [Seedance 2.5 Gratuit en Ligne](/fr/tools/free-online/) pour tester vos workflows avec des crédits de découverte directement dans le navigateur avant de passer aux rendus finaux 2.5 Pro 1080p sur 30 secondes.

## Outils et Guides Associés
- [Studio d'Édition et Extension Vidéo Seedance 2.5](/fr/tools/video-editor/)
- [Voix IA et Synchronisation Labiale Seedance 2.5](/fr/tools/ai-voice-lip-sync/)
- [Guide Syntaxe Multimodale @ et Dépannage](/fr/guide/seedance-2-5-multimodal-reference-voice-troubleshooting/)
- [Notes de Version et Études de Cas Seedance 2.5](/fr/blog/)
