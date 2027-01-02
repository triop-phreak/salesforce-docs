---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d1206def85cdb4683163b1aaa30e290e995867fa81039f4b256cda4c25891ae
title: Création d’une prévision
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e23b77b69b12351f271c7e194fd9f7a95b1b850e6f8356e7cb13d6ab6128963
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Créer une prévision

Pour que vous puissiez créer une prévision, votre vue doit utiliser au moins une dimension de type date et une mesure.

Pour activer la prévision, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur la visualisation et choisissez Prévision > Afficher la prévision ou Analyse >Prévision >Afficher la prévision.

Chacun des exemples suivants indique la structure qui prend en charge une prévision.

- Le champ pour lequel vous souhaitez créer une prévision est sur l’étagère Lignes et un champ de date continue se trouve sur l’étagère Colonnes.
- Le champ pour lequel vous souhaitez créer une prévision est sur l’étagère Colonnes et un champ de date continue se trouve sur l’étagère Lignes.
- Le champ pour lequel vous souhaitez créer une prévision est soit sur l’étagère Lignes, soit sur l’étagèreColonnes et des dates discrètes se trouvent sur l’étagère Lignes ou Colonnes. Au moins l’un des niveaux de date inclus doit être Année.
- Le champ pour lequel vous souhaitez créer une prévision se trouve sur la fiche Repères et un champ de date continue ou discrète est défini sur les Lignes, les Colonnes ou les Repères.

**Remarque :** vous pouvez également créer une prévision en l’absence de dimension de date si la vue qui affiche des valeurs de nombres entiers comporte une dimension. Voir [Prévisions en l’absence de date dans la vue](https://help.tableau.com/current/public/desktop/fr-ca/forecast_no_date.htm).

Si la prévision est activée, Tableau visualise les valeurs estimées de la mesure à l’avenir, en plus des valeurs historique réelles. Par défaut, les valeurs estimées sont affichées dans la même couleur que celle des données d’historique, mais dans une teinte plus claire.

![Un graphique en courbes illustrant les tendances des ventes de 2011 à 2016.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/forecast.png)

## Intervalles de prédiction

La zone ombrée dans l’image ci-dessous affiche un interval de prédiction de 95 %. Cela signifie que le modèle a déterminé qu’il y a avait une probabilité de 95 % de voir la valeur des ventes apparaître dans la zone ombrée sur la période de prévision. Il est possible de configurer le centile du niveau de confiance des bandes de prédiction et de décider de la présence ou non de ces dernières dans la prévision. Pour ce faire, utilisez le paramètre Afficher les intervalles de prédiction dans la boîte de dialogue Options de prévision :

![Un menu déroulant avec des options pour les intervalles de prédiction : 90 %, 95 % et 99 %.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/forecast_prediction_intervals.png)

Si vous ne souhaitez pas afficher les bandes de prédiction dans les prévisions, décochez la case. Pour définir l’intervalle de prédiction, sélectionnez l’une des valeurs ou saisissez une valeur personnalisée. Plus le centile de niveau de confidence défini est faible, plus les bandes de prédiction sont étroites.

L’affichage de vos intervalles de prédiction dépend du type de repère de prévision :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Type de repère de prévision</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Intervalles de prédiction affichés à l’aide de</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ligne</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Bandes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Forme, carré, cercle, barres ou camembert</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Pointillés</td></tr></tbody></table>

Dans l’exemple suivant, les données de prévision sont indiquées par des cercles ombrés plus clairs, et les intervalles de prédiction par des lignes finissant en pointillé :

![Un nuage de points affichant le profit généré par les ventes pour les exercices financiers 2010 à 2015.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/forecast_scatterplot.png)

## Amélioration de prévisions

Pour chaque valeur de prévision, pensez à vérifier la qualité de votre prévision : pour ce faire, faites glisser une autre instance de la mesure de prévision à partir du volet Données vers l’étagère Détails sur la fiche Repères, puis, après avoir cliqué avec le bouton droit de la souris sur le champ afin d’ouvrir le menu contextuel, choisissez l’une des options disponibles :

![Un menu déroulant qui affiche les options permettant de modifier la formule de prévision, d’afficher les résultats de prévision et de contrôler l’infobulle.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ForecastEnhance2.png)

Pour une description complète de ces options, consultez [Résultats des champs de prévisions](https://help.tableau.com/current/public/desktop/fr-ca/forecast_field_results.htm).

Vous pouvez répéter le processus pour ajouter des types de résultats supplémentaires pour chaque valeur prévisionnelle. Consultez "Modification du type de résultat prévisionnel" dans [Résultats des champs de prévisions](https://help.tableau.com/current/public/desktop/fr-ca/forecast_field_results.htm) pour obtenir des informations sur la modification du type de résultat.

En ajoutant de tels types de résultats à l’étagère Détails, vous ajoutez des informations sur la prévision au niveau des infobulles de tous les repères qui dépendent de données de prévision.

![Une infobulle de prévision pour le mois d’avril 2015 présente des ventes de 54 753 $.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ForecastEnhance.png)