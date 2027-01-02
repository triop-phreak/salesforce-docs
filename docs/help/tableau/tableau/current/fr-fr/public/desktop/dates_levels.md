---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a76bd19b9fcdcf29a19c07ee3b9157e66a74538301989266c6d154434f9b9542
title: Modifier les niveaux de dates
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84096881af14f98209d83ee171ce0dca143cc9d9c348290b3ce674c647867f6f
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Modifier les niveaux de dates

Pour modifier le niveau de date d’un champ, faites-le glisser sur Lignes ou Colonnes (ou une autre étagère), cliquez sur son menu contextuel, puis sélectionnez un niveau.

Chaque niveau dispose d’un aperçu pour indiquer l’effet du réglage.

![Sélectionner un niveau de données.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/date_level_selection.gif)

**En savoir plus**  : pour des concepts connexes sur les dates, voir [Les dates dans Tableau me donnent du fil à retordre](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) dans le blog [VizPainter](https://vizpainter.com/) par Tableau Zen Master, Josh Milligan. Pour une démonstration approfondie du fonctionnement des parties de date et des valeurs de date, visionnez la présentation vidéo gratuite [Les meilleures analyses de tous les temps : à la conquête des calculs de dates](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations) (58 minutes).

Dans Tableau Desktop, les sources de données de type cube (multidimensionnelles) sont uniquement prises en charge par Windows. Pour des dates multidimensionnelles (cube), les niveaux disponibles dans le menu contextuel sont donnés par les niveaux définis dans la hiérarchie de dates.

## Paramètres du niveau de date

Les paramètres du niveau de date sont organisés par sections pour les parties de date et les valeurs de date.

Les parties de date vous donnent des données agrégées au niveau d’une partie spécifique d’une date. Par exemple, le mois de mai pour n’importe quelle année ou le huitième jour de n’importe quel mois.

![menu déroulant avec les options de date suivantes mises en surbrillance : année, trimestre, mois, jour, etc.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/date_level_date_part.png)

_Parties de date_

Les valeurs de date vous fournissent la date réelle, tronquée à un niveau spécifique, tel que mai 2015 ou 8 mai 2015.

![menu déroulant avec les valeurs de date suivantes mises en surbrillance : année, trimestre, mois, numéro de semaine, jour, etc.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/date_level_date_value.png)

Valeurs de date (aussi appelées dates tronquée)

Pour obtenir le niveau de détail le plus granulaire, également connu sous le données au niveau des lignes ou au niveau de l’enregistrement, vous pouvez sélectionner Date exacte.

![menu déroulant avec l’option de date exacte en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/date_level_exact.png)

Date exacte

Lorsque vous sélectionnez un niveau spécifique, Tableau effectue un calcul sur le champ de date. Supposons qu’une ligne spécifique de votre source de données comporte l’entrée de date 23/01/16. L’année est 2016, le trimestre est 1, car le mois de janvier se trouve dans le premier trimestre, et le numéro de semaine est 4, car le 23 janvier tombe la 4 ème semaine.

Le mode de calcul du niveau de date dépend des propriétés de date configurées pour la source de données. Pour plus d’informations, consultez [Propriétés de date pour une source de données](https://help.tableau.com/current/public/desktop/fr-fr/date_properties.htm).

**Remarque :** tous les niveaux de date ne sont pas toujours pertinents. Par exemple, si le format de date ne comprend pas d’informations telles que les heures, les minutes ou les secondes, la sélection de l’une de ces options ne permettra pas d’ajouter des données à votre vue.

## Utiliser plusieurs niveaux de date dans la même visualisation

Vous pouvez utiliser simultanément des dates de différents niveaux de détail. Vous procédez ainsi en cliquant sur la commande ![Un symbole Plus.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/symbol_plusminus.png) dans un champ de date de la vue. Cette opération est connue comme l’exploration de la hiérarchie d’une date. Par exemple, si vous explorez un champ de date discret YEAR(Order Date), Tableau ajoute un second champ à droite de la date initiale, QUARTER(Order Date). Vous pouvez continuer à descendre dans une hiérarchie jusqu’à atteindre la granularité la plus fine disponible pour le champ de date.

Vous pouvez également faire glisser les champs de dates plusieurs fois sur l’étagère Lignes ou Colonnes afin de les imbriquer et de les inspecter à différents niveaux de détail.

Par exemple, la vue ci-dessous descend à partir du niveau Année pour afficher également le niveau Trimestre.

![Un graphique en courbes affichant le profit et les ventes par trimestre de 2012 à 2015.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dates_3.png)

En supprimant l’un des champs de dates, puis en sélectionnant Mois dans le menu contextuel des champs de date restants, vous pouvez examiner chaque mois à l’échelle de toutes les années.

![Un graphique en courbes qui affiche le profit et les ventes par mois.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dates_4.png)

Pour afficher une granularité encore plus fine, sélectionnez Mois dans la section inférieure et continue du menu contextuel du champ.

![Un menu contextuel de champ avec des options pour filtrer les données par mois, trimestre, année, etc.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dates_4point5.png)

Tableau affiche alors les dates sur plusieurs années disponibles, à un niveau de granularité mois par mois.

![Un graphique en courbes qui affiche les tendances du profit et des ventes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dates_5.png)