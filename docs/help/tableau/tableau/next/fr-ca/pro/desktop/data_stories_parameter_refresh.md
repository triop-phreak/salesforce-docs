---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 766bf759280651a1738136ea3ff628ee05c7d2681e52de609c6f9369007865ef
title: Actualiser les paramètres dans une histoire basée sur des données Tableau
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31a7c08e20a530e6f6fb9f639cb2f2854f9bab35d79e7af53ec9f9d2d17cf29c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Actualiser les paramètres dans une histoire basée sur des données Tableau

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Si vous avez ajouté un paramètre à votre tableau de bord et que vous utilisez les histoires basées sur des données, vous remarquerez que cliquer sur le paramètre actualise votre visualisation, mais pas l’histoire. Cela se produit parce que le paramètre n’actualise pas les données sous-jacentes comme le fait un filtre.

Pour actualiser votre histoire basée sur des données Tableau avec les données de paramètre, ajoutez un bouton « Actualiser » à votre tableau de bord qui met à jour votre histoire pour l’aligner sur votre paramètre.

1. Créez une nouvelle feuille sur votre classeur.
2. Créez un champ calculé dans la nouvelle feuille avec les informations suivantes :

> > Nom : Actualiser
> > 
> > Contenu : « actualiser »

![Un champ calculé nommé « Actualiser » et contenant le mot « actualiser »](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/data_stories_parameter_calcfield.png)

1. Cliquez sur OK, puis faites glisser le nouveau champ calculé (Actualiser) sur votre nouvelle feuille.
2. Cliquez avec le bouton droit sur le champ et cliquez sur Afficher l’en-tête pour masquer l’en-tête.

![Le menu ouvert pour Actualiser avec « Afficher l’en-tête » sélectionné.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/data_stories_parameter_showheader.png)

1. Choisissez une forme pour votre bouton.

![Le menu ouvert pour la marque avec carré sélectionné.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/data_stories_parameter_shape.png)

1. Revenez à votre tableau de bord et faites glisser la feuille contenant le bouton d’actualisation sur votre tableau de bord à côté du paramètre.
2. Passez la souris sur le bouton, sélectionnez Plus d’options, puis cliquez sur Titre pour masquer le titre.
3. Passez la souris sur le bouton et cliquez sur Utiliser comme filtre.

![L’objet est sélectionné, l’icône du filtre est cliquée et « Utiliser comme filtre » est sélectionné.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/data_stories_parameter_refreshfilter.png)

1. Ajustez votre paramètre puis cliquez sur le nouveau bouton d’actualisation. Le bouton met à jour votre histoire pour l’aligner sur le paramètre.