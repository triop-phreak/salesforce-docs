---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 418a96a6c35e1f8b3fe7e2206d2a7c10246e6b61f7dd6741bac9214f1ce2d690
title: Ajouter des images de Google Maps et OpenStreetMap comme images d’arrière-plan dans Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/bkimages_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/bkimages_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a579deca9903a9d523431cbbfbb3b6c138755b7957da717154cd97fb9228cacf
description: Add Google Maps or OpenStreetMap images as static backgrounds and plot data using coordinates.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Ajouter des images de Google Maps et OpenStreetMap comme images d’arrière-plan dans Tableau

Vous pouvez ajouter des images de Google Maps ou OpenStreetMap comme images d’arrière-plan statiques dans Tableau, puis tracer des points de données dessus. Pour tracer des points de donnée sur une image d’arrière-plan de Google Maps ou OpenStreetMaps, il vous faut les coordonnées de latitude et de longitude de vos données.

Cette rubrique décrit comment obtenir les coordonnées de latitude et de longitude pour Google Maps ou OpenStreetMaps, et comment les tracer sur une image d’arrière-plan dans Tableau.

## Étape 1 : Trouver vos coordonnées de carte

Suivez les étapes ci-dessous pour trouver les coordonnées de carte pour Google Maps ou OpenStreetMaps.

### Option 1 : Cartographie de points de données sur Google Maps

1. Accédez à [http://www.gorissen.info/Pierre/maps/googleMapLocation.php](http://www.gorissen.info/Pierre/maps/googleMapLocation.php) et localisez la zone géographique où tracer des points de données.
2. Une fois que vous avez localisé la zone souhaitée, pointez sur la partie la plus à l’Est de la zone, et notez les coordonnées de longitude (affichées en bas à droite de la carte). Procédez de même pour la partie la plus à l’Ouest de la zone.
3. Pointez sur la partie la plus au Nord de la zone et notez les coordonnées de latitude. Faites de même pour la partie la plus au Sud de la zone.
    
    Vous devriez maintenant avoir deux coordonnées de latitude (une Nord et une Sud) et deux coordonnées de longitude (une Est et une Ouest).
    
    ![Quatre cases affichent les coordonnées de la carte.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/bkimages_maps1.png)
    
    Vous utiliserez ces coordonnées pour définir l’échelle de votre image d’arrière-plan dans Tableau, et pour vous assurer que vous pouvez tracer les points de données sur l’image en utilisant les coordonnées de latitude et de longitude.
4. Prenez une capture d’écran de votre carte et enregistrez-la sur votre ordinateur.
5. Suivez les étapes décrites dans la section « [Étape 2 : Ajouter votre image de carte en tant qu’image d’arrière-plan](#Step2) » pour ajouter l’image en tant qu’image d’arrière-plan dans Tableau.

### Option 2 : Cartographie de points de données sur une carte dans OpenStreetMap

1. Accédez à [http://www.openstreetmap.org](http://www.openstreetmap.org/#map=11/47.6076/-122.5484) et faites un zoom avant sur la zone géographique où vous souhaitez tracer les points de données.
2. Dans la barre de menu supérieur, cliquez sur **Exporter**.
    
    Le volet Exporter fournit les coordonnées de latitude et longitude de la zone dans la vue. Vous pouvez modifier ces coordonnées pour sélectionner une autre zone.
3. Notez les coordonnées affichées dans la zone.
4. Sur le côté droit de la page, cliquez sur l’icône Partager, puis cliquez sur le bouton **Télécharger**.
5. Suivez les étapes décrites dans « [Étape 2 : Ajouter votre image de carte en tant qu’image d’arrière-plan](#Step2) » pour ajouter votre image de carte en tant qu’image d’arrière-plan dans Tableau.

## Étape 2 : Ajouter votre image de carte en tant qu’image d’arrière-plan

1. Ouvrez Tableau Desktop et connectez-vous aux données que vous souhaitez tracer sur l’image de carte.
2. Sélectionnez Cartes\> Images d’arrière-plan, et sélectionnez la source de données à utiliser pour tracer des données sur votre image d’arrière-plan.
3. Dans la boîte de dialogue Images d’arrière-plan, cliquez sur Ajouter une image.
4. Dans la boîte de dialogue Ajouter une image d’arrière-plan, cliquez sur Parcourir, puis accédez à l’emplacement de l’image de carte que vous avez créée à l’étape 1 :
5. Dans la boîte de dialogue Ajouter une image d’arrière-plan, procédez comme suit :
    
    - Dans la liste déroulante **Champ X**, sélectionnez Longitude (généré).
    - Dans la zone **Gauche**, entrez la longitude la plus à l’Est dans votre image de carte.
    - Dans la zone **Droite**, entrez la longitude la plus à l’Ouest dans votre image de carte.
    - Dans la liste déroulante Champ Y, sélectionnez Latitude (généré).
    - Dans la zone inférieure, entrez la latitude la plus au Sud dans votre image de carte.
    - Dans la zone supérieure, entrez la latitude la plus au Nord dans votre image de carte.
6. Une fois que vous avez terminé, cliquez sur OK à la fois dans les boîtes de dialogue Ajouter une image d’arrière-plan et Images d’arrière-plan.
7. Sélectionnez Cartes\>Cartes d’arrière-plan\>Aucune.
    
    L’image d’arrière-plan s’affiche uniquement s’il n’y a pas de carte d’arrière-plan.
8. Depuis le volet Mesures, faites glisser **Latitude (généré)** vers l’étagère Lignes et **Longitude (généré)** vers l’étagère Colonnes.
    
    Votre image d’arrière-plan devrait apparaître dans la vue. Si elle n’apparaît pas ou si elle apparaît à une échelle incorrecte, procédez comme suit pour corriger vos axes.
9. Dans la vue, double-cliquez sur l’axe Y.
10. Dans la boîte de dialogue Modifier l’axe, sous Plage, sélectionnez **Fixe**.
11. Dans la zone de texte **Fin fixe**, entrez la longitude la plus au Sud dans votre image de carte.
12. Dans la zone de texte **Début fixe**, entrez la longitude la plus au Nord dans votre image de carte.
13. Cliquez sur **OK**.
14. Répétez les étapes 9 - 13 pour l’autre axe.

Pour savoir comment tracer vos données dans l’image d’arrière-plan, consultez les étapes 1, 2 et 4 dans [Détecter les coordonnées d’image d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-fr/bkimages_coordinates.htm).

## Voir également :

[Utiliser des images d’arrière-plan dans vos vues](https://help.tableau.com/current/public/desktop/fr-fr/bkimages.htm)

[Détecter les coordonnées d’image d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-fr/bkimages_coordinates.htm)

[Utiliser des cartes Mapbox](https://help.tableau.com/current/public/desktop/fr-fr/maps_mapsources_mapbox.htm)

[Utiliser les serveurs WMS (Web Map Service)](https://help.tableau.com/current/public/desktop/fr-fr/maps_mapsources_wms.htm)

[Sélectionner des cartes d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-fr/maps_mapsources.htm)