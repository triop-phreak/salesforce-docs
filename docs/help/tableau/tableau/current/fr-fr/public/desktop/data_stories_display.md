---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: caf8efa2413188dca12f78390c7148b5a4c3bf3656ec2c8bb9417674e393436a
title: "Configurer les paramètres des récits analytiques Tableau : Affichage"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/data_stories_display.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5f63fd34c8b3c374711ffd6a0dd18efddf1ba7d12acbdd4c957dc4017e63d72
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Configurer les paramètres des récits analytiques Tableau : Affichage

**Changements importants pour les Récits analytiques Tableau**

La fonction Récits analytiques de Tableau sera supprimée de Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (version 2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau Pulse optimisé par Tableau AI réinvente l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-ai)

Vous pouvez configurer la façon dont le texte de vos récits analytiques Tableau complets s’affiche, par exemple la couleur et la taille de la police. Vous pouvez également choisir si votre histoire utilise des listes à puces ou des paragraphes.

## Configurer l’affichage de votre histoire

1. [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_create.htm).
2. Depuis votre tableau de bord, cliquez sur l’icône Paramètres dans le coin supérieur gauche de votre objet Histoire basée sur des données.
3. Dans la boîte de dialogue Histoire basée sur des données, cliquez sur l’onglet Affichage.
4. Choisissez si vous voulez que la structure de votre histoire soit Puces ou Paragraphes.
5. Choisissez votre Taille des caractères.
6. Choisissez des couleurs pour représenter les bons et les mauvais changements (disponibles pour les histoires continues).
7. Choisissez si vous souhaitez utiliser le Tri dynamique.
8. Choisissez d’utiliser ou non une Vue condensée.
9. Cliquez sur Enregistrer.

## Comprendre quand utiliser les paramètres d’affichage de l’histoire

Pour utiliser la couleur, votre histoire doit être continue. Lorsque vous utilisez la couleur, vous pouvez choisir des couleurs dans la palette pour représenter les bons et les mauvais changements. Pour que votre histoire sache si un changement est bon ou mauvais, vous devez attribuer une signification à des valeurs plus élevées dans l’onglet Caractéristiques. Pour plus d’informations, consultez [Configurer les paramètres des récits analytiques Tableau : Caractéristiques](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_characteristics.htm). Une fois que vous avez configuré votre affichage, les styles et les couleurs sont appliqués dans votre histoire en fonction de seuils pour l’analyse des courbes de tendance ou des segments.

Si vous activez le Tri dynamique, les informations relatives aux mesures d’une histoire sont triées dynamiquement de la meilleure à la pire valeur moyenne. Si vous avez déjà une commande que vous souhaitez gérer, désactivez le tri dynamique.

Si vous activez la Vue condensée, l’espace supplémentaire est supprimé de votre histoire. Cette fonction est utile si vous n’avez pas beaucoup d’espace supplémentaire dans votre tableau de bord ou si votre tableau de bord comporte plusieurs objets Histoire basée sur des données.