---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e12e394dfd1f4d69b87e430019790a4bcb5dee6265615eaa6fefe48a45efd224
title: Créer des cartes mettant en surbrillance des groupements visuels de données dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e6fb6ebb2e9338c1c3916b802cdb5612e2d7542793fd50bb43328beb345f1f6
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des cartes mettant en surbrillance des groupements visuels de données dans Tableau

Dans Tableau Desktop, vous pouvez créer des cartes qui vous aident à repérer les groupements visuels, comme dans l’exemple ci-dessous. Ces types de cartes sont appelés des cartes de point de distribution.

Les cartes de point de distribution sont efficaces pour illustrer la manière dont les emplacements de vos points de données sont répartis.

Cette rubrique montre comment créer une carte de point de distribution à l’aide d’un exemple. Suivez l’exemple ci-dessous pour apprendre comment configurer votre source de données et créer la vue adaptée à une carte de point de distribution.

![Une carte avec des points de données ponctuels regroupés dans l’est des États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pointdistribution_maps1.png)

## Votre source de données

Pour que vous puissiez créer une carte de point de distribution, votre source de données doit inclure les types d’information suivants :

- Coordonnées de latitude et de longitude pour toutes vos positions géographiques.

Par exemple, le tableau suivant est un aperçu de la source de données Hail (Grêle) qui est incluse dans l’[Exemple de classeur Tableau Créer des cartes de point de distribution](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) sur Tableau Public. Il contient des colonnes pour les coordonnées de latitude et de longitude pour les tempêtes de grêle aux États-Unis entre 1955 et 2013.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101,5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38,5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92,5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89,6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39,2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39,5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90,0800</td></tr></tbody></table>

## Blocs de création de cartes de base

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Étagère Colonnes&nbsp;:</b></td><td><i>Longitude</i> (dimension continue, rôle géographique longitude attribué)</td></tr><tr><td><b>Étagère Lignes&nbsp;:</b></td><td><i>Latitude</i> (dimension continue, rôle géographique latitude attribué)</td></tr><tr><td><b>Type de repère&nbsp;:</b></td><td><i>Automatique</i></td></tr></tbody></table>

## Créer la vue de carte

Pour suivre cet exemple, téléchargez l’exemple de classeur Tableau [Créer des cartes de point de distribution](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) dans Tableau Public, et ouvrez-le dans Tableau Desktop.

1. Ouvrez une nouvelle feuille de calcul.
2. Vérifiez que le rôle géographique **Latitude** est affecté au champ Latitude, et le rôle géographique **Longitude** au champ Longitude.
    
    Pour plus d’informations, consultez [Affecter un rôle géographique à un champ](https://help.tableau.com/current/public/desktop/fr-ca/maps_geographicroles.htm#AssignRole).
3. Dans le volet Données, double-cliquez sur **Latitude** et **Longitude** pour les ajouter à la vue.
    
    Les champs Latitude et Longitude sont ajoutés aux étagères Colonnes et Lignes, et une vue de carte comportant un point de données est créée.
    
    ![Une carte des États-Unis avec un point bleu pour marquer le Missouri.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pointdistribution_maps2.png)
4. Dans l’étagère Colonnes, faites un clic droit sur **Longitude** et sélectionnez Dimension.
    
    ![Un menu déroulant avec des options pour filtrer, mettre en forme et modifier la dimension de la longitude moyenne.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pointdistribution_maps3.png)
5. Dans l’étagère Lignes, faites un clic droit sur **Latitude** et sélectionnez Dimension.
    
    La vue de carte est mise à jour avec chaque emplacement de votre source de données.
    
    **Remarque :** vous devrez peut-être appliquer un filtre à certains points de données de la vue.
6. Sur la fiche Repères, cliquez sur Taille, et déplacez le curseur vers la gauche.
    
    ![Barre de défilement de la taille de la fiche Repères.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pointdistribution_maps4.png)

Votre carte de point de distribution est maintenant terminée. Un point de données pour chaque emplacement dans votre source de données est maintenant tracé sur la carte (moins ceux que le filtre a exclus de la vue). Vous pouvez maintenant voir que la majorité de tempêtes de grêle a lieu sur la moitié Est des États-Unis.

![Une carte des États-Unis avec des repères bleus indiquant les points de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pointdistribution_maps5.png)

## Voir également :

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm)

[Créer des cartes qui affichent des valeurs quantitatives dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_howto_symbol.htm)