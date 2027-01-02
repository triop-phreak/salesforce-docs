---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f453ec809c0173395008d09951fa19cb07e5b28c29ba7ed790d8febc5fe0859
title: Calculer des valeurs sur plusieurs lignes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_multirow_calculations.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_multirow_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad2aad7ef8fe8175a1ab1c4b4d5db6434f59e7872793c907f58748ed587a8dd3
description: Create multi-row calculations such as moving average and running totals in Tableau Prep.
---
[Passer au contenu principal](#main-content)

# Calculer des valeurs sur plusieurs lignes

**Remarque** : depuis la version 2020.4.1, vous pouvez créer et modifier des flux dans Tableau Server et Tableau Cloud. Le contenu de cette rubrique s’applique à toutes les plates-formes, sauf mention spécifique. Pour plus d’informations sur la création de flux sur le Web, consultez **Tableau Prep sur le Web** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm) et [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/prep_web_auth.htm).

Les calculs multilignes vous permettent de calculer des valeurs entre plusieurs lignes de données dans votre flux. S’ils sont similaires aux calculs de table dans Tableau, les calculs multilignes s’appliquent à l’intégralité de votre ensemble de données lorsque vous exécutez votre flux. Vous pouvez également vous baser sur le résultat en utilisant d’autres types de calculs.

**Remarque** : lors de la création d’un champ calculé, n’utilisez pas le nom réservé « Nombre d’enregistrements ». L’utilisation de ce nom réservé entraînera une erreur liée aux autorisations.

Dans Tableau, les calculs de table ne s’appliquent qu’aux valeurs de votre visualisation. Bien que vous puissiez vous baser sur le résultat, vous devez utiliser un autre calcul de table pour le faire. Pour plus d’informations sur l’utilisation des calculs de table dans Tableau, consultez [Transformer des valeurs avec des calculs de table](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_tablecalculations.htm).

L’exécution de calculs de table lors de la préparation des données peut offrir une plus grande flexibilité pour l’analyse des données dans Tableau. Vous pouvez facilement réutiliser le calcul lors de la création de votre vue et le calcul sous-jacent n’est pas affecté par le filtrage. Les temps de chargement des classeurs pour les grands ensembles de données peuvent être plus rapides car le calcul de la table n’est pas recalculé après l’exécution de la requête.

Tableau Prep prend actuellement en charge les calculs multilignes suivants :

- Différence par rapport à : calcule la différence entre la valeur de ligne actuelle et une autre valeur.
- Différence de pourcentage par rapport à : calcule la différence entre la valeur de la ligne actuelle et une autre valeur sous forme de pourcentage.
- Calculs mobiles : renvoient la somme ou la moyenne d’un champ numérique dans un ensemble flexible de lignes.
- Remplir les calculs : calcule et renseigne les données manquantes dans les lignes ci-dessus.
- Exécution de calculs : calcule la somme ou la moyenne des valeurs dans une colonne.

Utilisez l’éditeur de calcul visuel pour générer rapidement le calcul ou écrivez votre propre calcul personnalisé dans l’éditeur de calcul.

## Calculer la différence par rapport à

_Pris en charge dans Tableau Prep Builder à partir de la version 2023.2 et sur le Web dans Tableau Cloud. Également pris en charge dans Tableau Server 2023.3 et versions ultérieures._

Un calcul Différence par rapport à calcule la différence entre la valeur actuelle et une valeur N lignes avant ou après la ligne actuelle.

#### Éditeur de calcul visuel

Sélectionnez des champs dans une liste et Tableau Prep crée le calcul pour vous au fur et à mesure que vous effectuez vos sélections. Un aperçu des nouveaux résultats de champ s’affiche dans le volet de gauche et vous pouvez consulter les résultats du calcul à l’extrême droite du volet.

1. Dans une fiche Profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Différence par rapport à.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l’élément de menu « Différence par rapport à » en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_menu2.png)
2. Dans la section Regrouper par, sélectionnez les champs comportant les lignes que vous souhaitez inclure dans le calcul. Cette option partitionne votre table lors de l’exécution du calcul. Pour appliquer le calcul à toutes les lignes de la table, acceptez la valeur par défaut Table complète.
    
    Après avoir sélectionné votre premier champ, cliquez sur l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) pour ajouter des champs Regrouper par supplémentaires à votre calcul. Pour réorganiser ou supprimer des champs, faites un clic droit ou Ctrl-clic (MacOS) et sélectionnez une action dans le menu.
    
    ![Le menu Réorganiser dans la boîte de dialogue Différence par rapport à permet de modifier l’ordre des champs sélectionnés.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_reorder_menu.png)
3. Dans la section Organiser par, sélectionnez les champs que vous voulez utiliser comme ordre de tri. Ce champ sert à spécifier comment la fonction `LOOKUP` organise les lignes de votre table.
    
    Si le champ où vous avez sélectionné l’option de menu Créer un champ calculé >Différence par rapport à est un champ de date ou d’heure, ce champ est ajouté par défaut, mais vous pouvez le modifier.
    
    Cliquez sur l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) pour ajouter des champs Organiser par supplémentaires à votre calcul. Cliquez sur l’icône de tri ![Icône de tri. Modifie l’ordre des champs de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_sort.png) pour modifier l’ordre de décroissant (ASC) en croissant (DESC). Vous pouvez également faire un clic droit ou Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
4. Dans la section Calculer au moyen de, sélectionnez le champ comprenant la valeur que vous souhaitez utiliser pour calculer vos résultats.
5. Dans la section Différence par rapport à, sélectionnez les lignes à utiliser pour calculer la différence. Sélectionnez par exemple Valeur précédente, 2 pour calculer la différence entre la valeur actuelle et une valeur 2 lignes avant cette valeur. Les annotations mettent en évidence les lignes utilisées pour effectuer le calcul.
    
    Par défaut, l’aperçu du calcul vous montrera la première ligne de valeur non null. Cependant, vous pouvez cliquer sur n’importe quelle ligne de la table des résultats et voir un aperçu actualisé de la valeur sélectionnée.
    
    ![La boîte de dialogue Différence par rapport à affichant un aperçu des résultats du calcul.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from.png)
    
    Si le calcul ne peut pas être effectué avec les paramètres actuels, l’annotation Nombre insuffisant de données s’affiche. Pour résoudre ce problème, sélectionnez une valeur actuelle différente ou modifiez la configuration dans la section Différence par rapport à.
    
    ![La boîte de dialogue Différence par rapport à affichant une infobulle « Nombre insuffisant de données » lorsqu’il n’y a pas assez de valeurs disponibles pour calculer la différence entre les lignes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_no_values.png)
6. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
7. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.
    
    ![Suivi des modifications dans un flux affichant la formule d’un calcul « Différence par rapport à » généré par Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_changes_pane.png)

#### Éditeur de calcul

Si vous voulez écrire votre propre calcul pour calculer la différence entre deux valeurs, utilisez la fonction `LOOKUP` dans l’éditeur de calcul.

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche Profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l’élément de menu Calcul personnalisé en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_custom.png)
2. Dans l’éditeur de calcul, entrez l’expression. Par exemple, pour trouver la différence entre les ventes actuelles et les ventes de la veille par région, créez un calcul du type suivant :
    
    {PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],1)}}
    
    ![L’éditeur de calcul montrant la syntaxe pour calculer la différence au niveau des ventes quotidiennes entre les régions.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_syntax.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

## Calculer la différence de pourcentage par rapport à

_Pris en charge dans Tableau Prep Builder à partir de la version 2023.2 et sur le Web dans Tableau Cloud. Également pris en charge dans Tableau Server 2023.3 et versions ultérieures._

Un calcul Différence de pourcentage par rapport à calcule la différence entre la valeur actuelle et une valeur N lignes avant ou après la ligne actuelle sous forme de pourcentage. Par exemple, `Value1-Value2/Value2`.

#### Éditeur de calcul visuel

Sélectionnez des champs dans une liste et Tableau Prep crée le calcul pour vous au fur et à mesure que vous effectuez vos sélections. Un aperçu des nouveaux résultats de champ s’affiche dans le volet de gauche et vous pouvez consulter les résultats du calcul à l’extrême droite du volet.

1. Dans une fiche Profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Différence de pourcentage par rapport à.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l’élément de menu « Différence par rapport à » en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_pct_diff_from_menu.png)
2. Dans la section Regrouper par, sélectionnez les champs comportant les lignes que vous souhaitez inclure dans le calcul. Cette option partitionne votre table lors de l’exécution du calcul. Pour appliquer le calcul à toutes les lignes de la table, acceptez la valeur par défaut Table complète.
    
    Après avoir sélectionné votre premier champ, cliquez sur l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) pour ajouter des champs Regrouper par supplémentaires à votre calcul. Pour réorganiser ou supprimer des champs, faites un clic droit ou Ctrl-clic (MacOS) et sélectionnez une action dans le menu.
    
    ![Le menu Réorganiser dans la boîte de dialogue Différence par rapport à permet de modifier l’ordre des champs sélectionnés.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_reorder_menu.png)
3. Dans la section Organiser par, sélectionnez les champs que vous voulez utiliser comme ordre de tri. Ce champ sert à spécifier comment la fonction `LOOKUP` organise les lignes de votre table.
    
    Si le champ où vous avez sélectionné l’option de menu Créer un champ calculé >Différence de pourcentage par rapport à est un champ de date ou d’heure, ce champ est ajouté par défaut, mais vous pouvez le modifier.
    
    Cliquez sur l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) pour ajouter des champs Organiser par supplémentaires à votre calcul. Cliquez sur l’icône de tri ![Icône de tri. Modifie l’ordre des champs de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_sort.png) pour modifier l’ordre de décroissant (ASC) en croissant (DESC). Vous pouvez également faire un clic droit ou Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
4. Dans la section Calculer au moyen de, sélectionnez le champ comprenant la valeur que vous souhaitez utiliser pour calculer vos résultats.
5. Dans la section Différence de pourcentage par rapport à, sélectionnez les lignes à utiliser pour calculer votre résultat. Sélectionnez par exemple Valeur précédente, 2 pour calculer la différence de pourcentage entre la valeur actuelle et une valeur située 2 lignes avant cette valeur. Les annotations mettent en évidence les lignes utilisées pour effectuer le calcul.
    
    Par défaut, l’aperçu du calcul vous montrera la première ligne de valeur non null. Cependant, vous pouvez cliquer sur n’importe quelle ligne de la table des résultats et voir un aperçu actualisé de la valeur sélectionnée.
    
    ![La boîte de dialogue Différence de pourcentage par rapport à affichant un aperçu des résultats du calcul de la différence en pourcentage entre deux lignes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_pct_diff_from_visual_calc.png)
    
    Si le calcul ne peut pas être effectué avec les paramètres actuels, vous verrez l’annotation Nombre insuffisant de données. Pour résoudre ce problème, sélectionnez une valeur actuelle différente ou modifiez la configuration dans la section Différence de pourcentage par rapport à.
    
    ![La boîte de dialogue Différence de pourcentage par rapport à affichant une infobulle « Nombre insuffisant de données » lorsqu’il n’y a pas assez de valeurs disponibles pour calculer la différence de pourcentage.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_pct_diff_from_no_values.png)
6. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
7. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.
    
    ![Suivi des modifications affichant la formule générée par Tableau Prep pour calculer la différence en pourcentage par rapport à une période précédente pour les données de ventes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_pct_diff_from_changes_pane.png)

#### Éditeur de calcul

Si vous voulez écrire votre propre calcul pour calculer la différence de pourcentage entre deux valeurs, utilisez la fonction `LOOKUP` dans l’éditeur de calcul.

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche Profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l’élément de menu Calcul personnalisé en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_custom.png)
2. Dans l’éditeur de calcul, entrez l’expression. Par exemple, pour trouver la différence de pourcentage entre les ventes actuelles et les ventes des jours précédents par région, créez un calcul du type suivant :
    
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    /
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    
    ![L’éditeur de calcul affichant la syntaxe de calcul pour trouver la différence en pourcentage entre les ventes actuelles et les ventes des jours précédents par région.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_pct_diff_from_syntax.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

## Calculer une moyenne mobile ou une somme

_Pris en charge dans Tableau Prep Builder à partir de la version 2023.2 et sur le Web dans Tableau Cloud. Également pris en charge dans Tableau Server 2023.3 et versions ultérieures._

Créez un calcul mobile pour mieux comprendre les tendances de vos données et réduire les fluctuations globales. Dans Tableau Prep, vous pouvez calculer une moyenne mobile ou une somme sur un nombre spécifié de valeurs avant ou après la valeur actuelle. Par exemple, vous pouvez suivre la moyenne mobile des ventes sur trois mois par région.

#### Éditeur de calcul visuel

Sélectionnez des champs dans une liste et Tableau Prep crée le calcul pour vous au fur et à mesure que vous effectuez vos sélections. Un aperçu des nouveaux résultats de champ s’affiche dans le volet de gauche et vous pouvez consulter les résultats du calcul à l’extrême droite du volet.

1. Dans une fiche Profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul mobile.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l’élément de menu Calcul mobile en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_moving_avg_menu.png)
2. Dans la section Regrouper par, sélectionnez les champs comportant les lignes que vous souhaitez inclure dans le calcul. Cette option partitionne votre table lors de l’exécution du calcul. Pour appliquer le calcul à toutes les lignes de la table, acceptez la valeur par défaut Table complète.
    
    Après avoir sélectionné votre premier champ, cliquez sur le l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) pour ajouter des champs Regrouper parsupplémentaires à votre calcul. Pour réorganiser ou supprimer des champs, faites un clic droit ou Ctrl-clic (MacOS) et sélectionnez une action dans le menu.
    
    ![Le menu Réorganiser dans la boîte de dialogue Différence par rapport à permet de modifier l’ordre des champs sélectionnés.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_reorder_menu.png)
3. Dans la section Organiser par, sélectionnez les champs que vous voulez utiliser comme ordre de tri. Ce champ sert à spécifier comment la fonction `LOOKUP` organise les lignes de votre table.
    
    Si le champ où vous avez sélectionné l’option de menu Créer un champ calculé > Calcul mobile est un champ de date ou d’heure, ce champ est ajouté par défaut, mais vous pouvez le modifier.
    
    Cliquez sur l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) pour ajouter des champs Organiser par supplémentaires à votre calcul. Cliquez sur l’icône de tri ![Icône de tri. Modifie l’ordre des champs de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_sort.png) pour modifier l’ordre de décroissant (ASC) en croissant (DESC). Vous pouvez également faire un clic droit ou Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
4. Dans la section Calculer au moyen de, sélectionnez le champ comprenant la valeur que vous souhaitez utiliser pour calculer vos résultats.
5. Dans la section Résultats, sélectionnez l’agrégation que vous souhaitez effectuer (somme ou moyenne), le nombre de lignes à inclure dans le calcul et si vous souhaitez inclure la ligne actuelle ou l’exclure.
    
    Pour modifier le paramètre des résultats, cliquez sur le menu déroulant dans le champ Valeurs. Par exemple, pour calculer la moyenne mobile des ventes du mois en cours et des 2 mois précédents, définissez Valeurs précédentes sur 2 et fermez la boîte de dialogue.
    
    ![La boîte de dialogue Calcul mobile affichant le menu des paramètres où vous pouvez ajuster le nombre de valeurs utilisées dans le calcul.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_moving_avg_settings.png)
6. Par défaut, l’aperçu du calcul vous montrera la première ligne de valeur non null. Cependant, vous pouvez cliquer sur n’importe quelle ligne de la table des résultats et voir un aperçu actualisé de la valeur sélectionnée. Les annotations mettent en évidence les lignes utilisées pour effectuer le calcul.
    
    ![La boîte de dialogue Calcul mobile affichant un aperçu des résultats d’une moyenne mobile sur trois mois de données de vente.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_moving_avg.png)
    
    Si le calcul ne peut pas être effectué avec les paramètres actuels, vous verrez l’annotation Nombre insuffisant de données. Pour résoudre ce problème, cliquez sur le menu déroulant dans le champ Valeurs pour modifier la configuration dans Paramètres des résultats.
    
    ![La boîte de dialogue Calcul mobile affichant une infobulle « Nombre insuffisant de données » lorsqu’il n’y a pas assez de valeurs disponibles pour calculer la moyenne mobile.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_moving_avg_no_values.png)
7. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
8. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.
    
    ![Suivi des modifications affichant la formule d’une moyenne mobile sur trois mois générée par Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_moving_avg_changes_pane.png)

#### Éditeur de calcul

Si vous voulez écrire votre propre calcul pour calculer la moyenne mobile ou la somme, utilisez la fonction `LOOKUP` dans l’éditeur de calcul.

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche Profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l’élément de menu Calcul personnalisé en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_custom.png)
2. Dans l’éditeur de calcul, entrez l’expression. Par exemple, pour trouver la moyenne mobile des ventes sur trois mois par région, créez un calcul du type suivant :
    
    **Remarque** : cet exemple suppose que l’ensemble de données est au niveau de détail correct, une ligne pour chaque mois. Si ce n’est pas le cas, envisagez d’utiliser une étape d’agrégation pour modifier les paramètres avant d’appliquer le calcul.
    
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-2)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-1)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-0)}}
    /
    3
    
    ![L’éditeur de calcul montrant la syntaxe de calcul pour trouver la moyenne mobile sur trois mois des ventes par région.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_moving_avg_syntax.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

## Obtenir la valeur précédente

_Pris en charge dans Tableau Prep Builder à partir de la version 2023.2 et sur le Web dans Tableau Cloud. Également pris en charge dans Tableau Server 2023.3 et versions ultérieures._

Si vous devez créer un champ avec la valeur d’une ligne précédente, vous pouvez créer un calcul personnalisé à l’aide de la fonction `LOOKUP`.

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche Profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l’élément de menu Calcul personnalisé en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_custom.png)
2. Dans l’éditeur de calcul, entrez l’expression. Par exemple, pour trouver la valeur des ventes précédentes par date de commande, créez un calcul tel que celui présenté ci-dessous.
    
    **Remarque** : cet exemple suppose que l’ensemble de données est au niveau de détail correct, une ligne pour chaque jour. Si ce n’est pas le cas, envisagez d’utiliser une étape d’agrégation pour modifier les paramètres avant d’appliquer le calcul.
    
    { ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}
    
    ![L’éditeur de calcul affichant la syntaxe de calcul pour trouver la valeur des ventes précédentes par date de commande à l’aide de l’expression LOOKUP.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_LOOKUP.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

## Remplir le calcul

_Pris en charge dans Tableau Prep Builder à partir de la version 2023.3, Tableau Server à compter de la version 2023.3 et sur le Web dans Tableau Cloud._

Une opération de remplissage de calcul exécute un calcul et renseigne les données manquantes afin que les valeurs nulles soient remplacées par les valeurs des lignes ci-dessus, permettant ainsi de visualiser facilement les données. L’exemple ci-dessous montre les résultats d’un remplissage de calcul en remplaçant les valeurs null du champ Student par des valeurs basées sur les lignes ci-dessus.

![Deux tables affichent les notes des étudiants, le deuxième table regroupe les étudiants communs.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_int.png)

#### Éditeur de calcul visuel Prep

1. Dans une fiche Profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Remplir.

![L’option de menu Créer un champ calculé, Remplissage.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_create.png)

3. Dans la section Regrouper par, vous pouvez sélectionner des champs pour partitionner les données lors de l’exécution du calcul. Si vous ne souhaitez pas que vos données soient partitionnées, acceptez la valeur par défaut Table complète.

Après avoir sélectionné votre premier champ, vous pouvez ajouter des champs Regrouper par supplémentaires à votre partition en cliquant sur l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png). Pour réorganiser ou supprimer des champs, faites un clic droit ou Ctrl-clic (MacOS) et sélectionnez une action dans le menu.

![Menu contextuel permettant de réorganiser ou de supprimer des champs.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filldown_reorder_menu.png)

6. Dans la section Organiser par, sélectionnez un ou plusieurs champs que vous voulez utiliser comme ordre de tri. Ce champ sert à spécifier l’ordre des lignes dans une table.

Vous pouvez également ajouter un numéro de ligne source lors de l’étape des données entrantes issues de fichiers texte, CSV ou Excel pour trier les données dans l’ordre des sources de données.

8. Cliquez sur l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) pour ajouter des champs Organiser par supplémentaires à votre calcul. Vous devez choisir au moins un champ. Cliquez sur l’icône de tri ![Icône de tri. Modifie l’ordre des champs de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_sort.png) pour modifier l’ordre de décroissant (ASC) en croissant (DESC). Vous pouvez également faire un clic droit ou Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
9. Dans la section Calculer au moyen de, sélectionnez le champ comprenant les valeurs que vous souhaitez renseigner. Le champ Résultat affiche les valeurs renseignées en gras.
    
    ![L’éditeur de calcul visuel affichant les résultats du calcul de remplissage.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_results.png)
10. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
11. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.

![Suivi des modifications affichant la syntaxe du calcul de remplissage.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_syntaxCalc.png)

#### Éditeur de calcul

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche Profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
2. Dans l’éditeur de calcul, entrez l’expression.
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

#### Exemples

Exemple de remplissage avec une partition : sur la base des données suivantes, vous pouvez remplir les valeurs manquantes dans le champ Catégorie de capteur à l’aide de la fonction `LAST_VALUE`. Dans cet exemple, _Sensor ID_ est utilisé pour partitionner les données, _Time Stamp_ est utilisé pour classer les données et _Sensor Category_ est utilisé pour calculer les données.

![Une table contenant l’ID du capteur, l’horodatage, la catégorie du capteur et l’observation s’affiche.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_sensorId.png)

![La boîte de dialogue de l’éditeur de calcul montrant comment utiliser la fonction Last\_Value pour effectuer un calcul de remplissage avec une partition.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_lastValue.png)

Les résultats de remplissage sont mis en surbrillance dans le volet de calcul.

![Une table des données de capteur, comprenant l’horodatage, la catégorie de capteur et les valeurs d’observation avec des lignes vides remplies.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_syntaxResults.png)

Exemple de remplissage sans partition : sur la base des données suivantes, vous pouvez remplir les valeurs manquantes du champ _Student_. Le champ _Numéro de ligne source_ a été ajouté dans une étape des données entrantes et est utilisé pour classer les données dans l’ordre source. _Student_ est utilisé pour calculer les données.

![Une table des étudiants, des matières choisies et de leurs notes correspondantes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_int1.png)

![La boîte de dialogue de l’éditeur de calcul montrant comment utiliser la fonction Last\_Value pour effectuer un calcul de remplissage sans partition.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_withoutPart.png)

Les résultats de remplissage sont mis en surbrillance dans le volet de calcul.

![Les résultats de remplissage remplissant les valeurs manquantes du champ Student](/tableau/current/fr-fr/prep/fr-fr/Img/prep_fillDown_calcResults.png)

## Calcul mobile

_Pris en charge dans Tableau Prep Builder à partir de la version 2023.3, Tableau Server à compter de la version 2023.3 et sur le Web dans Tableau Cloud._

Un calcul mobile calcule la somme cumulée ou la moyenne d’une valeur et de toutes les valeurs précédentes de la colonne. L’exemple ci-dessous montre les résultats d’un calcul mobile pour la somme des ventes au fil du temps.

![Une table avec la somme des ventes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_runnngSum_int1.png)

![Un calcul cumulé de la somme des ventes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_runningSum_int2.png)

#### Éditeur de calcul visuel Prep

1. Dans une fiche Profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Remplir.

![Créer un calcul cumulé.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_runningCalc_create.png)

3. Dans la section Regrouper par, vous pouvez sélectionner des champs pour partitionner les données lors de l’exécution du calcul. Si vous ne souhaitez pas que vos données soient partitionnées, acceptez la valeur par défaut Table complète.

Après avoir sélectionné votre premier champ, vous pouvez ajouter des champs Regrouper par supplémentaires à votre partition en cliquant sur l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png). Pour réorganiser ou supprimer des champs, faites un clic droit ou Ctrl-clic (MacOS) et sélectionnez une action dans le menu.

![Menu contextuel permettant de réorganiser ou de supprimer des champs.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filldown_reorder_menu.png)

6. Dans la section Organiser par, sélectionnez un ou plusieurs champs que vous voulez utiliser comme ordre de tri. Ce champ sert à spécifier l’ordre des lignes dans une table.

Vous pouvez également ajouter un numéro de ligne source lors de l’étape des données entrantes issues de fichiers texte, CSV ou Excel pour trier les données dans l’ordre des sources de données.

8. Cliquez sur l’icône Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) pour ajouter des champs Organiser par supplémentaires à votre calcul. Vous devez choisir au moins un champ. Cliquez sur l’icône de tri ![Icône de tri. Modifie l’ordre des champs de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-fr/prep/fr-fr/Img/prep_calc_diff_from_sort.png) pour modifier l’ordre de décroissant (ASC) en croissant (DESC). Vous pouvez également faire un clic droit ou Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
9. Dans la section Résultats, sélectionnez l’agrégation que vous souhaitez effectuer (SUM ou AVG), pour une somme cumulée ou une moyenne cumulée
10. Vous pouvez toutefois cliquer sur n’importe quelle ligne de la table des résultats et voir un aperçu actualisé de la valeur sélectionnée. Les annotations mettent en évidence les lignes utilisées pour effectuer le calcul.
    
    ![La somme d’un calcul cumulé des ventes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_runningCalc_sum.png)
11. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
12. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.

![Un éditeur de calcul cumulé affichant les calculs.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_runningCalc_syntax.png)

#### Éditeur de calcul

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche Profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
2. Dans l’éditeur de calcul, entrez l’expression. Par exemple, sur la base des données suivantes, vous pouvez calculer le total de _Ventes_ au fil du temps en utilisant la fonction `RUNNING_SUM`. Les données ne sont pas partitionnées et sont regroupées à l’aide de Table complète. Le champ _Ordre_ permet de trier par ordre chronologique, et _Ventes_ est utilisé pour calculer les données.
    
    ![Une table avec la somme des ventes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_runnngSum_int1.png)
    
    ![Un calcul utilisant une somme cumulée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_runningCalc_withOutPart.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.
    
    Les résultats de la somme cumulée sont mis en évidence dans le volet de calcul.
    
    ![Un calcul cumulé de la somme des ventes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_runningCalc_sumOfSales.png)