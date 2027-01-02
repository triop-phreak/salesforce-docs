---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5cdaede6c23cf4ea5158453ca97b87a384eedf9050d9d45458c32cfd2ed96fa
title: "Configurer les paramètres des Récits analytiques Tableau : Narration"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1e22bf444ff599d6a3d1c84a98ec3f78882e8f151fb0f618e249f8d115347d2
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Configurer les paramètres des Récits analytiques Tableau : Narration

**Changements importants pour les Récits analytiques Tableau**

La fonction Récits analytiques de Tableau sera supprimée de Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (version 2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau Pulse optimisé par Tableau AI réinvente l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-ai)

Vous pouvez personnaliser les paramètres narratifs de votre histoire basée sur des données Tableau. Plus précisément, vous pouvez spécifier la verbosité et le niveau de détail analytique de votre histoire, et vous pouvez ajouter des termes uniques à vos données. Ces paramètres vous aident à écrire une histoire qui parle le langage approprié et utilise le niveau de détail adapté à votre tableau de bord.

## Définir la verbosité

La verbosité spécifie la longueur et le degré de détails analytiques écrits dans votre histoire. Si vous choisissez une verbosité élevée, votre histoire a des informations plus longues avec une analyse plus analytique. Si vous choisissez une verbosité faible, votre histoire sera plus concise avec moins de détails.

Si vous autorisez les observateurs à modifier la verbosité, les observateurs des tableaux de bord publiés peuvent modifier le niveau de verbosité dans l’objet Histoire basée sur des données. Cette fonction est utile lorsque votre tableau de bord est utilisé par un public plus large avec des observateurs qui recherchent différents niveaux de détails de votre histoire.

## Définir les explorations hiérarchiques

Une exploration hiérarchique comprend deux dimensions, et les explorations hiérarchiques décrivent les chiffres associés à chaque dimension de votre tableau de bord.

Supposons que vous disposiez d’un tableau de bord contenant les ventes mensuelles par catégorie de produits. Votre histoire est configurée pour écrire à la fois sur les dimensions **Temps** et **Catégorie**. Dans ce cas, cette histoire inclut des informations exploitables pour chaque catégorie qui décrit ses performances dans et à travers la dimension **Temps**.

En définissant le nombre maximal d’explorations hiérarchiques, vous pouvez contrôler le nombre d’informations incluses dans votre histoire. Les informations détaillées sont également classées en fonction de la signification attribuée aux caractéristiques de mesure. Au fur et à mesure que le nombre d’explorations hiérarchiques est réduit, les mesures les moins performantes (mesures affectées d’une signification Mauvais) sont éliminées.

## Ajouter des termes de dimension

En ajoutant des termes, vous pouvez définir la manière dont chacune de vos mesures et dimensions est étiquetée et référencée dans votre histoire.

1. [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_create.htm).
2. Depuis votre tableau de bord, cliquez sur l’icône Paramètres dans le coin supérieur gauche de votre objet Histoire basée sur des données.
3. Dans la boîte de dialogue Histoire basée sur des données, cliquez sur l’onglet Narration.
4. Développez la dimension pour voir comment elle sera écrite au singulier et au pluriel.
5. Cliquez sur Ajouter un terme pour ajouter une autre variation à utiliser pour décrire votre dimension dans l’histoire.
6. Cliquez sur Enregistrer.

Votre histoire utilise (au hasard) les termes que vous avez ajoutés lors de l’écriture d’une dimension.

## Gérer les étiquettes de mesure

Comme pour les dimensions, vous pouvez gérer les étiquettes utilisées pour les mesures de votre histoire.

1. Dans l’onglet Narration, développez la mesure pour voir son étiquette.
2. Saisissez la nouvelle étiquette que vous souhaitez utiliser pour votre mesure.
3. Cliquez sur Enregistrer.