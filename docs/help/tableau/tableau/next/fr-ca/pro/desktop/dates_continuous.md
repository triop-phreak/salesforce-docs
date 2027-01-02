---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1987f83435a4f56408bd50392bf1dbce47727fd233123e53b52df276b8ea77a
title: Dates continues
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8a9785d5f145c687f80825ad8f2e9654979ea2a67a93545e73205e26c65b537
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

Toutefois, vous pouvez changer les dates en continu si vous le souhaitez. Sélectionnez l’une des options de date continue dans le menu contextuel du champ pour utiliser des troncatures de date (telles que mars 2020 ou 25/03/2022) au lieu de parties de date. Les dates continues créent un axe dans la vue.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Partie de date Discret</td><td>Troncature continue de la date</td></tr><tr><td><img src="https://help.tableau.com/v0.0/pro/desktop/fr-ca/Img/date_level_date_part.png" alt="menu déroulant avec les options de date suivantes mises en surbrillance&nbsp;: année, trimestre, mois, jour,&nbsp;etc."></td><td><img src="https://help.tableau.com/v0.0/pro/desktop/fr-ca/Img/date_level_date_value.png" alt="menu déroulant avec les valeurs de date suivantes mises en surbrillance&nbsp;: année, trimestre, mois, numéro de semaine, jour,&nbsp;etc."></td></tr></tbody></table>

## Changer la valeur par défaut

Pour rendre un champ de date donné continu par défaut, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le champ dans le volet Données et sélectionnez Convertir en Continu. Le champ devient vert et utilise par défaut une date continue lorsqu’il est utilisé dans la vue. Pour qu’il redevienne discret, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le champ dans le volet Données et sélectionnez Convertir en Discret.

## Voir également

Pour plus d’informations sur l’impact de l’utilisation d’un champ continu ou discret, voir [Dimensions et mesures, Bleu et vert](https://help.tableau.com/v0.0/pro/desktop/fr-ca/datafields_typesandroles.htm).