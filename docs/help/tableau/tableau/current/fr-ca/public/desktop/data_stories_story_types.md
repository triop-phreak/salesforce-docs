---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d18afe7756dabfc5cea0d37203a42a330c275860033171b2ee1bff3087c9d0b7
title: Choisir le bon type d’histoire pour votre histoire basée sur des données Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/data_stories_story_types.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/data_stories_story_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8aed81da65756e9806c153adc13a4d51dc409179e110a2ed48738cdf5533a5c3
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Choisir le bon type d’histoire pour votre histoire basée sur des données Tableau Desktop

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Lorsque vous [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_create.htm), il est important de choisir le bon type d’histoire pour vos données. Voulez-vous que votre histoire porte sur les tendances dans la durée? Ou voulez-vous que votre histoire porte sur deux valeurs que vous comparez? Pour vous aider à raconter la bonne histoire, cette rubrique décrit les différents types d’histoires, y compris un exemple de chaque type d’histoire.

## Continu

Les histoires continues sont préférables pour l’analyse des tendances ou des progrès au fil du temps.

Lorsque vous créez une histoire continue, elle comprend du contenu pour les performances, les segments, la volatilité et les courbes de tendance. L’histoire comprend également une analyse de contribution et une corrélation pour les histoires qui utilisent plus d’une dimension. Pour utiliser une histoire continue, votre feuille de calcul doit avoir :

- 1 dimension qui comporte entre 1 et 10 mesures
- 2 dimensions et jusqu’à 3 mesures

L’exemple suivant est une histoire continue pour un graphique en courbes comportant une seule dimension et plusieurs mesures :

![Trois graphiques en courbes avec un exemple d’histoire continue](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_continuous.png)

## Discret

Les histoires discrètes sont préférables pour comparer les valeurs et interpréter la distribution des données dans chaque valeur. Lorsque vous créez une histoire discrète, l’histoire porte sur la distribution et les groupes ou groupements de données. L’histoire comprend également une analyse de contribution pour les feuilles de calcul qui utilisent plusieurs dimensions.

Pensez à utiliser une histoire discrète lorsque vous le souhaitez :

- Interprétez les vecteurs de vos indicateurs clés de performance (ICP) dans les rapports de vente.
- Déterminez et interprétez rapidement les valeurs atypiques lors de la découverte des données.
- Déterminez les tendances qui ne sont pas facilement observables dans la visualisation lors de la réalisation d’un audit.
- Découvrez instantanément une information exploitable complexe pour l’analyse géographique.
- Identifiez et établissez les relations clés, par exemple, entre les ventes et les bénéfices.

Pour utiliser une histoire discrète, votre feuille de calcul doit avoir :

- 1 dimension qui comporte entre 1 et 10 mesures
- 2 dimensions et jusqu’à 3 mesures

L’exemple suivant est une histoire discrète pour un graphique à barres comportant une seule dimension et deux mesures :

![Un graphique à barres avec un exemple d’histoire discrète](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_discrete.png)

## Pourcentage de l’ensemble

Les histoires sur le pourcentage de l’ensemble sont préférables pour les graphiques à secteurs. Pour utiliser une histoire sur le pourcentage de l’ensemble, votre feuille de calcul doit avoir :

- 1 dimension
- 1 mesure

L’exemple suivant est une histoire sur le pourcentage de l’ensemble qui utilise un graphique à secteurs avec une seule dimension et une seule mesure :

![Un graphique à secteurs avec un exemple d’histoire sur le pourcentage de l’ensemble](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_percent.png)

## Nuage de points

Les histoires pour nuage de points sont préférables pour interpréter la relation entre deux mesures. Lorsque vous créez une histoire pour nuage de points, l’histoire porte sur la relation (régression) entre deux mesures. L’histoire porte également sur les groupes (groupements) dans les données, lorsqu’ils existent.

Pensez à utiliser une histoire pour nuage de points lorsque vous le souhaitez :

- Établissez des relations entre deux mesures pour identifier l’impact (analyse de régression).
- Déterminez et interprétez les valeurs atypiques qui sont au-dessus ou au-dessous des seuils définis.
- Analysez la façon dont vos données sont distribuées.

Pour utiliser une histoire pour nuage de points, votre feuille de calcul doit avoir :

- 1 dimension
- 2 ou 3 mesures

**Remarque :** lorsque vous créez votre histoire pour nuage de points, la première mesure que vous sélectionnez est traitée comme la variable indépendante et la seconde mesure est la variable dépendante.

L’exemple suivant est une histoire pour nuage de points qui utilise un nuage de points comportant une seule dimension et deux mesures :

![Un graphique à nuage de points comportant un exemple d’histoire à nuage de points](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_scatter.png)