---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 543d55081424f7d5b860f11092a76c126e0b549049304b0931f5cb31c9be0e06
title: Nouvelles améliorations en matière d’accessibilité (par version)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau/accessibility_updates.md
canonical_url: https://help.tableau.com/current/tableau/fr-fr/accessibility_updates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59958c8f977e5cf3b30edf5093c633790a995b88b6aa377bb1cdd6dfb89d7598
description: "Remarque : pour voir toutes les fonctionnalités ajoutées par Tableau par version, utilisez Tableau Release Navigator"
---
[Passer au contenu principal](#main-content)

# Nouvelles améliorations en matière d’accessibilité (par version)

> [!TIP]
> 
> **Remarque** : pour voir toutes les fonctionnalités ajoutées par Tableau par version, utilisez [Tableau Release Navigator](https://help.tableau.com/current/tableau/fr-fr/whatsnew_all.htm).

## Améliorations ajoutées dans Tableau 2026.3 en matière d’accessibilité

### Extension des thèmes contrôlés par le Viewer

Les thèmes contrôlés par le Viewer incluent désormais les visualisations. Les utilisateurs Viewer peuvent choisir entre le mode Clair et le mode Foncé, les visualisations s’adaptant automatiquement à la version en mode Foncé des couleurs choisies par l’auteur.

### Création de tableaux de bord accessibles

Les auteurs peuvent désormais parcourir les conteneurs et positionner les éléments de l’espace de travail à l’aide d’une nouvelle grille alphanumérique conçue pour les technologies d’assistance. Cette mise à jour permet aux utilisateurs de lecteur d’écran de comprendre la disposition spatiale et de suivre les modifications apportées à l’espace de travail en temps réel.

## Améliorations ajoutées dans Tableau 2026.2 en matière d’accessibilité

### Thèmes contrôlés par le Viewer

Les clients peuvent choisir si le portail de visualisation de Tableau s’affiche en mode Foncé ou Clair. Ce premier jalon de déploiement s’applique uniquement à la barre d’outils et aux zones de navigation.

### Création étendue de visualisations accessibles

Dans l’expérience de création de visualisations, les auteurs peuvent utiliser un menu contextuel sur chaque élément du volet de création du tableau de bord pour déplacer des éléments vers l’espace de travail sans souris. Cette mise à jour ajoute la prise en charge de cibles de dépôt supplémentaires dans l’espace de travail du tableau de bord.

## Améliorations ajoutées dans Tableau 2026.1 en matière d’accessibilité

### Création de visualisations accessibles

Les auteurs peuvent désormais créer des visualisations Web et organiser les piles simplement à l’aide d’un clavier et d’un lecteur d’écran. Cette mise à jour crée une expérience d’accessibilité cohérente pour nos clients qui peuvent désormais générer des informations sans avoir besoin d’une souris.

## Améliorations ajoutées dans Tableau 2025.3 en matière d’accessibilité

### Texte alternatif pour les filtres

Les auteurs peuvent fournir un contexte sur les modifications apportées par un filtre à un tableau de bord ou à une visualisation aux personnes utilisant des lecteurs d’écran.

Pour ajouter un texte alternatif à un filtre :

1. Dans la barre d’outils, sélectionnez Feuille de calcul, puis Accessibilité.
2. Dans la liste déroulante Texte alternatif du filtre, sélectionnez le filtre souhaité.
3. Entrez le texte alternatif dans la zone prévue à cet effet.
4. Sélectionnez OK.

### Sélection d’annonce sur un lecteur d’écran

Les auteurs dans Tableau Cloud, Tableau Server et Tableau Public peuvent désormais personnaliser la manière dont la technologie d’assistance annonce les repères dans une visualisation. Ils peuvent choisir d’utiliser soit des métadonnées de repère, soit des infobulles de repère pour ces annonces. Par défaut, les lecteurs d’écran annoncent les métadonnées des repères. Nous avons choisi cette option étant donné que les visualisations n’incluent pas toutes des infobulles.

Pour sélectionner des infobulles de repère pour les annonces de lecteur d’écran :

1. Dans la barre d’outils, sélectionnez Feuille de calcul, puis Accessibilité.
2. Cochez la case Utiliser l’infobulle du repère comme texte alternatif pour les repères.
3. Sélectionnez OK.  
      
    ![Boîte de dialogue Accessibilité avec des légendes pour l’ajout de texte alternatif pour les filtres (1) et l’utilisation d’infobulles de repère pour le texte alternatif sur les repères (2).](/tableau/current/fr-fr/tableau/fr-fr/Img/alt_text_for_filters.png)  
    (1) Utilisez un texte alternatif pour les filtres.
    
    (2) Modifiez la sélection de l’annonce sur le lecteur d’écran.

## Améliorations ajoutées dans Tableau 2025.1 en matière d’accessibilité

### Effectuer des actions dans les visualisations

Les utilisateurs peuvent désormais conserver, exclure et trier des données dans une infobulle. Ils peuvent également sélectionner et mettre en surbrillance des repères dans une visualisation sans utiliser de souris.

La possibilité d’effectuer des actions dans une visualisation sans souris permet à un plus grand nombre de personnes d’explorer leurs données, de les comprendre et d’agir sur celles-ci. Au moyen de la barre d’espacement, de la touche Entrée et des touches fléchées, vous pouvez conserver, exclure et mettre en surbrillance des repères spécifiques.  
  
![Au moyen d’un clavier, vous pouvez parcourir un repère où vous pouvez choisir de conserver uniquement ou d’exclure un repère.](/tableau/current/fr-fr/tableau/fr-fr/Img/access_actions.png)  
  

### Accessibilité du modèle de données

Avec cette mise à jour, les utilisateurs peuvent utiliser leur clavier pour se déplacer entre les tables et les champs associés dans le modèle de données à l’aide des touches fléchées et de la touche de tabulation. Un lecteur d’écran lira les informations dans les infobulles ainsi que les informations sur les tables que vous avez sélectionnées. Pour les relations, le lecteur d’écran fournit le contexte. Il vous indique les tables vers lesquelles naviguer, en fonction de l’origine de la table de la relation.  
  
![Utilisation d’un clavier pour se déplacer dans les tables et les champs dans un modèle de données relationnelles Tableau.](/tableau/current/fr-fr/tableau/fr-fr/Img/access_data_model.png)  
  

### Paramètres d’accessibilité : personnaliser dans quels cas les alertes d’information sont automatiquement ignorées

Par défaut, les alertes utilisées pour fournir des informations non essentielles sont supprimées automatiquement au bout de 5 secondes. Avec cette mise à jour, vous pouvez modifier le paramètre pour augmenter le délai pour ignorer automatiquement ou ne pas ignorer automatiquement les alertes non critiques.  
  
![Paramètre d’accessibilité dans Tableau Cloud permettant à un utilisateur de choisir de ne pas ignorer automatiquement les alertes non critiques.](/tableau/current/fr-fr/tableau/fr-fr/Img/access_settings.png)  
  

- Pour modifier ce paramètre, accédez à Paramètres de Mon compte dans Tableau Cloud.
- Sélectionnez l’onglet Paramètres et accédez à la section Accessibilité.
- Cochez ou décochez la case selon que vous souhaitez ou non ignorer automatiquement les alertes non critiques.
- Utilisez les touches fléchées pour augmenter ou diminuer le délai pour ignorer les alertes non critiques.

## Améliorations ajoutées dans Tableau 2024.3 en matière d’accessibilité

### Navigation des visualisations : tous les types de visualisation en ligne

Les utilisateurs peuvent désormais parcourir les repères sur tous les types de visualisation en ligne dans Tableau Cloud à l’aide d’un clavier et d’autres technologies d’assistance.

Pour activer l’expérience, accédez à une visualisation et appuyez sur Entrée.

1. Sélectionnez à nouveau Entrée pour naviguer dans les repères.
2. Utilisez les touches fléchées pour naviguer entre les en-têtes, les colonnes et les lignes.

Si votre visualisation comporte un axe double, ou s’il s’agit d’un nuage de points ou d’une carte, une fonctionnalité de navigation supplémentaire apparaît. Utilisez les touches fléchées pour déplacer le focus sur un groupe de repères et sélectionnez Entrée pour parcourir les repères du groupe.

1. Pour sortir du tableau de texte, appuyez sur Échap.

## Améliorations ajoutées dans Tableau 2024.2 en matière d’accessibilité

### Navigation des visualisations : toutes les visualisations linéaires

Les utilisateurs peuvent désormais utiliser le clavier pour parcourir les repères dans certaines visualisations, notamment les graphiques à barres et en courbes, les graphiques de combinaison, les cartes de densité, etc. Les visualisations non incluses sont les nuages de points et les cartes. Un client utilisant un lecteur d’écran entendra les informations de chaque infobulle.

Les visualisations linéaires suivent un ordre de lecture naturel, par exemple un graphique en courbes.  
  
![ Une visualisation linéaire d’un graphique en courbes.](/tableau/current/fr-fr/tableau/fr-fr/Img/linegraph.png)

Les visualisations non linéaires ne suivent pas un ordre de lecture naturel, par exemple un nuage de points.  
  
![Une visualisation non linéaire d’un nuage de points.](/tableau/current/fr-fr/tableau/fr-fr/Img/scatterplot.png)  

Pour activer l’expérience, accédez simplement à un tableau de texte.

1. Sélectionnez Entrée pour accéder à la visualisation.
2. Sélectionnez à nouveau Entrée pour naviguer dans les repères.
3. À partir de là, utilisez les touches fléchées pour naviguer entre les colonnes, les lignes et les en-têtes.

## Améliorations ajoutées dans Tableau 2024.1 en matière d’accessibilité

### Navigation dans les visualisations : tableaux de texte

Il suffit désormais aux utilisateurs d’utiliser un clavier et une technologie d’assistance pour parcourir les repères d’un tableau de texte. Un client utilisant un lecteur d’écran entendra les informations de chaque infobulle.

Pour activer l’expérience, accédez simplement à un tableau de texte.

1. Sélectionnez Entrée pour accéder à la visualisation.
2. Sélectionnez à nouveau Entrée pour naviguer dans les repères.
3. À partir de là, utilisez les touches fléchées pour naviguer entre les colonnes, les lignes et les en-têtes.

Nous avons mis à jour l’expérience Afficher les données afin qu’elle puisse être ouverte à l’aide de la combinaison de touches Maj+Entrée.

## Améliorations ajoutées dans Tableau 2023.3 en matière d’accessibilité

### Texte alternatif modifiable

Les utilisateurs disposent désormais de trois points d’entrée pour modifier le texte alternatif « alt text » dans Tableau Cloud et Tableau Server. Cela inclut un menu contextuel de visualisation sur un tableau de bord en plus de la feuille de calcul et du Guide des données.  
  
![Un menu contextuel de visualisation accessible sur un tableau de bord avec l’élément de menu Accessibilité sélectionné.](/tableau/current/fr-fr/tableau/fr-fr/Img/accessibility_dashboardcontext.png)

Cette fonctionnalité est désormais disponible sur Tableau Desktop, y compris les trois points d’entrée.

Le texte alternatif n’a d’impact que sur les visualisations dont le rendu est effectué en ligne.

## Améliorations ajoutées dans Tableau 2023.2 en matière d’accessibilité

### Améliorations de l’accessibilité des fiches

Nous avons déplacé les métadonnées de contenu vers un widget contextuel pour les rendre plus faciles à découvrir. Nous avons également ajouté une navigation complète au clavier (y compris la sélection et les actions par lots) pour la grille. Ces actions sont désormais disponibles dans le navigateur mobile. Nous avons corrigé l’indicateur de focus pour que les clients de soient en mesure de parcourir le contenu sans difficulté.

### Texte alternatif modifiable

Les utilisateurs peuvent désormais modifier le texte alternatif généré automatiquement ou « alt text» sur Tableau Cloud et Tableau Server en utilisant le Guide des données et le menu Feuille de calcul.  
  
![Boîte de dialogue Modifier le texte alternatif accessible via le Guide des données.](/tableau/current/fr-fr/tableau/fr-fr/Img/accessibility_alttext.png)

## Améliorations ajoutées dans Tableau 2023.1 en matière d’accessibilité

### Texte alternatif généré automatiquement

Les visualisations génèrent désormais automatiquement un texte alternatif pour les clients utilisant des lecteurs d’écran. Le texte alternatif est généré à partir d’une formule incluant le titre, le type de visualisation et des informations sur les colonnes et les lignes.

### Navigation des fonctionnalités à gauche

Nous avons supprimé la duplication des étiquettes et ajouté du contexte.

## Améliorations ajoutées dans Tableau 2022.4 en matière d’accessibilité

### Liens vers les fiches Miniatures

Nous avons remplacé les URL complexes sur les miniatures des fiches par le nom du contenu. Par exemple, au lieu de lire « https://help.tableau.com/current/pro/desktop/fr-fr/accessibility\_dashboards.htm », un lecteur d’écran lira désormais « Créer des tableaux de bord accessibles ».

## Améliorations ajoutées dans Tableau 2021.3 en matière d’accessibilité

### Ordre de navigation au clavier

Nous avons mis à jour la règle de navigation par défaut des visualisations pour qu’elle se déplace de gauche à droite et de haut en bas. Nous avons également ajouté un processus manuel pour mettre à jour l’ordre des onglets. Consultez ce document d’aide pour obtenir des instructions.

### Palettes de couleurs à contraste élevé

Nous avons ajouté des palettes de couleurs à contraste élevé pour les visualisations.  
  
![Boîte de dialogue Modifier les couleurs avec la palette Daltonien sélectionnée.](/tableau/current/fr-fr/tableau/fr-fr/Img/access_colorblindpalette.png)