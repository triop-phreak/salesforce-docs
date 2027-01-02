---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd4670cdd5b20d7132a1b0601bb0ea48a888effb1b2362dcee82f99f11492940
title: Créer des calculs de niveau de détail, de classement et de section
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_calculations.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 725c589538993d0f5644bc468038c4567f499a94243e1ca5a7ca6d22d502d3fb
description: Create level of detail, rank, and tile calculations in Tableau Prep.
---
[Passer au contenu principal](#main-content)

# Créer des calculs de niveau de détail, de classement et de section

**Remarque :** Depuis la version 2020.4.1, vous pouvez désormais créer et modifier des flux dans Tableau Server et Tableau Cloud. Le contenu de cette rubrique s’applique à toutes les plateformes, sauf mention spécifique. Pour plus d’informations sur la création de flux sur le Web, consultez **Tableau Prep sur le Web** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/prep_web_auth.htm) et de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_web_auth.htm).

Vous pouvez utiliser des champs calculés pour créer de nouvelles données en utilisant les données déjà présentes dans votre source de données. Tableau Prep prend en charge de nombreux types de calcul identiques à ceux de Tableau Desktop. Pour des renseignements généraux sur la création de calculs, consultez la section [Démarrer avec les calculs dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_calculatedfields_create.htm).

**Remarque** : Lorsque vous créez un champ calculé, n’utilisez pas le nom réservé « Nombre d’enregistrements ». L’utilisation de ce nom réservé donne lieu à une erreur d’autorisation.

Depuis la version 2020.1.3 Tableau Prep Builder et sur le Web, vous pouvez utiliser les fonctions analytiques de niveau de détail (LOD) FIXED, RANK et ROW\_NUMBER pour effectuer des calculs plus complexes.

Par exemple, ajoutez un calcul LOD FIXED pour modifier la granularité des champs de votre table, utilisez la nouvelle fonction analytique ROW\_NUMBER () pour trouver rapidement les lignes en double, ou utilisez l’une des nouvelles fonctions RANK () afin de trouver les valeurs N supérieures ou N inférieures pour une sélection de lignes comportant des données similaires. Si vous souhaitez être guidé lors de la création de ces types d’expressions, vous pouvez utiliser l’éditeur de calcul visuel.

À compter de la version 2021.4.1 de Tableau Prep Builder et sur le Web, vous pouvez utiliser la fonction de section pour répartir les lignes dans un nombre spécifié de compartiments.

**Remarque :** certaines fonctions prises en charge dans Tableau Desktop peuvent ne pas être encore compatibles dans Tableau Prep. Pour voir les fonctions disponibles pour Tableau Prep, consultez la liste des fonctions dans l’éditeur de calcul.

## Calculer le niveau de détail

Lorsque vous avez besoin de calculer des données à plusieurs niveaux de granularité dans la même table, vous pouvez écrire une expression de niveau de détail (LOD) dans ce but. Par exemple, pour connaître le chiffre d’affaires total de chaque région, vous pourriez écrire un calcul du type `{FIXED [Region] : SUM([Sales])}`.

Tableau Prep prend en charge l’expression LOD FIXED et utilise la syntaxe `{FIXED [Field1],[Field2] : Aggregation([Field)}`.

Dans les expressions LOD, les deux parties de l’équation sont séparées par un signe deux-points.

- **FIXED \[Champ\]** (obligatoire) : il s’agit du ou des champs pour lesquels vous souhaitez calculer les valeurs. Par exemple, si vous souhaitez connaître le total des ventes pour un client et une région, vous devez entrer `FIXED [Customer ID], [Region]:`. Si vous ne sélectionnez aucun champ, cela équivaut à effectuer l’agrégation définie sur le côté droit des deux-points et à répéter cette valeur pour chaque ligne.
- **Agrégation (\[Champ\]** ) (obligatoire)  : sélectionnez ce que vous souhaitez calculer et le niveau d’agrégation recherché. Par exemple, si vous voulez connaître le total des ventes, entrez `SUM([Sales]`.

Si vous utilisez cette fonctionnalité dans Tableau Prep, les exigences suivantes s’appliquent :

- Les expressions LOD `INCLUDE` et `EXCLUDE` ne sont pas prises en charge.
- Les calculs d’agrégation ne sont pris en charge qu’à l’intérieur d’une expression LOD. Par exemple, `SUM([Sales])` ne serait pas valide, par contre `{FIXED [Region] : SUM([Sales])}` est valide.
- L’imbrication d’expressions dans une expression LOD n’est pas prise en charge. Par exemple, `{ FIXED [Region] : AVG( [Sales] ) / SUM( [Profit] )}` n’est pas pris en charge.
- La combinaison d’une expression LOD avec une autre expression n’est pas prise en charge. Par exemple, `[Sales]/{ FIXED [Country / Region]:SUM([Sales])}` n’est pas pris en charge.

### Créer des calculs de niveau de détail (LOD)

Pour créer un calcul de niveau de détail, vous pouvez utiliser l’éditeur de calcul si vous souhaitez écrire le calcul vous-même. Si vous préférez être guidé, vous pouvez utiliser l’éditeur de calcul visuel : vous sélectionnez vos champs et Tableau Prep écrit le calcul pour vous.

#### Éditeur de calcul

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Le menu Plus d’options avec une option permettant de créer un calcul personnalisé.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_lod_rank_menu_tile.png)
2. Dans l’éditeur de calcul, saisissez un nom pour votre calcul et entrez l’expression.
    
    Par exemple, pour trouver le nombre moyen de jours pour expédier des produits par ville, créez un calcul tel que celui présenté ci-dessous.
    
    ![La boîte de dialogue de l’éditeur de calcul affichant la syntaxe de calcul pour calculer le délai moyen d’expédition par produit.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_LOD_expression_example2.png)

#### Éditeur de calcul visuel

Sélectionnez des champs dans une liste et Tableau Prep crée le calcul pour vous au fur et à mesure que vous effectuez vos sélections. Un aperçu des résultats s’affiche dans le volet de gauche afin que vous puissiez voir les résultats de vos sélections au fur et à mesure.

1. Dans une fiche de profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > LOD fixe.
    
    ![Un menu affichant des options pour un champ calculé.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_LOD_visual_menu_tile.png)
2. Dans l’éditeur de calcul visuel, procédez comme suit :
    
    - Dans la section Regrouper par, sélectionnez les champs pour lesquels vous souhaitez calculer les valeurs. Le champ dans lequel vous avez sélectionné l’option de menu Créer un champ calculé > LOD fixe est ajouté par défaut. Cliquez sur l’icône ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter des champs supplémentaires à votre calcul. Le côté gauche de l’équation est alors rempli, `{FIXED [Field1],[Field2] :`.
    - Dans la section Calculer au moyen de, sélectionnez le champ que vous voulez utiliser pour calculer vos nouvelles valeurs. Sélectionnez ensuite votre agrégation. Le côté droit de l’équation est alors rempli, `Aggregation([Field)}`.
        
        Un graphique sous le champ montre la distribution des valeurs et un total pour chaque combinaison de valeurs. Selon le type de données, il peut s’agir d’une boîte à moustaches, d’une plage de valeurs ou des valeurs réelles.
        
        ![Une table de LOD FIXED des données de ventes des clients avec un graphique en boîte à moustaches.](https://help.tableau.com/tableau/current/fr-ca/prep/fr-ca/Img/prep_LOD_visual.png)
        
        **Remarque :** les valeurs d’agrégation disponibles varient selon le type de données attribué au champ.
    - Pour supprimer un champ, faites un clic droit ou Cntrl-clic (MacOS) dans la zone de liste déroulante des champs de la section Regrouper par et sélectionnez Supprimer le champ.
    - Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
3. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.
    
    ![La syntaxe d’une expression de niveau de détail FIXED (LOD) dans le volet Modifications.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_LOD_changes.png)

## Calculer le classement ou le nombre de lignes

Les fonctions analytiques, parfois appelées calculs de fenêtre, vous permettent d’effectuer des calculs sur l’ensemble de la table ou sur une sélection de lignes (partition) de votre ensemble de données. Par exemple, lorsque vous appliquez un classement à une sélection de lignes, vous utilisez la syntaxe de calcul suivante :

`{PARTITION [field]: {ORDERBY [field]: RANK() }}`

- **PARTITION** (facultatif) : désignez les lignes sur lesquelles vous voulez effectuer le calcul. Vous pouvez spécifier plus d’un champ, mais si vous voulez utiliser la table entière, omettez cette partie de la fonction. Tableau Prep traitera alors toutes les lignes comme la partition. Par exemple `{ORDERBY [Sales] : RANK() }`.
- **ORDERBY** (obligatoire) : indiquez un ou plusieurs champs que vous souhaitez utiliser pour générer la séquence en vue du classement.
- **Rank ()** (obligatoire) : précisez le type de classement ou ROW\_NUMBER () que vous souhaitez calculer. Tableau Prep prend en charge les fonctions RANK(), RANK\_DENSE(), RANK\_MODIFIED(), RANK\_PERCENTILE() et ROW\_NUMBER().
- **DESC** ou **ASC** (facultatif) : représente l’ordre décroissant (DESC) ou croissant (ASC). Par défaut, le classement est trié par ordre décroissant, il n’est donc pas nécessaire de le préciser dans l’expression. Si vous souhaitez modifier l’ordre de tri, ajoutez ASC à l’expression.
    
    Vous pouvez également inclure les deux options dans la fonction. Par exemple, si vous souhaitez classer une sélection de lignes, mais que vous voulez trier les lignes par ordre croissant, puis appliquer le classement par ordre décroissant, vous devez inclure ces deux options dans l’expression. Par exemple : `{PARTITION [Country], [State]: {ORDERBY [Sales] ASC,[Customer Name] DESC: RANK() }}`

Lors de l’utilisation de cette fonctionnalité, les exigences suivantes s’appliquent :

- L’imbrication d’expressions dans une fonction RANK () n’est pas prise en charge. Par exemple, `[Sales]/{PARTITION [Country]: {ORDERBY [Sales]: RANK() }} / SUM( [Profit] )}` n’est pas pris en charge.
- La combinaison d’une fonction RANK () avec une autre expression n’est pas prise en charge. Par exemple, `[Sales]/{PARTITION [Country]: {ORDERBY [Sales]: RANK() }}` n’est pas pris en charge.

### Fonctions d’analytique prises en charge

<table style="width: 100%;" class="simple-table"><colgroup><col><col style="width: 390px;"><col></colgroup><tbody><tr><th><b>Fonction</b></th><th><b>Description</b></th><th><b>Résultat</b></th></tr><tr><td>RANK ()</td><td><p>Attribue à chaque ligne un classement de nombre entier commençant par 1, dans l’ordre croissant ou décroissant. Si des lignes ont la même valeur, elles partagent le classement qui est attribué à la première instance de la valeur. Le nombre de lignes ayant le même classement est ajouté lors du calcul du classement de la ligne suivante, de sorte qu’il est possible que vous n’obteniez pas des valeurs de classement consécutives.</p><p><strong>Exemple de calcul&nbsp;</strong>:<code>{ORDERBY [Commission] DESC: RANK()}</code></p></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_rank_example_new.png" alt="Une table affichant la commission de vente gagnée par cinq vendeurs et leur rang."></td></tr><tr><td>RANK_DENSE()</td><td><p>Attribue à chaque ligne un classement de nombre entier commençant par 1, dans l’ordre croissant ou décroissant. Si des lignes ont la même valeur, elles partagent le classement qui est attribué à la première instance de la valeur, mais aucune valeur de classement n’est ignorée, de sorte que vous obtiendrez des valeurs de classement consécutives.</p><p><strong>Exemple de calcul&nbsp;</strong>:<code>{ORDERBY [Commission] DESC: RANK_DENSE()}</code></p></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_rank_dense_example_new.png" alt="Une table des vendeurs, des montants de leur commission, des zones géographiques qu’ils couvrent et de leur classement serré."></td></tr><tr><td>RANK_MODIFIED()</td><td><p>Attribue à chaque ligne un classement de nombre entier commençant par 1, dans l’ordre croissant ou décroissant. Si des lignes ont la même valeur, elles partagent le classement qui est attribué à la dernière instance de la valeur. Rank_Modified est calculé comme suit&nbsp;: <code>Rank  + (Rank + Number of duplicate rows - 1)</code>.</p><p><strong>Exemple de calcul&nbsp;</strong>:<code>{ORDERBY [Commission] DESC: RANK_MODIFIED()}</code></p></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_rank_modified_example_new.png" alt="Une table affichant la commission de vente gagnée par cinq vendeurs et leur rang à l’aide de la méthode RANK_MODIFIED."></td></tr><tr><td>RANK_PERCENTILE()</td><td><p>Attribue à chaque ligne un classement de centile de 0 à 1 dans l’ordre croissant ou décroissant. RANK_PERCENTILE est calculé comme suit&nbsp;: <code>(Rank-1)/(Total  rows-1)</code>.</p><p><strong>Exemple de calcul&nbsp;</strong>:<code>{ORDERBY [Commission] DESC: RANK_PERCENTILE()}</code></p><p class="note"><b>Remarque&nbsp;:</b> en cas d’égalité, Tableau Prep arrondit au niveau inférieur, comme pour PERCENT_RANK () dans SQL.</p></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_rank_percentile_example_new.png" alt="Une table affichant le rang centile, le vendeur, la zone géographique et la commission."></td></tr><tr><td>ROW_NUMBER()</td><td><p>Attribue à chaque ligne unique un identifiant de ligne séquentiel. Aucune valeur de numéro de ligne n’est ignorée. Si vous avez des lignes en double et que vous utilisez ce calcul, vos résultats peuvent changer à chaque fois que vous exécutez le flux si l’ordre des lignes change.</p><p><strong>Exemple de calcul&nbsp;</strong>:<code>{ORDERBY [Commission] DESC: ROW_NUMBER()}</code></p></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_rank_row_number_example_new.png" alt="Une table qui affiche les vendeurs, leur zone géographique, le montant de la commission et le numéro de ligne."></td></tr></tbody></table>

L’exemple suivant montre une comparaison de chacune des fonctions ci-dessus appliquées au même ensemble de données.

![Une table du classement, du classement serré, du classement modifié et du rang centile.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rank_example_all.png)

### Créer des calculs RANK ou ROW\_NUMBER

Pour créer un calcul Rank ou Row\_Number, vous pouvez utiliser l’éditeur de calcul si vous souhaitez écrire le calcul vous-même. Si vous préférez être guidé, vous pouvez utiliser l’éditeur de calcul visuel : vous sélectionnez vos champs et Tableau Prep écrit le calcul pour vous.

**Remarque :** les calculs ROW\_NUMBER () ne sont pas disponibles dans l’éditeur de calcul visuel.

#### Éditeur de calcul

Utilisez l’éditeur de calcul pour créer l’un des calculs RANK () ou ROW\_NUMBER () pris en charge. La liste des calculs d’analytiques pris en charge est affichée dans l’éditeur de calcul dans le menu déroulant Référence sous Analytique.

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Le menu Plus d’options avec une option permettant de créer un calcul personnalisé.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_lod_rank_menu_tile.png)
2. Dans l’éditeur de calcul, saisissez un nom pour votre calcul et entrez l’expression.
    
    Par exemple, pour trouver la dernière commande d’un client, créez un calcul tel que celui présenté ci-dessous, puis ne conservez que les lignes de commande du client qui sont classées avec le chiffre 1.
    
    ![L’éditeur de calcul ajoute un champ calculé, « Dernière commande client », qui utilise la fonction RANK.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rank_example2.png)

**Exemple :** utilisez ROW\_NUMBER pour trouver et supprimer des valeurs en double.

Cet exemple utilise l’exemple d’ensemble de données Superstore dans Tableau Prep Builder pour trouver et supprimer les valeurs exactes en double pour le champ ID de ligne en utilisant la fonction ROW\_NUMBER.

1. Ouvrez le flux Sample Superstore.
2. Dans le volet Flux, pour l’étape de saisie Orders West (Commandes région Ouest), cliquez sur l’étape de nettoyage Renommer les régions.
3. Dans la barre d’outils, cliquez sur Créer un champ calculé.
4. Dans l’éditeur de calcul, nommez le nouveau champ « Doublons » et utilisez la fonction `ROW_NUMBER` pour ajouter un numéro de ligne au champ ID de ligne à l’aide de l’expression `{PARTITION [Row ID]: {ORDERBY[Row ID]:ROW_NUMBER()}}` et cliquez sur Enregistrer.
    
    ![L’éditeur de calcul affichant la syntaxe de calcul pour supprimer les valeurs en double à l’aide de la fonction ROW\_NUMBER().](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_row_number.png)
5. Dans le nouveau champ calculé, faites un clic droit ou faites un Cmd-clic (MacOS) sur la valeur 1 du champ, puis sélectionnez Conserver uniquement dans le menu.
    
    ![L’option Conserver uniquement à partir d’une liste de doublons.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_ROW_NUM_Example.png)
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 253px;"><col></colgroup><tbody><tr><th>Avant</th><th>Après</th></tr><tr><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_ROW_NUM_example3.png" alt="La table de données avant leur utilisation dans un calcul."></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_ROW_NUM_example2.png" alt="La table de données suivant un calcul."></td></tr></tbody></table>

#### Éditeur de calcul visuel

Tout comme pour la création d’un calcul de niveau de détail, vous pouvez utiliser l’éditeur de calcul visuel pour créer un calcul de classement. Sélectionnez les champs à inclure dans le calcul, puis sélectionnez les champs à utiliser pour classer les lignes ainsi que le type de classement que vous souhaitez calculer. Un aperçu des résultats s’affiche dans le volet de gauche afin que vous puissiez voir les résultats de vos sélections au fur et à mesure.

1. Dans une fiche de profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un calcul de champ > Classement.
    
    ![Le menu Plus d’options affichant le sous-menu Créer un champ calculé pour le classement.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rank_visual_nav_tile_r.png)
2. Dans l’éditeur de calcul visuel, procédez comme suit :
    
    - Dans la section Regrouper par, sélectionnez les champs avec des lignes pour lesquelles vous souhaitez calculer des valeurs. La partie Partition du calcul est alors créée.
        
        Après avoir sélectionné votre premier champ, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter des champs supplémentaires à votre calcul. Si vous souhaitez inclure toutes les lignes ou supprimer un champ, faites un clic droit ou Cmd-clic (MacOS) dans la zone de liste déroulante des champs de la section Regrouper par et sélectionnez Supprimer le champ.
    - Dans la section Regrouper par, sélectionnez les champs que vous voulez utiliser pour calculer vos nouvelles valeurs. Le champ dans lequel vous avez sélectionné l’option de menu Créer un champ calculé >Classement est ajouté par défaut.
        
        Cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter des champs supplémentaires à votre calcul, puis sélectionnez votre type de Classement. Cliquez sur l’icône de tri ![L’icône de tri.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rank_visual_order.png) pour modifier l’ordre de classement de décroissant (DESC) à croissant (ASC).
        
        **Remarque :** les valeurs de classement varient selon le type de données attribué au champ.
    - Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
        
        ![L’éditeur de calcul Visual permet de calculer le classement d’un ensemble de champs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rank_visual_calc_editor.png)
3. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep Builder a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.
    
    ![Le volet Modifications dans un flux affichant cinq champs calculés : classement serré, classement, centile de classement, classement modifié et numéro de ligne.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rank_changes_pane.png)

## Calcul de sections

Utilisez la fonction Section pour répartir les lignes dans un nombre spécifié de compartiments en créant un champ calculé. Vous sélectionnez les champs selon lesquels vous souhaitez répartir et le nombre de groupes (sections) à utiliser. Vous pouvez également sélectionner des champs supplémentaires pour créer des partitions où les lignes de section sont réparties en groupes. Utilisez l’éditeur de calcul pour saisir la syntaxe manuellement ou utilisez l’éditeur de calcul visuel pour sélectionner les champs. Tableau Prep écrit alors le calcul pour vous.

Par exemple, si vous avez des lignes de données d’élèves et que vous souhaitez voir quels élèves se situent dans les 50 % supérieurs et les 50 % inférieurs, vous pouvez regrouper les données en deux sections.

![Une table des élèves, de leurs matières et de leurs notes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tiles_calc_excel.png)

L’exemple suivant montre deux groupes pour la moitié supérieure et la moitié inférieure des notes des élèves. La syntaxe pour cette méthode est la suivante :

`{ORDERBY [Grade] DESC:NTILE(2)}`

![Une table qui montre les noms des élèves, les matières et les notes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tiles_calc_students.png)

Vous pouvez également créer une partition, où chaque valeur d’un champ est une partition distincte, et diviser les données en groupes pour chaque partition.

L’exemple suivant montre la création de partitions pour le champ de matière. Une partition est créée pour chaque matière et deux groupes (sections) sont créés pour le champ Note. Les lignes sont ensuite réparties uniformément dans les deux groupes pour les trois partitions. La syntaxe pour cette méthode est la suivante :

`{PARTITION [Subject]:{ORDERBY [Grade] DESC:NTILE(2)}}`

![Une table montre le calcul, l’élève, la matière et la note. L’objet est mis en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tiles_calc_partition.png)

### Créer des calculs de section

Pour créer un calcul de section, vous pouvez utiliser l’éditeur de calcul si vous souhaitez écrire le calcul vous-même. Si vous préférez être guidé, vous pouvez utiliser l’éditeur de calcul visuel : vous sélectionnez vos champs et Tableau Prep écrit le calcul pour vous.

#### Éditeur de calcul visuel

Lorsque vous utilisez l’éditeur de calcul visuel pour créer un calcul de section, un aperçu des résultats s’affiche dans le volet de gauche.

1. Sélectionnez une fiche Profil pour créer un calcul de section.
2. Cliquez sur le menu Options supplémentaires et sélectionnez Créer un champ calculé > Section.
    
    ![Créez un calcul de section à l’aide de l’éditeur de calcul.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tiles_calc_visual_menu.png)
    
    La fiche Profil sélectionnée est ajoutée en tant que champ ORDERBY.
3. Dans l’éditeur de calcul visuel, procédez comme suit :
    
    - Sélectionnez le nombre de groupes de vignettes souhaité. La valeur par défaut pour les sections est 1.
    - Dans la section Regrouper par, sélectionnez les champs des lignes pour lesquels vous souhaitez calculer les valeurs. La partie du calcul `PARTITION` est alors créée. Vous pouvez avoir plusieurs champs Regrouper par pour un seul calcul.
        
        Cliquez sur l’icône ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter des champs supplémentaires à votre calcul. Si vous souhaitez inclure toutes les lignes ou supprimer un champ, faites un clic droit ou Cmd-clic (MacOS) dans la zone de liste déroulante des champs de la section Regrouper par et sélectionnez Supprimer le champ.
    - Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
    - Dans la section Regrouper par, sélectionnez un ou plusieurs champs que vous voulez utiliser pour regrouper et répartir vos nouvelles valeurs. Vous devez avoir au moins un champ Classer par. Le champ où vous avez sélectionné l’option de menu Créer un champ calculé > Section est ajouté par défaut.
        
        ![Une table des chiffres de vente, organisés par zone géographique.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tiles_calc_visual_create.png)
4. Pour trier les résultats, procédez comme suit :
    
    - Cliquez sur l’une des lignes de calcul pour filtrer les résultats du regroupement sélectionné
    - Modifiez l’ordre croissant ou décroissant de l’ordre par champ.
5. Cliquez sur Terminé pour ajouter votre nouveau champ calculé.
6. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep Builder a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.
    
    L’exemple suivant montre une division de lignes par quartiles. Une partition est créée sur la base de quatre régions des États-Unis, puis les données du champ Ventes sont regroupées de manière uniforme dans les partitions.
    
    ![Champ Conserver le champ calculé.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tile_calc.gif)

#### Éditeur de calcul

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche Profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Le menu Plus d’options avec une option permettant de créer un calcul personnalisé.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_lod_rank_menu_tile.png)
2. Dans l’éditeur de calcul, saisissez un nom pour votre calcul et entrez l’expression. Par exemple, pour classer les lignes d’étudiants par niveau en deux groupes puis les regrouper par matière, utilisez:`{PARTITION [Subject]:{ORDERBY [Grade] DESC:NTILE(2)}}`.
    
    ![Un formulaire pour ajouter un champ calculé avec un menu déroulant qui répertorie les options de calcul.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tiles_calc_menu.png)
    
    Les calculs incluent les éléments suivants : 
    
    - **PARTITION** (facultatif) : une clause de partition différencie les lignes d’un ensemble de résultats en partitions où la fonction NTILE() est utilisée.
    - **ORDERBY** (obligatoire) La clause ORDER BY définit la distribution des lignes dans chaque partition où NTILE() est utilisé.
    - **NTILE** (obligatoire) : NTILE est l’entier dans lequel les lignes sont divisées.
        
        **Remarque :** lorsque toutes les lignes sont divisibles par la clause NTILE, la fonctionnalité divise les lignes de manière égale entre le nombre de sections. Lorsque le nombre de lignes n’est pas divisible par la clause NTILE, les groupes résultants sont divisés en compartiments de tailles différentes.
    - **DESC** ou **ASC** (facultatif) : représente l’ordre décroissant (DESC) ou croissant (ASC). Par défaut, la section est triée par ordre décroissant. Il n’est donc pas nécessaire de le préciser dans l’expression. Si vous souhaitez modifier l’ordre de tri, ajoutez ASC à l’expression.
3. Cliquez sur Enregistrer.
    
    Le champ généré affiche les affectations de regroupement de sections (compartiment) associées à chaque ligne de la table.