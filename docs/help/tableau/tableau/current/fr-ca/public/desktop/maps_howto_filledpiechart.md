---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0961dbb6a236f83eb0094d3dedac7fbe9ff75e529bfc4b04b67e6b35e756691b
title: Créer des cartes pleines avec des graphiques à secteurs dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_howto_filledpiechart.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_howto_filledpiechart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e0fee315f8145dcfed29e0c1f6b89c012ec16a83ff6b100b393a5492e7c5b8d
description: Create filled maps with pie charts to show proportions by geographic location.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des cartes pleines avec des graphiques à secteurs dans Tableau

Le type de repère de cercle peut être utile pour afficher des proportions simples par rapport à un tout relatif. Par exemple, les repères de cercle peuvent être utiles lorsque vous souhaitez afficher le pourcentage de bénéfices pour un produit par emplacement géographique.

Dans cet exemple, le type de repère de cercle est utilisé avec le type de repère Carte pleine pour afficher le pourcentage de bénéfices pour les fournitures de bureau, les meubles et la technologie, par rapport aux bénéfices totaux par État. Il utilise la source de données Sample-Superstore livrée avec Tableau Desktop.

## Créer la vue de carte avec des couches

1. Dans Tableau, ouvrez un nouveau classeur et connectez-vous à la source de données Sample-Superstore.
2. Dans la page Source de données, cliquez sur Feuille 1 pour accéder à une nouvelle feuille de calcul.
3. Dans le volet Données, sous la table Commandes, ouvrez le dossier Lieu et double-cliquez sur État.
    
    Tableau crée une carte avec des symboles affichant un point de données pour chaque État de la source de données Sample-Superstore.
4. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère, et sélectionnez le type de repère **Carte**.
    
    ![menu déroulant dans la fiche Repères développé pour afficher différentes options de type de graphique, avec la carte sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/filled_pie1.png)
5. Depuis le volet Données, faites glisser **Profit** vers **Couleur** sur la fiche Repères.
6. Dans le volet Données, sous la table Commandes, ouvrez le dossier Emplacement et faites glisser État sur la carte. Lorsque le champ est au-dessus de la carte, vous verrez une option pour Ajouter une couche de repères. Déposez State à cet endroit pour créer une nouvelle couche.  
    ![La zone Ajouter une couche de repères qui s’affiche lorsque vous faites glisser un champ géographique vers un espace de travail contenant déjà une carte.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_marks_layer.png)  
    
    Vous avez maintenant une carte contenant deux couches : des polygones pleins représentant les États et montrant les bénéfices, ainsi que des points situés au milieu de chaque État. Nous transformerons ces points en graphiques à secteurs dans les prochaines étapes.
7. Si vous souhaitez organiser et nommer vos couches, cliquez sur la flèche déroulante à droite du nom de la couche, sélectionnez Renommer et renommez la couche avec un nom qui reflète son contenu, par exemple, « Graphique à secteurs ».
8. Sur la couche Graphique à secteurs, cliquez sur le menu déroulant Type de repère, et sélectionnez le type de repère Secteurs.  
    ![La liste déroulante de la fiche Repères avec le type de repères Secteurs sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_marks_pie_mark.png)
9. Dans la table Commandes du volet Données, faites glisser Ventes vers Taille sur la fiche Repères de la couche Graphique à secteurs.
    
    La somme des ventes pour chaque État s’affiche sous forme de cercles proportionnels.
10. Sous le tableau Commandes dans le volet Données, ouvrez le dossier Produit et faites glisser Catégorie vers Couleur sur la fiche Repères.  
    Conseil : Si les graphiques à secteurs sont de taille trop petite, cliquez sur Taille dans la fiche Repères pour ajuster la taille.  
    La carte se met à jour de manière à afficher la somme des bénéfices ainsi que la somme des ventes pour chaque catégorie et chaque État.

![Une carte affichant les ventes par catégorie aux États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/filled_pie4.png)

## Construire la vue de carte à l’aide d’un axe double

1. Dans Tableau, ouvrez un nouveau classeur et connectez-vous à la source de données Sample-Superstore.
2. Dans la page Source de données, cliquez sur Feuille 1 pour accéder à une nouvelle feuille de calcul.
3. Dans le volet Données, sous la table Commandes, ouvrez le dossier Lieu et double-cliquez sur État.
    
    Tableau crée une carte avec des symboles affichant un point de données pour chaque État de la source de données Sample-Superstore.
4. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère, et sélectionnez le type de repère **Carte**.
    
    ![menu déroulant dans la fiche Repères développé pour afficher différentes options de type de graphique, avec la carte sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/filled_pie1.png)
5. Depuis le volet Données, faites glisser **Profit** vers **Couleur** sur la fiche Repères.
6. Depuis le volet Données, faites glisser **Latitude (générée)** vers l’étagère **Lignes**, et placez-la à droite de l’autre champ Latitude.
    
    Vous avez maintenant deux vues de carte identiques.
7. Sur l’étagère Lignes, faites un clic droit sur le second champ **Latitude** et sélectionnez **Axe double**.  
    ![Un menu déroulant développé à partir d’un champ sur l’étagère Lignes avec l’option Axe double sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/filled_pie3.png)  
    
    La seconde carte est maintenant superposée sur la première carte. Il y a désormais trois listes déroulantes sur la fiche Repères : une pour chaque vue de carte, et une pour les deux vues (Toutes). Ce sont trois fiches Repères distinctes que vous pouvez utiliser pour contrôler les détails visuels de chacune des vues de carte.
8. Sur la fiche Repères, cliquez sur l’un des onglets Latitude (générée), puis cliquez sur le menu déroulant Type de repère et sélectionnez Camembert.
9. Dans la table Commandes du volet Données, faites glisser **Ventes** vers **Taille** sur la fiche Repères Latitude (générée) que vous avez sélectionnée.
    
    La somme des ventes pour chaque État s’affiche sous forme de cercles proportionnels.
10. Sous le tableau Commandes, ouvrez le dossier Produit et faites glisser **Catégorie** vers **Couleur** sur la même fiche Repères.

Conseil : Si les graphiques à secteurs sont de taille trop petite, cliquez sur Taille dans la fiche Repères pour ajuster la taille.

La vue de carte affiche désormais la somme des bénéfices ainsi que la somme des ventes pour chaque catégorie, pour chaque Région.

![Une carte affichant les ventes par catégorie aux États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/filled_pie4.png)

## Voir également :

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm)

[Prise en main de la cartographie avec Tableau](https://help.tableau.com/current/public/desktop/fr-ca/buildexamples_maps.htm)