---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c752d719414c9556be17578d9ec1a34f3bba144413336f0d25c94b5b48ff86c0
title: Dates et heures
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/dates.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6fae959c5cd1e0f9e746a901037e27435fc86f0f1f04fb6f6ef8116845c8afe0
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Dates et heures

## Dates dans les sources de données relationnelles

Dans les sources de données relationnelles, les dates et les heures sont des dimensions et sont identifiées par les icônes de date ![Icône Valeurs de date.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/symbol_date.png) ou de date et heure ![valeurs de date et d’heure.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/symbol_datetime.png). Les dimensions Date de commande et Date d’expédition d’une source de données Excel sont représentées ci-dessous.

![Volet Données avec deux champs en surbrillance sous la table Commande : Date de commande et Date d’expédition.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dates_2.png)

Lorsque vous placez une date relationnelle sur une étagère, le nom du champ est automatiquement modifié afin de renvoyer le niveau de date par défaut. Tableau définit le niveau de date par défaut comme étant le niveau comportant plusieurs instances. Par exemple, si le champ de date comprend plusieurs années, le niveau par défaut sera année. Toutefois, si le champ de date contient des données pour une seule année mais inclut plusieurs mois, alors le niveau par défaut sera mois.

Si vous ne souhaitez pas que Tableau choisisse automatiquement le niveau de date et si vous préférez utiliser un champ de date continue, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le champ dans le volet Données et sélectionnez Convertir en valeur continue. La dimension s’affiche ensuite en vert dans le volet Données; désormais, lorsque vous utilisez cette dimension dans une vue, sa valeur est continue. Vous pouvez facilement rétablir le champ en sélectionnant Convertir en valeur discrète depuis le menu contextuel du champ dans le volet Données. Il est également possible de convertir un champ de la vue en date continue. Vous pouvez effectuer l’opération lorsque le champ est sur une étagère en sélectionnant Valeur continue dans son menu contextuel (bouton droit de la souris (contrôle-clic sur un Mac) sur le champ). Le champ placé sur l’étagère devient vert, mais le champ dans le volet Données reste discret.

## Dates dans les sources de données cube (multidimensionnelles)

Dans Tableau Desktop, les sources de données cube (multidimensionnelles) sont uniquement prises en charge par Windows.

Pour les sources de données multidimensionnelles, les dimensions de date sont généralement organisées en hiérarchies qui contiennent des niveaux tels que l’année, le trimestre et le mois. En outre, l’intelligence temporelle peut être activée dans certaines sources de données multidimensionnelles, ce qui permet d’observer les niveaux de données sous différents aspects temporels, par exemple, les mois par trimestre, les fins de semaine, etc. Ces niveaux sont représentés en tant qu’attributs de la hiérarchie. Les hiérarchies et les attributs sont définis lors de la création du cube est créé et il est impossible de les modifier dans Tableau. La dimension Année d’une source de données Oracle Essbase est représentée ci-dessous à titre d’exemple.

![Le menu des dimensions avec les options scénario, marché, produit et année.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dates_1.png)

Lorsque vous placez une date multidimensionnelle sur une étagère, le champ est traité comme toute autre dimension. Vous pouvez par exemple le monter ou le descendre dans la hiérarchie.

## Autres articles de cette section