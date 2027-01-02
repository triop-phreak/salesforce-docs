---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb0de2372e921301851e7b44ab74ed65d39dc6ddb18f64a5d4ed26c9621c22ad
title: Choisir le type d’histoire adapté à votre histoire basée sur des données Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/data_stories_story_types.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/data_stories_story_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06453ff4cdcfef4cf069cbb6274d14d33add88a17ec2ee2d064a545701409e7d
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Choisir le type d’histoire adapté à votre histoire basée sur des données Tableau Desktop

**Changements importants pour les Récits analytiques Tableau**

La fonction Récits analytiques de Tableau sera supprimée de Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (version 2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau Pulse optimisé par Tableau AI réinvente l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-ai)

Lorsque vous [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_create.htm), il est important de choisir le type d’histoire adapté à vos données. Voulez-vous que votre histoire couvre les tendances au fil du temps ? Ou préférez-vous baser votre histoire sur deux valeurs à comparer ? Pour vous aider à raconter l’histoire adaptée, cette rubrique décrit les différents types d’histoires, en prenant un exemple pour chaque type d’histoire.

## Continu

Les histoires continues sont particulièrement adaptées à l’analyse des tendances ou des progrès au fil du temps.

Lorsque vous créez une histoire continue, elle inclut un contenu pour les performances, les segments, la volatilité et les courbes de tendance. L’histoire comprend également une analyse de contribution et une corrélation pour les histoires qui utilisent plus d’une dimension. Pour utiliser une histoire continue, votre feuille de calcul doit contenir :

- 1 dimension contenant entre 1 et 10 mesures
- 2 dimensions et jusqu’à 3 mesures

L’exemple suivant est une histoire continue pour un graphique en courbes comportant une seule dimension et plusieurs mesures :

![Trois graphiques linéaires avec un exemple d’histoire continue](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_continuous.png)

## Discret

Les histoires discrètes sont particulièrement adaptées aux comparaisons de valeurs et à la compréhension de la répartition des données dans chaque valeur. Lorsque vous créez une histoire discrète, l’histoire inclut un contenu sur la répartition et les regroupements ou clusters dans les données. L’histoire, quant à elle, comprend une analyse de contribution pour les feuilles de calcul qui utilisent plusieurs dimensions.

Envisagez d’utiliser une histoire discrète lorsque vous souhaitez :

- Comprendre les moteurs de vos indicateurs de performance clés (KPI) dans les rapports de vente.
- Identifier et comprendre rapidement les valeurs atypiques lors de la découverte des données.
- Identifier les tendances qui ne sont pas facilement observables dans le visuel lors de la réalisation d’un audit.
- Découvrir instantanément des informations d’utilisation complexes pour l’analyse géographique.
- Identifier et énoncer les relations clés, par exemple, entre les ventes et les bénéfices.

Pour utiliser une histoire discrète, votre feuille de calcul doit avoir :

- 1 dimension contenant entre 1 et 10 mesures
- 2 dimensions et jusqu’à 3 mesures

L’exemple suivant est une histoire discrète pour un graphique à barres qui a une seule dimension et deux mesures :

![Un graphique à barres avec un exemple d’histoire discret](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_discrete.png)

## Pourcentage d’un ensemble

Les histoires sous forme de pourcentage d’un ensemble sont particulièrement adaptées aux graphiques à secteurs. Pour utiliser une histoire sous forme de pourcentage d’un ensemble, votre feuille de calcul doit avoir :

- 1 dimension
- 1 mesure

L’exemple suivant est un pourcentage de toute l’histoire qui utilise un graphique à secteurs avec une seule dimension et une seule mesure :

![Un graphique à secteurs avec un exemple de pourcentage de l’histoire entière](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_percent.png)

## Nuage de points

Les histoires en nuage de points sont particulièrement adaptées pour comprendre la relation entre deux mesures. Lorsque vous créez une histoire en nuage de points, l’histoire inclut un contenu sur la relation (régression) entre deux mesures. Et l’histoire inclut un contenu sur les groupes (clusters) dans les données, le cas échéant.

Envisagez d’utiliser une histoire en nuage de points lorsque vous souhaitez :

- Mettre en évidence les relations entre deux mesures pour identifier l’impact (analyse de régression).
- Identifier et comprendre les valeurs atypiques qui sont au-dessus ou en dessous des seuils définis.
- Analyser la répartition de vos données.

Pour utiliser une histoire en nuage de points, votre feuille de calcul doit avoir :

- 1 dimension
- 2 ou 3 mesures

**Remarque :** lorsque vous créez votre histoire de nuage de points, la première mesure que vous sélectionnez est traitée comme la variable indépendante et la seconde mesure est la variable dépendante.

L’exemple suivant est une histoire en nuage de points qui utilise un nuage de points comportant une seule dimension et deux mesures :

![Un diagramme en nuage de points avec un exemple d’histoire en nuage de points](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_scatter.png)