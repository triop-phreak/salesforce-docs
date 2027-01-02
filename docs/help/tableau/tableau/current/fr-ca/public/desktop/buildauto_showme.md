---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f98b4605b329bd399d7d35642355a5a46d5d797c8f556b4836745aaec9b4098
title: Utiliser Montrez-moi pour démarrer une vue
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e796c3075b20e1c93880d2b0ccb168982b34adec86afc09aca95c48cae3a2860
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Utiliser Montrez-moi pour démarrer une vue

Montrez-moi permet de créer une vue basée sur les champs déjà utilisés dans la vue et sur ceux que vous avez sélectionnés dans le volet Données. Ouvrez Montrez-moi en cliquant sur Montrez-moi dans la barre d’outils ![Bouton « Montrez-moi » de la barre d’outils.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/environ_showmebutton.png).

## Démarrer une vue basée sur des champs que vous sélectionnez

Pour utiliser « Montrez-moi », sélectionnez les champs que vous souhaitez analyser dans le volet Données, puis sélectionnez le type de visualisation que vous souhaitez créer dans le volet « Montrez-moi ». Tableau évalue automatiquement les champs sélectionnés et vous propose plusieurs types de vues appropriés pour ces derniers.

1. Dans le volet Données, sélectionnez les champs que vous souhaitez analyser. Maintenez la touche Ctrl enfoncée (touche Command sur un Mac) pour sélectionner plusieurs éléments.
    
    ![Un volet Données avec une liste de dimensions et de mesures.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/showme1_10.0.png)
2. Dans la barre d’outils, cliquez sur Montrez-moi, puis sélectionnez le type de vue que vous souhaitez créer.
    
    ![Le menu Aperçu de « Montrez-moi » avec divers types de graphiques.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/showme3.png)
    
    Lorsque vous survolez un type de visualisation, il s’affiche une description avec les exigences minimales pour chaque type de visualisation. Dans cet exemple, nous avons sélectionné des barres empilées.
3. Tableau crée automatiquement une vue des données.
    
    ![Graphiques à barres empilées illustrant les ventes et le profit réalisés dans les zones géographiques de 2011 à 2014.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/showme2.png)

## Démarrer une vue basée sur des champs de votre source de données

Depuis la version 25.2, Tableau facilite la création de votre visualisation à l’aide des champs de votre source de données, même si votre feuille de calcul contient peu ou pas de données. Assurez-vous simplement que votre source de données est sélectionnée dans le volet Données.

Sélectionnez le type de visualisation que vous souhaitez créer, puis sélectionnez Choisir pour moi.  
  
![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/showme_chooseforme.png)

Tableau crée automatiquement une visualisation à l’aide des champs de votre source de données. Vous pouvez faire glisser les champs dans la visualisation pour affiner davantage la vue.

## Créer un graphique en courbes avec « Montrez-moi »

Dans cet exemple, vous utiliserez Montrez-moi pour créer un graphique en courbes affichant le profit en fonction de la date.

1. Dans le volet Données, sélectionnez **\[Order Date\]** et **Profit**. Maintenez la touche Ctrl (touche Commande sur un Mac) enfoncée pendant la sélection des champs.
2. Cliquez sur Montrez-moi sur la barre d’outils pour afficher la fiche Montrez-moi, si elle n’est pas déjà affichée.
3. Dans le volet Montrez-moi, sélectionnez le type de vue suggéré par Tableau avec un contour orange.
    
    ![Volet « Montrez-moi » avec un type de graphique en courbes sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/example6c.png)
    
    Du fait qu’une dimension de date et qu’une mesure sont sélectionnées, Tableau vous suggère de créer une vue Ligne. Une ligne est souvent la manière optimale de mesurer le changement des valeurs dans le temps.

La vue ci-dessous affiche le graphique de résultats. Chaque point de la courbe représente la somme des profits pour l’année correspondante.

![Un graphique en courbes illustrant l’augmentation du profit au fil du temps.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/example6d_10.0.png)

Vous pouvez voir les points plus facilement en cliquant sur le bouton Afficher les étiquettes de repère dans la barre d’outils.

![Un graphique en courbes qui illustre l’évolution du profit au fil du temps avec des points de données étiquetés avec les profits en dollars.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/example6e_10.0.png)

## Créer un nuage de points avec « Montrez-moi »

Dans cet exemple, vous allez utiliser Montrez-moi pour créer un nuage de points pour afficher les ventes et profits par produit et par client.

1. Dans le volet Données, sélectionnez les champs de dimensions **Nom du client** et **Nom du produit**, ainsi que les champs de mesures **Profit** et **Ventes**. Pour sélectionner plusieurs champs, maintenez la touche Ctrl (ou la touche Commande sur un Mac) à mesure que vous cliquez sur les champs.
2. Cliquez sur Montrez-moi dans la barre d’outils.
3. Sélectionnez le type de graphique de nuage de points de Montrez-moi.
    
    ![Volet « Montrez-moi » avec un type de nuage de points sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/example7c.png)

Tableau crée un nuage de points à l’aide des champs sélectionnés. Vous pouvez faire glisser les champs dans la visualisation pour affiner davantage la vue.

![Un nuage de points illustrant la corrélation entre le profit et les ventes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/example7d_10.0.png)