---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66a8b0f80a0b0c9c6f9e76617d91305be04d8689df33b386862fabdd4cd343c1
title: Cartographie dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/maps_build.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/maps_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a83c64b40baa0182e5600896e3fa789495922ad34f36b995c570d68baeabc769
description: Understand mapping concepts and the types of maps you can build in Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Concepts de cartographie dans Tableau

Si vous souhaitez analyser vos données de manière géographique, vous pouvez tracer vos données sur une carte dans Tableau. Cette rubrique explique pour quelles raisons et dans quels cas placer vos données sur une visualisation de carte. Elle décrit également certains types de cartes que vous pouvez créer dans Tableau, avec des liens vers les rubriques qui démontrent comment créer chacune d’elles.

Si vous découvrez les cartes dans Tableau, c’est un bon point de départ pour commencer votre apprentissage.

## Pourquoi placer vos données sur une carte?

De nombreuses raisons peuvent vous amener à placer vos données sur une carte. Votre source de données contient-elle des données d’emplacement? Ou vous pensez peut-être qu’une carte pourrait vraiment faire ressortir vos données? Ces deux raisons peuvent vous inciter à créer une visualisation de carte, mais il est important de garder à l’esprit que les cartes, comme tout type de visualisation, répondent à un objectif spécifique : elles répondent à des questions d’ordre spatial.

Vous créez une carte dans Tableau parce que vous avez une question d’ordre spatial, et vous avez besoin d’utiliser une carte pour comprendre les tendances ou les schémas dans vos données.

Mais qu’est-ce qu’une question d’ordre spatial? En voici quelques exemples :

- Dans quel état trouve-t-on le plus de marchés de producteurs?
- Quelles sont les régions des États-Unis affichant le taux d’obésité le plus élevé?
- Quelle est la station de métro la plus fréquentée sur les lignes de métro de ma ville?
- Vers quelles régions les tempêtes se déplacent-elles dans la durée?
- Dans quelles stations les personnes prennent-elles et retournent-elles des vélos dans le cadre du programme de vélos en libre service?

Ce sont toutes des questions d’ordre spatial. Par contre, une carte est-elle le meilleur moyen de répondre à ces questions?

## Quand utiliser une carte pour présenter vos données?

Si vous avez une question d’ordre spatial, une vue de carte peut être un moyen très efficace d’y répondre. Mais cela n’est pas nécessairement toujours le cas.

Prenons par exemple la première question dans la liste précédente : Dans quel état trouve-t-on le plus de marchés de producteurs?

Si vous aviez une source de données comportant une liste des marchés fermiers par Région, vous pourriez créer une vue comme celle affichée ci-dessous. Pouvez-vous facilement faire la différence entre New York et la Californie? Quel État a le plus de marchés fermiers?

![Carte des États-Unis avec des cercles représentant les marchés fermiers dans chaque région.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/maps_build3.1.png)

Que diriez-vous de créer plutôt un graphique à barres? Est-il maintenant facile de repérer l’État qui a le plus de marchés fermiers?

![Graphique à barres représentant les marchés fermiers dans chaque région des États-Unis.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/maps_build4.1.png)

L’exemple ci-dessus illustre bien le cas où un type de visualisation différent pourrait mieux répondre à une question d’ordre spatial qu’une carte.

Donc, comment savoir s’il est préférable d’utiliser une vue de carte?

Une règle pratique consiste à vous demander si vous pourriez répondre ou non à votre question plus rapidement, ou plus facilement avec une autre visualisation. Si la réponse est oui, alors une vue de carte n’est peut-être pas la visualisation la plus adaptée pour les données que vous utilisez. Si la réponse est non, prenez les éléments suivants en compte :

Les cartes qui répondent efficacement à des questions affichent une représentation à la fois appropriée et attractive des données. En d’autres termes : les données ne sont pas trompeuses, et la carte est attractive.

Si votre carte est attractive, mais que les données sont trompeuses ou peu informatives, vous courez le risque que les utilisateurs interprètent vos données de manière erronée. C’est pourquoi il est important de créer des cartes qui représentent vos données de manière précise aussi bien qu’attractive.

## Quels types de carte peut-on créer dans Tableau?

Avec Tableau, vous pouvez créer les types de carte courants suivants :

- [Cartes avec symboles proportionnels](#Proportional)
- [Cartes choroplèthes (cartes pleines)](#Choropleth)
- [Cartes de point de distribution](#Point)
- [Carte de densité (cartes thermiques)](#Density)
- [Cartes de flux (cartes de trajets)](#Flow)
- [Cartes en toile d’araignée (cartes origine-destination)](#Spider)

### Cartes avec symboles proportionnels

Les cartes avec symboles proportionnels sont très adaptées lorsqu’il s’agit d’afficher des données quantitatives pour des emplacements individuels. Par exemple, vous pouvez tracer les tremblements de terre dans le monde et les dimensionner en fonction de leur magnitude.

Pour plus d’informations sur les cartes avec symboles proportionnels, et pour savoir comment les créer dans Tableau, consultez [Créer des cartes qui affichent des valeurs quantitatives dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps_howto_symbol.htm).

![Une carte qui affiche les épicentres de séismes et les limites des plaques tectoniques.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/maps_symbol6.png)

### Cartes choroplèthes (cartes pleines)

Également appelées cartes pleines dans Tableau, les cartes choroplèthes sont idéales pour afficher des données de rapport. Par exemple, si vous souhaitez afficher les taux d’obésité pour tous les comtés des États-Unis, vous pouvez envisager de créer une carte choroplèthe pour voir si vous pouvez repérer des tendances spatiales.

Pour plus d’informations sur les cartes choroplèthes et pour savoir comment les créer dans Tableau, consultez [Créer des cartes affichant un rapport ou des données agrégées dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps_howto_choropleth.htm).

![Une carte choroplèthe des États-Unis.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/choropleth_maps1.png)

### Cartes de point de distribution

Vous pouvez utiliser les cartes de point de distribution lorsque vous souhaitez afficher des emplacements approximatifs ou que vous recherchez des groupements visuels de données. Par exemple, si vous souhaitez voir où ont eu lieu les tempêtes de grêle aux États-Unis l’année passée, vous pouvez créer une carte de point de distribution pour voir si vous pouvez repérer des groupements.

Pour plus d’informations sur les cartes de point de distribution et pour apprendre à les créer dans Tableau, consultez [Créer des cartes mettant en surbrillance des groupements visuels de données dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps_howto_pointdistribution.htm).

![Carte de point de distribution aux États-Unis.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/maps_build7.png)

### Carte de densité (cartes thermiques)

Les cartes de densité, également appelées cartes thermiques, peuvent être utilisées lorsque vous souhaitez montrer une tendance pour des groupes visuels de données. Par exemple, pour rechercher les zones de Manhattan ayant le plus grand nombre de stations de taxis, vous pouvez créer une carte de densité pour voir les endroits les plus populaires.

Pour plus d’informations sur les cartes de densité et comment les créer dans Tableau, consultez [Créer des cartes de densité montrant les tendances ou la densité dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps_howto_heatmap.htm).

![Une carte de densité montrant les lieux d’embarquement et de débarquement pour les taxis à Manhattan.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/maps_symbol7.png)

[Retour en haut](#top2)

### Cartes de flux (cartes de trajets)

Vous pouvez utiliser des cartes de flux pour connecter des trajets sur une carte et voir l’évolution d’un phénomène sur la durée. Par exemple, vous pouvez suivre les trajectoires des principales tempêtes dans le monde sur une période donnée.

Pour plus d’informations sur les cartes de flux et pour savoir comment les créer dans Tableau, consultez [Créer des cartes affichant un trajet dans la durée dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps_howto_flow.htm).

![Carte de flux (ou carte de trajets) des États-Unis.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/maps_build8.png)

### Cartes en toile d’araignée (cartes origine-destination)

Vous pouvez utiliser une carte en toile d’araignée pour montrer l’interaction entre un emplacement d’origine et un ou plusieurs emplacements de destination. Par exemple, vous pouvez connecter des trajectoires entre des stations de métro pour les tracer sur une carte, ou vous pouvez suivre des parcours de vélo en libre service depuis une origine jusqu’à une ou plusieurs destinations.

Pour plus d’informations sur les cartes en toile d’araignée et pour savoir comment les créer dans Tableau, consultez [Créer des cartes affichant les trajets entre les origines et les destinations dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps_howto_origin_destination.htm).

![Groupe de lignes dans une carte en toile d’araignée.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/maps_build9.png)

![Une carte origine-destination avec des lignes bleues qui s’étendent à partir d’un point sur un littoral.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/spidermap1.png)

## Ressources pour vous aider à démarrer

Avant de vous lancer dans la création de vues comportant des cartes dans Tableau, passez en revue certaines des ressources suivantes.

### Insérer vos données géographiques dans Tableau

- [Créer des cartes Tableau à partir de fichiers de données spatiales](https://help.tableau.com/current/pro/desktop/fr-ca/maps_shapefiles.htm) si vous utilisez des fichiers de formes Esri, des tables Mapinfo ou des fichiers KML, commencez ici.
- [Géocoder les lieux que Tableau ne reconnaît pas et les tracer sur une carte](https://help.tableau.com/current/pro/desktop/fr-ca/custom_geocoding.htm) : si vous avez des données non reconnues par Tableau, commencez ici.
- [Fusionner des données géographiques](https://help.tableau.com/current/pro/desktop/fr-ca/maps_customgeocode_ex_datablend.htm) si vous souhaitez fusionner des données géographiques avec une autre source de données, commencez ici.

### Mettre en forme vos champs géographiques

- [Affecter des rôles géographiques](https://help.tableau.com/current/pro/desktop/fr-ca/maps_geographicroles.htm) : une fois que vous avez intégré vos données géographiques dans Tableau, vous devez les mettre en forme afin de pouvoir les utiliser dans Tableau.

## Voir également

[Exercices d’entraînement : Créer une vue de carte](https://help.tableau.com/current/pro/desktop/fr-ca/buildexamples_maps.htm)

[Personnaliser l’aspect de votre carte](https://help.tableau.com/current/pro/desktop/fr-ca/maps_options.htm)

[Utiliser des cartes Mapbox](https://help.tableau.com/current/pro/desktop/fr-ca/maps_mapsources_mapbox.htm)

[Utiliser les serveurs WMS (Web Map Service)](https://help.tableau.com/current/pro/desktop/fr-ca/maps_mapsources_wms.htm)