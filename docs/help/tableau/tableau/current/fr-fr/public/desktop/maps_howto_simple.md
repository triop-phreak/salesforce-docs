---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdd242e000308e3ccfe7bcd1a5063bd4370916970a5da0e964b8abbae8432242
title: Créer une carte simple
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7502056ad4f1aed7d21db37794c9044271441d89878d90592ea2ac1ca365cf8b
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer une carte simple

Vous pouvez créer plusieurs types de carte différents pour vos analyses géographiques dans Tableau. Si vous débutez avec les cartes ou souhaitez simplement tirer parti des fonctions de cartographie intégrées de Tableau, vous pouvez créer une carte simple à points ou une carte pleine (polygone) comme dans les exemples ci-dessous.

**Prérequis** : pour que vous puissiez créer une carte simple, votre source de données doit contenir des données de lieux (par exemple noms de lieu, ou coordonnées de latitude et longitude). Si votre source de données ne contient pas de données de lieux, consultez la section [Données de carte](https://help.tableau.com/current/public/desktop/fr-fr/maps_data.htm) pour savoir comment vous connecter à des données de lieux.

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/maps_simple6.png" alt="Une carte à points des États-Unis avec des données de vente par État codées dans la taille des repères."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/maps_simple5.png" alt="Une carte simple et pleine des États-Unis."></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

Cette rubrique montre comment créer une carte simple à l’aide d’un exemple. Pour suivre l’exemple ci-dessous, ouvrez Tableau Desktop et connectez-vous à la source de données **Sample - Superstore** qui est fournie avec Tableau.

## Créer une carte simple à points

1. Accédez à une feuille de calcul.
2. Dans le volet **Données**, ouvrez le dossier Emplacement et double-cliquez sur État.
    
    Une carte est automatiquement créée parce que le champ d’État est un champ géographique. Pour en savoir plus sur les champs géographiques et comment les créer, consultez [Affecter un rôle géographique à un champ](https://help.tableau.com/current/public/desktop/fr-fr/maps_geographicroles.htm#AssignRole).
    
    ![Une carte simple à points.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple1.png)
3. Depuis la table Orders (Commandes) dans le volet Données, faites glisser **Sales** (Ventes) vers **Taille** sur la fiche Repères.
    
    Les points de données sur la carte se mettent à jour pour afficher la quantité de ventes de manière proportionnelle.
    
    ![Une carte à points des États-Unis avec des données de vente par État codées dans la taille des repères.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple2.png)
4. Sélectionnez **Cartes** > **Couches d’arrière-plan**.
5. Dans le volet d’arrière-plan, cliquez sur le menu déroulant Style et sélectionnez Normal.
6. Dans Couches de carte d’arrière-plan, effacez Noms des pays/régions. La carte d’arrière-plan se met à jour avec les nouveaux paramètres.  
    ![Une carte à points des États-Unis avec des données de vente par État codées dans la taille des repères et affichage du volet Couche d’arrière-plan.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple7.png)

## Créer une carte simple pleine (polygone)

1. Accédez à une nouvelle feuille de calcul.
2. Dans le volet **Données**, ouvrez le dossier Emplacement et double-cliquez sur **État**.
    
    Une carte est automatiquement créée.
    
    ![Une carte simple à points.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple1.png)
3. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez **Carte**.
    
    ![Le menu déroulant du type de repères.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple3.png)
    
    La carte se met à jour en une carte pleine (polygone).
    
    ![Une carte des États-Unis, délimitant les frontières des États.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple4.png)
4. Depuis la table Orders (Commandes) dans le volet Données, faites glisser **Sales** (Ventes) vers **Couleur** sur la fiche Repères.
    
    Les polygones sur la carte se mettent à jour pour afficher la quantité de ventes en utilisant des couleurs.
    
    ![Une carte simple et pleine des États-Unis.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple5.png)

## Créer une carte de chaleur (carte de densité)

Les cartes de chaleur, également appelées cartes de densité, vous aident à identifier les lieux avec des nombres plus élevés ou plus faibles de points de données. Les cartes de chaleur sont particulièrement efficaces lorsque vous travaillez avec un ensemble de données contenant de nombreux points de données où il existe un chevauchement important entre les repères sur la carte.

Pour plus d’informations sur les cartes de chaleur et comment les créer et les personnaliser dans Tableau, consultez [Créer des cartes de chaleur montrant les tendances ou la densité dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_heatmap.htm).

Pour suivre cet exemple, téléchargez l’[exemple de classeur heatmap\_taxi\_howto.](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/fr-fr/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag) (Cliquez sur Télécharger dans le coin supérieur droit) et ouvrez-le dans Tableau Desktop.

1. Accédez à une nouvelle feuille de calcul.
2. Dans le volet Données, faites glisser Latitude de la station et Longitude de la station sur l’espace de travail.

Une carte est automatiquement créée.  
![Une carte de la ville de New York avec un seul point bleu représentant une station de taxis.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple10.png)

Remarque : étant donné que Tableau fait la moyenne de la latitude et de la longitude des données, il n’y a qu’un seul repère sur l’espace de travail. Ces données seront mises à jour lorsque vous ajouterez une mesure.

1. Faites glisser un champ de mesure vers Détail sur la fiche Repères.
2. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Densité.  
    ![Le menu déroulant du type de repères.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple3.png)

Les repères sont mis à jour sur la carte pour montrer la concentration de stations de taxis par emplacement. Option

les couleurs plus foncées indiquent les emplacements avec plus de stations, et les couleurs plus claires indiquent les emplacements avec moins de stations.  
![Une carte de densité des stations de taxis à New York.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_simple9.png)

## Voir également :

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/maps_build.htm)

[Créer des cartes dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/maps_build2.htm)

[Personnaliser l’aspect de votre carte](https://help.tableau.com/current/public/desktop/fr-fr/maps_options.htm)