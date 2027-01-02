---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c920592d309df9d11fb6b9757ac10b698f67b155cecc1253f5780b31b64e464
title: Améliorations de l’accessibilité, par version
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau/accessibility_updates.md
canonical_url: https://help.tableau.com/current/tableau/fr-ca/accessibility_updates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb82bebb67b0c68604b5837f1fbc8bfa4e3a92d06f6dc1d92aa6fea6e255b914
description: "Remarque : Pour visualiser toutes les fonctionnalités ajoutées par Tableau par version, utilisez le Navigateur de version de Tableau"
---
[Passer au contenu principal](#main-content)

# Améliorations de l’accessibilité, par version

> [!TIP]
> 
> **Remarque** : Pour visualiser toutes les fonctionnalités ajoutées par Tableau par version, utilisez le [Navigateur de version de Tableau.](https://help.tableau.com/current/tableau/fr-ca/whatsnew_all.htm)

## Améliorations de l’accessibilité dans Tableau 2026.3

### Extension des thèmes contrôlés par le Viewer

Les thèmes contrôlés par le Viewer comprennent maintenant les visualisations. Les Viewers peuvent choisir entre le mode clair et le mode sombre, les visualisations s’adaptant automatiquement à la version en mode sombre des couleurs choisies par l’auteur.

### Création de tableaux de bord accessibles

Les auteurs peuvent désormais parcourir les conteneurs et positionner les éléments de l’espace de travail à l’aide d’une nouvelle grille alphanumérique conçue pour les technologies d’assistance. Cette mise à jour permet aux utilisateurs de lecteurs d’écran de comprendre la disposition spatiale et de suivre les modifications apportées à l’espace de travail en temps réel.

## Améliorations de l’accessibilité dans Tableau 2026.2

### Thèmes contrôlés par le Viewer

Les clients peuvent choisir si le portail de visualisation de Tableau s’affiche en mode sombre ou en mode clair. Ce premier point de livraison s’applique uniquement aux zones de la barre d’outils et de navigation.

### Création étendue de visualisations accessibles

Dans l’expérience de création de visualisations, les auteurs peuvent utiliser un menu contextuel sur chaque élément du volet de création du tableau de bord pour déplacer des éléments vers l’espace de travail sans souris. Cette mise à jour ajoute la prise en charge de cibles de dépôt supplémentaires dans tout l’espace de travail du tableau de bord.

## Améliorations de l’accessibilité dans Tableau 2026.1

### Création de visualisations accessibles

Les auteurs peuvent désormais créer des visualisations Web et organiser les champs (capsules) en utilisant uniquement un clavier et un lecteur d’écran. Cette mise à jour crée une expérience d’accessibilité cohérente pour nos clients en permettant aux utilisateurs de générer des informations sans avoir besoin d’une souris.

## Améliorations de l’accessibilité dans Tableau 2025.3

### Texte de remplacement pour les filtres

Les auteurs peuvent fournir un contexte sur les modifications apportées par un filtre à un tableau de bord ou à une visualisation aux personnes utilisant des lecteurs d’écran.

Pour ajouter un texte de remplacement à un filtre :

1. Dans la barre d’outils, sélectionnez Feuille de calcul, puis Accessibilité.
2. Dans le menu déroulant « Filtrer le texte de remplacement », sélectionnez le filtre souhaité.
3. Entrez le texte de remplacement dans la zone prévue à cet effet.
4. Sélectionnez OK.

### Sélection de l’annonce du lecteur d’écran

Les auteurs de Tableau Cloud, Tableau Server et Tableau Public peuvent désormais personnaliser la façon dont la technologie d’assistance annonce les repères dans une visualisation. Ils peuvent choisir d’utiliser soit des métadonnées de repère, soit des infobulles de repère pour ces annonces. Par défaut, les lecteurs d’écran annoncent les métadonnées des repères, une décision que nous avons prise parce que toutes les visualisations n’incluent pas d’infobulles.

Pour sélectionner les infobulles des repères pour les annonces des lecteur d’écran :

1. Dans la barre d’outils, sélectionnez Feuille de calcul, puis Accessibilité.
2. Vérifiez la zone Utiliser l’infobulle de repère pour le texte de remplacement sur les repères.
3. Sélectionnez OK.  
      
    ![Boîte de dialogue d’accessibilité avec des légendes pour l’ajout de texte de remplacement pour les filtres (1) et l’utilisation d’infobulles de repère pour le texte de remplacement sur les repères (2).](/tableau/current/fr-ca/tableau/fr-ca/Img/alt_text_for_filters.png)  
    (1) Utilisez du texte de remplacement pour les filtres.
    
    (2) Modifiez la sélection de l’annonce du lecteur d’écran.

## Améliorations de l’accessibilité dans Tableau 2025.1

### Interagir avec les visualisations

Désormais, les utilisateurs peuvent conserver, exclure et trier des données dans une infobulle. Ils peuvent également sélectionner et mettre en surbrillance des repères sur une visualisation sans utiliser la souris.

La possibilité d’interagir avec une visualisation sans souris permet à un plus grand nombre de personnes d’explorer, de comprendre et d’agir sur leurs données. Les touches Espace, Entrée et Flèches vous permettent de conserver, d’exclure et de mettre en surbrillance des repères spécifiques.  
  
![La navigation au clavier vers un repère permet de conserver uniquement le repère ou de l’exclure.](/tableau/current/fr-ca/tableau/fr-ca/Img/access_actions.png)  
  

### Accessibilité du modèle de données

Cette mise à jour permet aux utilisateurs d’utiliser leur clavier pour se déplacer entre les tables et les champs associés dans le modèle de données relationnel, à l’aide des touches fléchées et de la touche de tabulation. Un lecteur d’écran lira le contenu des infobulles ainsi que les informations concernant les tables sélectionnées. Pour les relations, le lecteur d’écran fournira le contexte. Il indique quelles tables parcourir, selon la table source de la relation.  
  
![Utilisation d’un clavier pour naviguer entre les tables et champs d’un modèle de données relationnel Tableau.](/tableau/current/fr-ca/tableau/fr-ca/Img/access_data_model.png)  
  

### Paramètres d’accessibilité : Personnaliser le délai de suppression automatique des alertes informationnelles

Par défaut, les alertes informationnelles non critiques sont supprimées automatiquement après 5 secondes. Cette mise à jour permet de modifier le paramètre pour prolonger le délai de suppression automatique ou désactiver la suppression automatique des alertes non critiques.  
  
![Paramètre d’accessibilité dans Tableau Cloud permettant à l’utilisateur de désactiver la suppression automatique des alertes non critiques.](/tableau/current/fr-ca/tableau/fr-ca/Img/access_settings.png)  
  

- Pour modifier ce paramètre, accédez à Paramètres de Mon compte dans Tableau Cloud.
- Sélectionnez l’onglet Paramètres, puis accédez à la section Accessibilité.
- Cochez ou décochez la case permettant de supprimer automatiquement les alertes non critiques.
- Utilisez les touches fléchées pour prolonger ou réduire le délai de suppression des alertes non critiques.

## Améliorations de l’accessibilité dans Tableau 2024.3

### Navigation dans les visualisations : tous les types de visualisation en ligne

Les utilisateurs peuvent désormais parcourir les repères sur tous les types de visualisation en ligne dans Tableau Cloud à l’aide d’un clavier ou d’autres technologies d’assistance.

Pour activer l’expérience, accédez à une visualisation et appuyez sur Entrer.

1. Appuyez à nouveau sur Entrer pour parcourir les repères.
2. Utilisez les touches fléchées pour naviguer entre les en-têtes, les colonnes et les lignes.

Si votre visualisation comporte un axe double, ou s’il s’agit d’un nuage de points ou d’une carte, une capacité suggestive d’action de navigation supplémentaire apparaît. Utilisez les touches fléchées pour déplacer la cible de saisie sur un groupe de repères et sélectionnez Entrée pour parcourir les repères du groupe.

1. Pour sortir du tableau de texte, appuyez sur Échap.

## Améliorations de l’accessibilité dans Tableau 2024.2

### Navigation dans les visualisations : toutes les visualisations linéaires

Les utilisateurs peuvent désormais utiliser le clavier pour parcourir les repères dans certaines visualisations, notamment les graphiques à barres et en courbes, les diagrammes de combinaison, les cartes de densité, etc. Les visualisations non incluses sont les nuages de points et les cartes. Un client utilisant un lecteur d’écran recevra les informations de chaque infobulle.

Les visualisations linéaires suivent un ordre de lecture naturel, tel qu’un graphique linéaire.  
  
![ Une visualisation linéaire d’un graphique linéaire.](/tableau/current/fr-ca/tableau/fr-ca/Img/linegraph.png)

Les visualisations non linéaires ne suivent pas un ordre de lecture naturel, comme un nuage de points.  
  
![Une visualisation non linéaire d’un nuage de points.](/tableau/current/fr-ca/tableau/fr-ca/Img/scatterplot.png)  

Pour activer l’expérience, accédez simplement à un tableau de texte.

1. Sélectionnez Entrer pour accéder à la visualisation.
2. Appuyez à nouveau sur Entrer pour parcourir les repères.
3. Dans ce menu, utilisez les touches fléchées pour accéder aux colonnes, aux lignes et aux en-têtes.

## Améliorations de l’accessibilité dans Tableau 2024.1

### Navigation dans les visualisations : tableaux de texte

Les utilisateurs peuvent désormais utiliser uniquement un clavier et une technologie d’assistance pour parcourir les repères d’un tableau de texte. Un client utilisant un lecteur d’écran recevra les informations de chaque infobulle.

Pour activer l’expérience, accédez simplement à un tableau de texte.

1. Sélectionnez Entrer pour accéder à la visualisation.
2. Appuyez à nouveau sur Entrer pour parcourir les repères.
3. Dans ce menu, utilisez les touches fléchées pour accéder aux colonnes, aux lignes et aux en-têtes.

Nous avons actualisé l’expérience de visualisation des données afin qu’elle puisse être initiée à l’aide des touches Maj + Entrée.

## Améliorations de l’accessibilité dans Tableau 2023.3

### Texte de remplacement modifiable

Les utilisateurs disposent désormais de trois points d’entrée pour modifier le texte de remplacement « alt text » sur Cloud et Server. Il s’agit notamment du menu contextuel de la visualisation accessible sur un tableau de bord, de la feuille de calcul et du guide des données.  
  
![Un menu contextuel de la visualisation accessible sur un tableau de bord avec la commande Accessibilité sélectionnée.](/tableau/current/fr-ca/tableau/fr-ca/Img/accessibility_dashboardcontext.png)

Cette fonctionnalité est désormais disponible sur Tableau Desktop, y compris les trois points d’entrée.

Le texte de remplacement affecte uniquement les visualisations rendues en ligne.

## Améliorations de l’accessibilité dans Tableau 2023.2

### Améliorations de l’accessibilité des cartes

Nous avons déplacé les métadonnées de contenu vers un widget contextuel afin de faciliter leur découverte. Nous avons également ajouté une navigation complète au clavier (qui intègre la sélection et les actions par lots) à la vue Grille. Ces actions peuvent désormais être exécutées dans le navigateur mobile. Nous avons corrigé l’indicateur de cible de saisie pour permettre aux clients de parcourir le contenu en toute confiance.

### Texte de remplacement modifiable

Les utilisateurs peuvent désormais modifier le texte de remplacement ou « alt text » généré automatiquement sur Tableau Cloud et Tableau Server. Cette opération peut être exécutée au moyen du Guide des données et du menu Feuille de calcul.  
  
![Boîte de dialogue Modifier le texte de remplacement accessible via le Guide des données.](/tableau/current/fr-ca/tableau/fr-ca/Img/accessibility_alttext.png)

## Améliorations de l’accessibilité dans Tableau 2023.1

### Texte de remplacement généré automatiquement

Désormais, les visualisations génèrent automatiquement un texte de remplacement pour les clients utilisant des lecteurs d’écran. Le texte de remplacement est généré à l’aide d’une formule incluant le titre, le type de visualisation et des informations sur les colonnes et les lignes.

### Accès aux fonctionnalités de gauche

Nous avons supprimé la duplication des étiquettes et ajouté plus de contexte.

## Améliorations de l’accessibilité dans Tableau 2022.4

### Liens vers les fiches miniatures

Nous avons remplacé les URL complexes des miniatures en mode carte par le nom du contenu. Par exemple, au lieu qu’un lecteur d’écran affiche « https://help.tableau.com/current/pro/desktop/fr-ca/accessibility\_dashboards.htm », il affichera plutôt « Créer des tableaux de bord accessibles ».

## Améliorations de l’accessibilité dans Tableau 2021.3

### Ordre de navigation au clavier

Nous avons mis à jour la navigation par défaut des visualisations pour qu’elle se fasse généralement de gauche à droite et de haut en bas. Nous avons également ajouté un processus manuel de mise à jour de l’ordre des onglets. Consultez ce document d’aide pour obtenir des instructions.

### Palettes de couleurs à contraste élevé

Nous avons ajouté des palettes de couleurs à contraste élevé pour les visualisations.  
  
![Boîte de dialogue Modifier les couleurs avec la palette Daltonien sélectionnée.](/tableau/current/fr-ca/tableau/fr-ca/Img/access_colorblindpalette.png)