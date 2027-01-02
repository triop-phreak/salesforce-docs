---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6b77989f5cda489b5ab41d1040d7a01b1b7f4537863746254833454ea6c4ea9
title: Fonctions spatiales
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/functions_functions_spatial.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/functions_functions_spatial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 153c4582840eafc1cdf5828521fe18651158721c198fb39637cbc6f0d6f62316
description: Reference for spatial functions such as BUFFER, DISTANCE, and INTERSECTS.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Fonctions spatiales

Les fonctions spatiales vous permettent d’effectuer une analyse spatiale avancée et de combiner des fichiers de données spatiales avec des données dans d’autres formats comme des fichiers texte ou des feuilles de calcul. Par exemple, vous pouvez avoir un fichier de données spatiales des districts municipaux et un fichier texte contenant les coordonnées de latitude et de longitude des nids-de-poule déclarés. Vous pouvez utiliser un calcul spatial lors de la création de votre source de données afin de lier ces fichiers et d’analyser quel district prend le plus de temps pour réparer les nids-de-poule.

Vous pouvez également créer une ligne reliant deux points de données pour les cartes origine-destination. Par exemple, vous pouvez avoir une feuille de calcul des données de transports publics qui vous indique où les voyageurs ont commencé et terminé leur voyage. Vous pouvez utiliser un calcul spatial pour voir les chemins empruntés par les voyageurs.

## Fonctions spatiales disponibles dans Tableau

### AREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>Résultat</td><td>Nombre</td></tr><tr><td>Définition</td><td>Renvoie la surface totale d’un <code>&lt;spatial polygon&gt;</code>.</td></tr><tr><td>Exemple</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>Remarques</td><td><p>Noms d’unités pris en charge (doivent être entre guillemets dans le calcul, tels que <code>'miles'</code>)&nbsp;:</p><ul><li><i>mètres</i>&nbsp;: mètres, m</li><li><i>kilomètres</i>&nbsp;: kilomètres, km</li><li><i>miles</i>&nbsp;: miles, mi</li><li><i>pieds</i>&nbsp;: pieds, pi</li></ul><p></p></td></tr></tbody></table>

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>BUFFER(Spatial point, distance, 'units')</code><p><code>BUFFER(Spatial linestring, distance, 'units')</code></p><p><code>BUFFER(Spatial polygon, distance, 'units')</code></p><ul><li><i>mètres</i>&nbsp;: mètres, m</li><li><i>kilomètres</i>&nbsp;: kilomètres, km</li><li><i>miles</i>&nbsp;: miles, mi</li><li><i>pieds</i>&nbsp;: pieds, pi</li></ul></td></tr><tr><td>Résultat</td><td>Géométrie</td></tr><tr><td>Définition</td><td><p>Pour les points spatiaux, renvoie une forme de polygone centrée sur un <code>&lt;spatial point&gt;</code>, avec un rayon déterminé par les valeurs <code>&lt;distance&gt;</code> et <code>&lt;unit&gt;</code>.</p><p>Pour les chaînes de lignes, calcule les polygones formés en incluant tous les points situés dans le rayon de distance de la chaîne de lignes.</p><p>Pour les polygones, calcule un polygone qui est soit un encart (distance négative), soit un début (distance positive) de chaque polygone donné.</p></td></tr><tr><td>Exemple</td><td><pre xml:space="preserve">BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre xml:space="preserve">BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre><pre xml:space="preserve">BUFFER(MAKELINE(MAKEPOINT(0, 20),MAKEPOINT (30, 30)),20,'km'))</pre></td></tr><tr><td>Remarques</td><td><p>Noms d’unités pris en charge (doivent être entre guillemets dans le calcul, tels que <code>'miles'</code>)&nbsp;:</p><ul><li><i>mètres</i>&nbsp;: mètres, m</li><li><i>kilomètres</i>&nbsp;: kilomètres, km</li><li><i>miles</i>&nbsp;: miles, mi</li><li><i>pieds</i>&nbsp;: pieds, pi</li></ul></td></tr></tbody></table>

### DIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td></tr><tr><td>Résultat</td><td>Polygone spatial</td></tr><tr><td>Définition</td><td>Calcule les parties de régions restantes lorsque toutes les régions du deuxième argument sont extraites du premier argument dans des zones qui se chevauchent.Supprime les régions du deuxième argument dans les zones qui ne se chevauchent pas.</td></tr><tr><td>Exemple</td><td><pre xml:space="preserve">DIFFERENCE(Spatial Polygon1, Spatial Polygon2)</pre></td></tr><tr><td>Remarques</td><td><p>Prend en charge les polygones et multipolygones spatiaux, et non les lignes ou les points spatiaux.</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td></tr><tr><td>Résultat</td><td>Nombre</td></tr><tr><td>Définition</td><td>Renvoie la mesure de la distance entre deux points dans l'<code>&lt;unit&gt;</code> spécifiée.</td></tr><tr><td>Exemple</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>Remarques</td><td><p>Noms d’unités pris en charge (doivent être entre guillemets dans le calcul, tels que <code>'miles'</code>)&nbsp;:</p><ul><li><i>mètres</i>&nbsp;: mètres, m</li><li><i>kilomètres</i>&nbsp;: kilomètres, km</li><li><i>miles</i>&nbsp;: miles, mi</li><li><i>pieds</i>&nbsp;: pieds, pi</li></ul></td></tr><tr><td>Limitations de la base de données</td><td>Cette fonction ne peut être créée qu’avec une connexion en direct mais continuera à fonctionner si la source de données est convertie en un extrait.</td></tr></tbody></table>

### INTERSECTION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>INTERSECTION (spatial, spatial)</code></td></tr><tr><td>Résultat</td><td>Polygones</td></tr><tr><td>Définition</td><td>Calcule et renvoie les parties des régions du deuxième argument qui chevauchent les régions du premier argument.</td></tr><tr><td>Exemple</td><td><tt>INTERSECTION (Polygone spatial 1, Polygone spatial 2)</tt></td></tr><tr><td>Remarques</td><td>Prend en charge les polygones et multipolygones spatiaux, et non les lignes ou les points spatiaux.</td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>INTERSECTS (geometry1, geometry2)</code></td></tr><tr><td>Résultat</td><td>Booléen</td></tr><tr><td>Définition</td><td>Renvoie vrai ou faux pour indiquer si deux géométries se chevauchent dans l’espace.</td></tr><tr><td>Remarques</td><td>Combinaisons prises en charge&nbsp;: point/polygone, ligne/polygone et polygone/polygone.</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>Résultat</td><td>Nombre</td></tr><tr><td>Définition</td><td>Renvoie la longueur du chemin géodésique de la ou des chaînes de ligne dans la <code>&lt;geometry&gt;</code> en utilisant les <code>&lt;units&gt;</code> spécifiées.</td></tr><tr><td>Exemple</td><td><pre xml:space="preserve">LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>Remarques</td><td>Le résultat est <code>&lt;NaN&gt;</code> si l’argument géométrique n’a pas de chaînes de lignes, bien que d’autres éléments soient autorisés.</td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>Résultat</td><td>Géométrie (ligne)</td></tr><tr><td>Définition</td><td>Génère un repère de ligne entre deux points</td></tr><tr><td>Exemple</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>Remarques</td><td>Utile pour créer des cartes origine-destination.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>Résultat</td><td>Géométrie (point)</td></tr><tr><td>Définition</td><td><p>Convertit les données des colonnes <code>&lt;latitude&gt;</code> et <code>&lt;longitude&gt;</code> en objets spatiaux.</p><p>Si l’option facultative <code>&lt;SRID&gt;</code> est ajoutée, les entrées peuvent être d’autres coordonnées géographiques projetées.</p></td></tr><tr><td>Exemple</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre xml:space="preserve">MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre xml:space="preserve">MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>Remarques</td><td><p><code>MAKEPOINT</code> ne peut pas utiliser les champs de latitude et de longitude générés automatiquement.La source de données doit contenir les coordonnées de manière native.</p><p><code>SRID</code> est un identificateur de référence spatiale qui utilise les <a href="https://epsg.io/" target="_blank">codes du système de référence ESPG</a> pour spécifier les systèmes de coordonnées.Si <code>SRID</code> n’est pas spécifié, WGS84 est présupposé et les paramètres sont traités comme latitude/longitude en degrés.</p><p>Vous pouvez utiliser <code>MAKEPOINT</code> pour activer spatialement une source de données afin qu’elle puisse être liée à un fichier de données spatiales à l’aide d’une jointure spatiale.Pour plus d’informations, consultez <a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_spatial_join.htm" class="xref">Lier des fichiers de données spatiales dans Tableau</a>.</p></td></tr></tbody></table>

### NO\_CUTOUTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>NO_CUTOUTS (spatial)</code></td></tr><tr><td>Résultat</td><td>Polygone spatial corrigé</td></tr><tr><td>Définition</td><td>Renvoie un polygone spatial corrigé si une interprétation de terre plate requiert des inversions de polygones. Dans le cas contraire, retourne l’original.</td></tr><tr><td>Remarques</td><td><p>Les formats de fichiers de données spatiales tels que Keyhole Markup Language (.kml) exigent que les limites de polygone suivent une direction de coordonnées spécifique.Si un ensemble de données dessine des limites dans l’ordre inverse, Tableau interprète l’espace extérieur comme la forme.<code>NO_CUTOUTS</code> réorganise ces coordonnées pour restaurer la disposition correcte.</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>OUTLINE(spatial polygon)</code></td></tr><tr><td>Résultat</td><td>Géométrie</td></tr><tr><td>Définition</td><td>Convertit une géométrie de polygone en chaînes de lignes.</td></tr><tr><td>Remarques</td><td><p>Utile pour créer une couche séparée pour un contour qui peut avoir un style différent de celui du remplissage.</p><p>Prend en charge les polygones au sein de multipolygones.</p></td></tr></tbody></table>

### PARSE\_WKT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>PARSE_WKT (String)</code></td></tr><tr><td>Résultat</td><td>Données spatiales (géographie)</td></tr><tr><td>Définition</td><td>Convertit un champ de chaîne de texte contenant des représentations Well-Known Text (WKT) d’entités géographiques (telles que des points, des chaînes de lignes ou des polygones) en une valeur spatiale.</td></tr><tr><td>Remarques</td><td><p>Il est présupposé que les coordonnées utilisent la latitude et la longitude WGS-84.Pour plus d’informations sur WKT, consultez <a href="https://fr.wikipedia.org/wiki/Well-known_text">Représentation Well-Known Text de la géométrie</a>.</p></td></tr></tbody></table>

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>SHAPETYPE(geometry)</code></td></tr><tr><td>Résultat</td><td>Chaîne</td></tr><tr><td>Définition</td><td>Renvoie une chaîne décrivant la structure de la valeur spatiale <code>&lt;geometry&gt;</code>, par exemple Empty, Point, MultiPoint, LineString, MultiLinestring, Polygon, MultiPolygon, Mixed et Unsupported.</td></tr><tr><td>Exemple</td><td><pre xml:space="preserve">SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SYMDIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td></tr><tr><td>Résultat</td><td>Géométrie</td></tr><tr><td>Définition</td><td>Calcule toutes les parties des régions du deuxième argument qui chevauchent les régions du premier argument et les supprime des deux.Renvoie les parties restantes des régions des deux arguments.</td></tr><tr><td>Exemple</td><td><p><code>SYMDIFFERENCE(Spatial Polygon1, Spatial Polygon2)</code></p></td></tr></tbody></table>

### UNION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>UNION(spatial 1, [spatial 2])</code></td></tr><tr><td>Résultat</td><td>Géométrie</td></tr><tr><td>Définition</td><td>Combine les géométries spatiales en dissolvant les limites adjacentes ou qui se chevauchent en une seule géométrie spatiale.</td></tr><tr><td>Remarques</td><td><p>Lorsqu’elle est utilisée avec un argument (<code>UNION(spatial)</code>), <code>UNION </code>agit comme une fonction d’agrégation qui fusionne tous les objets spatiaux d’un champ sur l’ensemble des lignes.</p><p>Lorsqu’elle est utilisée avec deux arguments (<code>UNION(spatial1, spatial2)</code>), <code>UNION </code>fusionne deux champs spatiaux ou géométries distincts.</p><p>Pour les points et les chaînes de lignes, <code>UNION </code>combine tous les éléments en une seule collection.Pour les polygones, les formes qui se chevauchent ou se touchent se dissolvent en un seul polygone ou multipolygone.</p></td></tr></tbody></table>

### VALIDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>VALIDATE(spatial geometry)</code></td></tr><tr><td>Résultat</td><td>Géométrie</td></tr><tr><td>Définition</td><td>Confirme l’exactitude topologique de la géométrie dans votre valeur spatiale.Si la valeur ne peut pas être utilisée pour l’analyse en raison de problèmes tels que l’intersection du périmètre d’un polygone avec lui-même, le résultat sera nul.Si la géométrie est correcte, le résultat sera la géométrie d’origine.</td></tr><tr><td>Exemple</td><td><p><code>UNION(VALIDATE([Geometry]))</code></p></td></tr></tbody></table>

## Utiliser un calcul spatial

### Créer une source de données spatiales à l’aide de MAKEPOINT

Vous pouvez utiliser MAKEPOINT pour activer spatialement une source de données afin qu’elle puisse être liée à un fichier de données spatiales en utilisant une jointure spatiale. Pour utiliser MAKEPOINT, vos données doivent contenir des coordonnées de latitude et de longitude.

1. Ouvrez Tableau et connectez-vous à une source de données spatiales.
2. Sous Connexions, cliquez sur Ajouter pour ajouter une deuxième source de données non spatiales.
    
    Les deux sources de données spatiales sont ajoutées à l’espace de travail.
    
    > [!TIP]
    > 
    > Conseil : pour faire apparaître la boîte de dialogue de jointure, double-cliquez (contrôle-clic sur Mac) sur une source de données dans l’espace de travail.
3. Faites glisser la source de données non spatiale vers l’espace de travail de jointure.
4. Cliquez sur l’icône Lier.
5. Dans la boîte de dialogue Lier qui s’affiche, procédez comme suit :
    - Sélectionnez un type de jointure.
    - Dans Source de données, sélectionnez un champ de données spatiales par lequel effectuer la jointure. Une icône de globe s’affiche à côté des champs de données spatiales.
6. Pour la source de données non spatiales, sélectionnez Créer un calcul de jointure comme clause de jointure.  
    ![La boîte de dialogue Jointure avec l’option Créer un calcul de jointure.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_spatialcalcs_csvspatial.png)
    
    Le calcul peut se présenter ainsi :
    
    `MAKEPOINT(Latitude,Longitude)`
7. Sélectionnez OK.
8. Sélectionnez l’opérateur de clause de jointure Intersections pour créer une source de données à des fins d’analyse spatiale.
9. Une fois que vous avez fini, fermez la boîte de dialogue de jointure.

Pour plus d’informations sur les jointures de données spatiales, consultez [Lier des fichiers de données spatiales dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/maps_spatial_join.htm).

### Créer une visualisation à l’aide de MAKELINE

Dans Tableau Desktop, téléchargez le classeur Flight Path sur Tableau Public ([disponible ici](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link)).

1. Accédez à une nouvelle feuille de calcul.
2. Sélectionnez Analyse > Créer un champ calculé.
3. Dans le calcul qui s’ouvre, procédez comme suit :

- Nommez le champ calculé Itinéraires de vol
- Entrez la formule suivante

`MAKELINE(MAKEPOINT([Lat],[Lng]),MAKEPOINT([Dest Lat],[Dest Lng]))`

Cette formule prend les coordonnées de latitude et de longitude des villes d’origine et de destination, et les transforme en points géographiques pour l’analyse spatiale. Ces coordonnées sont utilisées pour créer des lignes à deux points entre l’origine et la destination.

7. Lorsque vous avez terminé, cliquez sur OK.

Le nouveau champ calculé apparaît sous Dimensions dans le volet Données. Comme vos autres champs, vous pouvez l’utiliser dans une ou plusieurs visualisations.

9. Dans le volet Données, double-cliquez sur Itinéraires de vol pour l’ajouter à votre visualisation. Il sera automatiquement rendu sous forme de carte.

![Une carte illustrant les itinéraires de vol aux États-Unis et au Mexique.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_spatialcalcs_flight.png)

Le calcul produit automatiquement des lignes géodésiques courbes lorsque les lignes s’étendent sur de plus grandes zones du globe.

### Visualiser une zone avec BUFFER

Dans Tableau Desktop, téléchargez le classeur Flight Path sur Tableau Public ([disponible ici](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link)).

1. Accédez à une nouvelle feuille de calcul.
2. Faites un clic droit sur le volet Données et sélectionnez Créer un paramètre.
3. Dans la boîte de dialogue Paramètres qui s’ouvre, définissez les options ci-dessous :
    
    - Nommez le paramètre Buffer Distance
    - Définissez le Type de données sur Entier
    - Définissez Valeurs autorisées sur Plage
    - Fixez la plage minimale à 100, la plage maximale à 1000 et la taille d’incrément à 100.
    
    ![Boîte de dialogue Créer un paramètre avec le nom défini sur la distance du tampon, le type de données défini sur Entier, les valeurs autorisées définies sur Plage, la plage minimale définie sur 100, la plage maximale définie sur 1 000 et la taille d’incrément définie sur 100.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/map_buffer_2.png)
4. Lorsque vous avez terminé, cliquez sur OK.

Ce paramètre nous permettra de personnaliser le rayon de notre tampon, allant de 160 à 1600 km. Faites un clic droit sur le paramètre et sélectionnez Afficher le paramètre.

6. Sélectionnez Analyse > Créer un champ calculé.
7. Dans le calcul qui s’ouvre, procédez comme suit :

- Nommez le champ calculé Buffer.
- Entrez la formule suivante

`BUFFER(MAKEPOINT([Dest Lat],[Dest Lng]),[Buffer Distance],"miles")`

Le calcul BUFFER prend des données spatiales ponctuelles et les convertit en formes avec un rayon en miles déterminé par le paramètre de la distance du tampon.

Remarque : étant donné que le tampon ne peut être utilisé qu’avec des données spatiales ponctuelles, nous convertissons les données de latitude et de longitude en un point avec Makepoint, comme le montre l’exemple précédent.

12. Lorsque vous avez terminé, cliquez sur OK.

Le nouveau champ calculé apparaît dans le volet Données. Comme vos autres champs, vous pouvez l’utiliser dans une ou plusieurs visualisations.

14. Dans le volet Données, double-cliquez sur Tampon pour l’ajouter à votre visualisation. Il sera automatiquement rendu sous forme de carte.
15. Faites glisser Destination vers le volet Couleur de la fiche Repères pour terminer la visualisation.

![Carte tampon avec repères de type Carte.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/map_buffer_1.png)

**Remarque :** si votre vue ne ressemble pas à l’image ci-dessus, assurez-vous que le type de repère est défini sur Carte et non sur Cercle. Pour plus d’informations sur le type de repère, consultez [Modifier le type de repères dans la vue](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_marktypes.htm).