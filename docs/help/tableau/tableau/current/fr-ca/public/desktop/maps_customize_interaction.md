---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db844fd92dadfd999d4251004fa0f6dfc103e5d40105ab99583d9ea4bcecdebf
title: Personnaliser le mode d’interaction des utilisateurs avec votre carte
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_customize_interaction.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_customize_interaction.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e119a21cff75c4750df90605ab61798d98b1ab4b51896fb74cabd76e07255fa9
description: Customize how people interact with a map, including scale, search, pan, and zoom.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Personnaliser le mode d’interaction des utilisateurs avec votre carte

Lorsque vous créez une vue de carte, vous disposez de plusieurs moyens par défaut d’explorer la vue et d’interagir avec elle. Vous pouvez effectuer un zoom avant et arrière sur la vue, effectuer un panoramique, sélectionner des repères, et même rechercher des lieux dans le monde entier grâce à la recherche sur carte.

Cependant, vous souhaiterez parfois limiter certains modes d’interaction des utilisateurs avec votre carte.

Vous pouvez personnaliser le mode d’interaction des utilisateurs avec votre vue des manières suivantes en utilisant la boîte de dialogue Options de carte.

## Afficher une échelle de carte

Vous pouvez afficher une échelle sur votre carte afin que votre public puisse comprendre les distances entre vos points de données. Cette échelle apparaît en bas à droite de la vue et est mise à jour lorsque vous effectuez un zoom avant ou arrière sur la carte.

**Remarque :** une échelle de carte ne s’affiche pas sur les projections Mercator non basées sur le Web, par exemple WMS utilisant Plate Carrée.

Pour afficher une échelle sur votre carte :

1. Sélectionnez Carte > Options de carte.
2. Dans la boîte de dialogue Options de carte qui apparaît dans la vue, sélectionnez Afficher l’échelle de la carte.
3. Sous Unités, cliquez sur le menu déroulant et sélectionnez les unités de mesure souhaitées.

- Si vous souhaitez que l’échelle affiche les mesures en mètres et en kilomètres, sélectionnez Métrique.
- Si vous souhaitez que l’échelle affiche les mesures en pieds et en miles, sélectionnez États-Unis.
- Si vous souhaitez que les unités de mesure soient déterminées par les paramètres régionaux de votre classeur, sélectionnez Automatique.
    
    **Remarque :** Ce paramètre détermine également les unités que l’outil de sélection radiale utilise pour mesurer les distances. Pour plus d’informations, consultez la section [Modifier les unités de mesure](https://help.tableau.com/current/public/desktop/fr-ca/maps_measure_distance.htm#units) dans la rubrique Mesure des distances entre des points de données et des lieux sur une vue de carte.

## Masquer la recherche de carte

Vous pouvez masquer l’icône de recherche sur carte pour que votre public ne puisse pas rechercher des emplacements spécifiques dans votre vue de carte.

Pour masquer l’icône de recherche de carte :

1. Sélectionnez Carte > Options de carte.
2. Dans la boîte de dialogue Options de carte qui apparaît dans la vue, désélectionnez Afficher la recherche de carte.

**Remarque :** lorsque vous masquez l’icône de recherche de carte, vous pouvez également masquer le bouton permettant de vous localiser pour les vues publiées sur le Web. Pour plus d’informations sur le bouton Localisez-moi, consultez [Explorer les données dans les cartes](https://help.tableau.com/current/public/desktop/fr-ca/maps_explore.htm).

## Masquer la barre d’outils d’affichage

Vous pouvez masquer la barre d’outils d’affichage dans une vue de carte de manière à ce que votre public ne puisse pas verrouiller la carte dans un endroit ou effectuer un zoom sur la carte vers toutes vos données.

Pour masquer la barre d’outils d’affichage :

1. Sélectionnez Carte > Options de carte.
2. Dans la boîte de dialogue Options de carte qui apparaît dans la vue, décochez Afficher la barre d’outils d’affichage.

**Remarque :** Si la barre d’outils d’affichage est masquée, vous pouvez utiliser les raccourcis clavier pour effectuer un zoom avant ou arrière sur la vue, effectuer un zoom et sélectionner des repères. Pour plus d’informations, consultez [Raccourcis pour la sélection et la navigation des repères](https://help.tableau.com/current/public/desktop/fr-ca/shortcut.htm#Shortcuts_marks).

## Désactiver le panoramique et le zoom

Vous pouvez désactiver le panoramique et le zoom dans votre vue de carte, ainsi que les images d’arrière-plan, de sorte que votre public ne puisse pas effectuer un zoom ou un panoramique sur la vue.

Pour désactiver le panoramique et le zoom :

1. Sélectionnez Carte > Options de carte.
2. Dans la boîte de dialogue Options de carte qui apparaît dans la vue, désélectionnez Autoriser le panoramique et la vue.

Lorsque vous désactivez le panoramique ou le zoom, l’outil Panoramique et toutes les commandes de zoom sont supprimés de la barre d’outils d’affichage et l’outil Sélection rectangulaire devient l’outil par défaut. Les raccourcis clavier permettant d’effectuer un zoom avant et un zoom arrière dans la vue, ou d’effectuer un panoramique, ne sont plus opérationnels. Si l’icône de recherche sur carte n’est pas masquée, vous pouvez encore parcourir la vue en recherchant des lieux avec la même zone de recherche de carte.

## Voir également :

[Rechercher des emplacements dans votre carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsearch.htm)

[Zoom et panoramique sur des vues, et sélection de repères](https://help.tableau.com/current/public/desktop/fr-ca/inspectdata_pan_zoom.htm)