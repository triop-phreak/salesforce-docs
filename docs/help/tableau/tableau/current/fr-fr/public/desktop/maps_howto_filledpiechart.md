---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10573878b75d2126f8d868f26ec89f21871648175b6dcd57dd434f981418ce35
title: Créer des cartes pleines avec des graphiques à secteurs dans Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/maps_howto_filledpiechart.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_filledpiechart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5f138d56018131362cf7c6e18289770b4512a5c3a4b22ce34705c4205f050f8
description: Create filled maps with pie charts to show proportions by geographic location.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des cartes pleines avec des graphiques à secteurs dans Tableau

Le type de repère de cercle peut être utile pour afficher des proportions simples par rapport à un tout relatif. Par exemple, les repères de cercle peuvent être utiles lorsque vous souhaitez afficher le pourcentage de bénéfices pour un produit par emplacement géographique.

Dans cet exemple, le type de repère de cercle est utilisé avec le type de repère Carte pleine pour afficher le pourcentage de bénéfices pour les fournitures de bureau, les meubles et la technologie, par rapport aux bénéfices totaux par État. Il utilise la source de données Sample-Superstore livrée avec Tableau Desktop.

## Créer la carte à l’aide de couches

1. Dans Tableau, ouvrez un nouveau classeur et connectez-vous à la source de données Sample-Superstore.
2. Dans la page Source de données, cliquez sur Feuille 1 pour accéder à une nouvelle feuille de calcul.
3. Dans le volet Données, sous la table Orders (Commandes), ouvrez le dossier Emplacement et double-cliquez sur State (État).
    
    Tableau crée une carte avec des symboles affichant un point de données pour chaque État de la source de données Sample-Superstore.
4. Dans la fiche Repères, cliquez sur le menu déroulant Type de repère, et sélectionnez le type de repère **Carte**.
    
    ![menu déroulant dans la fiche Repères, développé pour afficher différentes options de type de graphique, avec sélection de Carte.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/filled_pie1.png)
5. Depuis le volet Données, faites glisser **Profit** vers **Couleur** dans la fiche Repères.
6. Dans le volet Données, sous la table Orders (Commandes), ouvrez le dossier Emplacement et faites glisser State (État) vers la carte. Une fois le champ sur la carte, vous verrez une option pour Ajouter une Couche Repères. Déposez State ici pour créer une nouvelle couche.  
    ![La zone Ajouter une couche Repères qui apparaît lorsque vous faites glisser un champ géographique sur un espace de travail contenant déjà une carte.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_marks_layer.png)  
    
    Votre carte comporte désormais deux couches : des polygones remplis pour les États affichant un profit et des emplacements de points au milieu de chaque État. Nous transformerons ces points en graphique à secteurs dans les prochaines étapes.
7. Si vous souhaitez organiser et nommer vos couches, cliquez sur la flèche déroulante à droite du nom de la couche, sélectionnez Renommer et renommez la couche avec un nom qui reflète son contenu, par exemple, « Graphique à secteurs ».
8. Sur la couche Graphique à secteurs, cliquez sur le menu déroulant Type de repère, et sélectionnez le type de repère Secteurs.  
    ![La liste déroulante de la fiche Repères avec le type Repère « Secteur » sélectionné.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_marks_pie_mark.png)
9. Depuis la table Orders (Commandes) dans le volet Données, faites glisser Sales (Ventes) vers Taille dans la fiche Repères sur la couche Graphique à secteurs.
    
    La somme des ventes pour chaque État s’affiche sous forme de cercle à taille proportionnelle.
10. Sous la table Orders dans le volet Données, ouvrez le dossier Product et faites glisser Catégorie vers Couleur dans la fiche Repères.  
    Si les graphiques à secteurs sont de taille trop petite, cliquez sur Taille dans la fiche Repères pour ajuster la taille.  
    La carte affiche désormais la somme des bénéfices ainsi que la somme des ventes pour chaque catégorie et pour chaque État.

![Une carte affichant les ventes par catégorie à travers les États-Unis.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/filled_pie4.png)

## Créer la carte à l’aide d’un axe double

1. Dans Tableau, ouvrez un nouveau classeur et connectez-vous à la source de données Sample-Superstore.
2. Dans la page Source de données, cliquez sur Feuille 1 pour accéder à une nouvelle feuille de calcul.
3. Dans le volet Données, sous la table Orders (Commandes), ouvrez le dossier Emplacement et double-cliquez sur State (État).
    
    Tableau crée une carte avec des symboles affichant un point de données pour chaque État de la source de données Sample-Superstore.
4. Dans la fiche Repères, cliquez sur le menu déroulant Type de repère, et sélectionnez le type de repère **Carte**.
    
    ![menu déroulant dans la fiche Repères, développé pour afficher différentes options de type de graphique, avec sélection de Carte.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/filled_pie1.png)
5. Depuis le volet Données, faites glisser **Profit** vers **Couleur** dans la fiche Repères.
6. Dans Mesures, faites glisser **Latitude (générée)** vers l’étagère **Lignes**, et placez-la à droite de l’autre champ Latitude.
    
    Vous avez maintenant deux cartes identiques.
7. Sur l’étagère Lignes, faites un clic droit sur le second champ **Latitude** et sélectionnez **Axe double**.  
    ![Un menu déroulant développé à partir d’un champ sur l’étagère Lignes avec l’option Axe double sélectionnée.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/filled_pie3.png)  
    
    La seconde carte est maintenant superposée sur la première carte. Il y a désormais trois listes déroulantes sur la fiche Repères : une pour chaque carte, et une pour les deux vues (Tout). Ce sont trois fiches Repères distinctes que vous pouvez utiliser pour contrôler les détails visuels de chacune des cartes.
8. Dans la fiche Repères, cliquez sur l’un des onglets Latitude (générée), puis cliquez sur le menu déroulant Type de repère et sélectionnez Secteurs.
9. Depuis la table Orders (Commandes) dans le volet Données, faites glisser **Sales** (Ventes) vers **Taille** dans la fiche Repères Latitude (générée) que vous avez sélectionnée.
    
    La somme des ventes pour chaque État s’affiche sous forme de cercle à taille proportionnelle.
10. Sous la table Orders, ouvrez le dossier Product et faites glisser **Catégorie** vers **Couleur** sur la même fiche Repères.

Conseil : si les graphiques à secteurs sont de taille trop petite, cliquez sur Taille dans la fiche Repères pour ajuster la taille.

La carte affiche désormais la somme des bénéfices ainsi que la somme des ventes pour chaque catégorie et pour chaque État.

![Une carte affichant les ventes par catégorie à travers les États-Unis.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/filled_pie4.png)

## Voir également :

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/maps_build.htm)

[Prise en main des cartes avec Tableau](https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_maps.htm)