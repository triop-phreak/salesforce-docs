---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a14e662fee242b320f860e40483218cf930006a286859467dfb2932f622fb72
title: Dimensions et mesures, Bleu et vert
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57517852d59518ab195dc860f658ff42864288e87ad17e9a5fb95f405e7a0e29
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[Passer au contenu principal](#main-content)

# Dimensions et mesures, Bleu et vert

Tableau identifie chaque champ comme une dimension ou une mesure dans le volet Données, en fonction du type de données contenues dans le champ.Vous utilisez ces champs pour constituer votre analyse.

Pour accéder à des ressources et des vidéos associées, consultez [Dimensions et mesures vs. variables continues et discrètes](https://www.tableau.com/fr-fr/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables).

## À propos des rôles et types de champs de données

Les champs de données sont constitués des colonnes de votre source de données.Chaque champ est automatiquement affecté à un type de données (par exemple entier, chaîne, date) et un rôle : dimension discrète ou mesure continue (plus courant) ou dimension continue ou mesure discrète (moins courant).

- Les _Dimensions_ permettent de regrouper ou de segmenter les données.Les dimensions contiennent généralement des valeurs qualitatives (par exemple noms, dates ou données géographiques).Vous pouvez utiliser des dimensions pour catégoriser vos données.Les dimensions affectent le niveau de détail dans la vue.
- Les _Mesures_ sont agrégés.Les mesures contiennent généralement des valeurs numériques, quantitatives que vous pouvez mesurer.Lorsque vous faites glisser une mesure dans la vue, Tableau applique une agrégation au champ.
    - Pour en savoir plus sur l’agrégation, consultez [Liste des agrégations prédéfinies dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_aggregation.htm#AggFuncs) et [Fonctions d’agrégation dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_calculatedfields_aggregate_create.htm).

### Champs bleus vs. champs verts

Tableau représente les données différemment dans la vue selon que le champ est discret ou continu._Continu_ et _Discret_ sont des termes mathématiques.

- _Continu_ signifie « former un tout ininterrompu, sans rupture ».Ces champs sont colorés en vert.Lorsqu’un champ continu est placé sur l’étagère Lignes ou Colonnes, un axe est créé dans la vue.
- _Discret_ signifie « individuellement séparé ou distinct ».Ces champs sont colorés en bleu.Lorsqu’un champ discret est placé sur l’étagère Lignes ou Colonnes, un en-tête est créé dans la vue.

### Types possibles de champs dans Tableau

Cette table montre des exemples de quatre types de champs différents dans la vue.Pour en savoir plus sur la différence entre ces types de champ, regardez la vidéo de formation [Dimensions et mesures vs. Discret et continu](https://www.tableau.com/fr-fr/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables) (3 minutes).

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Dimensions discrètes</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/discrete_dim.png" alt="Un bouton bleu intitulé «&nbsp;Nom du produit&nbsp;»"></td></tr><tr><td>Dimensions continues*</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/continuous_dim.png" alt="Une pile verte de dimension continue."></td></tr><tr><td>Mesures discrètes</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/discrete_meas.png" alt="Un bouton bleu intitulé «&nbsp;SUM(Profit)&nbsp;»"></td></tr><tr><td>Mesures continues</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/continuous_meas.png" alt="Une pile verte de mesure continue."></td></tr></tbody></table>

\*Les dimensions dont le type de données est Chaîne ou Booléen ne peuvent pas être continues.Les dates sont la dimension continue la plus courante.

### Reconnaître une mesure

Ce repère visuel permet de savoir qu’un champ est une mesure : l’instance du champ dans la vue (souvent appelée "pill") est agrégée avec une fonction.L’agrégation est indiquée avant le nom du champ, par exemple `AVG([Age])`.

Il existe cependant des exceptions :

- Les dates ont généralement des indicateurs de granularité, tels que `WEEK([Order Date])`, même quand ce sont des dimensions.
- Les dimensions peuvent parfois être agrégées avec des agrégations spécifiques telles que CNT ou ATTR, ce qui les transforme effectivement en mesures.
- Les calculs de table sont des mesures.Ils affichent une icône delta et peuvent avoir ou non une agrégation : ![](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/field_tablecalc.png "Un indicateur de champ vert avec une icône en forme de triangle")
- Si la vue entière est désagrégée, par définition, les champs sont tous des dimensions.Pour en savoir plus, consultez [Comment désagréger les données](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_aggregation.htm#DisAggData).
- Si vous utilisez une source de données multidimensionnelle, les champs sont agrégés dans la source de données et l‘agrégation ne s’affiche pas dans les champs.
    - Avec une source de données multidimensionnelle, les options de modification des rôles de données sont limitées.Dans Tableau Desktop, les sources de données multidimensionnelles sont prises en charge uniquement sur Windows.Vous pouvez modifier le caractère continu ou discret de certaines mesures, mais, en règle générale, vous ne pouvez pas modifier les rôles des données pour les champs dans les sources de données multidimensionnelles.Pour plus d’informations, consultez [Sources de données de type cube](https://help.tableau.com/current/pro/desktop/fr-fr/cubes.htm).

> [!TIP]
> 
> **Conseil** : vous pouvez définir l’agrégation par défaut et les autres propriétés et paramètres pour les champs.Pour plus d’informations sur la personnalisation des champs dans le volet Données, consultez : [Organiser et personnaliser des champs dans le volet Données](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_dwfeatures.htm), [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_fieldproperties.htm) et [Utiliser des champs de données dans le volet Données](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_understanddatawindow.htm).

## Exemples de champs continus et discrets utilisés dans une vue

Pour des détails sur la conversion des champs entre continu et discret, consultez [Convertir des champs entre discret et continu](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_typesandroles_convertdisctocont.htm).

Dans l’exemple à gauche, le champ Quantité étant défini sur **Continu**, il crée un axe horizontal le long du bas de la vue.La pile verte et l’axe vous aident à voir qu’il s’agit d’un champ continu.

Dans l’exemple à droite, le champ **Quantité** a été défini sur Discret.Il crée des en-têtes horizontaux au lieu d’un axe.La pile bleue et les en-têtes horizontaux vous aident à voir qu’il s’agit d’un champ discret.

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;"><b>Continu</b> Champ de quantité</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><b>Discret</b> Champ de quantité</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/cont_disct_1.png" alt="Un graphique en courbes des ventes par rapport à la quantité."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/cont_disct_2.png" alt="Un graphique à barres des ventes par volume."></td></tr></tbody></table>

Dans les deux exemples, le champ **Sales** est défini sur **Continu**.Il crée un axe vertical parce qu’il est continu et qu’il a été placé sur l’étagère Lignes.S’il était sur l’étagère Colonnes, l’axe serait horizontal.L’agrégation SUM indique qu’il s’agit d’une mesure.

L’absence de fonction d’agrégation dans le nom du champ **Quantité** indique qu’il s’agit d’une dimension.

## Champs de dimension dans la vue

Dans de nombreux cas, les champs de la zone Dimension sont discrets lorsque vous les ajoutez à une vue, avec un arrière-plan bleu.Les dimensions de type date et les dimensions numériques peuvent être soit discrètes soit continues, et toutes les mesures peuvent être discrètes ou continues.

Lorsque vous faites glisser une dimension discrète vers Lignes ou Colonnes, Tableau crée des en-têtes de colonnes ou de lignes.

![Dimension de catégorie avec en-têtes de colonne pour les meubles, les fournitures de bureau et la technologie](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dim_meas1.png)

Après avoir déposé une dimension sur Lignes ou Colonnes, vous pouvez transformer le champ en une mesure.Cliquez sur le champ et choisissez Mesure, puis sélectionnez une agrégation.La vue contient maintenant un axe continu au lieu d’en-têtes de colonne ou de ligne, et la champ devient vert :

![Un graphique à barres horizontales affichant l’axe continu pour un nombre de trois catégories](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dim_meas2.png)

Les dimensions de type date peuvent être discrètes ou continues.Les dimensions contenant des chaînes ou des valeurs booléennes ne peuvent pas être continues.

Tableau n’agrège pas les dimensions.Pour une discussion sur les différents types d’agrégation que Tableau peut effectuer, voir [Liste des agrégations prédéfinies dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_aggregation.htm#AggFuncs).

Dans les requêtes Tableau, les dimensions dans la vue sont exprimées dans SQL en tant que clause « Regrouper par ».

## Comment les dimensions affectent le niveau de détail dans la vue

Le niveau de détail dans une vue désigne le degré de granularité des données pour les données de dimensions et de mesures dans la vue.

À mesure que vous ajoutez des dimensions à Lignes ou Colonnes, le nombre de repères dans la vue peut augmenter.

Pour comprendre pourquoi l’ajout de dimensions augmente le nombre de repères dans la vue, procédez comme suit :

1. Faites glisser Segment sur Colonnes.
    
    La barre d’état au bas de la fenêtre Tableau vous montre que la vue comporte désormais trois repères :
    
    ![L’onglet Source de données affichant 3 repères et un tableau de 1 ligne sur 3 colonnes.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/add_dims1.png)
    
    Ces repères contiennent un texte d’espace réservé, `Abc`, parce qu’à ce stade, vous ne créez que la structure de la vue.
2. Faites glisser Region sur Colonnes.
    
    Il y a maintenant 12 repères.Trois valeurs dans Segment multipliées par quatre valeurs dans Region sont égales à 12.
3. Faites glisser \[Ship Date\] sur Lignes.
    
    Il y a désormais 57 repères au total (trois segments par quatre régions sur cinq ans = 60, mais trois combinaisons possibles n’ont pas de données).
    
    Nous pourrions continuer à ajouter des dimensions aux Lignes et aux Colonnes et observer que le nombre de repères totaux continue à augmenter.Le codage d’une dimension par une propriété sur la fiche Repères (telle que Couleur ou Taille) augmente le nombre de repères sans ajouter d’en-têtes.L’utilisation de dimensions pour déterminer la répartition des repères est connue comme définition du _niveau de détail_.
    
    L’ajout d’une dimension à l’un des emplacements suivants dans Tableau affecte le niveau de détail :
    
    ![Les étagères et les sections de visualisation liées aux expressions LOD sont mises en évidence dans un tableau de bord Tableau vide.Les zones en surbrillance sont les pages, les colonnes, les lignes, la zone de la feuille et les repères suivants dans la fiche Repères : couleur, taille, étiquette, détails et chemin.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/calculations_lod_shelves.png)
4. La vue contient 57 instances séparées de `Abc`—la vue n’est que structure, sans contenu.Faites glisser Ventes vers Texte pour voir les valeurs.La vue peut maintenant être considérée comme terminée :
    
    ![Une feuille de calcul Tableau avec un tableau de texte Somme des ventes par segment et par région d’une année sur l’autre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/add_dims2.png)

### Remarques

- Dans certains cas, l’ajout d’une mesure à la vue peut augmenter le nombre de repères dans la vue.Par exemple, en déposant Ventes sur Lignes, le nombre de points est de 57.Par contre, si vous ajoutez également Profit sur Lignes, le nombre de repères passe à 114.Mais ce n’est pas la même chose que de modifier le niveau de détail de la vue.
- Le nombre de repères dans la vue ne correspond pas toujours à la multiplication du nombre de membres de chaque dimension.Le nombre de repères pourrait être plus faible pour plusieurs raisons.Pour forcer l’affichage d’un repère pour chaque combinaison possible, vous pouvez afficher les valeurs manquantes.Pour plus d’informations sur la manière d’afficher les valeurs manquantes, consultez [Afficher ou masquer des valeurs manquantes ou des lignes et des colonnes vides](https://help.tableau.com/current/pro/desktop/fr-fr/missing_values.htm).
    
    ![Menu contextuel pour un axe avec des options pour conserver uniquement, exclure, masquer, explorer en profondeur, mettre en forme, faire pivoter l’étiquette, afficher l’en-tête et afficher les valeurs manquantes.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/add_dims3.png)

## Champs de mesure dans la vue

Lorsque vous faites glisser une mesure vers la vue, elle est agrégée par défaut.Le type d’agrégation dépend du type de vue.Vérifiez toujours l’agrégation et modifiez-la si nécessaire.Pour plus d’informations, consultez « Modifier l’agrégation par défaut » dans [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_fieldproperties.htm).Pour en savoir plus sur l’agrégation, consultez [Agrégation de données dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_aggregation.htm).

Lorsque vous faites glisser un champ continu depuis le volet Données vers Lignes ou Colonnes, Tableau crée un axe continu pour ce champ.

![Un graphique à barres horizontales affichant les ventes par catégories de meubles, de fournitures de bureau et de technologie](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dim_meas3.png)

Si vous cliquez sur le champ et que vous le transformez en Discret, les valeurs deviennent des en-têtes de colonne.

![Tableau des données de ventes discrètes par catégorie](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dim_meas4.png)

Tableau continue à agréger des valeurs pour le champ.Même si le champ est maintenant discret, il s’agit encore d’une mesure, et par défaut, Tableau agrège les mesures.

Dans les cas où Tableau a catégorisé par erreur un champ en tant que dimension ou mesure, vous pouvez le convertir et modifier son rôle.Si une mesure n’est pas supposée être agrégée (par exemple les ID numériques), convertissez le champ en dimension.

Pour plus d’informations à ce sujet, consultez [Convertir une mesure en dimension](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_typesandroles_convertdimtomeas.htm).

Pour des détails sur la conversion des champs entre continu et discret, consultez [Convertir des champs entre discret et continu](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_typesandroles_convertdisctocont.htm).

## Comment les champs continus et discrets changent la vue

_Continu_ et _Discret_ sont des termes mathématiques.Continu signifie « formant un tout continu, sans interruption ». Discret signifie « séparés individuellement et distincts ».

Les champs peuvent être continus ou discrets.Lorsque vous faites glisser un champ vert depuis le volet Données sur Colonnes ou Lignes, les valeurs sont continues et Tableau crée un axe.Lorsque vous faites glisser un champ bleu depuis le volet Données sur Colonnes ou Lignes, les valeurs sont discrètes et Tableau crée des en-têtes de colonnes ou de lignes.

### Les champs continus produisent des axes

Si un champ comporte des valeurs qui sont des nombres pouvant faire l’objet d’une addition, d’une moyenne ou sinon d’une agrégation, il est ajouté en tant que champ de mesure dans le volet Données lors de votre connexion initiale à la source de données.Tableau part de l’hypothèse que les valeurs sont continues.

Tableau affiche un axe lorsque vous faites glisser un champ continu sur Lignes ou Colonnes.Un axe est une ligne de mesure qui indique les valeurs comprises entre un minimum et un maximum.Les règles et les thermomètres analogiques sont des exemples d’objets physiques affichant des axes dans ce sens.

Alors même qu’il y a des étiquettes de valeurs sur un axe continu (0, 0.5, ...3.0 dans l’image suivante), les repères de données n’ont pas à s’aligner sur ces repères de graduation.Par exemple, dans cette image, la barre bleue s’étend à une valeur de 6.940 sur l’axe horizontal, et non 7.0 exactement.

![Un graphique à barres illustrant les notes moyennes d’IMDb](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dim_meas5.png)

Le nombre de valeurs potentielles pour les champs continus est impossible à anticiper.Par exemple, si vous avez un champ intitulé Notes et que les valeurs initiales sont 1, 3, 3.5, 3.6 et 4, ce sont cinq valeurs distinctes.Mais si vous déposez Notes sur Lignes, la valeur agrégée est une sixième valeur (3.02) qui n’existait pas jusqu’à ce que vous ajoutiez le champ à la vue.Et si vous avez ensuite appliqué un filtre qui a éliminé deux des valeurs initiales, la moyenne devrait également changer, et vous obtiendriez encore une autre valeur.Et ensuite si vous avez modifié l’agrégation, ...imaginez...Le nombre de valeurs potentielles n’est pas infini, mais immense.

Le fait qu’un champ contienne des nombres n’indique pas automatiquement que ces valeurs sont continues.Les codes postaux sont un exemple typique : bien qu’ils soient souvent composés entièrement de nombres, ce sont en fait des chaînes qui ne doivent pas faire l’objet d’une addition ou d’un calcul de moyenne.Si Tableau affecte un champ de ce type comme mesure au volet Données, vous devez le faire glisser vers une zone de dimensions pour le transformer en dimension.

### Les champs discrets créent des en-têtes

Si un champ contient des valeurs qui ne sont pas des nombres, il est identifié comme une dimension dans le volet Données.Tableau traite les valeurs comme des valeurs discrètes.

Tableau crée des en-têtes lorsque vous faites glisser un champ discret sur Colonnes ou Lignes.Les valeurs individuelles pour un champ discret deviennent les en-têtes de ligne ou de colonne.

### Champs discrets vs. champs continus sur les filtres

- Lorsque vous déposez un champ de dimension discrète sur l’étagère Filtres, Tableau vous invite à choisir les membres du champ discret à inclure dans la vue.
    
    ![L’onglet Général dans la boîte de dialogue des paramètres de filtre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/cont_disct4.png)
- Lorsque vous déposez un champ Date sur Filtres, le résultat peut être un filtre discret ou un filtre continu.Pour plus d’informations, consultez [Filtrer des dates](https://help.tableau.com/current/pro/desktop/fr-fr/filtering.htm#FilterDates).
- Lorsque vous déposez une mesure continue sur les filtres, Tableau vous invite d’abord à choisir une agrégation pour le filtre.
- Lorsque vous déposez une mesure continue sur Filtres (autre qu’une Date), Tableau vous invite à spécifier comment filtrer la plage continue de valeurs.

Pour plus d’informations sur le filtrage des différents types de champs, voir [Faire glisser les dimensions, les mesures et les champs de dates sur l’étagère Filtres](https://help.tableau.com/current/pro/desktop/fr-fr/filtering.htm#Drag).

### Champs discrets vs. champs continus sur les couleurs

Lorsque vous déposez un champ discret sur Couleur dans la fiche Repères, Tableau affiche une palette par catégorie et affecte une couleur à chaque valeur du champ.

Si vous déposez un champ continu sur Couleur, Tableau utilise une légende quantitative avec une plage continue de couleurs.

Pour plus d’informations sur les palettes de couleurs, consultez [Palettes de couleurs et effets](https://help.tableau.com/current/pro/desktop/fr-fr/viewparts_marks_markproperties_color.htm).