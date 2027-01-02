---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccb874c1ad7d4129c2f0b0d049f527402910fdd085b2789d93bfb0c99169a6fd
title: Corriger les erreurs de données ou regrouper des membres de dimension en réunissant vos données
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 932a8f14376bcd882a0159251a0f8cb696e32bb011a48925b20031bf9f1c10e4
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
    
    - Dans Tableau Desktop, cliquez sur le bouton Groupe ![Une icône de pièce jointe en forme de trombone et une icône de menu contextuel.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/ad-hoc1.png) dans la barre d’outils, faites un clic droit et sélectionnez Groupe ou cliquez sur l’icône Groupe dans la barre d’outils.
    - Dans Tableau Server ou Tableau Cloud, cliquez sur l’icône Groupe dans l’infobulle.
    
    ![Un graphique à barres avec deux lignes et trois colonnes. La première colonne est intitulée Sous-catégorie et contient les valeurs Accessoires, Appareils, Art, Classeurs,](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/ad-hoc2.png)

Les membres sélectionnés sont regroupés en un seul membre. Dans cet exemple, la vue affiche désormais SOMME(Ventes) pour toutes les liaisons, enveloppes et fermetures en tant qu’un repère unique. Un nom par défaut est automatiquement créé à l’aide du nom des membres regroupés. La dimension sur l’étagère Lignes ou Colonnes est remplacée par le nouveau champ groupé.

![Un graphique à barres avec deux colonnes. La première colonne est intitulée « Sous-catégorie » et contient les sous-catégories de produits. La deuxième colonne est intitulée « Ventes » et contient la somme des ventes pour chaque sous-catégorie.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/ad-hoc3.png)