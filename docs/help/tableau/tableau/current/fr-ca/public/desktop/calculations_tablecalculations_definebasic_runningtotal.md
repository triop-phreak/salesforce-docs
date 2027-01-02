---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3941019cefd9578cda689a1384e4e1f15b86ab02eed5a97752206e1937ec024
title: Types de calculs de table
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/calculations_tablecalculations_definebasic_runningtotal.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations_definebasic_runningtotal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28f12f05a7b46b0baee0df26ce71fd069c23343d64d45078d64fe0030be6be5f
description: Reference of table calculation types like Difference From, Moving, and Percent of Total.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Types de calculs de table

Cet article décrit les types de calculs de table disponibles dans Tableau et dans quels cas les utiliser. Il se base sur des exemples simples pour démontrer comment chaque calcul transforme des données en une table. Pour plus d’informations sur la création et la configuration de calculs de table, consultez [Créer un calcul de table](https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations.htm#Create).

## Calcul Différence par rapport à

Un calcul de table Différence par rapport à calcule la différence entre la valeur actuelle et une autre valeur dans la table pour chaque repère de la visualisation.

Avec un calcul Différence par rapport à, Différence de pourcentage par rapport à ou Pourcentage de, il faut toujours prendre en compte deux valeurs : la valeur actuelle et la valeur par rapport à laquelle la différence doit être calculée. Dans la plupart des cas, vous souhaitez calculer la différence entre la valeur actuelle et la valeur précédente. Dans certains cas en revanche, vous pouvez rechercher autre chose.

Pour spécifier la valeur à partir de laquelle calculer la différence :

1. Cliquez avec le bouton droit de la souris sur une mesure dans la vue et sélectionnez Ajouter un calcul de table.
2. Dans la boîte de dialogue Calcul de table, pour **En rapport avec**, sélectionnez l’une des options suivantes :
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Précédent</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>précédente</i> dans la partition. Il s’agit de la valeur par défaut.</td></tr><tr><td>Suivant</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>suivante</i> dans la partition.</td></tr><tr><td>Premier</td><td>Calcule la différence entre la valeur actuelle et la <i>première</i> valeur dans la partition.</td></tr><tr><td>Dernier</td><td>Calcule la différence entre la valeur actuelle et la <i>dernière</i> valeur dans la partition.</td></tr></tbody></table>

  

### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois sur quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de ventes par mois et par trimestre de 2014 à 2022.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calcs_table_types1.png)

Utilisez le calcul de table Différence par rapport à pour calculer les fluctuations des ventes mensuelles (augmentations et diminutions) selon les années.

![Une table qui montre les ventes par trimestre et par mois. Une ligne est sélectionnée et le volet Calcul de table affiche des options permettant de modifier le type de calcul et les spécifications de calcul.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calcs_table_type2.png)

Vous pouvez voir qu’en janvier, il y avait une différence de 3 944 $ entre les ventes de 2022 et celles de 2023.

> [!TIP]
> 
> **Conseil :** lors du calcul de la croissance d’une année sur l’autre, la première année ne dispose d’aucune année précédente à laquelle être comparée. C’est pourquoi la colonne est laissée vide. Masquez la colonne que vous ne souhaitez pas afficher pour conserver le calcul. Pour plus détails, consultez [Masquer les lignes et les colonnes](https://help.tableau.com/current/public/desktop/fr-ca/buildmanual_shelves.htm#HideRowCol).  
>   
> Pourquoi? Si vous avez filtré la première année de manière à la supprimer de la vue, elle est aussi supprimée du calcul. En conséquence, la deuxième année ne dispose plus d’aucune année précédente permettant la comparaison, et le calcul est laissé vide. Au lieu de filtrer, vous pouvez masquer la colonne pour conserver le calcul intact.

## Calcul mobile

Pour chaque repère de la vue, un calcul de table Calcul mobile détermine la valeur d’un repère de la vue en agrégeant un nombre spécifié de valeurs avant et/ou après la valeur actuelle.

Le calcul mobile est généralement utilisé pour lisser les fluctuations sur le court terme de vos données de manière à ce que vous puissiez voir les tendances sur le long terme. Par exemple, pour les données relatives aux valeurs mobilières, les fluctuations quotidiennes sont tellement nombreuses qu’il est difficile d’appréhender les tendances générales. Vous pouvez utiliser un calcul mobile pour définir une plage de valeurs à synthétiser à l’aide d’une agrégation de votre choix.

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois sur quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de ventes par mois et par trimestre de 2014 à 2022.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calcs_table_types1.png)

Utilisez un calcul mobile pour identifier les tendances des ventes sur la durée. Pour cela, vous pouvez transformer chaque total mensuel de manière à obtenir la moyenne du total mensuel pour le mois en cours et les deux mois précédents dans la durée.

![Un tableau de texte et le menu des options de calcul du tableau affichant le calcul dans la Table (verticale puis horizontale)](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_moving4.png)

Vous pouvez voir les ventes moyennes dans la durée. Par exemple, la valeur indiquée pour décembre 2024 correspond aux ventes moyennes pour octobre, novembre et décembre 2024. La valeur indiquée pour janvier 2025 correspond aux ventes moyennes pour novembre 2025, décembre 2011 et janvier 2025.

### Ajouter un calcul secondaire

Avec les calculs de table Total cumulé et Calcul mobile, vous avez la possibilité de transformer les valeurs deux fois pour obtenir le résultat souhaité, c’est-à-dire ajouter un calcul de table secondaire en plus du calcul de table principal. Par exemple, vous pouvez ajouter un calcul de table initial pour calculer le total cumulé pour les ventes mensuelles de chaque année individuelle, puis un second calcul pour calculer la différence de pourcentage d’une année sur l’autre pour chaque mois entre une année et la suivante.

Pour un exemple montrant comment créer un calcul secondaire, consultez [Calcul du total cumulé](#Running).

## Calcul Différence de pourcentage par rapport à

Pour chaque repère de la visualisation, un calcul de table Différence de pourcentage par rapport à calcule la différence entre la valeur actuelle et une autre valeur, sous forme de pourcentage.

Avec un calcul Différence par rapport à, Différence de pourcentage par rapport à ou Pourcentage de, il faut toujours prendre en compte deux valeurs : la valeur actuelle et la valeur par rapport à laquelle la différence doit être calculée. Dans la plupart des cas, vous souhaitez calculer la différence entre la valeur actuelle et la valeur précédente. Dans certains cas en revanche, vous pouvez rechercher autre chose.

Pour spécifier la valeur à partir de laquelle calculer la différence :

1. Cliquez avec le bouton droit de la souris sur une mesure dans la vue et sélectionnez Ajouter un calcul de table.
2. Dans la boîte de dialogue Calcul de table, pour **En rapport avec**, sélectionnez l’une des options suivantes :
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Précédent</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>précédente</i> dans la partition. Il s’agit de la valeur par défaut.</td></tr><tr><td>Suivant</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>suivante</i> dans la partition.</td></tr><tr><td>Premier</td><td>Calcule la différence entre la valeur actuelle et la <i>première</i> valeur dans la partition.</td></tr><tr><td>Dernier</td><td>Calcule la différence entre la valeur actuelle et la <i>dernière</i> valeur dans la partition.</td></tr></tbody></table>

  
  

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois sur quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de ventes par mois et par trimestre de 2014 à 2022.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calcs_table_types1.png)

Utilisez le calcul de table Différence de pourcentage par rapport à pour calculer les fluctuations des ventes mensuelles (augmentations et diminutions) selon les années. Les valeurs sont calculées sous forme de pourcentages.

![Un tableau de texte avec une colonne en surbrillance et le menu des options de calcul du tableau affichant le calcul dans la Table (verticale)](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_pctdifffrom1.png)

En 2022, entre les mois de janvier et février, il y a eu une baisse de 69 % des ventes, alors qu’en février et mars les ventes ont augmenté de 1 160 %.

## Calcul Pourcentage de

Un calcul de table Pourcentage de calcule une valeur sous forme de pourcentage d’une autre valeur, généralement sous forme de pourcentage de la valeur précédente dans la table, pour chaque repère de la visualisation.

Avec un calcul Différence par rapport à, Différence de pourcentage par rapport à ou Pourcentage de, il faut toujours prendre en compte deux valeurs : la valeur actuelle et la valeur par rapport à laquelle la différence doit être calculée. Dans la plupart des cas, vous souhaitez calculer la différence entre la valeur actuelle et la valeur précédente. Dans certains cas en revanche, vous pouvez rechercher autre chose.

Pour spécifier la valeur à partir de laquelle calculer la différence :

1. Cliquez avec le bouton droit de la souris sur une mesure dans la vue et sélectionnez Ajouter un calcul de table.
2. Dans la boîte de dialogue Calcul de table, pour **En rapport avec**, sélectionnez l’une des options suivantes :
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Précédent</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>précédente</i> dans la partition. Il s’agit de la valeur par défaut.</td></tr><tr><td>Suivant</td><td>Calcule la différence entre la valeur actuelle et la valeur <i>suivante</i> dans la partition.</td></tr><tr><td>Premier</td><td>Calcule la différence entre la valeur actuelle et la <i>première</i> valeur dans la partition.</td></tr><tr><td>Dernier</td><td>Calcule la différence entre la valeur actuelle et la <i>dernière</i> valeur dans la partition.</td></tr></tbody></table>

  
  

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois sur quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de ventes par mois et par trimestre de 2014 à 2022.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calcs_table_types1.png)

Utilisez un calcul de table Pourcentage de pour calculer le pourcentage d’une valeur précédente.

![Un tableau de texte avec une colonne en surbrillance et le menu des options de calcul du tableau affichant le calcul dans la Table (verticale)](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_pctfrom1.png)

En 2022, les ventes de février ont représenté 31 % des ventes de janvier; les ventes de mars ont représenté 1 260 % des ventes de février; et ainsi de suite.

## Calcul Pourcentage du total

Pour chaque repère dans une vue, un calcul de table Pourcentage du total calcule une valeur sous forme de pourcentage de toutes les valeurs de la partition actuelle.

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois sur quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de ventes par mois et par trimestre de 2014 à 2022.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calcs_table_types1.png)

Utilisez un calcul de table Pourcentage du total pour calculer le pourcentage d’un montant total. Par exemple, à l’aide du Volet (vertical), quelle proportion des ventes trimestrielles a été réalisée chaque mois. En 2022, les ventes de janvier représentaient 19,11 % des ventes réalisées au 1er trimestre.

![Un tableau de texte avec une intersection d’une ligne et d’une colonne en surbrillance et le menu des options de calcul du tableau affichant le calcul dans le Volet (vertical)](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_pctoftotal1.png)

Utilisez la Table (verticale) pour calculer le pourcentage de ventes totales que chaque mois représente dans une année. Par exemple, vous pouvez voir que les ventes de janvier représentent 2,94 % des ventes réalisées en 2022.

![Un tableau de texte avec une colonne en surbrillance et le menu des options de calcul du tableau affichant le calcul dans la Table (verticale)](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_pctoftotal2.png)

## Calcul des centiles

Pour chaque repère dans une vue, un calcul de table Centile calcule un rang de centile pour chaque valeur dans une partition.

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois sur quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de ventes par mois et par trimestre de 2014 à 2022.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calcs_table_types1.png)

Utilisez un calcul de table Centile pour classer les ventes totales pour chaque mois d’une année sous forme de pourcentage, plutôt que de les classer avec des nombres entiers, par exemple de 1 à 12.

![Un tableau de texte avec une colonne en surbrillance et le menu des options de calcul du tableau affichant le calcul dans la Table (verticale)](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_percentile1.png)

Étant donné que le mois de février a atteint un total de ventes très limité en 2022 par rapport au total général, il est classé à 0,0 % (ou comme le premier (1) sur 12). Cet exemple est croissant et donc le classement se fait du plus petit au plus grand. Les ventes du mois de janvier ont été un peu plus élevées et sont donc classées à 9,1 % (ou en deuxième (2) sur les 12 mois). Étant donné que novembre a été le mois avec le plus de ventes en 2022, il est classé à 100 % (12 sur 12).

### Ordre décroissant contre Ordre croissant

L’ordre Croissant classe les valeurs du moins vers le plus. L’ordre Décroissant classe les valeurs du plus vers le moins.

## Calcul de classement

Pour chaque repère dans une vue, un calcul de table Classement calcule un rang pour chaque valeur dans une partition.

#### Exemple

Prenons ce tableau de texte. Il présente les ventes totales par mois sur quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de ventes par mois et par trimestre de 2014 à 2022.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calcs_table_types1.png)

Utilisez un calcul de table Classement pour calculer un classement pour chaque mois d’une année.

![table\_calculations\_rank1.png](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_rank1.png)

Puisque septembre affiche le montant de ventes le plus élevé de 2022, il est classé 1. Le classement est par ordre décroissant, du plus élevé au moins élevé. Puisque février affiche le montant de ventes le plus faible de 2022, il est classé 12.

### Ordre décroissant contre Ordre croissant

L’ordre Croissant classe les valeurs du moins vers le plus. L’ordre Décroissant classe les valeurs du plus vers le moins. Pour un calcul de table Classement, la valeur par défaut est Ordre décroissant.

### Type de classement

Les calculs de classement sont parfois problématiques, car il peut y avoir plusieurs repères portant la même valeur. Que se passerait-il, par exemple, si les ventes de Tables de la région Centre et d’appareils dans la région Sud présentaient exactement le même montant, soit 36 729 $? Tableau vous permet de spécifier la manière dont de tels cas sont gérés. Pour ce faire, il faut inclure un champ supplémentaire lors de la définition du Type de calcul sur Classement.

Les possibilités sont répertoriées ici. La séquence de chiffres indique la manière dont chaque option permet de classer un ensemble de quatre valeurs dont deux sont identiques :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 40%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 60%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Option</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Résultat</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Compétition (1, 2, 2, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un classement identique est attribué à des valeurs identiques. La valeur la plus élevée est classée 1 puis les deux valeurs suivantes, qui sont identiques, sont toutes deux classées 2. La valeur suivante est ensuite classée 4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Compétition modifiée (1, 3, 3, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un classement identique est attribué à des valeurs identiques. La valeur la plus élevée est classée 1 puis les deux valeurs suivantes, qui sont identiques, sont toutes deux classées 3. La valeur suivante est ensuite classée 4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dense (1, 2, 2, 3)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un classement identique est attribué à des valeurs identiques. La valeur qui suit les doublons est calculée même si les doublons présentent une seule valeur.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Unique (1, 2, 3, 4)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les doublons se voient attribuer des classements uniques, en fonction de la direction dans laquelle le classement est calculé.</td></tr></tbody></table>

## Calcul du total cumulé

Pour chaque repère dans une vue, un calcul de table Total cumulé agrège les valeurs de manière cumulative dans une partition. Ce calcul est possible en totalisant les valeurs, en calculant leur moyenne ou en remplaçant toutes les valeurs par la valeur réelle la plus élevée ou la plus faible.

### Exemple à suivre

Prenons ce tableau de texte. Il présente les ventes totales par mois sur quatre ans pour une grande enseigne de magasins.

![Une table présentant les chiffres de ventes par mois et par trimestre de 2014 à 2022.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calcs_table_types1.png)

Vous souhaitez voir un total cumulé des ventes pour chaque année, par exemple en ajoutant les ventes de chaque mois aux ventes de tous les mois précédents.

### Créer la vue de base

1. Connectez-vous à la source de données Exemple - Hypermarché.
2. Cliquez et faites glisser le champ Date de commande dans le volet Données et faites-le glisser vers l’étagère Colonnes.
    
    Le niveau de date par défaut est YEAR(Date de commande).
3. Cliquez et faites glisser à nouveau Date de commande, et déposez-le cette fois sur l’étagère Lignes.
4. Cliquez à droite du champ pour ouvrir le menu contextuel. Sélectionnez ensuite Trimestre.
    
    ![Menu contextuel d’un champ date affichant le datepart discret du trimestre](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_base2.png)
    
    Vous verrez deux options intitulées Trimestre. Veillez à sélectionner la première.
    
    Le champ affiche maintenant QUARTER(Date de commande).
    
    **Remarque** : Si vous créez la vue sur le Web, le menu se présente sous un aspect légèrement différent.
5. Cliquez et faites glisser Date de commande une troisième fois et déposez-le sur l’étagère Lignes à droite de QUARTER(Date de commande).
6. Cliquez à droite du champ pour ouvrir le menu contextuel. Sélectionnez Mois (à nouveau, choisissez la première des deux options intitulées Mois). Le champ affiche maintenant MONTH(Date de commande).
7. Faites glisser Ventes depuis le volet Données et déposez-le sur Texte dans la fiche Repères.

Vous avez maintenant une vue de base, qui affiche les ventes sur une période de quatre ans, par mois, trimestre et année.

### Ajouter un calcul de table Total cumulé à la vue de base

1. Cliquez sur le champ SUM(Ventes) sur la fiche Repères puis sélectionnez Ajouter le calcul de table….
2. Dans la boîte de dialogue Calcul de table, sélectionnez Total cumulé comme Type de calcul.
3. Sélectionnez Table (verticale) dans la liste Calculer avec.
    
    La mise en surbrillance dans la vue montre comment cette valeur Calculer avec définit la portée du calcul dans la vue :
    
    ![Une table des totaux de commandes mensuels avec la colonne d’une année en surbrillance](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_running1.png)
    
    La comparaison des valeurs de la vue texte d’origine avec les valeurs de cette vue permet de vérifier que le résultat est correct. Les valeurs mensuelles augmentent régulièrement. La valeur du mois de décembre (494 040) correspond à la valeur que vous voyez en affichant les totaux généraux des colonnes (dans le menu Analyse, sélectionnez Totaux > Afficher les totaux généraux des colonnes).
4. Cliquez sur le signe X dans le coin supérieur droit de la boîte de dialogue Calculs de table pour la fermer.

### Le total cumulé peut être un autre type d’agrégation

Pour un calcul de table Total cumulé, Tableau agrège les valeurs de manière cumulative par d’autres moyens que la totalisation. Sélectionnez l’une des options dans la liste déroulante juste sous le champ Type de calcul :

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Agrégation</span></td><td><span class="uicontrol">Signification</span></td></tr><tr><td>Somme</td><td>Chaque valeur est ajoutée à la valeur précédente.</td></tr><tr><td>Moyenne</td><td>Le total cumulé calcule une moyenne de la valeur actuelle et de toutes les valeurs précédentes.</td></tr><tr><td>Minimum</td><td>Toutes les valeurs sont remplacées par la valeur la plus faible de la partition d’origine.</td></tr><tr><td>Maximum</td><td>Toutes les valeurs sont remplacées par la valeur la plus élevée de la partition d’origine.</td></tr></tbody></table>

### Redémarrage de chaque option

L’option Recommence tou(tes) les est seulement disponible lorsque vous sélectionnez Dimensions spécifiques dans la boîte de dialogue Calculs de table et lorsque plusieurs dimensions sont sélectionnées dans le champ immédiatement sous les options Calculer au moyen de (c’est-à-dire quand plus d’une dimension est définie comme champ d’adressage).

![section Calculer au moyen de du volet de calcul d’une table avec des dimensions spécifiques sélectionnées](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_restartingevery.png)

L’option Recommence tou(te)s les n’est pas disponible lorsque vous définissez un calcul de table avec une autre option Calculer au moyen de.

Vous pouvez utiliser ce paramètre pour définir un saut de page (c’est-à-dire un redémarrage du calcul) dans la vue, sur la base d’une dimension particulière.

#### L’option Recommence tou(te)s les peut être utile dans les situations suivantes :

- S’il y a des dates ou d’autres hiérarchies, si vous redémarrez chaque mois, lorsque vous présentez l’année ou le trimestre, Tableau est capable de partitionner automatiquement.
- S’il n’y a pas de hiérarchies, la fonction Recommence tou(te)s les affecte le tri. Si vous souhaitez adresser par Products et partitionner par State, mais que vous souhaitez trier les produits par SUM(Sales) dans chaque État, vous devez inclure States comme champ d’adressage sous Dimensions spécifiques, puis redémarrer chaque État. Sinon, le tri par SUM(Sales) serait basé sur la somme des ventes de chaque produit à travers tous les États.

Par exemple, si vous prenez le résultat du calcul Total cumulé, vous pouvez voir l’effet de Recommence tou(te)s les en procédant comme suit :

1. Cliquez sur le champ SUM(Ventes) sur la fiche Repères, puis sélectionnez Modifier le calcul de table.
2. Dans la boîte de dialogue Calcul de table, sélectionnez Dimensions spécifiques.
    
    Notez que les deux dimensions sont maintenant cochées dans la zone de liste des dimensions : Trimestre de date de commande et Mois de date de commande. Ce sont les champs d’adressage, et étant donné que plus d’un champ est utilisé pour l’adressage, l’option Recommente tou(te)s les est maintenant disponible.
    
    Voici les choix disponibles dans la liste déroulante **Recommence tou(te)s les** :
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Aucun</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Spécifie que le calcul doit être effectué au niveau de la granularité la plus fine. Il s’agit de l’option par défaut. Cette option ne modifie pas la vue.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Trimestre de date de commande</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Spécifie que le calcul doit être effectué au niveau du trimestre.</td></tr></tbody></table>
3. Si vous choisissez Trimestre de date de commande, la vue se met à jour pour montrer l’effet de cette modification :
    
    ![Un tableau de texte avec une intersection d’une ligne et d’une colonne en surbrillance](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_running2.png)
    
    Le calcul recommence désormais après chaque trimestre. Si vous décochez la boîte de dialogue Calculs de table (pour ignorer la mise en surbrillance), vous pouvez le voir plus clairement.
4. Cliquez sur le signe X dans le coin supérieur droit de la boîte de dialogue Calculs de table pour la fermer.

### Ajouter un calcul secondaire

Avec les calculs de table Total cumulé et Calcul mobile, vous avez la possibilité de transformer les valeurs deux fois pour obtenir le résultat souhaité, c’est-à-dire ajouter un calcul de table secondaire en plus du calcul de table principal. Par exemple, vous pouvez ajouter un calcul de table initial pour calculer le total cumulé pour les ventes mensuelles de chaque année individuelle, puis un second calcul pour calculer la différence de pourcentage d’une année sur l’autre pour chaque mois entre une année et la suivante.

Pour ce faire, commencez par ajouter le calcul de table principal, tel qu’indiqué précédemment. puis poursuivez comme suit :

1. Cliquez sur le champ SUM(Ventes) sur la fiche Repères puis sélectionnez Modifier le calcul de table.
2. Dans la boîte de dialogue Calcul de table, cliquez sur Ajouter un calcul secondaire.
3. Dans le second volet, sélectionnez Différence de pourcentage par rapport à comme Type de calcul secondaire.
4. Vous n’avez pas besoin de modifier la sélection Calculer avec : Table (horizontale) est l’option adaptée.
    
    ![Un volet de calcul de table qui vous permet de personnaliser les calculs.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_running3.png)
5. Cliquez sur le signe X dans le coin supérieur droit pour ignorer la boîte de dialogue Calculs de table.
    
    Votre vue présente désormais les éléments dont vous aviez besoin : une différence de pourcentage d’une année sur l’autre sur un total cumulé :
    
    ![Une table affichant les quantités commandées par mois et par année.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_running4.png)
    
    ## Voir également
    
    [Créer un calcul de table](https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations.htm#Create)
    
    [Notions de base : Adressage et partitionnement](https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations.htm#Basics)