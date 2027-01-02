---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a67192058e5d817c8cb2418158fd24dc0b7ae934742bc6669fdfb52147201a33
title: Actualiser les paramètres dans une histoire basée sur des données Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83d9bcecdb8f100f4ecebf2ba456341848c77c4a0bb1c1c5ec6fb5f8117c0545
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Actualiser les paramètres dans une histoire basée sur des données Tableau

**Changements importants pour les Récits analytiques Tableau**

La fonction Récits analytiques de Tableau sera supprimée de Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (version 2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau Pulse optimisé par Tableau AI réinvente l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-ai)

Si vous avez ajouté un paramètre à votre tableau de bord et que vous utilisez les Récits analytiques, vous remarquerez que cliquer sur le paramètre actualise votre visualisation, mais pas l’histoire. En effet, le paramètre n’actualise pas les données sous-jacentes comme le fait un filtre.

Pour actualiser votre histoire Tableau basée sur les données avec les données de paramètre, ajoutez un bouton « Actualiser » à votre tableau de bord pour mettre à jour votre histoire en l’alignant sur votre paramètre.

1. Créez une nouvelle feuille dans votre classeur.
2. Créez un champ calculé dans la nouvelle feuille avec les informations suivantes :

> > Nom : Actualiser
> > 
> > Contenu : « actualiser »

![Un champ calculé nommé « Actualiser » et contenant le mot « actualiser »](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_parameter_calcfield.png)

1. Cliquez sur OK, puis faites glisser le nouveau champ calculé (Actualiser) sur votre nouvelle feuille.
2. Faites un clic droit sur le champ et cliquez sur Afficher l’en-tête pour masquer l’en-tête.

![Menu ouvert pour Actualiser avec « Afficher l’en-tête » sélectionné.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_parameter_showheader.png)

1. Choisissez une forme pour votre bouton.

![Menu ouvert pour le repère avec carré sélectionné.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_parameter_shape.png)

1. Revenez à votre tableau de bord et faites glisser la feuille contenant le bouton Actualiser sur votre tableau de bord à côté du paramètre.
2. Survolez le bouton, sélectionnez Plus d’options, puis cliquez sur Titre pour masquer le titre.
3. Survolez le bouton et cliquez sur Utiliser comme filtre.

![L’objet est sélectionné, l’icône du filtre est cliquée et « Utiliser comme filtre » est sélectionné.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_parameter_refreshfilter.png)

1. Ajustez votre paramètre puis cliquez sur le nouveau bouton Actualiser. Le bouton met à jour votre histoire pour l’aligner sur le paramètre.