---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfab1bf9a4d8e255ffd5c67bc9ac0c934100263aabda7c277f2a436e727331c4
title: Créer une carte simple
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63d1f47f36264ee45a812d234d4e7341e826fa4c8a1f5acfdcdd9f30ab378c5d
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer une carte simple

Vous pouvez créer plusieurs types de carte différents pour vos analyses géographiques dans Tableau. Si vous débutez avec les cartes ou souhaitez simplement tirer parti des fonctions de cartographie intégrées de Tableau, vous pouvez créer une carte simple à points ou une carte pleine (polygone) comme dans les exemples ci-dessous.

**Prérequis :** pour que vous puissiez créer une carte simple, votre source de données doit contenir des données de lieux (par exemple, des noms de lieu ou des coordonnées de latitude et longitude). Si votre source de données ne contient pas de données de lieux, consultez la section [Données de carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_data.htm) pour savoir comment vous connecter à des données de lieux.

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/maps_simple6.png" alt="Une carte à points des États-Unis avec des données de vente par région codées dans la taille des repères."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/maps_simple5.png" alt="Une carte simple pleine des États-Unis."></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

Cette rubrique montre comment créer une carte simple à l’aide d’un exemple. Pour suivre l’exemple ci-dessous, ouvrez Tableau Desktop et connectez-vous à la source de données **Sample - Superstore** qui est fournie avec Tableau.

## Créer une carte simple à points

1. Accédez à une feuille de calcul.
2. Dans le volet **Données**, ouvrez le dossier Lieu et double-cliquez sur État.
    
    Une vue de carte est automatiquement créée parce que le champ Région est un champ géographique. Pour en savoir plus sur les champs géographiques et comment les créer, consultez [Affecter un rôle géographique à un champ](https://help.tableau.com/current/public/desktop/fr-ca/maps_geographicroles.htm#AssignRole).
    
    ![Une carte simple à points.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple1.png)
3. Dans la table Commandes du volet Données, faites glisser **Ventes** vers **Table** sur la fiche Repères.
    
    Les points de données sur la carte se mettent à jour pour afficher la quantité de ventes de manière proportionnelle.
    
    ![Une carte à points des États-Unis avec des données de vente par région codées dans la taille des repères.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple2.png)
4. Sélectionnez **Cartes** > **Couches en arrière-plan**.
5. Dans le volet Arrière-plan, cliquez sur le menu déroulant Style et sélectionnez Normal.
6. Dans Couches de carte en arrière-plan, effacez Noms des pays/régions. La carte d’arrière-plan se met à jour avec les nouveaux paramètres.  
    ![Une carte à points des États-Unis avec des données de vente par région codées dans la taille des repères et le volet Couche d’arrière-plan affiché.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple7.png)

## Créer une carte simple pleine (polygone)

1. Accédez à une nouvelle feuille de calcul.
2. Dans le volet **Données**, ouvrez le dossier Lieu et double-cliquez sur **État**.
    
    Une vue de carte est automatiquement créée.
    
    ![Une carte simple à points.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple1.png)
3. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez **Carte**.
    
    ![Le menu déroulant du type de repère.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple3.png)
    
    La vue de carte se met à jour en une carte pleine (polygone).
    
    ![Une carte des États-Unis, délimitant les frontières des régions.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple4.png)
4. Dans la table Commandes du volet Données, faites glisser **Ventes** vers **Couleur** sur la fiche Repères.
    
    Les polygones sur la carte se mettent à jour pour afficher la quantité de ventes en utilisant des couleurs.
    
    ![Une carte simple pleine des États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple5.png)

## Créer une carte de densité (carte thermique)

Les cartes de densité, aussi appelées cartes de thermiques, vous aident à identifier les lieux avec des nombres plus élevés ou plus faibles de points de données. Les cartes de densité sont plus efficaces lorsque vous travaillez avec un ensemble de données contenant de nombreux points de données où les repères sur la fiche se chevauchent considérablement.

Pour en savoir plus sur les cartes de densité et comment les créer et les personnaliser, consultez [Créer des cartes de densité montrant les tendances ou la densité dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_howto_heatmap.htm).

Pour suivre cet exemple, téléchargez le fichier [heatmap\_taxi\_howto example workbook.](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/fr-ca/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag) (Cliquez sur Télécharger dans le coin supérieur droit) et ouvrez-le dans Tableau Desktop.

1. Accédez à une nouvelle feuille de calcul.
2. Dans le volet Données, faites glisser Latitude du lieu de ramassage et Longitude du lieu de ramassage sur l’espace de travail.

Une vue de carte est automatiquement créée.  
![Une carte de la ville de New York avec un seul point bleu représentant un lieu d’embarquement pour les taxis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple10.png)

Remarque : comme Tableau calcule la moyenne de la latitude et de la longitude des données, il n’y a qu’un seul repère sur l’espace de travail. Une mise à jour est effectuée lorsque vous ajoutez une mesure.

1. Dans le champ mesure, faites glisser ID vers Détails sur la fiche Repères, par exemple.
2. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Densité.  
    ![Le menu déroulant du type de repère.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple3.png)

Les repères sont mis à jour sur la fiche pour montrer la concentration de ramassages de taxis par lieu. Option

les couleurs plus foncées indiquent les lieux où il y a plus de ramassages, et les couleurs plus claires indiquent les lieux où il y a moins de ramassages.  
![Une carte de densité des lieux d’embarquement pour les taxis à New York.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_simple9.png)

## Voir également :

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm)

[Créer des cartes dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build2.htm)

[Personnaliser l’aspect de votre carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_options.htm)