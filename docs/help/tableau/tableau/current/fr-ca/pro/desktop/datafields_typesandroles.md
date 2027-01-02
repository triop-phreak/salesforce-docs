---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3c94b973f69b047f0a75e9261d2e74445b80a64e868adad1fc3e022be4544f9
title: Dimensions et mesures, Bleu et vert
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b71e2096d117475dee981ef82350dda64838538bf22d995be701a93a03965c1
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[Passer au contenu principal](#main-content)

# Dimensions et mesures, Bleu et vert

Tableau identifie chaque champ comme étant une dimension ou une mesure dans le volet Données, en fonction du type de données qu’il contient. Vous utilisez ces champs pour créer votre analyse.

Pour les ressources et vidéos connexes, consultez [Dimension et mesures c. variables continues et discrètes](https://www.tableau.com/fr-ca/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089).

## À propos des rôles et types de champs de données

Les champs de données sont constitués des colonnes de votre source de données. Chaque champ est automatiquement affecté à un type de données, par exemple entier, chaîne ou date et un rôle : dimension a discrète ou mesure continue (ou moins courant, dimension continue ou mesure discrète).

- Regroupez les _dimensions_ ou segmentez les données. Les Dimensions contiennent généralement des valeurs qualitatives (par exemple, noms, dates ou données géographiques). Vous pouvez utiliser les dimensions pour classer vos données par catégorie. Les dimensions affectent le niveau de détail dans la vue.
- Les _mesures_ sont agrégées. Les mesures contiennent généralement des valeurs numériques et quantitatives que vous pouvez mesurer. Lorsque vous faites glisser une mesure dans la vue, Tableau applique une agrégation à ce champ.
    - Pour en savoir plus sur l’agrégation, consultez [Liste des agrégations prédéfinies dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_aggregation.htm#AggFuncs) et [Fonctions d’agrégation dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_calculatedfields_aggregate_create.htm).

### Champs bleus vs. champs verts

Tableau représente les données différemment dans la vue selon que le champ est discret ou continu. _Continu_ et _Discret_ sont des termes mathématiques.

- _Continu_ signifie « formant un tout continu, sans interruption ». Ces champs sont colorés en vert. Lorsqu’un champ continu est placé sur l’étagère Lignes ou Colonnes, un axe est créé dans la vue.
- _Discret_ signifie « individuellement séparé et distinct. » Ces champs sont colorés en bleu. Lorsqu’un champ Discret est placé sur l’étagère Lignes ou Colonnes, un en-tête est créé dans la vue.

### Types possibles de champs dans Tableau

Cette table montre des exemples de la forme que pourrait prendre les quatre différents types de champs dans la vue. Pour en savoir plus sur la différence entre ces types de champs, visionnez la vidéo de formation [Dimensions et mesures par rapport à Discret et continu](https://www.tableau.com/fr-ca/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089) (3 minutes).

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Dimensions discrètes</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/discrete_dim.png" alt="Un bouton bleu intitulé «&nbsp;Nom du produit&nbsp;»"></td></tr><tr><td>Dimensions continues*</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/continuous_dim.png" alt="Une pile Dimension continue de couleur verte."></td></tr><tr><td>Mesures discrètes</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/discrete_meas.png" alt="Un bouton bleu intitulé «&nbsp;SOMME(Profit)&nbsp;»"></td></tr><tr><td>Mesures continues</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/continuous_meas.png" alt="Une pile Mesure continue de couleur verte."></td></tr></tbody></table>

\*Les dimensions utilisant des données de type Chaîne ou Booléen ne peuvent pas être continues. Les dates sont la dimension continue la plus courante.

### Reconnaître une mesure

L’on peut reconnaître visuellement qu’un champ est une mesure lorsque l’instance du champ dans la vue (ou "pill") est agrégée avec une fonction. L’agrégation est indiquée avant le nom du champ, par exemple `AVG([Age])`.

Il existe cependant des exceptions :

- Les dates ont généralement des indicateurs de granularité, tels que « semaine » dans `WEEK([Order Date])` même quand ce sont des dimensions.
- Les dimensions peuvent parfois être agrégées avec des agrégations spécifiques telles que CNT ou ATTR, ce qui les transforme efficacement en mesures.
- Les calculs de table sont des mesures. Ils affichent une icône delta et peuvent ou non avoir une agrégation : ![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/field_tablecalc.png "Un indicateur de champ vert avec une icône en forme de triangle")
- Si la vue entière est désagrégée, par définition, les champs sont tous des dimensions. Pour en savoir plus, consultez [Comment désagréger les données](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_aggregation.htm#DisAggData).
- Si vous utilisez une source de données multidimensionnelle, les champs sont agrégés dans la source de données et l’agrégation n’apparaît pas dans le champ affiché.
    - Dans une source de données de type cube (multidimensionnelle), les options de modification des rôles des données sont limitées. Dans Tableau Desktop, les cubes sont uniquement pris en charge sous Windows. Vous pouvez modifier certaines mesures pour passer d’un type continu à un type discret, mais, en règle générale, vous ne pouvez pas modifier les rôles de données pour les champs dans les sources de données multidimensionnelles. Pour plus d’informations, consultez [Sources de données multidimensionnelles](https://help.tableau.com/current/pro/desktop/fr-ca/cubes.htm).

> [!TIP]
> 
> **Conseil :** vous pouvez définir l’agrégation par défaut et autres propriétés et paramètres pour les champs. Pour plus d’information sur la personnalisation des champs dans le volet Données, consultez [Organiser et personnaliser les champs du volet Données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_dwfeatures.htm), [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties.htm) et [Utiliser des champs de données dans le volet Données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_understanddatawindow.htm).

## Exemples de champs continus et discrets utilisés dans une vue

Pour des détails sur la conversion des champs entre continu et discret, consultez [Convertir des champs entre discret et continu](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles_convertdisctocont.htm).

Dans l’exemple à gauche, le champ Quantité étant défini sur **Continu**, il crée un axe horizontal le long du bas de la vue. Le champ vert et l’axe vous aident à voir qu’il s’agit d’un champ continu.

Dans l’exemple à droite, le champ **Quantité** a été défini sur Discret. Il crée des en-têtes horizontaux au lieu d’un axe. Le champ bleu et les en-têtes horizontaux vous aident à voir qu’il s’agit d’un champ discret.

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;">Champ Quantité <b>Continu</b></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Champ Quantité <b>Discret</b></td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/cont_disct_1.png" alt="Un graphique linéaire des ventes par rapport à la quantité."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/cont_disct_2.png" alt="Un graphique à barres des ventes par rapport au volume."></td></tr></tbody></table>

Dans les deux exemples, le champ **Sales** est défini sur **Continu**. Il crée un axe vertical parce qu’il est continu et qu’il figure sur l’étagère Lignes. S’il était sur l’étagère Colonnes, l’axe serait horizontal. L’agrégation SUM indique qu’il s’agit d’une mesure.

L’absence de fonction d’agrégation dans le nom du champ **Quantité** indique qu’il s’agit d’une dimension.

## Champs de dimension dans la vue

Souvent, les champs de la zone Dimension sont initialement discrets lorsque vous les ajoutez à une vue, avec un arrière-plan bleu. Les dimensions de type date et les dimensions numériques peuvent être soit discrètes soit continues, et toutes les mesures peuvent être discrètes ou continues.

Lorsque vous faites glisser une dimension discrète vers Lignes ou Colonnes, Tableau crée des en-têtes de colonnes ou de lignes.

![Dimension Catégorie avec des en-têtes de colonne pour Mobilier, Fournitures de bureau et Technologie](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dim_meas1.png)

Après avoir déposé une dimension sur Lignes ou Colonnes, vous pouvez transformer le champ en une mesure. Cliquez sur le champ et choisissez Mesure, puis sélectionnez une agrégation. La vue contient maintenant un axe continu au lieu d’en-têtes de colonne ou de ligne, et le champ est vert :

![Un graphique à barres horizontales montrant l’axe continu pour trois catégories](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dim_meas2.png)

Les dimensions de type date peuvent être discrètes ou continues. Les dimensions contenant des chaînes ou des valeurs booléennes ne peuvent pas être continues.

Tableau n’agrège pas les dimensions. Pour une discussion sur les différents types d’agrégation que Tableau peut effectuer, consultez [Liste des agrégations prédéfinies dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_aggregation.htm#AggFuncs).

Dans les requêtes Tableau, les dimensions dans la vue sont exprimées dans SQL en tant que clause « Regrouper par ».

## Comment les dimensions affectent le niveau de détail dans la vue

Le niveau de détail dans une vue désigne le degré de granularité des données pour les données de dimensions et de mesures dans la vue.

Lorsque vous ajoutez des dimensions à Lignes ou Colonnes, le nombre de repères dans la vue peut augmenter.

Pour comprendre pourquoi l’ajout de dimensions augmente le nombre de repères dans la vue, procédez comme suit :

1. Faites glisser Segment sur Colonnes.
    
    La barre d’état au bas de la fenêtre Tableau vous montre que la vue comporte désormais trois repères :
    
    ![L’onglet source de données affichant 3 repères et un tableau composé d’une ligne et de trois colonnes.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/add_dims1.png)
    
    Ces repères contiennent un texte d’espace réservé `Abc`, parce que vous créez uniquement la structure de la vue à ce stade.
2. Faites glisser Region sur Colonnes.
    
    Il y a maintenant 12 repères. Trois valeurs dans Segment multipliées par quatre valeurs dans Region sont égales à 12.
3. Faites glisser \[Ship Date\] sur Lignes.
    
    Le total est maintenant de 57 repères (trois segments par quatre régions fois cinq ans est égal à 60, mais trois combinaisons possibles ne contiennent aucune donnée).
    
    Nous pourrions continuer à ajouter des dimensions aux Lignes et aux Colonnes et observer que le nombre de repères totaux continue à augmenter. Le fait de coder une dimension sur une propriété de la fiche Repères (telle que Couleur ou Taille) augmente le nombre de repères mais n’augmente pas le nombre d’en-têtes. L’utilisation de dimensions pour déterminer la répartition des repères est connu comme définissant le _niveau de détail_.
    
    L’ajout d’une dimension à l’un des emplacements suivants dans Tableau affecte le niveau de détail :
    
    ![Les étagères et les sections de visualisation liées aux expressions LOD sont mises en surbrillance dans un tableau de bord Tableau vide. Les zones en surbrillance sont les pages, les colonnes, les lignes, la zone de la feuille et les repères suivants de la fiche Repères : couleur, taille, étiquette, détail et chemin.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/calculations_lod_shelves.png)
4. La vue contient 57 instances séparées de `Abc`—la vue n’est que structure, sans contenu. Faites glisser Ventes vers Texte pour afficher les valeurs. La vue peut maintenant être considérée comme terminée :
    
    ![Une feuille de calcul Tableau avec un tableau de texte de la somme des ventes par segment et par zone géographique d’une année sur l’autre.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/add_dims2.png)

### Remarques

- Parfois, l’ajout d’une mesure à la vue peut augmenter le nombre de repères dans la vue. Par exemple, en déposant Ventes sur Lignes, le nombre de points est 57. Mais si vous déposez également Profit sur Lignes, le nombre de repères augmente à 114. Mais cela n’est pas la même chose que de modifier le niveau de détail de la vue.
- Le nombre de repères dans la vue ne correspond pas toujours à la multiplication du nombre de membres de chaque dimension. Le nombre de repères pourrait être plus faible pour plusieurs raisons. Pour obliger un repère à s’afficher pour chaque combinaison possible, vous pouvez Afficher les valeurs manquantes. Pour plus d’informations sur la manière d’afficher les valeurs manquantes, consultez [Afficher ou masquer des valeurs manquantes ou des lignes et des colonnes vides](https://help.tableau.com/current/pro/desktop/fr-ca/missing_values.htm).
    
    ![Menu contextuel pour un axe avec les options Conserver uniquement, Exclure, Masquer, Descendre dans la hiérarchie, Mettre en forme, Faire pivoter les étiquettes, Afficher l’en-tête et Afficher les valeurs manquantes.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/add_dims3.png)

## Champs de mesure dans la vue

Lorsque vous faites glisser une mesure vers la vue, elle est agrégée par défaut. Le type d’agrégation dépend du type de vue. Vérifiez systématiquement l’agrégation et modifiez-la si nécessaire. Pour plus d’informations, consultez « Modifier l’agrégation par défaut » dans [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties.htm). Pour en savoir plus sur l’agrégation, consultez [Agrégation de données dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_aggregation.htm).

Lorsque vous faites glisser un champ continu depuis le volet Données vers Lignes ou Colonnes, Tableau crée un axe continu pour ce champ.

![Un graphique à barres horizontales montrant les ventes par catégories de mobilier, de fournitures de bureau et de technologie](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dim_meas3.png)

Si vous cliquez sur le champ et que vous le transformez en Discret, les valeurs deviennent des en-têtes de colonne.

![Table des données de vente discrètes par catégorie](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dim_meas4.png)

Tableau continue à agréger des valeurs pour le champ. Bien que le champ soit maintenant discret, il s’agit encore d’une mesure, et Tableau agrège les mesures par défaut.

Dans les cas où Tableau mal catégorisé par erreur un champ en tant que dimension ou mesure, vous pouvez le convertir et modifier son rôle. Si une mesure ne doit pas être agrégée (par exemple, des identifiants numériques), convertissez le champ en une dimension.

Pour plus d’informations à ce sujet, consultez [Convertir une mesure en dimension](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles_convertdimtomeas.htm).

Pour des détails sur la conversion des champs entre continu et discret, consultez [Convertir des champs entre discret et continu](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles_convertdisctocont.htm).

## Comment les champs continus et discrets changent la vue

_Continu_ et _Discret_ sont des termes mathématiques. Continu signifie « formant un tout continu, sans interruption ». Discret signifie « séparés individuellement et distincts ».

Les champs peuvent être continus ou discrets. Lorsque vous faites glisser un champ vert (valeurs continues par défaut) sur Colonnes ou sur Lignes, Tableau crée un axe. Lorsque vous faites glisser un champ bleu (valeurs discrètes par défaut) sur Colonnes ou sur Lignes, Tableau crée des en-têtes de colonnes ou de lignes.

### Les champs continus produisent des axes

Si un champ comporte des valeurs qui sont des nombres pouvant faire l’objet d’une addition, d’une moyenne ou d’une agrégation, il est ajouté en tant que champ de mesure dans le volet Données lors de votre connexion initiale à la source de données. Tableau part de l’hypothèse que les valeurs sont continues.

Tableau affiche un axe lorsque vous faites glisser un champ continu sur Lignes ou sur Colonnes. Un axe est une ligne de mesure qui indique les valeurs comprises entre un minimum et un maximum. Les règles et les thermomètres analogiques sont des exemples d’objets physiques présentant un tel axe.

Alors même qu’il y a des étiquettes de valeurs sur un axe continu (0, 0,5, ... 3.0 dans l’image suivante), les repères de données ne s’alignent pas nécessairement avec ces graduations. Par exemple, dans cette image, la barre bleue s’étend jusqu’à 6,940 sur l’axe horizontal, et non jusqu’à 7,0 exactement.

![Un graphique à barres montrant les classements IMDb moyens](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dim_meas5.png)

Le nombre de valeurs potentielles pour les champs continus est impossible à anticiper. Par exemple, si vous avez un champ intitulé Notes et que les valeurs initiales sont 1, 3, 3.5, 3.6 et 4, ce sont cinq valeurs distinctes. Mais si vous déposez Notes sur Lignes, la valeur agrégée est une sixième valeur (3,02) qui n’existait pas avant que vous n’ajoutiez le champ à la vue. Et si vous avez ensuite appliqué un filtre qui a éliminé deux des valeurs initiales, la moyenne change et vous obtenez une autre valeur. Et ensuite si vous avez modifié l’agrégation, ... imaginez... Le nombre de valeurs potentielles n’est pas infini, mais immense.

Le fait qu’un champ contienne des nombres n’indique pas automatiquement que ces valeurs sont continues. Les codes postaux sont un exemple typique : bien qu’ils soient souvent composés entièrement de nombres, ce sont en fait des chaînes qui ne devraient pas faire l’objet d’une addition ou d’un calcul de moyenne. Si Tableau affecte un tel champ en tant que mesure au volet Données, faites-le glisser vers une zone de dimensions pour le transformer en une dimension.

### Les champs discrets créent des en-têtes

Si un champ contient des valeurs qui ne sont pas des nombres, il est identifié comme étant une dimension dans le volet Données. Tableau traite les valeurs comme des valeurs discrètes.

Tableau crée des en-têtes lorsque vous faites glisser un champ discret sur Colonnes ou Lignes. Les valeurs individuelles pour un champ discret deviennent les en-têtes de ligne ou de colonne.

### Champs discrets vs. champs continus sur les filtres

- Lorsque vous déposez un champ de dimension discrète sur l’étagère Filtres, Tableau vous invite à choisir les membres du champ discret à inclure dans la vue.
    
    ![L’onglet Général dans la boîte de dialogue Paramètres du filtre.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/cont_disct4.png)
- Lorsque vous déposez un champ Date sur Filtres, le résultat peut être un filtre discret ou un filtre continu. Pour plus d’informations, consultez [Filtrer des dates](https://help.tableau.com/current/pro/desktop/fr-ca/filtering.htm#FilterDates).
- Lorsque vous déposez une mesure continue sur Filtres, Tableau vous invite d’abord à choisir une agrégation pour le filtre.
- Lorsque vous déposez une mesure continue sur Filtres (autre qu’une Date), Tableau vous invite à spécifier comment filtrer la plage continue de valeurs.

Pour plus d’informations sur le filtrage des différents types de champs, consultez [Faire glisser les dimensions, les mesures et les champs de dates sur l’étagère Filtres](https://help.tableau.com/current/pro/desktop/fr-ca/filtering.htm#Drag).

### Champs discrets vs. champs continus sur les couleurs

Lorsque vous déposez un champ discret sur « Couleur » dans la fiche Repères, Tableau affiche une palette de catégories et affecte une couleur à chaque valeur du champ.

Lorsque vous déposez un champ continu sur « Couleur », Tableau utilise une légende quantitative avec une plage continue de couleurs.

Pour plus d’informations sur les palettes de couleurs, consultez [Palettes de couleurs et effets](https://help.tableau.com/current/pro/desktop/fr-ca/viewparts_marks_markproperties_color.htm).