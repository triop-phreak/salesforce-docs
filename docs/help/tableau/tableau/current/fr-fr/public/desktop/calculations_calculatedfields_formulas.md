---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 399978fa11891b07db9055db65ebae5284a11f86e2ad6d2cfd32bc27c9597831
title: Créer un champ calculé simple
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66943ea9a73e167fd4557882a6d26072b1f1136581717e92cbaa0ce927ba67b8
description: Create a simple calculated field, such as Profit Ratio, using a formula from existing fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer un champ calculé simple

Il arrive que votre source de données ne contienne pas un champ (ou une colonne) dont vous avez besoin pour votre analyse. Par exemple, votre source de données peut contenir des champs avec des valeurs pour les ventes et le profit, mais pas pour le taux de profit. Dans ce cas, vous pouvez créer un champ calculé pour le taux de profit en utilisant les données des champs Ventes et Profit.

Cette rubrique montre comment créer un champ calculé simple à l’aide d’un exemple.

## Étape 1 : Créer le champ calculé

1. Dans une feuille de calcul dans Tableau, sélectionnez Analyse > Créer un champ calculé.
2. Dans l’éditeur de calcul qui s’ouvre, donnez un nom au champ calculé. Dans cet exemple, le champ calculé est appelé **Profit Ratio** (Taux de profit).

## Étape 2 : Entrer une formule

1. Dans l’éditeur de calcul, saisissez la formule suivante :
    
    SUM(\[Profit\])/SUM(\[Sales\])
    
    Les formules utilisent une combinaison de fonctions, champs et opérateurs. Pour en savoir plus sur la création de formules dans Tableau, consultez [Écriture de calculs dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/functions_operators.htm) et [Fonctions dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/functions.htm).
2. Lorsque vous avez terminé, cliquez sur **OK**. Le nouveau champ calculé est ajouté au volet Données avec un signe = devant l’icône du type de données pour indiquer qu’il s’agit d’un champ calculé.

Vous êtes maintenant prêt à utiliser le champ calculé dans la vue.

## Vérifiez votre travail ! Regardez comment créer un champ calculé simple en action :

## Consultez également

[Démarrer avec les calculs dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_create.htm)

[Écriture de calculs dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/functions_operators.htm)

[Fonctions dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/functions.htm)

[Créer des expressions LOD dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_lod.htm)

[Transformer des valeurs avec des calculs de table](https://help.tableau.com/current/public/desktop/fr-fr/calculations_tablecalculations.htm)