---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c799cd296ffeb5b0e1482e9b14b90237e7a8a52b0929f4a7169f70f278d0522d
title: Dates continues
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6989d53190b9ff421c4d5273ea07c7d87734268f6131dc968ffef906655a3c1a
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Dates continues

Par défaut, les dates apparaissent dans la vue sous la forme d’un champ discret. Les parties de date (telles que l’année ou le mois) peuvent être utilisées comme n’importe quel autre champ discret et créer des étiquettes dans la vue.

Vous pouvez toutefois modifier les dates sur Continu si vous le souhaitez. Sélectionnez l’une des options de date continue dans le menu contextuel du champ pour utiliser des dates tronquées (telles que mars 2020 ou 25/03/2022) au lieu de parties de date. Les dates continues créent un axe dans la vue.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Partie de date discrète</td><td>Date continue tronquée</td></tr><tr><td><img src="https://help.tableau.com/v0.0/pro/desktop/fr-fr/Img/date_level_date_part.png" alt="menu déroulant avec les options de date suivantes mises en surbrillance&nbsp;: année, trimestre, mois, jour, etc."></td><td><img src="https://help.tableau.com/v0.0/pro/desktop/fr-fr/Img/date_level_date_value.png" alt="menu déroulant avec les valeurs de date suivantes mises en surbrillance&nbsp;: année, trimestre, mois, numéro de semaine, jour, etc."></td></tr></tbody></table>

## Modifier le paramètre par défaut

Pour qu’un champ soit un champ de date continue par défaut, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le champ dans le volet Données et sélectionnez Convertir en valeur continue. Le champ devient vert et utilise par défaut une date continue dans la vue le cas échéant. Pour qu’il redevienne discret, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le champ dans le volet Données et sélectionnez Convertir en Discret.

## Voir également

Pour en savoir plus sur l’impact de l’utilisation d’un champ continu et discret, consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/v0.0/pro/desktop/fr-fr/datafields_typesandroles.htm).