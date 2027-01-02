---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b54714ff098eab9d3ef453e1c200096489883647cc1cbbc5cf8ff7e4bd19d588
title: Convertir des champs entre discret et continu
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ccdd89faa1c68d32776cfef5f4131a7d1ba116fac08c44ad0d5a7ad8c6ea9b3
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Convertir des champs entre discret et continu

Vous pouvez convertir des mesures de discrètes en continues ou de continues en discrètes. Et vous pouvez convertir des dimensions de date et d’autres dimensions numériques pour qu’elles soient discrètes ou continues. Pour en savoir plus sur les champs continus et discrets, consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/public/desktop/fr-fr/datafields_typesandroles.htm).

Vous pouvez également [Convertir une mesure en dimension](https://help.tableau.com/current/public/desktop/fr-fr/datafields_typesandroles_convertdimtomeas.htm).

## Convertir des mesures

Vous pouvez convertir des mesures de discrètes en continues ou de continues en discrètes. Cliquez sur le champ et choisissez Discret ou Continu. Le champ devient vert lorsqu’il est continu, et bleu lorsqu’il est discret.

Pour des mesures dans le volet Données, faites un clic droit sur le champ et choisissez Convertir en discret ou Convertir en continu. La couleur du champ change en conséquence.

## Convertir des champs de date

Vous pouvez convertir des champs de date entre discret et continu. Les dates discrètes agissent comme des étiquettes et les dates continues auront un axe similaire à une mesure.

Cliquez sur un champ Date dans la vue et choisissez l’une des options du menu contextuel pour le changer de discret à continu, ou inversement.

Pour convertir un champ Date dans le volet Données (et donc déterminer le résultat par défaut lorsque vous le faites glisser dans une vue), faites un clic droit sur le champ et choisissez Convertir en discret ou Convertir en continu.

## Utiliser la boîte de dialogue Déposer un champ

En guise de raccourci dans certains cas d’utilisation, vous pouvez cliquer avec le bouton droit de la souris et faire glisser (Option+faire glisser sur un Mac) un champ du volet Données vers la vue. Cela ouvre la boîte de dialogue Déposer un champ avec différentes formes du champ. Les options disponibles dépendent du type de données du champ déplacé. L’objectif principal de cette boîte de dialogue est de choisir l’agrégation, mais peut offrir des options permettant de passer d’une dimension à une mesure ou de choisir entre Continu et Discret.

![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dropfield_string.png "La boîte de dialogue Déposer un champ pour une dimension de chaîne")

Sélectionnez l’option que vous souhaitez utiliser et cliquez sur OK pour terminer l’action de glisser.