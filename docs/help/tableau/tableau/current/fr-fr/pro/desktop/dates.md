---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 042eab4946194aaefc71cd6b766c5561fa03f30a5c7d3f56606218c5514c8525
title: Dates et heures
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/dates.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffc675ab75c4f86f85c238442f1dd69f24f9025176b0ef65ec9ec80eefc8be31
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Dates et heures

Dans Tableau, l’utilisation des dates diffère selon que vous utilisez une source de données relationnelle ou multidimensionnelle (cube). La section suivante expose les différences.

## Dates dans les sources de données relationnelles

Pour les sources de données relationnelles, les dates et les heures sont des dimensions et sont automatiquement identifiées par l’icône de date ![Icône Valeurs de date.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/symbol_date.png) ou de date-heure ![Valeurs de date et d’heure.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/symbol_datetime.png). Par exemple, les dimensions Date de commande et Date d’expédition d’une source de données Excel sont présentées ci-dessous.

![Volet Données avec deux champs sous la table de commandes mis en surbrillance : Date de commande et Date d’expédition.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dates_2.png)

Lorsque vous placez une date relationnelle sur une étagère, le nom du champ est automatiquement modifié afin de renvoyer le niveau de date par défaut. Tableau définit le niveau de date par défaut comme étant le niveau comportant plusieurs instances. Par exemple, si le champ de date comprend plusieurs années, le niveau par défaut sera année. Toutefois, si le champ de date contient des données pour une seule année mais inclut plusieurs mois, alors le niveau par défaut sera mois.

Si vous ne souhaitez pas que Tableau choisisse automatiquement un niveau de date et que vous préférez un champ continu, faites un clic droit (Ctrl-clic sur un Mac) sur le champ dans le volet Données et sélectionnez Convertir en valeur continue. La dimension s’affiche ensuite en vert dans le volet Données ; désormais, lorsque vous utilisez cette dimension dans une vue, elle est continue. Vous pouvez facilement revenir en arrière en sélectionnant Convertir en valeur discrète depuis le menu contextuel du champ dans le volet Données. Il est également possible de convertir un champ de la vue en champ continu pendant qu’il est sur une étagère en sélectionnant Continu dans son menu contextuel (faites un clic droit, ou Ctrl-clic sur un Mac, sur le champ). Le champ placé sur l’étagère devient vert, mais le champ dans le volet Données reste discret.

## Dates dans les sources de données Cube (Multidimensionnelles)

Dans Tableau Desktop, les sources de données de type cube (multidimensionnelles) sont uniquement prises en charge par Windows.

Pour les sources de données multidimensionnelles (cube), les dimensions de date sont généralement organisées en hiérarchies qui contiennent des niveaux tels que l’année, le trimestre et le mois. En outre, certaines sources de données multidimensionnelles disposent de l’intelligence horaire activée, ce qui rend possible l’observation de niveaux de données de différentes manières, par exemple en termes de Mois par Trimestre, Week-ends, etc. Ces niveaux sont représentés en tant qu’attributs de la hiérarchie. Les hiérarchies et les attributs sont définis lorsque le cube est créé et vous ne pouvez pas les modifier dans Tableau. Par exemple, la dimension Année d’une source de données Oracle Essbase est présentée ci-dessous.

![Le menu Dimensions avec des options pour le scénario, le marché, le produit et l’année.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dates_1.png)

Lorsque vous placez une date multidimensionnelle sur une étagère, le champ est traité comme toute autre dimension. Vous pouvez par exemple le monter ou le descendre dans la hiérarchie.

## Autres articles de cette section