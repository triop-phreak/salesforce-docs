---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4677191a0a0e24872ff674feaa3282e5d1ac2e2a2ac36e9696116c3f647d8f88
title: Créer des calculs spatiaux et des jointures spatiales
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_spatial_calculations_and_joins.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_spatial_calculations_and_joins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20beccfdfedf9227f86d5191917a950ec75512576f2dd3287d15bbb8d99c7c69
description: Create spatial calculations and spatial joins in Tableau Prep.
---
[Passer au contenu principal](#main-content)

# Créer des calculs spatiaux et des jointures spatiales

_Pris en charge dans Tableau Prep Builder version 2026,1 et versions ultérieures et sur le Web._

Aujourd’hui, vous pouvez vous connecter à des fichiers de données spatiales et à des sources de données spatiales dans Tableau Prep Builder et dans Tableau Prep sur le Web. Désormais, à partir de la version 2026.1, vous pouvez également nettoyer et transformer vos données spatiales en utilisant des fonctions spatiales pour les champs calculés. Vous pouvez également créer des jointures spatiales à l’étape de jointure. Vous pouvez ainsi effectuer des tâches spatiales complexes dans Tableau Prep pour que l’analyse des données spatiales dans Tableau soit plus accessible et plus efficace. Pour plus d’informations sur les formats de fichiers et les bases de données spatiales auxquels vous pouvez vous connecter, consultez « Se connecter aux fichiers et aux bases de données spatiales » dans [Se connecter aux données](https://help.tableau.com/current/prep/fr-ca/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Tableau Prep prend en charge de nombreuses fonctions de calculs spatiaux identiques à celles de Tableau Desktop. Par exemple, vous pouvez utiliser la fonction MAKEPOINT pour convertir des données de champ de latitude et de longitude en valeurs de points Tableau dans des fichiers texte. Utilisez la fonction VALIDATE pour confirmer l’exactitude des caractéristiques topologiques des valeurs des champs de points, de polygones ou de lignes. Vous pouvez également demander à Tableau Agent de créer ces calculs pour vous.

Dans Tableau, la jointure de données spatiales peut consommer des ressources précieuses et avoir un impact sur vos performances globales. En effectuant des jointures spatiales dans Tableau Prep, vous pouvez accélérer ce processus et simplifier la création de vos visualisations avec des données spatiales propres avant de commencer votre analyse spatiale.

## Limites

Tableau Prep prend en charge de nombreuses fonctions et caractéristiques spatiales que Tableau Desktop, mais il y a quelques limitations.

- Tableau Agent peut créer des calculs spatiaux, mais ne peut pas créer des jointures spatiales actuellement.
- Les fichiers .mif et .shp ne peuvent pas être téléversés vers la création Web.
- Tableau Prep ne peut pas traduire les valeurs spatiales Tableau en format WKT (Well Known Text), en format GeoJSON ou en tout autre format de type de données spatiales.
- Cette fonctionnalité ne prend pas en charge le traitement spatial avancé, comme la suppression des trous dans des polygones ou la transformation des polygones en polylignes.
- Les jointures spatiales dans Tableau Prep prennent uniquement en charge la jointure des types de champs spatiaux. Pour lier des données spatiales à des données non spatiales, comme des champs de longitude et de latitude dans un fichier texte, commencez par créer un champ calculé en utilisant les fonctions spatiales de ces données. Par exemple, utilisez la fonction spatiale MAKEPOINT pour convertir les données des champs de latitude et de longitude en un champ de points.
- Les flux contenant des données spatiales ne peuvent être exportés que vers des fichiers .hyper ou en tant que source de données publiée. Les autres types de sortie ne sont pas pris en charge actuellement.
- Les unions spatiales peuvent être effectuées dans des champs calculés à l’aide de la fonction spatiale UNION (Tableau Prep 2026.3 et versions ultérieures), mais les unions spatiales directes à l’étape « Union » ne sont pas prises en charge pour le moment.

## Créer des calculs spatiaux

Vous pouvez utiliser une fonction spatiale pour convertir des champs de longitude et de latitude, ou d’autres champs représentant un lieu (tels qu’un code postal ou un nom de pays) en types de champs spatiaux. Tableau Prep prend en charge les fonctions spatiales suivantes. Pour plus d’informations sur ces fonctions et cette syntaxe, consultez [Fonctions spatiales](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_spatial.htm) dans l’aide de Tableau Desktop et de la création Web.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Fonction</b></td><td><b>Syntaxe</b></td><td><b>Quand l’utiliser?</b></td></tr><tr><td>AREA</td><td><code>AREA(Spatial Polygon, 'units')</code></td><td><p>Calcul de la valeur foncière</p><p>Exemple&nbsp;: Déterminez la superficie totale d’une parcelle de terrain pour calculer le prix au pied carré.</p></td></tr><tr><td>BUFFER</td><td><code>BUFFER(Spatial point, distance, 'units')</code></td><td><p>Analyse du secteur commercial</p><p>Exemple&nbsp;: Créez une «&nbsp;zone de chalandise&nbsp;» de 15&nbsp;km autour de l’emplacement d’un nouveau magasin pour identifier les clients qui résident à une distance raisonnable du magasin.</p></td></tr><tr><td>DIFFERENCE</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td><td><p>Exclusion des zones</p><p>Exemple&nbsp;: Prenez un polygone délimitant un territoire de vente et «&nbsp;découpez&nbsp;» une aire forestière protégée ou la zone d’un concurrent pour déterminer la véritable superficie imposable.</p></td></tr><tr><td>DISTANCE</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td><td><p>Optimisation des livraisons</p><p>Exemple&nbsp;: Calculez la distance séparant un entrepôt de son centre de distribution principal pour signaler les envois dont le coût dépasse les frais de livraison «&nbsp;locaux&nbsp;».</p></td></tr><tr><td>INTERSECTION</td><td><code>INTERSECTION (spatial, spatial)</code></td><td><p>Recherche d’un espace partagé</p><p>Exemple&nbsp;: Identifiez la zone spécifique où deux habitats fauniques différents se chevauchent pour étudier les interactions entre les espèces.</p></td></tr><tr><td>INTERSECTS</td><td><code>INTERSECTS (geometry1, geometry2)</code></td><td><p>Filtrage des données</p><p>Exemple&nbsp;: Renvoie True ou False. Utilisez cette fonction comme filtre pour conserver uniquement les emplacements des magasins situés dans certains districts scolaires «&nbsp;dynamiques&nbsp;».</p></td></tr><tr><td>LENGTH</td><td><code>LENGTH (geometry,'units')</code></td><td><p>Planification de l’infrastructure</p><p>Exemple&nbsp;: Mesurez le kilométrage total d’un tracé de câbles à fibres optiques pour estimer le coût des matériaux nécessaires à l’expansion du réseau.</p></td></tr><tr><td>MAKELINE</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td><td><p>Routage logistique</p><p>Exemple&nbsp;: Créez la distance raccourcie entre un aéroport d’origine et un aéroport de destination pour visualiser les trajectoires de vol mondiales.</p></td></tr><tr><td>MAKEPOINT</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td><td><p>Géocodage des données brutes</p><p>Exemple&nbsp;: Transformez une feuille de calcul de coordonnées de latitude et de longitude en points géographiques réels que Tableau peut cartographier.</p></td></tr><tr><td>OUTLINE</td><td><code>OUTLINE(spatial polygon)</code></td><td><p>Mise en surbrillance des limites</p><p>Exemple&nbsp;: Isolez le contour d’une ville de forme complexe pour créer un tracé net du «&nbsp;périmètre&nbsp;» pour une superposition de carte.</p></td></tr><tr><td>SHAPETYPE</td><td><code>SHAPETYPE(geometry)</code></td><td><p>Audit des données</p><p>Exemple&nbsp;: Déterminez si une colonne spatiale contient des points, des lignes ou des polygones pour s’assurer que votre ensemble de données est conforme avant de le lier à d’autres données.</p></td></tr><tr><td>SYMDIFFERENCE</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td><td><p>Détection des changements</p><p>Exemple&nbsp;: Comparez la carte d’une zone inondable de 2020 et de 2024 pour identifier uniquement les endroits qui ont été inondés lors d’une seule des deux années.</p></td></tr><tr><td>PARSE_WKT (version&nbsp;2026.3 et versions ultérieures)</td><td>PARSE_WKT(wkt_string)</td><td><p>Conversion d’une représentation de chaîne au format WKT (Well-Known Text) en un objet de géométrie spatiale valide.</p><p>Par exemple&nbsp;: convertissez les coordonnées des limites issues des journaux GPS quotidiens des véhicules, contenues dans un fichier .csv, en un objet spatial.</p></td></tr><tr><td>UNION (version&nbsp;2026.3 et versions ultérieures)</td><td><p>UNION(géométrie1, géométrie2)</p><p>OU</p><p>UNION( UNION(géométrie1, géométrie2), géométrie3)</p></td><td><p>Combinaison de deux géométries spatiales en un seul objet de géométrie spatiale fusionnée. Pour combiner trois géométries spatiales ou plus, imbriquez la fonction.</p><p>Par exemple&nbsp;: fusionnez des champs de polygones de territoire distincts en une géométrie continue pour obtenir une limite externe unifiée, en éliminant les limites intérieures en double afin de pouvoir exécuter des jointures spatiales en aval ou calculer la zone de couverture totale.</p></td></tr><tr><td>VALIDATE</td><td><code>VALIDATE(spatial geometry)</code></td><td><p>Nettoyage des données</p><p>Exemple&nbsp;: Vérifiez si les points, les chaînes de caractères et les polygones (comme les codes postaux, les villes, les provinces,&nbsp;etc.) sont valides ou comportent des erreurs. Utilisez cette fonction pour filtrer les formes corrompues qui pourraient bloquer votre flux. L’exécution de ce calcul peut prendre un certain temps.</p></td></tr></tbody></table>

### Créer un champ calculé pour les données spatiales

1. Connectez-vous à une sources de données contenant des données spatiales.
2. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
3. Dans l’éditeur de calcul, entrez un nom pour votre calcul, et dans le menu déroulant du champ Référence, sélectionnez Spatial.
    
    ![La boîte de dialogue de l’éditeur de calcul affichant les options de calcul spatial.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_spatial_calc_editor_264.png)
4. Sélectionnez la fonction spatiale que vous souhaitez calculer, puis entrez votre expression.

Par exemple, si vous avez un fichier contenant des valeurs de latitude et de longitude et que vous souhaitez calculer le nombre de personnes habitant dans un rayon de 8 km d’un magasin, vous pouvez créer un champ calculé à l’aide de la fonction BUFFER et de la syntaxe indiquée ci-dessous.

![Éditeur de calcul Tableau Prep affichant la fonction spatiale BUFFER et l’exemple de syntaxe.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_spatial_calc_editor_example_264.png)

## Créer des jointures spatiales

Vous effectuez des jointures sur des données spatiales dans l’étape de jointure, comme pour tout autre type de jointure. Lorsque vos sources de données incluent des données spatiales, avec des champs auxquels est attribué un type de données géospatiales ![Icône de globe représentant un type de données géologiques ou géographiques.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_spatial_geo_data_type_icon.png), vous pouvez maintenant voir un nouvel opérateur dans la clause de jointure pour la fonction Intersects. Pour les jointures spatiales, Tableau Prep prend en charge la même fonctionnalité de jointure qui existe actuellement, ainsi que certaines fonctionnalités supplémentaires. Pour plus d’informations sur la jointure de données dans Tableau Prep, consultez [Lier vos données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#join-your-data).

Lorsqu’il identifie des champs de données géospatiales dans nos ensembles de données, Tableau Prep applique par défaut un type de jointure « Intersects » aux champs correspondants. Toute autre correspondance du champ de données géospatiales s’affiche dans la section Recommandations relatives aux clauses de jointure que vous pouvez ajouter en cliquant dessus.

Pour les jointures spatiales, vous pouvez survoler l’opérateur Intersects pour afficher une infobulle visuelle concernant la jointure. Vérifiez vos résultats dans Tableau Desktop en cliquant sur le bouton Aperçu dans Tableau Desktop qui figure dans la section Synthèse des résultats de la jointure.

![Volet Paramètres de jointure de Tableau Prep affichant les clauses de jointure et les résultats, des infobulles visuelles et le bouton Aperçu dans Tableau Desktop.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_spatial_join_clause.png)

Seuls les types de champs de données spatiales peuvent faire l’objet d’une jointure. Si vous devez lier des données non spatiales à des données spatiales, vous pouvez créer un champ calculé pour les données non spatiales (comme les champs de longitude ou de latitude) en utilisant l’une des fonctions spatiales, puis créer la jointure.

Voici les jointures spatiales prises en charge :

- Point à point
- Point à ligne
- Point à polygone
- Ligne à ligne
- Ligne à polygone
- Polygone à polygone

### De quel type de jointure ai-je besoin?

Le type de jointure que vous sélectionnez dépend de l’objectif de votre visualisation.

- **Jointure interne** : Sélectionnez ce type de jointure pour filtrer les deux ensembles de données et visualiser uniquement les géométries que ceux-ci ont en commun.
- **Jointure gauche ou droite** : Sélectionnez ce type de jointure pour filtrer les données d’une source de données et visualiser toutes les géométries de l’autre source de données, ainsi que les points qu’elles ont en commun.
- **Jointure externe** : Sélectionnez ce type de jointure pour visualiser toutes les géométries des deux sources de données.

Les jointures spatiales prennent en charge tous les types de jointure dans Tableau Prep. Pour plus d’informations sur les types de jointure, consultez [Lier vos données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm).

### Lier des données spatiales

Pour créer une jointure spatiale, procédez comme suit :

1. Ajoutez au moins deux tables dans le volet Flux qui contient les données spatiales, puis sélectionnez la table connexe et faites-la glisser vers l’autre table jusqu’à ce que l’option Jointure s’affiche. Cette action crée une nouvelle étape de jointure dans le flux.
    
    ![Espace de travail du flux de Tableau Prep illustrant l’utilisation du glisser-déposer pour joindre des sources de données.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_spatial_join_drag_drop.png)
2. Dans l’onglet Paramètres de l’étape de jointure, examinez les clauses de jointure appliquées. Par défaut, Tableau Prep crée une clause de jointure en utilisant l’opérateur Intersects pour les champs de données géospatiales correspondants. Modifiez la clause de jointure en cliquant sur les champs ou sur l’opérateur. Survolez l’opérateur Intersects pour afficher une infobulle visuelle concernant la jointure.
    
    ![Options du menu déroulant Clauses de jointure appliquées de Tableau Prep pour modifier une clause de jointure.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_spatial_join_clause_dropdown.png)
3. Dans la section Types de jointure, cliquez sur le diagramme de Venn pour modifier le type de jointure.
4. Dans la section Résumé des résultats de la jointure, consultez le nombre de champs inclus et exclus du fait du type de jointure et des conditions de jointure. Dans le volet Clauses de jointure, vous pouvez consulter les valeurs de chaque champ dans la clause de jointure. Les valeurs qui ne répondent pas aux critères de la jointure s’affichent en texte rouge. Vous pouvez également cliquer sur Aperçu dans Desktop pour tester vos résultats dans Tableau.
    
    ![Résumé des résultats de la jointure spatiale Tableau Prep.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_spatial_summary_join_results.png)
5. Dans la section Recommandations relatives aux clauses de jointure, vous pouvez afficher et ajouter toutes les correspondances recommandées pour les clauses de jointure à la liste des clauses de jointure appliquées.