---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: bc69b05691dcf0ee944264527102082f0000c27d90f8413150252f74ebb6967f
title: Comment élaborer des diagrammes Salesforce
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/reference-diagrams/guides/introduction.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/introduction.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 4df0453f18201ba42384a5ae57ae3fb78c403c14a42913fcbd32037125dcef0a
products:
  - Diagrammes de référence
  - Architect Site Content Repo
updated_at: 2024-09-01T00:00:00Z
---
## Introduction

Les diagrammes sont un outil essentiel et un élément clé du travail architectural. Ils nous permettent de communiquer de nombreuses idées différentes à de nombreux types de parties prenantes.

Les diagrammes aident les équipes de livraison à rester alignées, en servant de source unique de vérité sur les réalités des implémentations et des produits. Les diagrammes sont également essentiels pour permettre aux parties prenantes de prendre les bonnes décisions en matière d'achat et de technologie.

**Les diagrammes doivent toujours :**

- Lire de gauche à droite et de haut en bas, le plus près possible
- Transmettre un message concis, avec une portée d'informations appropriée pour en faciliter la lisibilité.
- Utiliser les [composants standard Salesforce Diagrams](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/kit-of-parts), y compris des cartes et un en-tête avec une description claire décrivant le contenu, la portée et l'objet du diagramme

## Portée du diagramme

La portée d'un diagramme doit se limiter aux informations critiques à transmettre pour un sujet spécifique. Tout élément qui n'est pas nécessaire pour capturer le message que vous souhaitez communiquer doit être exclu. Plusieurs diagrammes peuvent (et doivent) être créés pour capturer divers concepts, afin de communiquer plus clairement et d'affiner le contenu du diagramme.

- Définir les informations/messages critiques que vous devez transmettre à votre audience
- Classer les étendues logiques afin de concentrer les informations pour capturer le message
- Identifier le ou les types de diagramme les plus appropriés à utiliser en tant que modèles

## Types de diagramme

Salesforce Diagrams a défini nos types de diagramme les plus utiles/populaires afin de vous aider à utiliser des modèles et à comprendre les conventions de diagramme. Nos ressources actuelles sont classées comme suit :

### Cartes des capacités

- Capturer la combinaison de propriétés et les capacités clés pertinentes incluses dans une solution
- Mettre l'accent sur les fonctionnalités, les moteurs métiers et les valeurs

✨ Retrouvez des cartes de capacité dans la [Galerie d’architecture de référence](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/section-capability-map)

### Paysages système

- Capturer les produits et/ou les systèmes techniques impliqués dans une implémentation donnée
- Mettre en évidence les propriétés, les aspects spécifiques des propriétés et les connexions entre les propriétés

✨ Recherchez des exemples et des modèles de paysage système dans la [galerie Architecture de référence](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/section-system-landscape)

### Architectures de solutions

- Inclure des produits ou des technologies avec une intégration, un comportement et/ou des fonctionnalités
- Mettre l'accent sur les connexions détaillées et/ou les aspects de communication entre les propriétés

✨ Retrouvez des exemples et des modèles d’architecture de solution dans la [galerie Architecture de référence](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/section-solution-architecture)

### Feuilles de route

- Aider les organisations à planifier et à visualiser l'implémentation stratégique des capacités, des composants, des fonctionnalités et des systèmes au fil du temps
- Fournir une vue claire de l'ordre d'implémentation, des dépendances et des priorités

✨ Retrouvez des exemples et des modèles de feuille de route dans la [galerie Architecture de référence](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/section-roadmap)

### Interaction / Processus / Flux

- Capturer les étapes temporelles, les flux de données ou les interactions requis pour prendre en charge un processus
- Mettre en évidence et clarifier (avec la numérotation séquencée) l'ordre des aspects/propriétés

✨ Retrouvez des exemples et des modèles de diagrammes d'interaction, de processus et de flux dans la [galerie Architecture de référence](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/section-interaction-process-flow)

### Modèles de données / MER

- Capturer des entités (objets), des relations et des concepts pour des implémentations de métadonnées

✨ Recherchez des exemples et des modèles de modèle de données dans la [Galerie de modèles](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html) de données

Consultez des exemples de types de diagrammes dans la [Galerie d’architecture de référence](https://staging.architect.salesforce.com/diagrams) ou dans notre [Galerie de modèles de données dédiée](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html). Utilisez un modèle pour créer rapidement et aisément un diagramme adapté à votre cas d'utilisation.

## Étapes de création d'un diagramme :

- Définissez la **portée** du message que vous devez transmettre :

  - _Pensez à votre audience, aux propriétés/aspects que vous devez représenter, aux informations nécessaires pour capturer le message et à ce qui peut être exclu_

- Assurez-vous qu'il y a un **en-tête** avec un **titre** clair et une **description** concise et réfléchie qui capture l'objet, la portée et le message de votre diagramme

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-header.png" alt="Assurez-vous que l&apos;en-tête contient un titre clair et une description concise et réfléchie qui reflète l&apos;objet, la portée et le message de votre diagramme"></img>

- Utilisez des **cartes** pour capturer les propriétés (systèmes, concepts, entités, etc.)

- Capturer les détails des propriétés ou les principaux aspects / capacités si nécessaire dans **les attributs Carte**

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cards.png" alt="Attributs de carte"></img>

- Utilisez les **Connectors** pour représenter les relations nécessaires entre les propriétés de votre carte.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-connectors.png" alt="Connectors"></img>

- Incorporer des **icônes de carte** lorsque cela est utile, disponible et/ou approprié

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cardicons.png" alt="Icônes de carte"></img>

- Utilisez les **pieds de page** et les **icônes de pied de page** pour capturer d'autres aspects clés des propriétés

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-footerfootericons.png" alt="Icônes de pied de page"></img>

**Avertissement :** En raison d'une limitation actuelle avec Lucidchart, les icônes de pied de page dans les diagrammes créés à partir d'un modèle sont désancrées de la carte. Vous devrez réancrer les icônes en les faisant glisser vers le centre du pied de page.

Consultez la [page des composants standard](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/kit-of-parts) pour plus de détails et de bonnes pratiques.

**Vous avez des remarques ou des questions sur Salesforce Diagrams ?** Merci de nous faire part de vos commentaires [ici](https://docs.google.com/forms/d/e/1FAIpQLSe5RmVA2ZtpfGlR2u436FA4QN6QmJGdAWxtZ_AcRLMAH_US9Q/viewform?usp=sf_link).
