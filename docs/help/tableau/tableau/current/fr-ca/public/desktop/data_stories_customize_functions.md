---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fc8a6149c8f386cc9cd3245e1650b73620fffd1fd8b9a8bec9df03aaf4539e2
title: "Personnaliser votre histoire basée sur des données Tableau : Fonctions"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8fdfd8bf61894a2ac54a67e8cc02ffa272feaf8bde12f37b6955500e271c834
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Personnaliser votre histoire basée sur des données Tableau : Fonctions

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Si vous souhaitez personnaliser votre histoire basées sur des données Tableau avec une fonction, il est utile de savoir quelles fonctions vous pouvez utiliser, ce que fait chaque fonction et de quelles dimensions et mesures vous aurez besoin pour chaque fonction.

Découvrez comment [Ajouter des fonctions](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_customize.htm#Add) à votre histoire basée sur les données.  
  

Cliquez sur une lettre pour voir les fonctions qui commencent par cette lettre. Si aucune fonction ne commence par cette lettre, les fonctions commençant par la lettre suivante de l’alphabet s’affichent. Vous pouvez également appuyer sur Ctrl+F (Cmd-F sur un Mac) pour ouvrir un champ de recherche et l’utiliser pour rechercher la page d’une fonction spécifique.

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Average

Description : valeur moyenne d’une mesure donnée.

Syntaxe : Average(dimension, mesure, filterDimensionValue)  
  

#### Count

Description : nombre de valeurs de dimension dans une dimension donnée.

Syntaxe  : Count(dimension)  
  

#### Différence

Description : différence de valeurs de mesure entre les deux valeurs de dimension fournies.

Syntaxe : Difference (dimension, mesure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### DifferenceFromMean

Description : différence entre la moyenne et la valeur de mesure pour la valeur de dimension donnée.

Syntaxe : DifferenceFromMean(dimension, mesure, firstDimensionValue, filterDimensionValue)  
  

#### Direction

Description : langage décrivant la direction (par exemple, augmentation ou diminution) entre les valeurs de mesure pour les deux valeurs de dimension fournies.

Syntaxe : Direction(dimension, mesure, firstDimensionValue, secondDimensionValue, filterDimensionValue, phrase)  
  

#### Étiquette de fin (Label)

Description : nom de la dernière période de la série.

Syntaxe : Label(mesure)  
  

#### EndingValue

Description : valeur à la dernière période de la série pour la mesure donnée.

Syntaxe : EndingValue(mesure, filterDimensionValue)  
  

#### Label

Description : étiquette de la mesure donnée.

Syntaxe : Label(mesure)  
  

#### LargestNegativeChangeDifference

Description : valeur de la plus grande différence négative d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestNegativeChangeDifference(mesure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingLabel

Description : nom de la période de fin pour la plus grande différence négative d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestNegativeChangeEndingLabel(mesure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingValue

Description : valeur finale de la plus grande différence négative d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestNegativeChangeEndingValue(mesure, filterDimensionValue)  
  

#### LargestNegativeChangePercentDiffference

Description : variation en pourcentage de la plus grande différence négative d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestNegativeChangePercentDifference(mesure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingLabel

Description : nom de la période de départ pour la plus grande différence négative d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestNegativeChangeStartingLabel(mesure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingValue

Description : valeur de départ de la plus grande différence négative d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestNegativeChangeStartingValue(mesure, filterDimensionValue)  
  

#### LargestNegativePercentChangeDifference

Description : valeur de la plus grande différence négative d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestNegativePercentChangeDifference(mesure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingLabel

Description : nom de la période de fin pour la plus grande différence négative d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestNegativePercentChangeEndingLabel(mesure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingValue

Description : valeur finale de la plus grande différence négative d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestNegativePercentChangeEndingValue(mesure, filterDimensionValue)  
  

#### LargestNegativePercentChangePercentDifference

Description : variation en pourcentage de la plus grande différence négative d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestNegativePercentChangePercentDifference(mesure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingLabel

Description : nom de la période de départ pour la plus grande différence négative d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestNegativePercentChangeStartingLabel(mesure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingValue

Description : valeur de départ de la plus grande différence négative d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestNegativePercentChangeStartingValue(mesure, filterDimensionValue)  
  

#### LargestPositiveChangeDifference

Description : valeur de la plus grande différence positive d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestPositiveChangeDifference(mesure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingLabel

Description : nom de la période de fin pour la plus grande différence positive d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestPositiveChangeEndingLabel(mesure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingValue

Description : valeur finale de la plus grande différence positive d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestPositiveChangeEndingValue(mesure, filterDimensionValue)  
  

#### LargestPositiveChangePercentDiffference

Description : variation en pourcentage de la plus grande différence positive d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestPositiveChangePercentDifference(mesure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingLabel

Description : nom de la période de départ pour la plus grande différence positive d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestPositiveChangeStartingLabel(mesure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingValue

Description : valeur de départ de la plus grande différence positive d’une période à l’autre, sur une base absolue, dans la série donnée.

Syntaxe : LargestPositiveChangeStartingValue(mesure, filterDimensionValue)  
  

#### LargestPositivePercentChangeDifference

Description : valeur de la plus grande différence positive d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestPositivePercentChangeDifference(mesure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingLabel

Description : nom de la période de fin pour la plus grande différence positive d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestPositivePercentChangeEndingLabel(mesure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingValue

Description : valeur finale de la plus grande différence positive d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestPositivePercentChangeEndingValue(mesure, filterDimensionValue)  
  

#### LargestPositivePercentChangePercentDiffference

Description : variation en pourcentage de la plus grande différence positive d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestPositivePercentChangePercentDifference(mesure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingLabel

Description : nom de la période de départ pour la plus grande différence positive d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestPositivePercentChangeStartingLabel(mesure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingValue

Description : valeur de départ de la plus grande différence positive d’une période à l’autre, en pourcentage, dans la série donnée.

Syntaxe : LargestPositivePercentChangeStartingValue(mesure, filterDimensionValue)  
  

#### LongestStreakDifference

Description : différence sur la plus longue série d’augmentations ou de diminutions consécutives pour la série donnée.

Syntaxe : LongestStreakDifference(mesure, filterDimensionValue)  
  

#### LongestStreakDirection

Description : sens (positif ou négatif) de la plus longue série d’augmentations ou de diminutions consécutives pour la série donnée.

Syntaxe : LongestStreakDirection(mesure, filterDimensionValue)  
  

#### LongestStreakEndingLabel

Description : nom de la période de fin pour la plus longue série d’augmentations ou de diminutions consécutives pour la série donnée.

Syntaxe : LongestStreakEndingLabel(mesure, filterDimensionValue)  
  

#### LongestStreakEndingValue

Description : valeur finale de la plus longue série d’augmentations ou de diminutions consécutives pour la série donnée.

Syntaxe : LongestStreakEndingValue(mesure, filterDimensionValue)  
  

#### LongestStreakLength

Description : plus grand nombre de périodes d’augmentation ou de diminution consécutives pour la série donnée.

Syntaxe : LongestStreakLength (mesure, valeur de dimension de filtre)  
  

#### LongestStreakPercentDifference

Description : différence en pourcentage sur la plus longue série d’augmentations ou de diminutions consécutives pour la série donnée.

Syntaxe : LongestStreakPercentDifference(mesure, filterDimensionValue)  
  

#### LongestStreakStartingLabel

Description : nom de la période de départ de la plus longue série d’augmentations ou de diminutions consécutives pour la série donnée.

Syntaxe : LongestStreakStartingLabel(mesure, filtreDimensionValue)  
  

#### LongestStreakStartingValue

Description : valeur de départ de la plus longue série d’augmentations ou de diminutions consécutives pour la série donnée.

Syntaxe : LongestStreakStartingValue(mesure, filterDimensionValue)  
  

#### MaxLabel

Description  : nom de l’entité avec la valeur maximale pour la mesure donnée.

Syntaxe : MaxLabel(dimension, mesure, filterDimensionValue)  
  

#### MaxValue

Description : valeur maximale pour la mesure donnée.

Syntaxe  : MaxValue(mesure)  
  

#### Médiane

Description : valeur médiane pour la mesure donnée.

Syntaxe : Median(dimension, mesure, filtreValeurDimension)  
  

#### MinLabel

Description : nom de l’entité avec la valeur minimale pour la mesure donnée. Syntaxe : MinLabel(dimension, mesure, filterDimensionValue)  
  

#### MinValue

Description : valeur minimale pour la mesure donnée.

Syntaxe : MinValue(dimension, mesure, filterDimensionValue)  
  

#### PercentDifference

Description : différence en pourcentage dans les valeurs de mesure entre les deux valeurs de dimension fournies.

Syntaxe : PercentDifference(dimension, mesure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### PercentOfWhole

Description : pourcentage des valeurs de mesure pour une valeur de dimension donnée par rapport au total des valeurs de mesure pour cette dimension.

Syntaxe : PercentOfWhole(dimension, mesure, dimensionvalue, filterDimensionValue)  
  

#### PeriodLabel

Description : nom de la nième période de la série, commençant à 1.

Syntaxe  : PeriodLabel(index)  
  

#### PeriodLabelNewest

Description : nom de la nième période de la série, en commençant par la plus récente et en remontant.

Syntaxe  : PeriodLabelNewest(index)  
  

#### PeriodValue

Description : valeur de la mesure donnée à la nième période de la série, commençant à 1.

Syntaxe : PeriodValue(mesure, index, filterDimensionValue)  
  

#### PeriodValueNewest

Description : valeur de la mesure donnée à la nième période de la série, en commençant par la plus récente et en remontant.

Syntaxe : PeriodValueNewest(mesure, index)  
  

#### Range

Description : différence entre les valeurs maximales et minimales pour la mesure donnée.

Syntaxe : Range(dimension, mesure, filterDimensionValue)  
  

#### SortAscendingLabel

Description : nom d’entité de la mesure donnée triée par ordre décroissant au rang donné (en commençant à 1).

Syntaxe : SortAscendingLabel(mesure, rang, dimension, filterDimensionValue)  
  

#### SortAscendingValue

Description : valeur de la mesure donnée triée par ordre croissant au rang donné (en commençant à 1).

Syntaxe : SortAscendingValue(mesure, rang, dimension, filterDimensionValue)  
  

#### SortDecendingLabel

Description : nom d’entité de la mesure donnée triée par ordre décroissant au rang donné (en commençant à 1).

Syntaxe : SortDescendingLabel(mesure, rang, dimension, filterDimensionValue)  
  

#### SortDescendingValue

Description  : valeur de la mesure donnée triée par ordre décroissant au rang donné (en commençant à 1).

Syntaxe : SortDescendingValue(mesure, rang, dimension, filterDimensionValue)  
  

#### StartingLabel

Description : nom de la première période de la série.

Syntaxe : StartLabel()  
  

#### StartingValue

Description : valeur à la première période de la série pour la mesure donnée.

Syntaxe : StartingValue(mesure, filterDimensionValue)  
  

#### StartToFinishDifference

Description : différence entre les valeurs de la première et de la dernière période de la série donnée.

Syntaxe : StartToFinishDifference(mesure, filterDimensionValue)  
  

#### StartToFinishPercentDifference

Description : différence en pourcentage entre les valeurs de la première et de la dernière période de la série donnée.

Syntaxe : StartToFinishPercentDifference(mesure, filterDimensionValue)  
  

#### StdDev

Description : valeur de l’écart type pour la mesure donnée.

Syntaxe : StdDev(dimension, mesure, filterDimensionValue)  
  

#### Somme

Description : somme des valeurs de mesure pour les deux valeurs de dimension fournies.

Syntaxe : Sum(dimension, mesure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### Total

Description : somme de la valeur totale pour la mesure donnée.

Syntaxe : Total(dimension, mesure, filterDimensionValue)  
  

#### Valeur

Description : valeur de métrique pour une dimension, une mesure et une valeur de dimension données.

Syntaxe : Value(dimension, mesure, valeur de dimension, filterDimensionValue)  
  

#### Z-Score

Description  : score z pour la mesure donnée.

Syntaxe : Z-Score(dimension, mesure, firstDimensionValue, filterDimensionValue)