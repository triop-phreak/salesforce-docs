---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4bb7f7c279bfe51afd8e256a8299ae67308f32b49aa13f0f4b5f4010ac0a6f7
title: "Configurer les paramètres des histoires basées sur des données Tableau : Affichage"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/data_stories_display.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb5596ecc0b4aecd37fb216040d96ac139be40117be7cf6b8cb31a70bfef6275
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Configurer les paramètres des histoires basées sur des données Tableau : Affichage

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Vous pouvez configurer la manière dont le texte de votre histoire basée sur des données s’affiche, comme la couleur et la taille de la police. Vous pouvez également choisir si votre histoire utilise des listes à puces ou des paragraphes.

## Configurer l’affichage de votre histoire

1. [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_create.htm).
2. À partir de votre tableau de bord, cliquez sur l’icône Paramètres dans le coin supérieur gauche de votre objet Histoire basée sur des données.
3. Dans la boîte de dialogue Histoire basée sur des données, cliquez sur l’onglet Affichage.
4. Choisissez si vous voulez que la structure de votre histoire soit Puces ou Paragraphes.
5. Choisissez votre taille de police.
6. Choisissez des couleurs pour représenter les bons et les mauvais changements (disponibles pour les histoires continues).
7. Choisissez si vous souhaitez utiliser la réorganisation dynamique.
8. Choisissez d’utiliser ou non une vue condensée.
9. Cliquez sur Enregistrer.

## Comprendre quand utiliser les paramètres d’affichage de l’histoire

Pour utiliser la couleur, votre histoire doit être continue. Lorsque vous utilisez la couleur, vous pouvez choisir des couleurs dans la palette pour représenter les bons et les mauvais changements. Pour que votre histoire sache si un changement est bon ou mauvais, vous devez attribuer une signification à des valeurs plus grandes dans l’onglet Caractéristiques. Pour plus d’informations, consultez [Configurer les paramètres des histoires basées sur des données Tableau : Caractéristiques](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_characteristics.htm). Une fois que vous avez configuré votre affichage, les styles et les couleurs sont appliqués dans votre histoire en fonction de seuils pour l’analyse des courbes de tendance ou des segments.

Si vous activez le tri dynamique, les informations relatives aux mesures d’une histoire sont triées dynamiquement de la meilleure à la pire valeur moyenne. Si vous avez déjà une commande que vous souhaitez gérer, désactivez la commande dynamique.

Si vous activez la vue condensée, l’espace supplémentaire est supprimé de votre histoire. Ceci est utile si vous n’avez pas beaucoup d’espace supplémentaire dans votre tableau de bord ou si vous avez plusieurs objets Histoire basée sur des données dans un tableau de bord.