---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 808851fec87540068d893e1c8fcad7670a9224b74903dc283b70b972617bfce2
title: Modifier les niveaux de dates
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79de5eaf15f24b1d07560f9d9d50910508b310e8d5f7b9503a063eaeb7c509e2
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

![Sélectionnez un niveau de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/date_level_selection.gif)

**En savoir plus :** Pour des concepts connexes sur les dates, consultez [Dates in Tableau make me want to tear my hair out!](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) dans le blogue [VizPainter](https://vizpainter.com/) par le visionnaire Tableau, Josh Milligan. Pour une démonstration approfondie du fonctionnement des parties de date et des valeurs de date, visionnez la présentation vidéo gratuite [Les meilleures analyses de tous les temps : à la conquête des calculs de dates](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations) (58 minutes).

Dans Tableau Desktop, les sources de données cube (multidimensionnelles) sont uniquement prises en charge par Windows. Pour des dates multidimensionnelles (cube), les niveaux disponibles dans le menu contextuel sont donnés par les niveaux définis dans la hiérarchie de dates.

## Paramètres du niveau de date

Les paramètres du niveau de date sont organisés par sections pour les parties de date et les valeurs de date.

Les parties de date vous donnent des données agrégées au niveau d’une partie spécifique d’une date. Par exemple, le mois de mai pour n’importe quelle année ou le huitième jour de n’importe quel mois.

![menu déroulant avec les options de date suivantes mises en surbrillance : année, trimestre, mois, jour, etc.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/date_level_date_part.png)

_Parties de date_

Les valeurs de date vous fournissent la date réelle, tronquée à un niveau spécifique, tel que mai 2015 ou 8 mai 2015.

![menu déroulant avec les valeurs de date suivantes mises en surbrillance : année, trimestre, mois, numéro de semaine, jour, etc.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/date_level_date_value.png)

Valeurs de date (aussi appelées dates tronquée)

Pour obtenir le niveau de détail le plus granulaire, également connu sous le données au niveau des lignes ou au niveau de l’enregistrement, vous pouvez sélectionner Date exacte.

![menu déroulant avec l’option de date exacte en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/date_level_exact.png)

Date exacte

Lorsque vous sélectionnez un niveau spécifique, Tableau effectue un calcul sur le champ de date. Supposons qu’une ligne spécifique de votre source de données comporte l’entrée de date 23/01/16. L’année est 2016, le trimestre est 1, car le mois de janvier se trouve dans le premier trimestre, et le numéro de semaine est 4, car le 23 janvier tombe la 4 ème semaine.

Le mode de calcul du niveau de date dépend des propriétés de date configurées pour la source de données. Pour plus d’informations, consultez [Propriétés de date pour une source de données](https://help.tableau.com/current/public/desktop/fr-ca/date_properties.htm).

**Remarque :** tous les niveaux de date ne sont pas toujours pertinents. Par exemple, si le format de la date n’inclut pas d’informations temporelles telles que l’heure, la minute ou la seconde, ces options n’ajoutent aucune donnée à votre vue.

## Utiliser plusieurs niveaux de date dans la même visualisation

Vous pouvez utiliser simultanément des dates de différents niveaux de détail. Pour ce faire, cliquez sur la commande ![Un symbole plus.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/symbol_plusminus.png) d’un champ de date dans la vue. Cette opération est connue comme l’exploration de la hiérarchie d’une date. Par exemple, si vous explorez un champ de date discret YEAR(Order Date), Tableau ajoute un deuxièeme champ à droite de la date initiale, QUARTER(Order Date). Vous pouvez continuer à descendre dans une hiérarchie jusqu’à atteindre la granularité la plus fine disponible pour le champ de date.

Vous pouvez également faire glisser les champs de dates plusieurs fois sur l’étagère Lignes ou Colonnes afin de les imbriquer et de les inspecter à différents niveaux de détail.

Par exemple, cette vue descend à partir du niveau Année pour afficher également le niveau Trimestre.

![Un graphique en courbes affichant le profit et les ventes par trimestre de 2012 à 2015.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dates_3.png)

En supprimant l’un des champs de date, puis en sélectionnant Mois dans le menu contextuel du champ de date restant, vous pouvez consulter chaque mois pour toutes les années.

![Un graphique en courbes qui affiche le profit et les ventes par mois.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dates_4.png)

Pour afficher une granularité encore plus fine, sélectionnez Mois dans la section inférieure et continue du menu contextuel du champ.

![Un menu contextuel du champ avec des options pour filtrer les données par mois, par trimestre, par année, etc.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dates_4point5.png)

Tableau affiche alors les dates sur plusieurs années disponibles, à un niveau de granularité mois par mois.

![Un graphique en courbes qui affiche les tendances du profit et des ventes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dates_5.png)