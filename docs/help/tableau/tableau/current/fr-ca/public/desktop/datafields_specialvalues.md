---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cff15390c4c9b9c6bf387e39f93eb793bcd35ae53c5fe4feb8e3dfad6d18bebc
title: Traitement des valeurs null et autres valeurs spéciales
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/datafields_specialvalues.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/datafields_specialvalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2170e2cc818efb67aa5d7913c9c833e3b821f47df33a2f5e3e1286342229e417
description: Handle null and other special values that Tableau cannot plot, using the special values indicator.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Traitement des valeurs null et autres valeurs spéciales

Certaines données requièrent un traitement particulier dans Tableau. Plus spécifiquement :

- valeurs nulles
- emplacements géographiques non reconnus ou ambigus
- valeurs négatives ou égales à zéro en cas d’utilisation d’une échelle logarithmique
- valeurs négatives ou égales à zéro en cas d’utilisation d’arborescences

## Indicateur de valeurs spéciales

Si vos données contiennent l’une de ces valeurs spéciales, Tableau ne peut pas les tracer dans la vue. Au lieu de cela, un indicateur s’affiche dans le coin inférieur droit de la vue. Cliquez sur l’indicateur pour accéder à des options permettant de gérer ces valeurs.

![Boîte de dialogue Valeurs spéciales avec des options permettant de modifier les emplacements, de filtrer les données ou d’afficher les données à une position par défaut.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/datafields_specialvalues1.png)

Si vous ne savez pas comment gérer les valeurs, vous pouvez choisir de conserver l’indicateur des valeurs spéciales. En règle générale, il est recommandé de continuer à afficher l’indicateur afin de savoir que certaines données ne sont pas affichées dans la vue. Cependant, vous pouvez également choisir de le masquer. Le masquage ne modifie pas les données, il masque simplement l’indicateur.

### Afficher et masquer l’indicateur

Pour masquer l’indicateur, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac), puis sélectionnez Masquer l’indicateur. Vous pouvez également ouvrir le menu Analyse et sélectionner Valeurs spéciales > Masquer.

Si vous avez masqué l’indicateur des valeurs spéciales et que vous souhaitez le rétablir, ouvrez le menu Analyse et sélectionnez Valeurs spéciales > Afficher.

## Nombres nuls, dates nulles et valeurs négatives sur des axes logarithmiques

Une valeur nulle est un champ qui est vide, et signifie des valeurs manquantes ou inconnues.

Lorsque vous faites glisser une mesure ou une date continue dans la vue, les valeurs sont affichées le long d’un axe continu. Si le champ contient des valeurs nulles or qu’un axe logarithmique présente des valeurs égales à zéro ou négatives, Tableau ne peut pas les tracer. Si des valeurs de ce type sont présentes, Tableau affiche un indicateur dans le coin inférieur droit de la vue signalant l’existence de valeurs inconnues. Cliquez sur l’indicateur et choisissez l’une des options suivantes :

- Filtrer les données - exclut les valeurs nulles de la vue à l’aide d’un filtre. Lorsque vous filtrez des données, les valeurs nulles sont aussi exclues des calculs utilisés dans la vue.
- Afficher les données à l’emplacement par défaut - affiche les données à l’emplacement par défaut sur l’axe. Les valeurs nulles seront toujours incluses dans les calculs. L’emplacement par défaut dépend du type de données. Le tableau ci-dessous définit les paramètres par défaut.
    
    | Type de données | Emplacement par défaut |
    | --- | --- |
    | Nombres | 0 |
    | Dates | 12/31/1899 |
    | Valeurs négatives sur un axe logarithmique | 1 |
    | Emplacement géographique inconnu | (0,0) |

### Supprimer les valeurs Null

- Pour filtrer les dimensions nulles ou les mesures discrètes, faites glisser la pile sur l’étagère Filtres et désélectionnez **Null**. La valeur nulle s’affiche dans la liste avec des valeurs discrètes, où vous pouvez ensuite la supprimer.
- Lorsqu’une mesure contient des valeurs nulles, ces dernières indiquent généralement zéro dans la vue. Pour consultez d’autres options, par exemple comment supprimer complètement ces valeurs nulles, consultez [Mettre en forme les valeurs nulles](https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific_numbers.htm#Format_null_values).

**Remarque :** consultez [Fonctions logiques](https://help.tableau.com/current/public/desktop/fr-ca/functions_functions_logical.htm) pour en savoir plus sur les fonctions (par exemple ISNULL() et IFNULL()) pouvant servir à traiter les valeurs nulles avec un champ calculé.

## Emplacements géographiques inconnus

Lorsque vous utilisez des cartes et des champs géographiques, les emplacements inconnus ou ambigus sont identifiés par l’indicateur dans le coin inférieur droit de la vue. Cliquez sur l’indicateur et choisissez l’une des options suivantes :

- Modifier les emplacements - corrige les emplacements en mappant vos données aux emplacements connus.
- Filtrer les données - exclut les emplacements inconnus de la vue à l’aide d’un filtre. Les emplacements ne seront plus inclus dans les calculs.
- Afficher les données à l’emplacement par défaut - affiche les valeurs à l’emplacement par défaut (0, 0) sur la carte.

## Valeurs égales à zéro et négatives dans des arborescences

Lorsque vous utilisez des arborescences, les valeurs nulles ou égales à zéro s’affichent dans l’indicateur dans le coin inférieur droit de la vue. Cliquez sur l’indicateur et choisissez l’une des options suivantes :

- Filtrer les données - exclut les emplacements inconnus de la vue à l’aide d’un filtre. Les emplacements ne seront plus inclus dans les calculs.
- Utiliser des valeurs absolues : utilisez la valeur absolue pour déterminer la taille de la zone correspondante dans la vue. Par exemple, les valeurs 5 et -5 indiquent la même taille.