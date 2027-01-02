---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07c033f9ead491dd15e33e988f285692ddf227f535a94cac8330cc976e60305c
title: Lier des fichiers de données spatiales dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1dcf0f000cbfc487d5aa763147f7ee60de2d66ec71c1a947bdb37d213aaf9ad6
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Lier des fichiers de données spatiales dans Tableau

Vous pouvez utiliser les données spatiales pour créer des cartes ou autres types de graphiques dans Tableau. Si vous disposez de deux sources de données spatiales, vous pouvez les lier à l’aide de leurs fonctions spatiales (géographie ou géométrie). Vous pouvez soit lier deux fichiers de données spatiales ensemble soit utiliser un calcul spatial pour lier un fichier de données spatiales avec des données non spatiales incluant des champs de latitude et de longitude.

Tableau prend en charge la connexion aux sources de données spatiales suivantes :

- Fichiers de formes
- Tables MapInfo
- Fichiers Keyhole Markup Language (KML)
- Fichiers GeoJSON
- Fichiers TopoJSON
- Bases de données géographiques de fichiers Esri

Si l’information est représentée en WKT (Well Known Text) dans un fichier CSV ou Excel, vous pouvez importer les données et les traduire ensuite en données spatiales sur la page Source de données. Vous pouvez également utiliser MAKEPOINT pour convertir des données contenant des coordonnées de latitude et de longitude en données spatiales. Consultez [Créer une source de données spatiales à l’aide de MAKEPOINT](https://help.tableau.com/current/public/desktop/fr-ca/functions_functions_spatial.htm#Create).

Pour plus d’information sur les types de fichiers de données spatiales auxquels vous pouvez vous connecter dans Tableau, et la manière de se connecter à ces fichiers, consultez l’exemple de connecteur [Fichier de données spatiales](https://help.tableau.com/current/public/desktop/fr-ca/examples_spatial_files.htm).

**Remarque importante :** dans Tableau 2021.3 ou version ultérieure, vous pouvez créer des jointures de données spatiales entre des entités point/polygone, polygone/ligne, polygone/polygone et ligne/polygone. Dans Tableau 2021.2 et les versions antérieures, les jointures de données spatiales ne peuvent être créées qu’entre des points et des polygones.

## Lier des fichiers de données spatiales

> [!TIP]
> 
> Conseil : Pour créer, modifier ou afficher des jointures de données spatiales, vous devez ouvrir une table logique dans l’espace de travail des relations (la zone qui s’affiche lorsque vous ouvrez ou créez une source de données pour la première fois) et accéder à l’espace de travail des jointures.

1. Ouvrez Tableau et connectez-vous à la première source de données spatiales.
2. Ouvrez l’espace de travail des jointures de votre source de données en double-cliquant sur la table de l’espace de travail pour ouvrir l’espace de travail des jointures (couche physique).
3. En haut à gauche de la page Source de données, sous Connexions, cliquez sur Ajouter.
4. Dans le menu Ajouter une connexion qui s’affiche, connectez-vous à votre seconde source de données. Faites glisser la seconde source de données vers l’espace de travail des jointures.  
    ![Un diagramme d’une jointure spatiale entre des ensembles de données spatiales.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatial_join1.png)

1. Cliquez sur l’icône Jointure.
2. Dans la boîte de dialogue Jointure qui s’affiche, procédez comme suit :

- Sélectionnez un type de jointure.
    
    Pour plus d’information sur chacun de ces types, consultez [Lier vos données](https://help.tableau.com/current/public/desktop/fr-ca/joining_tables.htm#jointypes).
- Dans Source de données, sélectionnez un champ de données spatiales par lequel effectuer la jointure.
    
    Remarque : la géométrie est le nom du champ par défaut pour les sources de fichiers de données spatiales : sauf dans SQL Server où les utilisateurs créent des noms de fichiers. Une icône de globe ![Icône de globe indiquant qu’un rôle géographique s’applique au champ.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/globe.png) s’affiche à côté des champs de données spatiales.
- Pour la seconde source de données, sélectionnez un autre champ de données spatiales. Si votre seconde source de données n’est pas un fichier de données spatiales et contient des champs de latitude et de longitude, sélectionnez Créer un calcul de jointure comme clause de jointure pour que vos données puissent être utilisées dans une jointure spatiale. Pour plus d’informations, consultez [Fonctions spatiales](https://help.tableau.com/current/public/desktop/fr-ca/functions_functions_spatial.htm).
- Cliquez sur le signe \= puis sélectionnez Intersections dans le menu déroulant. Vous ne pouvez réaliser l’intersection que de deux champs de données spatiales.
    
    ![Boîte de dialogue Jointure de tableau avec des options pour les jointures internes, gauche, droite et externes complètes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatial_join2.png)

4. Une fois que vous avez fini, fermez la boîte de dialogue de jointure.
    
    La fiche se met à jour pour afficher le nombre de gibiers d’eau présents dans chaque bassin, et vous pouvez commencer à analyser vos données spatiales.
    
    ![Une carte du Japon, avec différentes nuances de vert indiquant la pente moyenne.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_spatial_analysis.png)
    
    Pour plus d’informations sur la création de différents types de graphiques, consultez [Créer des graphiques et analyser des données](https://help.tableau.com/current/public/desktop/fr-ca/design_and_analyze.htm).

## Résolution des problèmes de jointure de données spatiales

### Erreur SQL Server : Géométrie incompatible avec la géographie

Bien que SQL Server prenne en charge à la fois le type de données Géographie et Géométrie, Tableau ne prend en charge que le type de données Géographie depuis SQL Server et les géographies suivantes : EPSG :WGS84 = 4326, EPSG :NAD83 = 4269, EPSG :ETRS89=4258. Si vous tentez d’ajouter à votre analyse une géographie différente, ou un champ de géométrie issu de SQL Server, une erreur s’affichera.

### Mise en ordre des vertex

Différents systèmes de données spatiales peuvent ordonner leurs vertex de manières différentes. Si deux fichiers spatiaux contiennent deux ordres de vertex différents, il peut en résulter des problèmes avec votre analyse. Tableau interprète la spécification de mise en ordre en fonction de l’ordre de la source de données spatiales.

Pour plus d’information, consultez [Spatial Join Slow and Returns Inverted Results Using KML or SQL Spatial Data Imported from Shapefile or GeoJSON (Lenteur dans la jointure de données spatiale, qui renvoie des résultats inversés en utilisant des données spatiales KML ou SQL importées depuis un fichier Shapefile ou GeoJSON)](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=fr-ca) et [Supporting advanced spatial analytics with changes to lines and polygon edges in Tableau (Prise en charge des analyses spatiales avancées avec des modifications des lignes et des bords de polygones dans Tableau)](https://www.tableau.com/fr-ca/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau?_ga=2.102831876.545437502.1654528953-1215196164.1596129853) dans la base de connaissances de Tableau.

## Voir aussi :

[Fichier de données spatiales](https://help.tableau.com/current/public/desktop/fr-ca/examples_spatial_files.htm)

[Lier vos données](https://help.tableau.com/current/public/desktop/fr-ca/joining_tables.htm)

[Créer des cartes Tableau à partir de fichiers de données spatiales](https://help.tableau.com/current/public/desktop/fr-ca/maps_shapefiles.htm)

[Créer des cartes à axe double (superposées) dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_dualaxis.htm)