---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9041d0786915fcec882d10af11b0cf90526d2c5ba9661523fc705934671e8cda
title: Créer des cartes Tableau à partir de fichiers de données spatiales
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_shapefiles.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_shapefiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 591728e6e8bc84b9846ca0f7e2b4eadab721dbd3cfff1e65a895c784dccffd4e
description: Create maps from spatial files such as shapefiles, KML, GeoJSON, and geodatabases.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer des cartes Tableau à partir de fichiers de données spatiales

Dans Tableau Desktop, vous pouvez vous connecter aux types de fichiers de données spatiales suivants : fichiers de forme, tables MapInfo, fichiers KML (Keyhole Markup Language), fichiers GeoJSON, fichiers TopoJSON et bases de données géographiques de fichiers Esri. Vous pouvez alors créer des cartes de points, de lignes ou de polygones en vous basant sur ces fichiers.

Si vous disposez d’une licence Creator dans Tableau Cloud ou Tableau Server, vous pouvez téléverser des formats de fichiers de données spatiales qui ne nécessitent qu’un seul fichier (KML, GeoJSON, TopoJSON, fichiers de formes Esri compressés dans un fichier `.zip` et bases de données géographiques de fichiers Esri avec l’extension `.gdb.zip`) dans l’onglet Fichiers lorsque vous créez un nouveau classeur et que vous vous connectez aux données.

**Remarque :** dans les versions actuelles de Tableau, vous ne pouvez vous connecter qu’à des géométries de points, à des géométries linéaires ou à des polygones. Vous ne pouvez pas vous connecter à des types de géométries mixtes.  

## Où trouver les fichiers de données spatiales

Si vous n’avez pas encore de fichiers spatiaux, vous les trouverez sur de nombreux portails open data. Vous pouvez également les trouver sur des sites Web pour votre ville ou pour une organisation particulière, s’ils les fournissent.

Voici quelques exemples :

- [LONDON DATASTORE](https://data.london.gov.uk/dataset/statistical-gis-boundary-files-london)
- [EGIS South Africa](http://egis.environment.gov.za/Download.aspx?m=25)
- [U.S. Energy Information Administration](https://www.eia.gov/maps/maps.htm#geodata)
- [USGS Water Resources](http://water.usgs.gov/maps.html)
- [Geospatial Information Authority of Japan](http://www.gsi.go.jp/kankyochiri/gm_japan_e.html)
- [Data.gov](https://www.data.gov/)
- [Census.gov](http://www.census.gov/geo/maps-data/)

## Se connecter à des fichiers de données spatiales

1. Dans Tableau Desktop : cliquez sur l’icône « Nouvelle source de données » et sélectionnez Fichier de données spatiales.  
    Dans Tableau Cloud ou Tableau Server (rôle Creator) : Sélectionnez Créer > Classeur. Sélectionnez l’onglet Fichiers.
2. Accédez au dossier contenant vos données spatiales, sélectionnez le fichier de données spatiales auquel vous souhaitez vous connecter, puis cliquez sur Ouvrir.

**Remarque :** pour vous connecter aux fichiers de données spatiales, vous devez inclure tous les fichiers suivants dans le même répertoire :

- **Pour les fichiers de formes Esri :** Le dossier doit contenir des fichiers `.shp`, `.shx`, `.dbf` et `.prj`, ainsi que des fichiers `.zip`. Lors de la connexion à des fichiers de formes Esri dans Tableau Cloud ou Tableau Server, le fichier doit être compressé dans un fichier `.zip`.
    
    **Pour les bases de données géographiques de fichiers Esri :** Le dossier doit contenir des fichiers `.gdb` ou `.zip` du fichier `.gdb.` de bases de données géographiques de fichiers. Lors de la connexion à des fichiers de formes Esri dans Tableau Cloud ou Tableau Server, la base de données géographiques de fichiers Esri doit être compressée avec l’extension `.gdb.zip`.
- **Pour les tables MapInfo** (Tableau Desktop uniquement) : Le dossier doit contenir des fichiers `.TAB`, `.DAT`, `.MAP` et `.ID`, ou `.MID` et `.MIF`.
- **Pour les fichiers KML :** Le dossier doit contenir le fichier `.kml`. (Aucun autre fichier n’est requis.)
- **Pour les fichiers GeoJSON :** Le dossier doit contenir le fichier `.geojson` (aucun autre fichier n’est requis.)
- **Pour les fichiers TopoJSON :** Le dossier doit contenir le fichier `.json` ou `.topojson`. (Aucun autre fichier n’est requis.)

### Comment Tableau interprète vos données spatiales

Dès que vous vous connectez à vos données spatiales, Tableau lit les informations de références spatiales de l’ensemble de données et transforme les données en coordonnées de latitude et longitude. Toutes les données, quel que soit le système de références spatiales, sont transformées en **WGS84 (EPSG :4326)**.

**Remarque :** si vos données n’affichent pas les diacritiques (accents sur les caractères) correctement, vérifiez que le fichier est encodé **UTF-8**.

#### Champ Géométrie

Lorsque vous vous connectez à des données spatiales, Tableau crée un champ Géométrie pour vos géométries de points ou vos polygones. Vous utilisez le champ Géométrie pour créer une carte contenant vos données spatiales.

Les valeurs de ce champ affichent la primitive géométrique, par exemple **Point** pour les géométries des points, **Chaîne de ligne** ou **Chaîne de ligne multiple** pour les géométries linéaires, et **Polygone** ou **Multipolygone** pour les polygones, mais il s’agit simplement d’un alias pour les données spatiales sous-jacentes.

Pour plus d’informations sur la création d’une carte avec le champ Géométrie, consultez la section [Créer une vue de carte à partir de données spatiales](#Build).

## Lier des données spatiales

Il arrive que vos données spatiales incluent uniquement les informations de géométrie, sans inclure de données démographiques ou autres informations. Dans ce cas, vous pouvez lier une source de données spatiales avec un autre type de source de données, ou même un autre fichier de données spatiales incluant les données supplémentaires dont vous avez besoin pour votre analyse, dès lors que les fichiers ont une colonne (ou un champ) en commun.

Par exemple, vous pouvez lier un fichier KML qui contient des géographies personnalisées pour des arrondissements scolaires dans l’Oregon, avec un tableur Excel contenant des données démographiques sur ces arrondissements scolaires.

Pour plus d’informations sur les différentes manières de lier des données spatiales, consultez [Lier des fichiers de données spatiales dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_spatial_join.htm).

## Créer une vue de carte à partir de données spatiales

1. Ouvrez une nouvelle feuille de calcul.
2. Dans le volet Données, sous Mesures, double-cliquez sur le champ Géométrie.

Le champ Géométrie est ajouté à Détails sur la fiche Repères, et les champs Latitude (générée) et Longitude (générée) sont ajoutés aux étagères Colonnes et Lignes. Une vue de carte est créée.

### Filtrer les géométries afin d’améliorer les performances des vues

Lorsque vous utilisez de grands ensembles de données spatiales, le rendu de votre vue peut prendre un certain temps. Si tel est le cas, vous pouvez filtrer le nombre de géométries ajoutées à la vue en utilisant une autre dimension dans votre source de données. Pour plus d’informations sur le filtrage des données, consultez [Filtrer des données dans vos vues](https://help.tableau.com/current/public/desktop/fr-ca/filtering.htm).

Par exemple, dans l’image ci-dessous, la vue a été filtrée de manière à n’afficher qu’un petit sous-ensemble de polygones utilisant une dimension (Nom de famille). La source de données, provenant du document [Liste rouge mondiale des espèces menacées - UICN](https://www.iucnredlist.org/resources/spatial-data-download), contient les données relatives aux mammifères menacés à travers le monde. Ainsi, la dimension Nom de famille contient la liste des noms de familles de mammifères. Cette vue a été réduite à un nom de famille : rhinocéros. Les polygones correspondant aux rhinocéros uniquement sont affichés dans la vue.

![Champ de géométrie](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata1.png)

Sans le filtre, les polygones de chaque mammifère de la source de données s’affichent sur toute la planète, et le rendu de la vue demande beaucoup de temps chaque fois que vous exécutez une action, par exemple sélectionner un repère dans la vue.

![Une carte du monde avec des zones bleues en surbrillance pour indiquer l’Arctique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata1.5.png)

### Ajouter des niveaux de détail à la vue

Le champ Géométrie est une mesure, et, par défaut, elle est agrégée en un seul repère à l’aide de l’agrégation COLLECT lors de son ajout à la vue. Tous vos polygones ou repères figureront dans la vue, mais fonctionneront comme un seul repère. Voici donc ce que vous devez faire :

- Ajoutez des niveaux supplémentaires de détail à la vue pour les répartir en repères séparés (basés sur le niveau de détail que vous spécifiez)
    
    ou
- Désagrégez les données dans leur ensemble afin que chaque repère (polygone ou point de données) soit séparé.

**Ajouter des niveaux de détail supplémentaires à la vue :**

- Dans Dimensions, faites glisser un ou plusieurs champs vers Détails sur la fiche Repères.
    
    ![Une carte réalisée à partir de données spatiales et codée par couleur par hectare en moyenne.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata8.gif)

**Pour désagréger les données :**

- Cliquez sur Analyse, puis désélectionnez Agréger les mesures.
    
    ![Mesures agrégées sur une carte réalisée à partir de données spatiales.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata9.gif)

## Personnaliser l’apparence de vos géométries

Vous pouvez personnaliser l’aspect des points, des polygones et des lignes en ajoutant de la couleur, en masquant les lignes de polygone, en spécifiant les polygones ou points de données qui apparaissent sur le dessus, et en ajustant la taille de vos points de données.

### Ajouter une couleur

Pour ajouter une couleur à vos points de données ou à vos polygones, faites glisser une dimension ou une mesure vers Couleur sur la fiche Repères.

Par exemple, dans les images ci-dessus, la dimension (Présence) est placée sur Couleur pour représenter la présence d’un animal dans une zone spécifique.

### Masquer les lignes de polygone

Par défaut, les lignes de polygone s’affichent lorsque vous créez une carte de polygone à partir des données spatiales. Si vous souhaitez une vue plus claire, vous pouvez les supprimer.

Prenez les images suivantes, par exemple. La première image affiche les lignes de polygones. La seconde image n’affiche pas les lignes de polygone.

![Une carte de l’Afrique avec les zones géographiques en surbrillance en rouge, en orange et en bleu.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata11.png)

Lignes de polygone affichées par défaut.

![Une carte de l’Afrique avec trois pays mis en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata12.png)

Lignes de polygone supprimées.

Pour masquer les lignes de polygone :

1. Sur la fiche Repères, cliquez sur Couleur.
2. Sous Effets, sélectionnez le menu déroulant Bordure puis cliquez sur Aucune.
    
    ![Masquer les lignes](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata4.png)

### Spécifier quels polygones ou points de données apparaissent sur le dessus

Il arrive parfois que vos polygones ou vos points de données se chevauchent ou se superposent les uns aux autres. Vous pouvez spécifier les polygones ou points de données qui doivent apparaître sur le dessus avec une couleur ou une légende des tailles dans la vue.

Par exemple, dans l’image ci-dessous, notez qu’un polygone de plus petite taille est masqué derrière le polygone de plus grande taille couleur bleu sarcelle en Afrique du Sud.

![Une carte de l’Afrique avec les zones géographiques en surbrillance en rouge, en orange et en bleu.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata5.png)

Vous pouvez réorganiser les éléments de votre légende afin de contrôler quels points de données ou polygones apparaissent sur le dessus. Pour cela, dans la légende, sélectionnez l’élément à placer sur le dessus, puis faites-le glisser sur le dessus de la liste.

![Démo sur le dessus](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata6.gif)

### Ajuster la taille de vos points de données

Si vous utilisez des géométries de points, vous pouvez ajuster la taille des points dans la vue de carte. Cette option est utile si vous souhaitez proportionner vos points de données par valeurs quantitatives, par exemple des ventes moyennes ou des bénéfices.

**Pour ajuster la taille de vos points de données :**

1. Depuis le volet **Données**, faites glisser une mesure vers Taille sur la fiche Repères.
2. Sur la fiche Repères, cliquez sur la liste déroulante Type de repère et sélectionnez Cercle.
3. Facultatif : depuis le volet **Données**, faites glisser une ou plusieurs dimensions vers Détails sur la fiche Repères pour ajouter d’autres points de données à votre vue.
    
    **Remarque :** le niveau de détail détermine la taille des points de données. Ajoutez des dimensions supplémentaires à Détails sur la fiche Repères pour ajouter des niveaux de détail (d’autres points de données). Sinon, le résultat sera un point de données de grande dimension.

![Démo sur le dessus](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata7.gif)

Pour plus d’informations sur l’ajout de niveaux de détail à la vue, consultez la section [Ajouter des niveaux de détail à la vue](#detail).

## Créer une carte à axe double à partir de données spatiales

Si vous liez un fichier de données spatiales avec un autre fichier de données spatiales ou un type de fichier différent, vous pouvez créer une carte à axe double à l’aide des données géographiques de ces fichiers. Vous pouvez ainsi créer plus d’une couche de données sur une carte.

Par exemple, la vue de carte à axe double ci-après a été créée à l’aide de deux fichiers de données spatiales. Elle contient deux cartes. Une carte affiche les quartiers de New York City sous forme de polygones, et l’autre affiche des points de données correspondant aux bouches de métro dans la ville. Les données concernant les bouches de métro sont superposées sur les polygones des quartiers de la ville.

![Une carte de la ville de New York et de ses environs avec des groupements de points colorés.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata8.1.png)

1. Dans Tableau Desktop, ouvrez une nouvelle feuille de calcul.
2. Connectez-vous à vos sources de données.
3. Créez la première vue de carte.
    
    Consultez [Créer une vue de carte à partir de données spatiales](#Build) ci-dessus pour savoir comment créer une vue de carte à partir de fichiers de données spatiales.
4. Dans l’étagère Colonnes, appuyez sur CTRL et faites glisser (Commande+faites glisser sur Mac) le champ Longitude pour le copier, et placez-le à droite du premier champ Longitude.
    
    **Important :** Cet exemple utilise les champs Latitude (générée) et Longitude (générée) que Tableau crée lorsque vous vous connectez à des données spatiales. Si votre source de données contient ses propres champs Latitude et Longitude, vous pouvez les utiliser au lieu des champs générés par Tableau, ou en combinaison avec les champs générés par Tableau. Pour plus d’informations, consultez [Créer des cartes à axe double (superposées) dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_dualaxis.htm).
    
    Vous avez maintenant deux vues de carte identiques. La fiche Repères comprend maintenant trois onglets : un pour chaque vue de carte, et un pour les deux vues (Tout). Vous pouvez les utiliser pour contrôler les détails visuels des vues de carte. L’onglet supérieur Longitude correspond à la carte à gauche de la vue, et l’onglet inférieur Longitude correspond à la carte à droite de la vue.
    
    ![Une carte de deux municipalités de New York.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata8.png)
5. Sur la fiche Repères, cliquez sur l’un des onglets Longitude, puis supprimez tous les champs de cet onglet.
    
    L’une de vos vues de carte est désormais vide.
6. Créez la seconde vue de carte en faisant glisser les champs appropriés depuis le volet Données vers l’onglet Longitude sur la fiche Repères.
    
    ![Une carte de la ville de New York avec des points d’intérêt marqués par des cercles colorés.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata9.png)
7. Lorsque vos deux vues de carte sont terminées, sur l’étagère Colonnes, faites un clic droit sur le champ Longitude à droite et sélectionnez Axe double.
    
    ![Un menu déroulant avec des options pour filtrer, mettre en forme, inclure dans l’infobulle, modifier dans l’étagère, utiliser un axe double, modifier le type de repère et supprimer un champ géographique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialdata10.png)
    
    Vos données de carte sont maintenant superposées sur une vue de carte.
    
    Pour modifier les données qui apparaissent en haut, dans l’étagère Colonnes, faites glisser le champ Longitude sur la droite et placez-le devant le champ Longitude sur la gauche.

## Voir également

[Fichier de données spatiales](https://help.tableau.com/current/public/desktop/fr-ca/examples_spatial_files.htm)

[Mener facilement à bien votre analyse géospatiale dans Tableau 10.2](https://www.tableau.com/fr-ca/about/blog/2017/2/tackle-your-geospatial-analysis-ease-tableau-102-66018) (billet de blogue Tableau)

[Lier des fichiers de données spatiales dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_spatial_join.htm)

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm)

[Créer des cartes à axe double (superposées) dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_dualaxis.htm)