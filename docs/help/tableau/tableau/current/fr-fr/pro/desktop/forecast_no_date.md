---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd63cf91c594af6cbd3d6124453ab54bd4a77b0228df946039b90f65dc9da8ee
title: Prévision en l’absence de date dans la vue
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f62f35f22d54864a3bb309e108ac331a519c1d7dec569513ec4d4e1a0183e437
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Prévision en l’absence de date dans la vue

Si la vue ne comporte pas de date valide, Tableau recherche une dimension dans la vue contenant des valeurs d’entier. S’il trouve une dimension de ce type, il l’utilise pour la prévision de valeurs supplémentaires concernant les mesures dans la vue. Comme avec une date, lorsqu’une dimension de nombre entier est sélectionnée pour organiser les mesures de prévision, elle n’est plus utilisée pour partitionner les données. S’il y a plus d’une dimension d’entier, Tableau suivra cet ordre :

- Une dimension de nombre entier dans l’étagère Colonnes. S’il y a plus d’une dimension de ce type, la première sera utilisée (la plus à gauche sur l’étagère).
- Une dimension de nombre entier dans l’étagère Lignes.
- Une dimension de nombre entier dans l’étagère Pages.
- Une dimension de nombre entier dans la fiche Repères.

Lorsque Tableau utilise une dimension de nombre entier pour la prévision, les boîtes de dialogue Option des prévisions et Description de la prévision spécifient automatiquement que cette prévision est agrégée par périodes :

![Une boîte de dialogue avec des options permettant de définir la durée de prévision, l’agrégation des données sources et le modèle de prévision.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/forecast_integer1.png)