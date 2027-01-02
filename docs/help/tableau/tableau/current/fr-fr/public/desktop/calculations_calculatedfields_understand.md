---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d4843def4e5a905bc2769dbd66b4db580546c091ca6cb65899b8412f922920e
title: Comprendre les calculs dans Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77cc989db4e1aea00499880f4d60c3f9ba32f2049fd82fb0e9064b03bb36111f
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Comprendre les calculs dans Tableau

Cette série fournit les bases nécessaires pour comprendre les calculs dans Tableau. Dans cette rubrique, vous allez apprendre pourquoi et quand utiliser des calculs.

## Pourquoi utiliser des calculs

Les calculs vous permettent de créer de nouvelles données à partir des données déjà présentes dans votre source de données, et d’effectuer des calculs sur vos données. Vous pouvez ainsi réaliser des analyses complexes et ajouter des champs à votre source de données par vous-même et à la volée.

## Dans quels cas utiliser des calculs

Le premier obstacle à franchir dans l’apprentissage des calculs dans Tableau est d’identifier dans quels cas vous avez effectivement besoin d’utiliser un calcul. Vous pouvez utiliser des calculs pour de très nombreuses raisons. Voici quelques exemples :

- Pour segmenter des données
- Pour convertir le type de données d’un champ, par exemple convertir une chaîne en une date.
- Pour agréger des données
- Pour filtrer des résultats
- Pour calculer des rapports

Certains scénarios courants peuvent inclure :

- Les données dont vous avez besoin pour votre analyse sont absentes de la source de données.
    
    Par exemple, si votre source de données comporte les champs Ventes et Profit, mais que vous souhaitez calculer le coût, vous pouvez _créer_ un champ Coût en utilisant une formule de ce type :
    
    `[Sales] - [Profit]`
    
    ![Créer un champ Coût à l’aide d’une formule.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_understand_when2.gif)
- Vous souhaitez transformer les valeurs dans votre visualisation.
    
    Par exemple, vous pouvez souhaiter calculer la différence de profit d’une année sur l’autre. Vous pouvez utiliser un calcul de table rapide pour montrer la différence de profit dans la visualisation.
    
    ![Créer un calcul de table rapide.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_understand_when3.gif)
- Vous souhaitez catégoriser rapidement les données.
    
    Par exemple, vous souhaitez colorer rapidement les données de votre visualisation pour distinguer ce qui est rentable et ce qui ne l’est pas. Vous pouvez créer un champ calculé en utilisant un calcul du type suivant, puis l’ajouter à Couleur dans la fiche Repères.
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Créer un champ calculé dans Tableau.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calcs_understand_when1.gif)

  

## Autres articles de cette section