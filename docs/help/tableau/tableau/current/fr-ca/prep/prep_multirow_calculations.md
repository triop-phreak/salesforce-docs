---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab97916af80328e2a62148aec26de48747c4c7e7a7514ee57015b493c6d78100
title: Calculer des valeurs sur plusieurs lignes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_multirow_calculations.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_multirow_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e98e6dcafbbc1e3aca5b6a1b27b5051c3b50ace6c48ad520b5005dae392114da
description: Create multi-row calculations such as moving average and running totals in Tableau Prep.
---
[Passer au contenu principal](#main-content)

# Calculer des valeurs sur plusieurs lignes

**Remarque :** Depuis la version 2020.4.1, vous pouvez créer et modifier des flux dans Tableau Server et Tableau Cloud. Le contenu de cette rubrique s’applique à toutes les platesformes, sauf indication contraire. Pour plus d’informations sur la création de flux sur le Web, consultez **Tableau Prep sur le Web** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/prep_web_auth.htm) et de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_web_auth.htm).

Les calculs à plusieurs lignes permettent de calculer des valeurs entre plusieurs lignes de données dans votre flux. Bien qu’ils soient similaires aux calculs de table dans Tableau, les calculs à plusieurs lignes s’appliquent à l’ensemble de vos données lorsque vous exécutez votre flux. Vous pouvez également vous appuyer sur les résultats en utilisant d’autres types de calculs.

**Remarque** : Lorsque vous créez un champ calculé, n’utilisez pas le nom réservé « Nombre d’enregistrements ». L’utilisation de ce nom réservé donne lieu à une erreur d’autorisation.

Dans Tableau, les calculs de table ne s’appliquent qu’aux valeurs de votre visualisation. Même s’il est possible de s’appuyer sur le résultat, vous devez utiliser un autre calcul de table pour le faire. Pour plus d’informations sur les calculs de table dans Tableau, consultez [Transformer des valeurs avec des calculs de table](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_tablecalculations.htm) dans l’aide Tableau.

La réalisation de calculs de table lors de la préparation des données permet d’analyser les données dans Tableau avec une plus grande souplesse. Vous pouvez réutiliser le calcul facilement lors de la création de votre vue et le calcul sous-jacent n’est pas affecté par le filtrage. Les temps de chargement du classeur pour les grands ensembles de données peuvent être plus rapides car le calcul de la table n’est pas recalculé après l’exécution de la requête.

Tableau Prep prend actuellement en charge les calculs à plusieurs lignes ci-après :

- Différence par rapport à : Calcule la différence entre la valeur de la ligne actuelle et une autre valeur.
- Différence de pourcentage par rapport à : Calcule la différence entre la valeur de la ligne actuelle et une autre valeur sous forme de pourcentage.
- Calculs mobiles : Renvoie la somme ou la moyenne d’un champ numérique contenu dans un ensemble de lignes flexible.
- Calculs en descendant : Calcule et remplit les données manquantes à partir des lignes précédentes.
- Exécution de calculs : Calcule la somme ou la moyenne des valeurs d’une colonne.

Utilisez l’éditeur de calcul visuel pour générer rapidement le calcul ou écrivez votre propre calcul personnalisé dans l’éditeur de calcul.

## Calcul Différence par rapport à

_Pris en charge dans Tableau Prep Builder 2023.2 et versions ultérieures et sur le Web dans Tableau Cloud. Également pris en charge dans Tableau Server 2023.3 et versions ultérieures._

Un calcul Différence par rapport à calcule la différence entre la valeur actuelle et une valeur N lignes avant ou après la ligne actuelle.

#### Éditeur de calcul visuel

Sélectionnez des champs dans une liste et Tableau Prep crée le calcul pour vous au fur et à mesure que vous effectuez vos sélections. Un aperçu des résultats du nouveau champ s’affiche dans le volet gauche et vous pouvez revoir les résultats du calcul dans le coin à droite du volet.

1. Dans une fiche Profil ou un volet Résultats, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Différence par rapport à.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l'élément de menu « Différence par rapport à » en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_menu2.png)
2. Dans la section Regrouper par, sélectionnez les champs comportant des lignes que vous souhaitez inclure dans le calcul. Cela permet de partitionner votre table lorsque vous effectuez le calcul. Pour appliquer le calcul à toutes les lignes de la table, acceptez la valeur par défaut Table complète.
    
    Après avoir sélectionné votre premier champ, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter d’autres champs Regrouper par à votre partition. Pour réorganiser ou supprimer des champs, faites un clic droit ou un Ctrl-clic (MacOS) et sélectionnez une action dans le menu.
    
    ![Le menu de réorganisation de la boîte de dialogue « Différence par rapport à » permet de modifier l’ordre des champs sélectionnés.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_reorder_menu.png)
3. Dans la section Organiser par, sélectionnez les champs que vous souhaitez utiliser comme ordre de tri. Ce champ permet de spécifier comment la fonction `LOOKUP` organise les lignes de votre table.
    
    Si le champ dans lequel vous avez sélectionné l’option de menu Créer un champ calculé >Différence par rapport à est un champ de date ou d’heure, ce champ est ajouté par défaut, mais vous pouvez le modifier.
    
    Cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter d’autres champs Organiser par à votre calcul. Cliquez sur l’icône de tri ![L’icône de tri. Fait passer le champ « Organiser par » de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_sort.png) pour passer de l’ordre croissant (ASC) à l’ordre décroissant (DESC). Vous pouvez également faire un clic droit ou un Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
4. Dans la section Calculer au moyen de, sélectionnez le champ contenant les valeurs que vous souhaitez utiliser pour calculer vos résultats.
5. Dans la section Différence par rapport à, sélectionnez les lignes à utiliser pour calculer la différence. Par exemple, sélectionnez Valeur précédente, 2 pour calculer la différence entre la valeur actuelle et une valeur située 2 lignes avant cette valeur. Les annotations mettent en évidence les lignes utilisées pour effectuer le calcul.
    
    Par défaut, l’aperçu du calcul affiche la première ligne non nulle. Toutefois, vous pouvez cliquer sur n’importe quelle ligne de la table des résultats et obtenir un aperçu actualisé de la valeur sélectionnée.
    
    ![La boîte de dialogue « Différence par rapport à » avec un aperçu des résultats du calcul.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from.png)
    
    Si le calcul ne peut pas être effectué avec les paramètres actuels, l’annotation Pas assez de valeurs apparaît. Pour résoudre ce problème, sélectionnez une autre valeur courante ou modifiez la configuration dans la section Différence par rapport à.
    
    ![La boîte de dialogue « Différence par rapport à » avec une infobulle « Pas assez de valeurs » lorsqu’il n’y a pas assez de valeurs disponibles pour calculer la différence entre les lignes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_no_values.png)
6. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
7. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.
    
    ![Le volet Modifications dans un flux avec la formule d’un calcul « Différence par rapport à » généré par Tableau Prep.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_changes_pane.png)

#### Éditeur de calcul

Si vous souhaitez écrire votre propre calcul afin de calculer la différence entre deux valeurs, utilisez la fonction `LOOKUP` dans l’éditeur de calcul.

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l'élément de menu Calcul personnalisé en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_custom.png)
2. Dans l’éditeur de calcul, saisissez l’expression. Par exemple, pour trouver la différence entre les ventes actuelles et les ventes de la veille par zone géographique, créez un calcul comme celui présenté ci-dessous.
    
    {PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],1)}}
    
    ![L’éditeur de calcul montrant la syntaxe pour calculer la différence des ventes quotidiennes entre les zones géographiques.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_syntax.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

## Calcul de la différence de pourcentage par rapport à

_Pris en charge dans Tableau Prep Builder 2023.2 et versions ultérieures et sur le Web dans Tableau Cloud. Également pris en charge dans Tableau Server 2023.3 et versions ultérieures._

Un calcul Différence de pourcentage par rapport à calcule la différence entre la valeur actuelle et une valeur N lignes avant ou après la ligne actuelle sous forme de pourcentage. Par exemple, `Value1-Value2/Value2`.

#### Éditeur de calcul visuel

Sélectionnez des champs dans une liste et Tableau Prep crée le calcul pour vous au fur et à mesure que vous effectuez vos sélections. Un aperçu des résultats du nouveau champ s’affiche dans le volet gauche et vous pouvez revoir les résultats du calcul dans le coin à droite du volet.

1. Dans une fiche de profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Différence de pourcentage par rapport à.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l'élément de menu « Différence de pourcentage par rapport à » en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_pct_diff_from_menu.png)
2. Dans la section Regrouper par, sélectionnez les champs comportant des lignes que vous souhaitez inclure dans le calcul. Cela permet de partitionner votre table lorsque vous effectuez le calcul. Pour appliquer le calcul à toutes les lignes de la table, acceptez la valeur par défaut Table complète.
    
    Après avoir sélectionné votre premier champ, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter d’autres champs Regrouper par à votre partition. Pour réorganiser ou supprimer des champs, faites un clic droit ou un Ctrl-clic (MacOS) et sélectionnez une action dans le menu.
    
    ![Le menu de réorganisation de la boîte de dialogue « Différence par rapport à » permet de modifier l’ordre des champs sélectionnés.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_reorder_menu.png)
3. Dans la section Organiser par, sélectionnez les champs que vous souhaitez utiliser comme ordre de tri. Ce champ permet de spécifier comment la fonction `LOOKUP` organise les lignes de votre table.
    
    Si le champ dans lequel vous avez sélectionné l’option de menu Créer un champ calculé >Différence de pourcentage par rapport à est un champ de date ou d’heure, ce champ est ajouté par défaut, mais vous pouvez le modifier.
    
    Cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter d’autres champs Organiser par à votre calcul. Cliquez sur l’icône de tri ![L’icône de tri. Fait passer le champ « Organiser par » de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_sort.png) pour passer de l’ordre croissant (ASC) à l’ordre décroissant (DESC). Vous pouvez également faire un clic droit ou un Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
4. Dans la section Calculer au moyen de, sélectionnez le champ contenant les valeurs que vous souhaitez utiliser pour calculer vos résultats.
5. Dans la section Différence de pourcentage par rapport à, sélectionnez les lignes à utiliser pour calculer votre résultat. Par exemple, sélectionnez Valeur précédente, 2 pour calculer la différence de pourcentage entre la valeur actuelle et une valeur située 2 lignes avant cette valeur. Les annotations mettent en évidence les lignes utilisées pour effectuer le calcul.
    
    Par défaut, l’aperçu du calcul affiche la première ligne non nulle. Toutefois, vous pouvez cliquer sur n’importe quelle ligne de la table des résultats et obtenir un aperçu actualisé de la valeur sélectionnée.
    
    ![La boîte de dialogue « Différence de pourcentage par rapport à » avec un aperçu des résultats du calcul de la différence de pourcentage entre deux lignes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_pct_diff_from_visual_calc.png)
    
    Si le calcul ne peut pas être effectué avec les paramètres actuels, vous verrez apparaître l’annotation Pas assez de valeurs. Pour résoudre ce problème, sélectionnez une autre valeur courante ou modifiez la configuration dans la section Différence de pourcentage par rapport à.
    
    ![La boîte de dialogue « Différence de pourcentage » avec une infobulle « Pas assez de valeurs » lorsqu’il n’y a pas assez de valeurs disponibles pour calculer la différence de pourcentage.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_pct_diff_from_no_values.png)
6. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
7. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.
    
    ![Le volet Modifications affichant la formule générée par Tableau Prep pour calculer la différence de pourcentage des données de vente par rapport à une période précédente.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_pct_diff_from_changes_pane.png)

#### Éditeur de calcul

Si vous souhaitez écrire votre propre calcul afin de calculer la différence de pourcentage entre deux valeurs, utilisez la fonction `LOOKUP` dans l’éditeur de calcul.

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l'élément de menu Calcul personnalisé en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_custom.png)
2. Dans l’éditeur de calcul, saisissez l’expression. Par exemple, pour trouver la différence de pourcentage entre les ventes actuelles et les ventes de la veille par zone géographique, créez un calcul comme celui présenté ci-dessous.
    
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    /
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    
    ![L’éditeur de calcul affichant la syntaxe de calcul pour trouver la différence de pourcentage entre les ventes actuelles et les ventes des jours précédents par zone géographique.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_pct_diff_from_syntax.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

## Calculer la moyenne mobile ou la somme

_Pris en charge dans Tableau Prep Builder 2023.2 et versions ultérieures et sur le Web dans Tableau Cloud. Également pris en charge dans Tableau Server 2023.3 et versions ultérieures._

Créez un calcul mobile pour mieux comprendre les tendances de vos données et réduire les variations globales. Dans Tableau Prep, vous pouvez calculer une moyenne mobile ou une somme sur un nombre spécifié de valeurs avant ou après la valeur actuelle. Par exemple, le suivi de la moyenne mobile sur trois mois des ventes par zone géographique.

#### Éditeur de calcul visuel

Sélectionnez des champs dans une liste et Tableau Prep crée le calcul pour vous au fur et à mesure que vous effectuez vos sélections. Un aperçu des résultats du nouveau champ s’affiche dans le volet gauche et vous pouvez revoir les résultats du calcul dans le coin à droite du volet.

1. Dans une fiche de profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul mobile.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l'élément de menu Calcul mobile en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_moving_avg_menu.png)
2. Dans la section Regrouper par, sélectionnez les champs comportant des lignes que vous souhaitez inclure dans le calcul. Cela permet de partitionner votre table lorsque vous effectuez le calcul. Pour appliquer le calcul à toutes les lignes de la table, acceptez la valeur par défaut Table complète
    
    Après avoir sélectionné votre premier champ, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter d’autres champs Regrouper par à votre calcul. Pour réorganiser ou supprimer des champs, faites un clic droit ou un Ctrl-clic (MacOS) et sélectionnez une action dans le menu.
    
    ![Le menu de réorganisation de la boîte de dialogue « Différence par rapport à » permet de modifier l’ordre des champs sélectionnés.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_reorder_menu.png)
3. Dans la section Organiser par, sélectionnez les champs que vous souhaitez utiliser comme ordre de tri. Ce champ permet de spécifier comment la fonction `LOOKUP` organise les lignes de votre table.
    
    Si le champ dans lequel vous avez sélectionné l’option de menu Créer un champ calculé > Calcul mobile est un champ de date ou d’heure, ce champ est ajouté par défaut, mais vous pouvez le modifier.
    
    Cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter d’autres champs Organiser par à votre calcul. Cliquez sur l’icône de tri ![L’icône de tri. Fait passer le champ « Organiser par » de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_sort.png) pour passer de l’ordre croissant (ASC) à l’ordre décroissant (DESC). Vous pouvez également faire un clic droit ou un Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
4. Dans la section Calculer au moyen de, sélectionnez le champ contenant les valeurs que vous souhaitez utiliser pour calculer vos résultats.
5. Dans la section Résultats, sélectionnez l’agrégation que vous souhaitez effectuer (somme ou moyenne), le nombre de lignes à inclure dans le calcul et si vous souhaitez inclure ou exclure la ligne actuelle.
    
    Pour modifier le paramètre des résultats, cliquez sur le menu déroulant dans le champ Valeurs. Par exemple, pour calculer la moyenne mobile des ventes pour le mois en cours et les deux mois précédents, définissez les Valeurs précédentes sur 2 et fermez la boîte de dialogue.
    
    ![La boîte de dialogue Calcul mobile affichant le menu des paramètres où vous pouvez ajuster le nombre de valeurs utilisées dans le calcul.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_moving_avg_settings.png)
6. Par défaut, l’aperçu du calcul affiche la première ligne non nulle. Toutefois, vous pouvez cliquer sur n’importe quelle ligne de la table des résultats et obtenir un aperçu actualisé de la valeur sélectionnée. Les annotations mettent en évidence les lignes utilisées pour effectuer le calcul.
    
    ![La boîte de dialogue Calcul mobile affichant un aperçu des résultats d’une moyenne mobile des données de vente sur trois mois.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_moving_avg.png)
    
    Si le calcul ne peut pas être effectué avec les paramètres actuels, vous verrez apparaître l’annotation Pas assez de valeurs. Pour résoudre ce problème, cliquez sur la liste déroulante du champ Valeurs pour modifier la configuration des paramètres des résultats.
    
    ![La boîte de dialogue Calcul mobile affiche une infobulle « Pas assez de valeurs » lorsqu’il n’y a pas assez de valeurs disponibles pour calculer la moyenne mobile.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_moving_avg_no_values.png)
7. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
8. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.
    
    ![Le volet Modifications affichant la formule d’une moyenne mobile sur trois mois générée par Tableau Prep.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_moving_avg_changes_pane.png)

#### Éditeur de calcul

Si vous souhaitez écrire votre propre calcul afin de calculer la moyenne mobile ou la somme, utilisez la fonction `LOOKUP` dans l’éditeur de calcul.

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l'élément de menu Calcul personnalisé en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_custom.png)
2. Dans l’éditeur de calcul, saisissez l’expression. Par exemple, pour obtenir la moyenne mobile sur trois mois des ventes par zone géographique, créez un calcul comme celui présenté ci-dessous.
    
    **Remarque** : Cet exemple suppose que l’ensemble de données est au niveau de détail approprié, une ligne pour chaque mois. Si votre ensemble de données n’est pas suffisamment détaillé, envisagez d’utiliser une étape d’agrégation pour le modifier avant d’appliquer le calcul.
    
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-2)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-1)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-0)}}
    /
    3
    
    ![L’éditeur de calcul montrant la syntaxe de calcul pour trouver la moyenne mobile sur trois mois des ventes par zone géographique.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_moving_avg_syntax.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

## Obtenir la valeur précédente

_Pris en charge dans Tableau Prep Builder 2023.2 et versions ultérieures et sur le Web dans Tableau Cloud. Également pris en charge dans Tableau Server 2023.3 et versions ultérieures._

Si vous devez créer un champ comportant la valeur d’une ligne précédente, vous pouvez créer un calcul personnalisé à l’aide de la fonction `LOOKUP`.

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
    
    ![Dans une étape de flux sur une fiche Profil, le sous-menu Créer un champ calculé avec l'élément de menu Calcul personnalisé en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_custom.png)
2. Dans l’éditeur de calcul, saisissez l’expression. Par exemple, pour trouver la valeur des ventes précédentes par date de commande, créez un calcul comme celui présenté ci-dessous.
    
    **Remarque** : Cet exemple suppose que l’ensemble de données est au niveau de détail approprié, une ligne pour chaque jour. Si votre ensemble de données n’est pas suffisamment détaillé, envisagez d’utiliser une étape d’agrégation pour le modifier avant d’appliquer le calcul.
    
    { ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}
    
    ![L’éditeur de calcul affichant la syntaxe de calcul pour trouver la valeur des ventes précédentes par date de commande à l’aide de l’expression LOOKUP.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_LOOKUP.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

## Calcul en descendant

_Pris en charge dans Tableau Prep Builder 2023.3 et versions ultérieures, Tableau Server 2023.3 et versions ultérieures et sur le Web dans Tableau Cloud._

Un calcul en descendant permet de calculer et de remplir les données manquantes de manière à remplacer les valeurs nulles par les valeurs des lignes précédentes, ce qui permet de visualiser facilement les données. L’exemple ci-dessous montre les résultats d’un calcul en descendant dans lequel les valeurs nulles du champ Étudiant sont remplacées par des valeurs basées sur les lignes précédentes.

![Deux tables affichent les notes des élèves, la deuxième table regroupe les élèves communs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_int.png)

#### Éditeur de calcul visuel de Prep

1. Dans une fiche de profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Descendant.

![L’option de menu Créer un champ calculé, Descendant.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_create.png)

3. Dans la section Regrouper par, vous pouvez sélectionner des champs de manière à partitionner les données lors de l’exécution du calcul. Si vous ne souhaitez pas que vos données soient partitionnées, acceptez la valeur par défaut de la table complète.

Une fois le premier champ sélectionné, vous pouvez ajouter d’autres champs Regrouper par à votre partition en cliquant sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png). Pour réorganiser ou supprimer des champs, faites un clic droit ou un Ctrl-clic (MacOS) et sélectionnez une action dans le menu.

![Le menu contextuel permet de réorganiser ou de supprimer des champs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_filldown_reorder_menu.png)

6. Dans la section Organiser par, sélectionnez un ou plusieurs champs que vous souhaitez utiliser comme ordre de tri. Ce champ permet de spécifier l’ordre des lignes dans une table.

Vous pouvez également ajouter un numéro de ligne source à l’étape de saisie des fichiers texte, CSV ou Excel de manière à trier les données dans l’ordre des sources de données.

8. Cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter d’autres champs Organiser par à votre calcul. Vous devez choisir au moins un champ. Cliquez sur l’icône de tri ![L’icône de tri. Fait passer le champ « Organiser par » de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_sort.png) pour passer de l’ordre croissant (ASC) à l’ordre décroissant (DESC). Vous pouvez également faire un clic droit ou un Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
9. Dans la section Calculer au moyen de, sélectionnez le champ contenant les valeurs que vous voulez remplir en descendant. Le champ Résultats affiche en gras les valeurs remplies en descendant.
    
    ![L’éditeur de calcul visuel avec les résultats du calcul en descendant.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_results.png)
10. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
11. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.

![Le volet Modifications avec la syntaxe de calcul en descendant.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_syntaxCalc.png)

#### Éditeur de calcul

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
2. Dans l’éditeur de calcul, saisissez l’expression.
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.

#### Exemples

Exemple de remplissage en descendant avec une partition : À partir des données suivantes, vous pouvez remplir en descendant les valeurs manquantes du champ Catégorie de capteur à l’aide de la fonction `LAST_VALUE`. Dans cet exemple, _ID du capteur_ est utilisé pour la partition des données, _Horodatage_ est utilisé pour l’organisation des données, et _Catégorie de capteur_ est utilisé pour le calcul des données.

![Une table s’affiche avec l’ID du capteur, l’horodatage, la catégorie du capteur et l’observation.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_sensorId.png)

![La boîte de dialogue de l’éditeur de calcul montrant comment utiliser la fonction Last\_Value pour effectuer un calcul en descendant avec une partition.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_lastValue.png)

Les résultats du remplissage en descendant sont mis en surbrillance dans le volet de calcul.

![Une table de données du capteur, comprenant notamment l’horodatage, la catégorie de capteur et les valeurs d’observation, avec des lignes vides remplies.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_syntaxResults.png)

Exemple de remplissage en descendant sans aucune partition : À partir des données suivantes, vous pouvez remplir en descendant les valeurs manquantes du champ _Étudiant_. Le champ _Numéro de ligne source_ a été ajouté dans une étape de saisie et permet d’organiser les données dans l’ordre des sources. Le champ _Étudiant_ est utilisé pour le calcul des données.

![Une table des élèves, de leurs matières et de leurs notes correspondantes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_int1.png)

![La boîte de dialogue de l’éditeur de calcul montrant comment utiliser la fonction Last\_Value pour effectuer un calcul en descendant sans aucune partition.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_withoutPart.png)

Les résultats du remplissage en descendant sont mis en surbrillance dans le volet de calcul.

![Les résultats du calcul en descendant remplissent les valeurs manquantes du champ Élève](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fillDown_calcResults.png)

## Calcul en remontant

_Pris en charge dans Tableau Prep Builder 2023.3 et versions ultérieures, Tableau Server 2023.3 et versions ultérieures et sur le Web dans Tableau Cloud._

Un calcul en remontant calcule la somme ou la moyenne cumulative d’une valeur et de toutes les valeurs précédentes de la colonne. L’exemple ci-dessous montre les résultats d’un calcul en remontant de la somme des ventes au fil du temps.

![Une table avec la somme des ventes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_runnngSum_int1.png)

![Un calcul en remontant de la somme des ventes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_runningSum_int2.png)

#### Éditeur de calcul visuel de Prep

1. Dans une fiche de profil ou un volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Descendant.

![Créez un calcul en remontant.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_runningCalc_create.png)

3. Dans la section Regrouper par, vous pouvez sélectionner des champs de manière à partitionner les données lors de l’exécution du calcul. Si vous ne souhaitez pas que vos données soient partitionnées, acceptez la valeur par défaut de la table complète.

Une fois le premier champ sélectionné, vous pouvez ajouter d’autres champs Regrouper par à votre partition en cliquant sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png). Pour réorganiser ou supprimer des champs, faites un clic droit ou un Ctrl-clic (MacOS) et sélectionnez une action dans le menu.

![Le menu contextuel permet de réorganiser ou de supprimer des champs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_filldown_reorder_menu.png)

6. Dans la section Organiser par, sélectionnez un ou plusieurs champs que vous souhaitez utiliser comme ordre de tri. Ce champ permet de spécifier l’ordre des lignes dans une table.

Vous pouvez également ajouter un numéro de ligne source à l’étape de saisie des fichiers texte, CSV ou Excel de manière à trier les données dans l’ordre des sources de données.

8. Cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter d’autres champs Organiser par à votre calcul. Vous devez choisir au moins un champ. Cliquez sur l’icône de tri ![L’icône de tri. Fait passer le champ « Organiser par » de l’ordre croissant (ASC) à l’ordre décroissant (DESC).](/tableau/current/fr-ca/prep/fr-ca/Img/prep_calc_diff_from_sort.png) pour passer de l’ordre croissant (ASC) à l’ordre décroissant (DESC). Vous pouvez également faire un clic droit ou un Ctrl-clic (MacOS) et sélectionner une action dans le menu pour réorganiser ou supprimer des champs.
9. Dans la section Résultats, sélectionnez l’agrégation que vous souhaitez effectuer (SUM ou AVG) pour une somme cumulée ou une moyenne cumulée.
10. Cliquez sur les lignes de la table des résultats pour obtenir un aperçu actualisé de la valeur sélectionnée. Les annotations mettent en évidence les lignes utilisées pour effectuer le calcul.
    
    ![La somme d’un calcul en remontant des ventes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_runningCalc_sum.png)
11. Dans le volet de gauche, double-cliquez sur l’en-tête du champ et entrez un nom pour votre calcul.
12. Cliquez sur Terminé pour ajouter votre nouveau champ calculé. Dans le volet Modifications, vous pouvez voir le calcul que Tableau Prep a généré. Cliquez sur Modifier pour ouvrir l’éditeur visuel de calcul et apporter les modifications nécessaires.

![Un éditeur de calcul en remontant affichant les calculs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_runningCalc_syntax.png)

#### Éditeur de calcul

1. Dans la barre d’outils du volet Profil, cliquez sur Créer un champ calculé, ou dans une fiche de profil ou une grille de données, cliquez sur le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Créer un champ calculé > Calcul personnalisé.
2. Dans l’éditeur de calcul, saisissez l’expression. Par exemple, à partir des données suivantes, vous pouvez calculer le total des _Ventes_ au fil du temps à l’aide de la fonction `RUNNING_SUM`. Les données ne sont pas partitionnées et sont regroupées à l’aide d’une Table complète. Le champ _Organiser_ est utilisé pour le classement par ordre chronologique, et le champ _Ventes_ est utilisé pour le calcul des données.
    
    ![Une table avec la somme des ventes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_runnngSum_int1.png)
    
    ![Un calcul utilisant une somme cumulée.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_runningCalc_withOutPart.png)
3. Entrez un nom pour le calcul, puis cliquez sur Enregistrer.
    
    Les résultats de la somme cumulée sont mis en surbrillance dans le volet de calcul.
    
    ![Un calcul en remontant de la somme des ventes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_runningCalc_sumOfSales.png)