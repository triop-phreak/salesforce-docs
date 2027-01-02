---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23cab51d340d48613e04416753e57228b1bd3bb9d4a22e4e7cc27bcc6ba0b9de
title: Créer des calculs et des jointures de données spatiales
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_spatial_calculations_and_joins.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_spatial_calculations_and_joins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a16fdc74f0d9d8b35f54d5ae45b4fa7cc0379029f7dbb30df64a1b58a53545c7
description: Create spatial calculations and spatial joins in Tableau Prep.
---
[Passer au contenu principal](#main-content)

# Créer des calculs et des jointures de données spatiales

_Pris en charge dans Tableau Prep Builder à partir de la version 2026.1 et sur le Web._

Vous pouvez aujourd’hui vous connecter à des fichiers de données spatiales et à des sources de données spatiales dans Tableau Prep Builder et dans Tableau Prep sur le Web.Désormais, à compter de la version 2026.1, vous pouvez également nettoyer et transformer vos données spatiales à l’aide de fonctions spatiales pour les champs calculés.Vous pouvez également créer des jointures de données spatiales à l’étape Jointure.Vous pouvez ainsi effectuer des tâches spatiales complexes dans Tableau Prep, ce qui rend l’analyse des données spatiales dans Tableau plus accessible et plus efficace.Pour plus d’informations sur les formats de fichiers de données spatiales et les bases de données auxquels vous pouvez vous connecter, consultez « Se connecter à des fichiers et des bases de données spatiales » dans [Se connecter aux données](https://help.tableau.com/current/prep/fr-fr/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Tableau Prep prend en charge de nombreuses fonctions de calcul de données spatiales identiques à ceux de Tableau Desktop.Par exemple, vous pouvez utiliser la fonction MAKEPOINT pour convertir des données de champ de latitude et de longitude en valeurs de points Tableau dans des fichiers texte.Utilisez la fonction VALIDATE pour confirmer l’exactitude topologique des valeurs de champ de point, de polygone ou de ligne.Vous pouvez même demander à Tableau Agent de créer ces calculs pour vous.

La jointure de données spatiales dans Tableau peut consommer des ressources précieuses et avoir un impact sur vos performances globales.En effectuant des jointures de données spatiales dans Tableau Prep, vous pouvez accélérer ce processus et rationaliser la création de vos visualisations avec des données spatiales nettoyées, avant de démarrer votre analyse de données spatiales.

## Limites

Tableau Prep prend en charge un grand nombre des mêmes fonctions et fonctionnalités spatiales que Tableau Desktop, à quelques limitations près.

- Tableau Agent peut créer des calculs de données spatiales, mais pas encore des jointures de données spatiales,.
- Les fichiers .mif et .shp ne peuvent pas être chargés vers la création Web.
- Tableau Prep ne peut pas traduire les valeurs spatiales Tableau en WKT (Well Known Text Format), GeoJSON ou tout autre format de type de données spatiales.
- Le traitement spatial avancé, tel que la suppression de trous dans des polygones ou la conversion de polygones en polylignes, n’est pas pris en charge par cette fonctionnalité.
- Les jointures de données spatiales dans Tableau Prep prennent uniquement en charge la jointure sur des types de champs spatiaux.Pour lier des données spatiales à des données non spatiales, par exemple des champs de longitude et de latitude dans un fichier texte, commencez par créer un champ calculé à l’aide des fonctions spatiales de ces données.Par exemple, utilisez la fonction spatiale MAKEPOINT pour convertir des données de champ de latitude et de longitude en un champ de points.
- Les flux qui incluent des données spatiales peuvent uniquement être générés dans des fichiers .hyper ou en tant que source de données publiée.Les autres types de sortie ne sont pas pris en charge actuellement.
- Les unions spatiales peuvent être effectuées dans des champs calculés à l’aide de la fonction spatiale UNION (Tableau Prep version 2026.3 et versions ultérieures), mais les unions spatiales directes dans l’étape Union ne sont pas prises en charge actuellement.

## Créer des calculs de données spatiales

Vous pouvez utiliser une fonction spatiale pour convertir des champs de longitude et de latitude, ou d’autres champs représentant un lieu (par exemple un code postal ou un nom de pays) en des types de champs spatiaux.Tableau Prep prend en charge les fonctions spatiales suivantes.Pour plus d’informations sur ces fonctions et la syntaxe, consultez [Fonctions spatiales](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_spatial.htm) dans l’aide de Tableau Desktop et de la création Web.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Fonction</b></td><td><b>Syntaxe</b></td><td><b>Dans quels cas utiliser cette fonction</b></td></tr><tr><td>AREA</td><td><code>AREA(Spatial Polygon, 'units')</code></td><td><p>Calcul de la valeur d’un terrain</p><p>Exemple&nbsp;: déterminer la superficie totale d’une parcelle immobilière pour calculer le prix au mètre carré.</p></td></tr><tr><td>BUFFER</td><td><code>BUFFER(Spatial point, distance, 'units')</code></td><td><p>Analyse de la zone de desserte</p><p>Exemple&nbsp;: créer une «&nbsp;zone de desserte&nbsp;» de 15&nbsp;km autour d’un nouvel emplacement de magasin pour identifier les clients qui vivent à courte distance en voiture.</p></td></tr><tr><td>DIFFERENCE</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td><td><p>Exclusion de zones</p><p>Exemple&nbsp;: prendre un polygone de territoire de vente et «&nbsp;découper&nbsp;» une zone forestière protégée ou la zone d’un concurrent pour trouver la véritable zone imposable.</p></td></tr><tr><td>DISTANCE</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td><td><p>Optimisation de la livraison</p><p>Exemple&nbsp;: calculer la distance entre un entrepôt et un centre d’expédition pour marquer les envois qui dépassent un tarif d’expédition «&nbsp;local&nbsp;».</p></td></tr><tr><td>INTERSECTION</td><td><code>INTERSECTION (spatial, spatial)</code></td><td><p>Recherche d’espace partagé</p><p>Exemple&nbsp;: identifier la zone spécifique de chevauchement où deux habitats fauniques différents se rencontrent pour étudier l’interaction entre les espèces.</p></td></tr><tr><td>INTERSECTS</td><td><code>INTERSECTS (geometry1, geometry2)</code></td><td><p>Filtrage des données</p><p>Exemple&nbsp;: renvoie true ou false.Utiliser cette fonction comme filtre pour conserver uniquement les magasins qui se trouvent dans des secteurs scolaires spécifiques «&nbsp;à forte croissance&nbsp;».</p></td></tr><tr><td>LENGTH</td><td><code>LENGTH (geometry,'units')</code></td><td><p>Planification de l’infrastructure</p><p>Exemple&nbsp;: mesurer le kilométrage total d’un tracé de câble fibre optique pour estimer le coût des matériaux nécessaires à l’extension d’un réseau.</p></td></tr><tr><td>MAKELINE</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td><td><p>Acheminement logistique</p><p>Exemple&nbsp;: créer la distance raccourcie entre un aéroport d’origine et un aéroport de destination pour visualiser les trajectoires de vol mondiales.</p></td></tr><tr><td>MAKEPOINT</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td><td><p>Géocodage de données brutes</p><p>Exemple&nbsp;: transformer une feuille de calcul de coordonnées de latitude et de longitude en points géographiques réels que Tableau peut cartographier.</p></td></tr><tr><td>OUTLINE</td><td><code>OUTLINE(spatial polygon)</code></td><td><p>Surlignage des limites</p><p>Exemple&nbsp;: extraire la bordure d’une forme de ville complexe pour créer une ligne nette de «&nbsp;périmètre&nbsp;» pour une superposition de carte.</p></td></tr><tr><td>SHAPETYPE</td><td><code>SHAPETYPE(geometry)</code></td><td><p>Audit de données</p><p>Exemple&nbsp;: déterminer si une colonne spatiale contient des points, des lignes ou des polygones pour assurer la cohérence de votre ensemble de données avant de le lier à d’autres données.</p></td></tr><tr><td>SYMDIFFERENCE</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td><td><p>Détection des changements</p><p>Exemple&nbsp;: comparer une carte d’une zone inondable de&nbsp;2020 et de&nbsp;2024 pour identifier uniquement les zones qui ont été inondées au cours d’une année, mais pas des deux.</p></td></tr><tr><td>PARSE_WKT (à partir de la version 2026.3)</td><td>PARSE_WKT(wkt_string)</td><td><p>Conversion d’une représentation sous forme de chaîne Well-Known Text (WKT) en un objet de géométrie spatiale valide.</p><p>Exemple&nbsp;: convertir les coordonnées de délimitation des journaux GPS quotidiens de véhicules d’un fichier CSV en un objet spatial.</p></td></tr><tr><td>UNION (à partir de la version 2026.3)</td><td><p>UNION(geometry1, geometry2)</p><p>OR</p><p>UNION(UNION(geometry1, geometry2),geometry3)</p></td><td><p>Combinaison de deux géométries spatiales en un seul objet de géométrie spatiale fusionnée.Pour combiner trois géométries spatiales ou plus, imbriquez la fonction.</p><p>Exemple&nbsp;: fusionner des champs de polygones de territoires distincts en une seule géométrie continue pour obtenir une limite externe unifiée, en éliminant les limites intérieures en double afin de pouvoir exécuter des jointures spatiales en aval ou calculer la zone de couverture totale.</p></td></tr><tr><td>VALIDATE</td><td><code>VALIDATE(spatial geometry)</code></td><td><p>Nettoyage des données</p><p>Exemple&nbsp;: vérifier si les points, les linestrings et les polygones (par exemple un code postal, une ville, un État, etc.) sont valides ou cassés.Utiliser cette fonction pour filtrer les formes endommagées qui pourraient interrompre votre flux.L’exécution de ce calcul peut demander un certain temps.</p></td></tr></tbody></table>

### Créer un champ calculé pour les données spatiales

1. Connectez-vous à une source de données qui inclut des données spatiales.
2. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche Profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
3. Dans l’éditeur de calcul, entrez un nom pour votre calcul et, dans le menu déroulant du champ Référence, sélectionnez Spatial.
    
    ![Boîte de dialogue de l’éditeur de calcul affichant les options de calcul de données spatiales.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_spatial_calc_editor_264.png)
4. Sélectionnez la fonction spatiale que vous souhaitez calculer, puis saisissez votre expression.

Par exemple, si vous avez un fichier qui inclut des valeurs de latitude et de longitude et que vous souhaitez calculer le nombre de personnes vivant dans un rayon de 10 km autour d’un magasin, vous pouvez créer un champ calculé à l’aide de la fonction BUFFER et de la syntaxe indiquée ci-dessous.

![Éditeur de calcul Tableau Prep montrant la fonction spatiale BUFFER et un exemple de syntaxe.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_spatial_calc_editor_example_264.png)

## Créer des jointures de données spatiales

Vous effectuez des jointures sur des données spatiales dans l’étape Jointure comme tout autre type de jointure.Lorsque vos sources de données incluent des données spatiales, avec des champs auxquels est attribué un type de données géospatiales ![Une icône de globe représentant un type de données géologiques ou géographiques.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_spatial_geo_data_type_icon.png), vous pouvez désormais voir un nouvel opérateur dans la clause de jointure pour les Intersections.Pour les jointures de données spatiales, Tableau Prep prend en charge la même fonctionnalité de jointure qui existe aujourd’hui, ainsi que quelques fonctionnalités supplémentaires.Pour plus d’informations sur la jointure de données dans Tableau Prep, consultez [Lier vos données](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm#join-your-data).

Lorsqu’il identifie des champs géospatiaux dans nos ensembles de données, Tableau Prep applique par défaut un type de jointure Intersections aux champs correspondants.Toute correspondance de champ géospatial supplémentaire est affichée dans la section Recommandations relatives aux clauses de jointure que vous pouvez ajouter en cliquant dessus.

Pour les jointures spatiales, vous pouvez survoler l’opérateur Intersections pour voir une infobulle visuelle à propos de la jointure.Vérifiez vos résultats dans Tableau Desktop en cliquant sur le bouton Aperçu dans Tableau Desktop qui apparaît dans la section Résumé des résultats de la jointure.

![Volet Paramètres de jointure de Tableau Prep affichant les clauses de jointure et les résultats, des infobulles visuelles et le bouton Aperçu dans Tableau Desktop.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_spatial_join_clause.png)

Vous ne pouvez effectuer une jointure que sur des types de champs de données spatiales.Si vous avez besoin de lier des données non spatiales à des données spatiales, vous pouvez créer un champ calculé pour les données non spatiales (par exemple les champs de longitude ou de latitude) à l’aide de l’une des fonctions spatiales, puis créer la jointure.

Les jointures de données spatiales prises en charge incluent :

- Point à point
- Point à ligne
- Point à polygone
- Ligne à ligne
- Ligne à polygone
- Polygone à polygone

### De quel type de jointure ai-je besoin ?

Le type de jointure que vous sélectionnez dépend de l’objectif de votre visualisation.

- **Jointure interne** : sélectionnez ce type de jointure pour filtrer les deux ensembles de données et visualiser uniquement les géométries que ces ensembles ont en commun.
- **Jointure gauche ou droite** : sélectionnez ce type de jointure pour filtrer les données d’une source de données et visualiser toutes les géométries de l’autre source de données ainsi que les points qu’elles ont en commun.
- **Jointure externe** : sélectionnez ce type de jointure pour visualiser toutes les géométries des deux sources de données.

Les jointures de données spatiales prennent en charge tous les types de jointure dans Tableau Prep.Pour plus d’informations sur les types de jointure, consultez [Lier vos données](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm).

### Lier des données spatiales

Pour créer une jointure de données spatiales, procédez comme suit :

1. Dans le volet Flux, ajoutez au moins deux tables qui incluent des données spatiales, puis sélectionnez la table liée et faites-la glisser vers l’autre table jusqu’à ce que l’option Jointure s’affiche.Cette action crée une nouvelle étape Jointure dans le flux.
    
    ![L’espace de travail du flux de Tableau Prep montrant un glisser-déposer pour lier des sources de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_spatial_join_drag_drop.png)
2. Dans l’onglet Paramètres de l’étape de jointure, passez en revue les Clauses de jointure appliquées.Par défaut, Tableau Prep crée une clause de jointure à l’aide de l’opérateur Intersections pour faire correspondre les champs géospatiaux.Modifiez la clause de jointure en cliquant sur les champs ou sur l’opérateur.Survolez l’opérateur Intersections pour voir une infobulle visuelle relative à la jointure.
    
    ![Options déroulantes Clauses de jointure appliquées de Tableau Prep pour modifier une clause de jointure.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_spatial_join_clause_dropdown.png)
3. Dans la section Types de jointure, cliquez sur le diagramme de Venn pour modifier le type de jointure.
4. Dans la section Résumé des résultats de la jointure, vous pouvez voir le nombre de champs inclus et exclus du fait du type de jointure et des conditions de jointure.Dans le volet Clauses de jointure, vous pouvez voir les valeurs de chaque champ dans la clause de jointure.Les valeurs qui ne répondent pas aux critères de la jointure s’affichent en texte rouge.Vous pouvez également cliquer sur Aperçu dans Desktop pour tester vos résultats dans Tableau.
    
    ![Résultats récapitulatifs de la jointure de données spatiales Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_spatial_summary_join_results.png)
5. Dans la section Recommandations relatives aux clauses de jointure, vous pouvez afficher et ajouter toutes les correspondances recommandées pour les clauses de jointure à la liste Clauses de jointure appliquées.