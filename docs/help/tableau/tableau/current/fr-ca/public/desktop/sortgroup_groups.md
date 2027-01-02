---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39a4eb673cd2028f59f7d82321d6ea82f78fcf6866557049bac496288e7858dc
title: Corriger les erreurs de données ou regrouper des membres de dimension en réunissant vos données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62cf35555a5731dd61faa81f5ef8e25dca9f8bb7f280d051273dcedce2d7cd8a
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Corriger les erreurs de données ou regrouper des membres de dimension en réunissant vos données

Si vous utilisez des groupes pour corriger des erreurs de données (par exemple, pour associer "CA" et "Californie") ou pour associer des membres de dimensions (par exemple, pour associer des régions "Est" et "Ouest"), l’option la plus aisée consiste à sélectionner les en-têtes dans la vue.

1. Maintenez la touche CTRL ou Maj de votre clavier enfoncée pour sélectionner plusieurs en-têtes dans la vue. Sur Mac, maintenez enfoncée la touche Cmd.
2. Pour créer un groupe, effectuez l’une des opérations suivantes :
    
    - Dans Tableau Desktop, cliquez sur le bouton Groupe ![Une icône de pièce jointe en forme de trombone et une icône de menu contextuel.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ad-hoc1.png) dans la barre d’outils, faites un clic droit et sélectionnez Groupe ou cliquez sur l’icône Groupe dans la barre d’outils.
    - Dans Tableau Server ou Tableau Cloud, cliquez sur l’icône Groupe dans l’infobulle.
    
    ![Un graphique à barres avec deux lignes et trois colonnes. La première colonne est intitulée Sous-catégorie et contient les valeurs Accessoires, Appareils, Art, Classeurs,](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ad-hoc2.png)

Les membres sélectionnés sont regroupés en un seul membre. Dans cet exemple, la vue affiche désormais SOMME(Ventes) pour toutes les liaisons, enveloppes et fermetures en tant qu’un repère unique. Un nom par défaut est automatiquement créé à l’aide du nom des membres regroupés. La dimension sur l’étagère Lignes ou Colonnes est remplacée par le nouveau champ groupé.

![Un graphique à barres avec deux colonnes. La première colonne est intitulée « Sous-catégorie » et contient les sous-catégories de produits. La deuxième colonne est intitulée « Ventes » et contient la somme des ventes pour chaque sous-catégorie.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ad-hoc3.png)