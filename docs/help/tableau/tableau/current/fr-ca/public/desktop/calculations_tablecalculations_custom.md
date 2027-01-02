---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19c70ec59557fb00e5a9a4989cef7af922657d5af3f4d1d3a0b7dc4a1780a9b3
title: Personnaliser les calculs de table
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/calculations_tablecalculations_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: efe6cf36e3e3175a8d28d7a4ed63b6130ff2dacb3b1ea61242ad64c134460581
description: Customize table calculations with the Compute Using dropdown and build nested table calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Personnaliser les calculs de table

Vous avez toujours la possibilité de personnaliser un calcul de table en le modifiant dans la boîte de dialogue Calculs de table, mais il existe d’autres manières plus spécialisées de personnaliser un calcul de table.

## Personnaliser un calcul de table à l’aide de son menu contextuel

Cliquez sur un champ dans la vue pour voir un menu contextuel affichant les différentes manières de personnaliser le champ. Dans le cas d’un champ dans une vue comportant un calcul de table, vous pouvez modifier l’option Calculer avec, c’est-à-dire l’option qui détermine la direction et la portée du calcul par rapport à la structure visuelle de la vue. Vous pouvez procéder ainsi en cliquant sur le champ puis en choisissant une option dans le sous-menu Calculer avec.

Pour les calculs de table Différence par rapport à, Différence de pourcentage par rapport à ou Pourcentage de, vous pouvez également spécifier un autre champ par rapport auquel la différence doit être calculée. Vous pouvez procéder ainsi en cliquant sur le champ puis en choisissant une option dans la liste En rapport avec. Vous avez le choix entre les options suivantes : Précédent, Suivant, Premier et Dernier.

## Personnaliser un calcul de table à l’aide de l’éditeur de calcul

Vous pouvez personnaliser un calcul de table en le faisant glisser dans l’éditeur de calcul.

![L’éditeur de calcul affichant le calcul sous-jacent pour un calcul de table](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_customize1.png)

Lorsque vous modifiez un calcul de table dans l’éditeur de calcul, cliquez sur Calcul de table par défaut dans le coin inférieur droit de l’éditeur pour ouvrir le calcul dans la boîte de dialogue Calcul de table. Vous pourrez ainsi créer un nouveau champ calculé utilisant le même calcul de table que celui sur lequel vous basez le calcul.

## Calculs de table imbriqués

Un calcul de table imbriqué peut être l’un des deux types de champs calculé :

- Un champ calculé incluant plus d’un champ calculé avec un calcul de table (comme dans l’exemple ci-dessous), ou
- Un champ calculé qui comporte lui-même un calcul de table et inclut au moins un champ calculé avec un calcul de table.

Dans le cas des calculs de table imbriqués, vous pouvez définir des configurations Calculer avec pour des calculs individuels indépendamment.

Voici un scénario que vous pouvez utiliser, en vous basant sur l’exemple de source de données Exemple - Hypermarché incluse avec Tableau Desktop. Il en résultera un calcul de table imbriqué.

1. Faites glisser Sous-catégorie vers Colonnes et Region vers Lignes.
2. Créez un champ calculé, _1-nest_, avec la définition `TOTAL(SUM([Sales]))`.
    
    TOTAL est une fonction de calcul de table si bien que ce champ calculé comporte automatiquement un calcul de table. Lorsque vous l’utilisez dans la vue, un triangle indicateur de table est associé au champ, pour indiquer un calcul de table :
    
    ![Une pile Mesure avec l’icône en forme de triangle indiquant un calcul de table](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_indicator.png)
    
    Pour plus d’informations sur les fonctions de calcul de table, consultez la rubrique [Fonctions de calcul de table](https://help.tableau.com/current/public/desktop/fr-ca/functions_functions_tablecalculation.htm).
3. Créez un second champ calculé, _2-nest_, avec la définition `TOTAL(SUM([Profit]))`.
4. Créez un troisième champ calculé, _3-nest_, avec la définition `[1-nest] + [2-nest]`.
5. Faites glisser _3-nest_ et déposez-le à droite de `Sub-Category` sur Colonnes.
6. Cliquez sur _3-nest_ dans Colonnes et choisissez Modifier le calcul de table.
    
    Dans la boîte de dialogue Calculs de table, vous pouvez désormais configurer séparément les calculs de table sous-jacents :
    
    ![Le menu des options de calcul de table affichant la liste déroulante des calculs imbriqués](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations_nest.png)