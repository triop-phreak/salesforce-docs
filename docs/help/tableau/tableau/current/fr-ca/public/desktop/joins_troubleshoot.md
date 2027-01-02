---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc7d68f7bc4fb5e0b9f1ff59448e3801bd1be2352ffb42c7f4fbe7dbcfcdd7ff
title: Résolution des problèmes de jointure
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/joins_troubleshoot.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/joins_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d13d7b461139167bf712f1a6f3fc93a33840e768fe810b757399f0bd6b81499
description: Troubleshoot join issues like over-counting, duplicated data, and broken joins.
---
[Passer au contenu principal](#main-content)

# Résolution des problèmes de jointure

**Remarque :** Si votre jointure compte mal les données, cela peut indiquer que vous devriez plutôt utiliser une relation. Pour plus d’informations sur les relations, consultez [Relier vos données](https://help.tableau.com/current/public/desktop/fr-ca/relate_tables.htm). Pour plus d’informations sur la façon dont Tableau gère la combinaison des données de différents niveaux de détail (par exemple des relations de plusieurs à plusieurs), consultez [Cardinalité et intégrité référentielle](https://help.tableau.com/current/pro/desktop/fr-ca/cardinality_and_ri.htm).

## Valeurs biaisées (en positif) ou valeurs dupliquées

Lorsque vous vous connectez à plusieurs tables et que vous les liez, vous créez une vue _dénormalisée_ des données. Dans certains cas, Tableau traite plusieurs tables comme une seule table. Lorsque plusieurs tables sont traitées comme une seule table, une fois que toutes les tables sont liées, _toutes_ les tables sont interrogées. Il peut en résulter des valeurs biaisées (en positif).

Par exemple, supposons que vous ayez deux tables. La première table contient des informations sur les employés telles que l’ID d’employé et un salaire. La seconde table contient des informations organisationnelles telles que des noms de services.

<table><colgroup></colgroup><tbody><tr><td><p><b>Table 1</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">ID d’employé</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Nom</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Salaire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20106</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kim, Michelle</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">63&nbsp;000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wilson, Henry</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">61&nbsp;000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20108</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Smith, John</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">65&nbsp;000</td></tr></tbody></table></td><td><p><b>Table 2</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Service</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Date d’embauche</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">ID d’employé</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Entreprise</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Développement</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16/06/2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20289</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Stratégie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Assistance</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28/07/2015</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Opérations</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Assistance</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">05/08/2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20299</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Opérations</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ventes</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">25/08/2016</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Opérations</td></tr></tbody></table></td></tr></tbody></table>

Si vous liez ces tables sur **Employee ID**, le salaire de l’employé est comptabilisé plus d’une fois, car l’employé est associé à plusieurs services.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">ID d’employé</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Nom</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Salaire</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Service</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Date d’embauche</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Entreprise</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wilson, Henry</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">61&nbsp;000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Assistance</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28/07/2015</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Opérations</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Wilson, Henry</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">61&nbsp;000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ventes</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">25/08/2016</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Opérations</td></tr></tbody></table>

Il s’agit d’un exemple de cardinalité d’un à plusieurs (un ID d’employé dans la Table 1 a plusieurs résultats dans la Table 2). Pour plus d’informations sur la cardinalité entre les tables, consultez [Optimiser les requêtes relationnelles à l’aide d’options de performance](https://help.tableau.com/current/public/desktop/fr-ca/datasource_relationships_perfoptions.htm).

Vous pouvez résoudre ce problème comme suit :

- **Relier les données :** Au lieu de créer une jointure, ce qui peut dupliquer vos données, vous pouvez utiliser des données. Pour plus d’informations, consultez [Relier vos données](https://help.tableau.com/current/public/desktop/fr-ca/relate_tables.htm).
    
    **Modifier l’agrégation :** selon votre analyse, vous pouvez utiliser l’agrégation MIN ou **AVG** pour supprimer la double comptabilisation.
    
    Par exemple, si vous changez l’agrégation **Salary** de SUM en MIN ou de SUM en AVG.
- **Créez un champ calculé qui supprime les valeurs en double :** vous pouvez créer un champ calculé qui divise la somme du champ dupliqué par le nombre d’instances du champ à la source de la duplication.
    
    Par exemple, les valeurs Salary sont dupliquées par le nombre d’instances d’Employee ID pour Wilson, Henry. Dans ce cas, dans la vue, remplacez Salary par un champ calculé utilisant les formules suivantes : `SUM ([Salary])/ COUNT ([Employee ID])`.
    
    Vous pouvez aussi utiliser une expression de niveau de détail pour supprimer les données en double. Pour plus d’informations, consultez [Supprimer les données en double avec les calculs LOD](http://kb.tableau.com/articles/howto/removing-duplicate-data-with-lod-calculations?lang=fr-ca) dans la Base de connaissances Tableau.

## Jointures de tables et jointures entre bases de données interrompues

Avant de lier des tables (depuis la même source de données ou en utilisant une jointure entre base de données), assurez-vous que les types de données des clés de jointure correspondent. Si les types de données des clés de jointure ne correspondent pas, la jointure est interrompue, ce qui est indiqué par un point d’exclamation rouge, et le texte d’erreur « discordance entre les champs de jointure ». Pour réparer une jointure rompue, suivez l’une des suggestions suivantes :

- Vous pouvez modifier le format d’un champ (y compris son type de données) dans la boîte de dialogue de jointure pour que les clés de jointure correspondent en créant un calcul de jointure. Un calcul de jointure prend en charge un sous-ensemble de calculs qui vous permet de modifier le format d’une clé de jointure dans une ou plusieurs tables que vous souhaitez combiner. Pour créer un calcul de jointure, cliquez sur l’icône de jointure entre les tables qui présentent une jointure rompue, cliquez sur le champ dont le format doit être modifié, puis sélectionnez Créer un calcul de jointure. Pour plus d’informations, consultez [Résolution des problèmes de jointure](#joinoncalcs).
- Pour des données textuelles ou Excel, modifiez le type de données de l’un des champs de texte ou Excel dans la clé de jointure à l’aide du menu Type de données situé dans la grille de données.
- **Tableau Desktop uniquement :** Pour la plupart des connexions, vous pouvez utiliser l’option Convertir en SQL personnalisé pour modifier le type de données de l’un des champs dans la clé de jointure en utilisant une fonction comme CAST(). L’option Convertir en SQL personnalisé n’est disponible que si la source de données contient une seule connexion. Dans ce cas, supprimez la seconde connexion puis sélectionnez Données > Convertir en SQL personnalisé.