---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38e898cd3024af2da14b2ac2dac47ee7dc914faf82436798f3623c09c2e969d5
title: Utiliser Montre-moi pour démarrer une vue
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ed50d8eeef229d8491b667db804f08d9dffceac8a8a5959aa4f75cba2df0c55
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Utiliser Montre-moi pour démarrer une vue

Montre-moi permet de créer une vue basée sur les champs déjà utilisés dans la vue et sur ceux que vous avez sélectionnés dans le volet Données. Ouvrez Montre-moi en cliquant sur Montre-moi dans la barre d’outils ![Bouton Montre-moi dans la barre d’outils.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/environ_showmebutton.png).

## Démarrer une vue basée sur des champs que vous sélectionnez

Pour utiliser l’option Montre-moi, sélectionnez les champs que vous souhaitez analyser dans le volet Données puis sélectionnez le type de visualisation que vous souhaitez créer dans le volet Montre-moi. Tableau évalue automatiquement les champs sélectionnés et vous propose plusieurs types de vues appropriés pour ces derniers.

1. Dans le volet Données, sélectionnez les champs que vous souhaitez analyser. Maintenez la touche Ctrl enfoncée (touche Command sur un Mac) pour sélectionner plusieurs éléments.
    
    ![Un volet Données avec une liste de dimensions et de mesures.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/showme1_10.0.png)
2. Dans la barre d’outils, cliquez sur Montre-moi, puis sélectionnez le type de vue que vous souhaitez créer.
    
    ![Le menu d’aperçu de Montre-moi avec divers types de graphiques.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/showme3.png)
    
    Lorsque vous survolez chaque type de visualisation, une description indiquant les exigences minimales pour chaque type de visualisation s’affiche. Dans cet exemple, nous avons sélectionné des barres empilées.
3. Tableau crée automatiquement une vue des données.
    
    ![Graphiques à barres empilées illustrant les ventes et le profit dans les régions de 2011 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/showme2.png)

## Démarrer une vue basée sur des champs à partir de votre source de données

Depuis la version 25.2, Tableau peut vous aider à créer votre visualisation à l’aide des champs de votre source de données, même si votre feuille de calcul contient peu ou pas de données. Assurez-vous simplement que votre source de données est sélectionnée dans le volet Données.

Sélectionnez le type de visualisation que vous souhaitez créer, puis sélectionnez Choisissez pour moi.  
  
![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/showme_chooseforme.png)

Tableau crée automatiquement une visualisation à l’aide des champs de votre source de données. Vous pouvez faire glisser des champs dans la visualisation pour affiner davantage la vue.

## Créer un graphique en courbes avec Montre-Moi

Dans cet exemple, vous utiliserez Montre-Moi pour créer un graphique en courbes affichant le profit en fonction de la date.

1. Dans le volet Données, sélectionnez **\[Order Date\]** et **Profit**. Maintenez la touche Ctrl (touche Commande sur un Mac) enfoncée pendant la sélection des champs.
2. Cliquez sur Montre-Moi sur la barre d’outils pour afficher la fiche Montre-Moi, si elle n’est pas déjà affichée.
3. Dans le volet Montre-Moi, sélectionnez le type de vue suggéré par Tableau avec un contour orange.
    
    ![Volet « Montre-moi » avec un type de graphique en courbes sélectionné.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/example6c.png)
    
    Du fait qu’une dimension de date et qu’une mesure sont sélectionnées, Tableau vous suggère de créer une vue Ligne. Une ligne est souvent la manière optimale de mesurer le changement des valeurs dans le temps.

La vue ci-dessous affiche le graphique de résultats. Chaque point de la courbe représente la somme des profits pour l’année correspondante.

![Un graphique en courbes illustrant l’augmentation du profit au fil du temps.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/example6d_10.0.png)

Vous pouvez voir les points plus facilement en cliquant sur le bouton Afficher les étiquettes de repère dans la barre d’outils.

![Un graphique en courbes qui illustre la croissance du profit au fil du temps avec des points de données étiquetés avec le profit en dollars.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/example6e_10.0.png)

## Créer un nuage de points avec Montre-Moi

Dans cet exemple, vous allez utiliser l’option Montre-Moi pour créer un nuage de points et afficher les ventes et les profits pour chaque produit et chaque client.

1. Dans le volet Données, sélectionnez les champs de dimensions **Customer Name** et **Product Name**, ainsi que les champs de mesures **Profit** et **Sales**. Pour sélectionner plusieurs champs, maintenez la touche Ctrl (ou la touche Commande sur un Mac) à mesure que vous cliquez sur les champs.
2. Cliquez sur Montre-moi dans la barre d’outils.
3. Sélectionnez le type de graphique de nuage de points de Montre-Moi.
    
    ![Volet « Montre-moi » avec sélection d’un type de graphique en nuage de points.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/example7c.png)

Tableau crée un nuage de points à l’aide des champs sélectionnés. Vous pouvez faire glisser des champs dans la visualisation pour affiner davantage la vue.

![Un nuage de points illustrant la corrélation entre le profit et les ventes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/example7d_10.0.png)