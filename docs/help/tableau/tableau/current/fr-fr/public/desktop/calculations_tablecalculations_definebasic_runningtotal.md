---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20b32b4d3ab96df195e8800902f7b442619a49d7b0d6707b4522b61756fd77a4
title: Types de calculs de table
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/calculations_tablecalculations_definebasic_runningtotal.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/calculations_tablecalculations_definebasic_runningtotal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1f58a36615f6cddcb0c8e69332cbbf89d627d571c6e58a496bcdc08c893c460
description: Reference of table calculation types like Difference From, Moving, and Percent of Total.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Types de calculs de table

Cet article décrit les types de calculs de table disponibles dans Tableau et dans quels cas les utiliser. Il se base sur des exemples simples pour démontrer comment chaque calcul transforme des données en une table. Pour plus d’informations sur la création et la configuration de calculs de table, consultez [Créer un calcul de table](https://help.tableau.com/current/public/desktop/fr-fr/calculations_tablecalculations.htm#Create).

## Calcul Différence par rapport à

Un calcul de table Différence par rapport à calcule la différence entre la valeur actuelle et une autre valeur dans la table pour chaque repère de la visualisation.

Avec un calcul Différence par rapport à, Différence de pourcentage par rapport à ou Pourcentage de, il faut toujours prendre en compte deux valeurs : la valeur actuelle et la valeur par rapport à laquelle la différence doit être calculée. Dans la plupart des cas, vous souhaitez calculer la différence entre la valeur actuelle et la valeur précédente. Dans certains cas en revanche, vous pouvez rechercher autre chose.

Pour spécifier la valeur à partir de laquelle calculer la différence :

1. Cliquez avec le bouton droit de la souris sur une mesure dans la vue et sélectionnez Ajouter un calcul de table.
2. Dans la boîte de dialogue Calcul de table, pour **Relatif à**, sélectionnez l’une des options suivantes :
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Précédent</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>précédente</i> dans la partition. Il s’agit de la valeur par défaut.</td></tr><tr><td>Suivant</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>suivante</i> dans la partition.</td></tr><tr><td>Premier</td><td>Calcule la différence entre la valeur actuelle et la <i>première</i> valeur dans la partition.</td></tr><tr><td>Dernier</td><td>Calcule la différence entre la valeur actuelle et la <i>dernière</i> valeur dans la partition.</td></tr></tbody></table>

  

### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois pendant quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de vente par mois et par trimestre de 2022 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_table_types1.png)

Utilisez le calcul de table Différence par rapport à pour calculer les fluctuations des ventes (leurs augmentations ou baisses) entre les années pour chaque mois.

![Une table qui montre les ventes par trimestre et par mois. Une ligne est sélectionnée et la fenêtre Calcul de table affiche des options permettant de modifier le type de calcul et les spécifications de calcul.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_table_type2.png)

Vous pouvez voir qu’en janvier, il y avait une différence de 3 944 $ entre les ventes de 2022 et de 2023.

> [!TIP]
> 
> **Conseil** : lors du calcul de la croissance d’une année sur l’autre, la première année ne dispose d’aucune année précédente à laquelle être comparée. C’est pourquoi la colonne est laissée vide. Masquez la colonne que vous ne souhaitez pas afficher pour conserver le calcul. Pour plus détails, consultez [Masquer les lignes et les colonnes](https://help.tableau.com/current/public/desktop/fr-fr/buildmanual_shelves.htm#HideRowCol).  
>   
> Pourquoi ? Si vous avez filtré la première année de manière à la supprimer de la vue, elle est supprimée du calcul. Ensuite, la deuxième année ne dispose d’aucune année précédente à laquelle être comparée, et elle est laissée vide. Au lieu de filtrer, vous pouvez masquer la colonne pour conserver le calcul intact.

## Calcul mobile

Pour chaque repère de la vue, un calcul de table Calcul mobile (ou _cumulé_) détermine la valeur d’un repère dans la vue en effectuant une agrégation à travers un nombre spécifié de valeurs autour de la valeur actuelle.

Le calcul mobile est généralement utilisé pour lisser les fluctuations sur le court terme de vos données de manière à ce que vous puissiez voir les tendances sur le long terme. Par exemple, pour les données relatives aux valeurs mobilières, les fluctuations quotidiennes sont tellement nombreuses qu’il est difficile d’appréhender les choses dans leur ensemble. Vous pouvez utiliser un calcul mobile pour définir une plage de valeurs à synthétiser à l’aide d’une agrégation de votre choix.

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois pendant quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de vente par mois et par trimestre de 2022 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_table_types1.png)

Utilisez un calcul mobile pour identifier les tendances des ventes sur la durée. Pour cela, vous pouvez transformer chaque total mensuel de manière à obtenir la moyenne du total mensuel pour le mois en cours et les deux mois précédents dans la durée.

![Un tableau de texte et le menu des options de calcul du table affichant le calcul à l’aide de l’option Table (verticale, puis horizontale)](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_moving4.png)

Vous pouvez voir les ventes moyennes dans la durée. Par exemple, la valeur indiquée pour décembre 2024 correspond aux ventes moyennes pour octobre, novembre et décembre 2024. La valeur indiquée pour janvier 2025 correspond aux ventes moyennes pour novembre 2025, décembre 2011 et janvier 2025.

### Ajouter un calcul secondaire

Avec les calculs de table Total cumulé et Calcul mobile, vous avez la possibilité de transformer les valeurs deux fois pour obtenir le résultat souhaité, c’est-à-dire ajouter un calcul de table secondaire en plus du calcul de table principal. Par exemple, vous pouvez ajouter un calcul de table initial pour calculer le total cumulé pour les ventes mensuelles de chaque année individuelle, puis un second calcul pour calculer la différence de pourcentage d’une année sur l’autre pour chaque mois entre une année et la suivante.

Pour un exemple montrant comment créer un calcul secondaire, consultez [Calcul du total cumulé](#Running).

## Calcul Différence de pourcentage par rapport à

Un calcul de table Différence de pourcentage par rapport à calcule la différence entre la valeur actuelle et une autre valeur sous forme de pourcentage pour chaque repère de la visualisation.

Avec un calcul Différence par rapport à, Différence de pourcentage par rapport à ou Pourcentage de, il faut toujours prendre en compte deux valeurs : la valeur actuelle et la valeur par rapport à laquelle la différence doit être calculée. Dans la plupart des cas, vous souhaitez calculer la différence entre la valeur actuelle et la valeur précédente. Dans certains cas en revanche, vous pouvez rechercher autre chose.

Pour spécifier la valeur à partir de laquelle calculer la différence :

1. Cliquez avec le bouton droit de la souris sur une mesure dans la vue et sélectionnez Ajouter un calcul de table.
2. Dans la boîte de dialogue Calcul de table, pour **Relatif à**, sélectionnez l’une des options suivantes :
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Précédent</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>précédente</i> dans la partition. Il s’agit de la valeur par défaut.</td></tr><tr><td>Suivant</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>suivante</i> dans la partition.</td></tr><tr><td>Premier</td><td>Calcule la différence entre la valeur actuelle et la <i>première</i> valeur dans la partition.</td></tr><tr><td>Dernier</td><td>Calcule la différence entre la valeur actuelle et la <i>dernière</i> valeur dans la partition.</td></tr></tbody></table>

  
  

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois pendant quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de vente par mois et par trimestre de 2022 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_table_types1.png)

Utilisez le calcul de table Différence de pourcentage par rapport à pour calculer les fluctuations des ventes (leurs augmentations ou baisses) entre les années pour chaque mois. Les valeurs sont calculées sous forme de pourcentages.

![Un tableau de texte avec une colonne en surbrillance et le menu des options de calcul de table affichant le calcul à l’aide de l’option Table (verticale)](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_pctdifffrom1.png)

En 2022, vous pouvez voir qu’entre janvier et février, il y a eu une baisse de -69 % dans les ventes, mais qu’entre février et mars, les ventes affichent une très forte progression de 1 160 %.

## Calcul Pourcentage de

Un calcul de table Pourcentage de calcule une valeur sous forme de pourcentage d’une autre valeur, généralement sous forme de pourcentage de la valeur précédente dans la table, pour chaque repère de la visualisation.

Avec un calcul Différence par rapport à, Différence de pourcentage par rapport à ou Pourcentage de, il faut toujours prendre en compte deux valeurs : la valeur actuelle et la valeur par rapport à laquelle la différence doit être calculée. Dans la plupart des cas, vous souhaitez calculer la différence entre la valeur actuelle et la valeur précédente. Dans certains cas en revanche, vous pouvez rechercher autre chose.

Pour spécifier la valeur à partir de laquelle calculer la différence :

1. Cliquez avec le bouton droit de la souris sur une mesure dans la vue et sélectionnez Ajouter un calcul de table.
2. Dans la boîte de dialogue Calcul de table, pour **Relatif à**, sélectionnez l’une des options suivantes :
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Précédent</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>précédente</i> dans la partition. Il s’agit de la valeur par défaut.</td></tr><tr><td>Suivant</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>suivante</i> dans la partition.</td></tr><tr><td>Premier</td><td>Calcule la différence entre la valeur actuelle et la <i>première</i> valeur dans la partition.</td></tr><tr><td>Dernier</td><td>Calcule la différence entre la valeur actuelle et la <i>dernière</i> valeur dans la partition.</td></tr></tbody></table>

  
  

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois pendant quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de vente par mois et par trimestre de 2022 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_table_types1.png)

Utilisez un calcul de table « Pourcentage de » pour calculer le pourcentage d’une valeur précédente.

![Un tableau de texte avec une colonne en surbrillance et le menu des options de calcul de table affichant le calcul à l’aide de l’option Table (verticale)](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_pctfrom1.png)

Pour 2022, Février a réalisé 31 % des ventes en Janvier ; Mars a atteint 1 260 % des ventes en février, et ainsi de suite.

## Calcul Pourcentage du total

Pour chaque repère dans une vue, un calcul de table Pourcentage du total calcule une valeur sous forme de pourcentage de toutes les valeurs de la partition actuelle.

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois pendant quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de vente par mois et par trimestre de 2022 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_table_types1.png)

Utilisez un calcul de table Pourcentage du total pour calculer le pourcentage d’un montant total. par exemple la proportion des ventes trimestrielles provenant de chaque mois en utilisant Volet (vertical). En 2022, Janvier représente 19,11 % des ventes réalisées au 1er trimestre.

![Un tableau de texte avec l’intersection d’une ligne et d’une colonne en surbrillance et le menu des options de calcul de table affichant le calcul à l’aide de l’option Volet (vertical)](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_pctoftotal1.png)

Utilisez Table (verticale) pour calculer le pourcentage de ventes totales que chaque mois représente dans une année. Par exemple, vous pouvez voir que Janvier représente 2,94 % des ventes réalisées en 2022.

![Un tableau de texte avec une colonne en surbrillance et le menu des options de calcul de table affichant le calcul à l’aide de l’option Table (verticale)](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_pctoftotal2.png)

## Calcul des centiles

Pour chaque repère dans une vue, un calcul de table Centile calcule un rang de centile pour chaque valeur dans une partition.

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois pendant quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de vente par mois et par trimestre de 2022 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_table_types1.png)

Utilisez un calcul de table Centile pour classer les ventes totales pour chaque mois d’une année sous forme de pourcentage, plutôt que comme nombre entier (par exemple de 1 à 12).

![Un tableau de texte avec une colonne en surbrillance et le menu des options de calcul de table affichant le calcul à l’aide de l’option Table (verticale)](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_percentile1.png)

Étant donné que février a atteint un montant de ventes très limité en 2022 par rapport au total général, il est classé en tant que 0,0 % (ou comme numéro 1 sur 12). Cet exemple est croissant et donc classé du moins vers le plus. Les ventes en janvier ont été un peu plus élevées et sont donc classées 9,1 % (ou numéro 2 sur 12 mois). Étant donné que novembre a été le mois avec le plus de ventes en 2022, il est classé comme 100 % (ou numéro 12 sur 12).

### Ordre décroissant versus Ordre croissant

L’ordre Croissant classe les valeurs du moins vers le plus. L’ordre Décroissant classe les valeurs du plus vers le moins.

## Calcul de classement

Pour chaque repère dans une vue, un calcul de table Classement calcule un rang pour chaque valeur dans une partition.

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois pendant quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de vente par mois et par trimestre de 2022 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_table_types1.png)

Utilisez un calcul de table Classement pour calculer un classement pour chaque mois d’une année.

![table\_calculations\_rank1.png](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_rank1.png)

Septembre affiche le montant de ventes le plus faible de 2022 et est donc classé numéro 1. Le classement est par ordre décroissant, ce qui signifie qu’il est trié du plus vers le moins. Février affiche le montant de ventes le plus faible de 2022 et est donc classé numéro 12.

### Ordre décroissant versus Ordre croissant

L’ordre Croissant classe les valeurs du moins vers le plus. L’ordre Décroissant classe les valeurs du plus vers le moins. Pour un calcul de table Classement, la valeur par défaut est Ordre décroissant.

### Type de classement

Les calculs de classement sont parfois problématiques, car il peut y avoir plusieurs repères portant la même valeur. Que se passerait-il, par exemple, si les ventes de Tables de la région centre et d’Appliances dans la région sud présentaient exactement le même montant, soit 36 729 $ ? Tableau vous permet de spécifier la manière dont de tels cas sont gérés. Pour ce faire, il faut inclure un champ supplémentaire en cas de définition du Type de calcul sur Classement.

Les possibilités sont répertoriées ci-dessous. La séquence de chiffres indique la manière dont chaque option classerait un ensemble hypothétique de quatre valeurs dont deux sont identiques :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 40%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 60%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Option</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Résultat</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Compétition (1, 2, 2, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un classement identique est attribué à des valeurs identiques. La valeur la plus élevée est classée&nbsp;1 puis les deux valeurs suivantes identiques, sont toutes deux classées&nbsp;2. La valeur suivante est ensuite classée 4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Compétition modifiée (1, 3, 3, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un classement identique est attribué à des valeurs identiques. La valeur la plus élevée est classée&nbsp;1 puis les deux valeurs suivantes identiques, sont toutes deux classées&nbsp;3. La valeur suivante est ensuite classée 4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dense (1, 2, 2, 3)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un classement identique est attribué à des valeurs identiques. La valeur qui suit les doublons est calculée même si les doublons présentent une seule valeur.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Unique (1, 2, 3, 4)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les doublons se voient attribuer des classements uniques, en fonction de la direction dans laquelle le classement est calculé.</td></tr></tbody></table>

## Calcul du total cumulé

Pour chaque repère dans une vue, un calcul de table Total cumulé agrège les valeurs de manière cumulative dans une partition. Ce calcul est possible en totalisant les valeurs, en calculant leur moyenne ou en remplaçant toutes les valeurs par la valeur réelle la plus élevée ou la plus faible.

### Exemple détaillé

Prenons ce tableau de texte. Il présente les ventes totales par mois pendant quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de vente par mois et par trimestre de 2022 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_table_types1.png)

Vous souhaitez voir un total cumulé des ventes pour chaque année, en ajoutant les ventes de chaque mois aux ventes de tous les mois précédents.

### Créer la vue de base

1. Connectez-vous à la source de données Exemple - Hypermarché.
2. Cliquez et faites glisser le champ Order Date dans le volet Données et faites-le glisser vers l’étagère Colonnes.
    
    Le niveau de date par défaut est YEAR(Order Date).
3. Cliquez et faites glisser à nouveau Order Date, et déposez-le cette fois sur l’étagère Lignes.
4. Cliquez à droite du champ pour ouvrir le menu contextuel, Sélectionnez ensuite Quarter.
    
    ![Menu contextuel d’un champ de date affichant la partie de date du trimestre discret](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_base2.png)
    
    Vous verrez deux options intitulées Quarter. Veillez à sélectionner la première.
    
    Le champ affiche maintenant QUARTER(Order Date).
    
    **Remarque** : si vous créez la vue sur le Web, le menu se présente sous un aspect légèrement différent.
5. Cliquez et faites glisser Order Date une troisième fois et déposez-le sur l’étagère Lignes à droite de QUARTER(Order Date).
6. Cliquez à droite du champ pour ouvrir le menu contextuel, Sélectionnez Month (à nouveau, choisissez la première des deux options intitulées Month). Le champ affiche maintenant MONTH(Order Date).
7. Faites glisser Sales depuis le volet Données et déposez-le sur Texte dans la fiche Repères.

Vous avez maintenant la vue de base, qui affiche les ventes sur une période de quatre ans, par mois, trimestre et année.

### Ajouter un calcul de table Total cumulé à la vue de base

1. Cliquez sur le champ SUM(Sales) dans la fiche Repères, puis sélectionnez Ajouter un calcul de table.
2. Dans la boîte de dialogue Calcul de table, choisissez Total cumulé comme Type de calcul.
3. Choisissez Table (verticale) dans la liste Calculer au moyen de.
    
    Le surlignage dans la vue montre comment cette valeur Calculer au moyen de définit la portée du calcul dans la vue :
    
    ![Une table des totaux de commandes mensuels avec la colonne d’une année mise en surbrillance](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_running1.png)
    
    La comparaison des valeurs de la vue texte d’origine avec les valeurs de cette vue permet de vérifier que le résultat est correct. Les valeurs mensuelles augmentent régulièrement. Les valeurs de Décembre (494 040) correspond à la valeur que vous voyez en affichant les totaux généraux des colonnes (dans le menu Analyse, sélectionnez Totaux > Afficher les totaux généraux des colonnes).
4. Cliquez sur le signe X dans le coin supérieur droit de la boîte de dialogue Calculs de table pour la fermer.

### Le total cumulé peut être une agrégation différente

Pour un calcul de table Total cumulé, Tableau peut mettre à jour les valeurs de manière cumulative par d’autres moyens que la totalisation. Sélectionnez l’une des options dans la liste déroulante juste sous le champ Type de calcul :

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Agrégation</span></td><td><span class="uicontrol">Signification</span></td></tr><tr><td>Somme</td><td>Chaque valeur est ajoutée à la valeur précédente.</td></tr><tr><td>Moyenne</td><td>Le total cumulé calcule une moyenne de la valeur actuelle et de toutes les valeurs précédentes.</td></tr><tr><td>Minimum</td><td>Toutes les valeurs sont remplacées par la valeur la plus faible de la partition d’origine.</td></tr><tr><td>Maximum</td><td>Toutes les valeurs sont remplacées par la valeur la plus élevée de la partition d’origine.</td></tr></tbody></table>

### Redémarrage de chaque option

L’option Recommence tou(tes) les est seulement disponible lorsque vous sélectionnez Dimensions spécifiques dans la boîte de dialogue Calculs de table et lorsque plusieurs dimensions sont sélectionnées dans le champ immédiatement sous les options Calculer avec (c’est-à-dire quand plus d’une dimension est définie comme champ d’adressage).

![la section « Calculer au moyen de » du volet de calcul d’une table avec sélection de dimensions spécifiques](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_restartingevery.png)

Le redémarrage de chaque option n’est pas disponible lorsque vous définissez un calcul de table avec une autre option Calculer au moyen de.

Vous pouvez utiliser ce paramètre pour définir un saut de page (c’est-à-dire un redémarrage du calcul) dans la vue, sur la base d’une dimension particulière.

#### L’option Recommence tou(te)s les peut être utile dans les situations suivantes :

- S’il y a des dates ou d’autres hiérarchies, si vous redémarrez chaque mois, lorsque vous présentez l’année ou le trimestre, Tableau est capable de partitionner automatiquement.
- S’il n’y a pas de hiérarchies, la fonction Recommence tou(te)s les affecte le tri. Si vous souhaitez adresser par Products et partitionner par State, mais que vous souhaitez trier les produits par SUM(Sales) dans chaque État, vous devez inclure States comme champ d’adressage sous Dimensions spécifiques, puis redémarrer chaque État. Sinon, le tri par SUM(Sales) serait basé sur la somme des ventes de chaque produit à travers tous les États.

Par exemple, si vous prenez le résultat du calcul Total cumulé, vous pouvez voir l’effet de Recommence tou(te)s les en procédant comme suit :

1. Cliquez sur le champ SUM(Sales) sur la fiche Repères puis sélectionnez Modifier le calcul de table.
2. Dans la boîte de dialogue Calcul de table, choisissez Dimensions spécifiques.
    
    Notez que les deux dimensions sont maintenant cochées dans la zone de liste des dimensions : Trimestre de date de commande et Mois de date de commande. Ce sont les champs d’adressage, et étant donné que plus d’un champ est utilisé pour l’adressage, l’option Recommente tou(te)s les est maintenant disponible.
    
    Voici les choix disponibles dans la liste déroulante **Recommence tou(te)s les** :
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Aucun</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Spécifie que le calcul doit être effectué au niveau de la granularité la plus fine. Il s’agit de l’option par défaut. Cette option ne modifie pas la vue.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Trimestre de date de commande</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Spécifie que le calcul doit être effectué au niveau du trimestre.</td></tr></tbody></table>
3. Si vous choisissez le trimestre de la date de commande, la vue se met à jour pour montrer l’effet de cette modification :
    
    ![Un tableau de texte avec l’intersection d’une ligne et d’une colonne en surbrillance](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_running2.png)
    
    Le calcul recommence désormais après chaque trimestre. Si vous désélectionnez la boîte de dialogue Calculs de table (pour ignorer le surlignage), vous pouvez le voir plus clairement.
4. Cliquez sur le signe X dans le coin supérieur droit de la boîte de dialogue Calculs de table pour la fermer.

### Ajouter un calcul secondaire

Avec les calculs de table Total cumulé et Calcul mobile, vous avez la possibilité de transformer les valeurs deux fois pour obtenir le résultat souhaité, c’est-à-dire ajouter un calcul de table secondaire en plus du calcul de table principal. Par exemple, vous pouvez ajouter un calcul de table initial pour calculer le total cumulé pour les ventes mensuelles de chaque année individuelle, puis un second calcul pour calculer la différence de pourcentage d’une année sur l’autre pour chaque mois entre une année et la suivante.

Pour cela, commencez par ajouter le calcul de table principal, comme montré ci-dessus, puis poursuivez comme suit :

1. Cliquez sur le champ SUM(Sales) sur la fiche Repères puis sélectionnez Modifier le calcul de table.
2. Dans la boîte de dialogue Calcul de table, cliquez sur Ajouter un calcul secondaire.
3. Dans le second volet, choisissez Différence de pourcentage par rapport à comme Type de calcul secondaire.
4. Vous n’avez pas besoin de modifier la sélection Calculer au moyen de : Table (horizontale) est l’option adaptée.
    
    ![Une fenêtre de calcul de table qui vous permet de personnaliser les calculs.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_running3.png)
5. Cliquez sur le signe X dans le coin supérieur droit pour ignorer la boîte de dialogue Calculs de table.
    
    Votre vue présente désormais les éléments dont vous aviez besoin : une différence de pourcentage d’une année sur l’autre sur un total cumulé :
    
    ![Une table affichant les quantités commandées par mois et par année.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/table_calculations_running4.png)
    
    ## Consultez également
    
    [Créer un calcul de table](https://help.tableau.com/current/public/desktop/fr-fr/calculations_tablecalculations.htm#Create)
    
    [Notions de base : Adressage et partitionnement](https://help.tableau.com/current/public/desktop/fr-fr/calculations_tablecalculations.htm#Basics)