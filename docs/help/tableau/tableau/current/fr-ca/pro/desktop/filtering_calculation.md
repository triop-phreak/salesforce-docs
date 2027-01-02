---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bb6a462c85177fe52d571ca4478b8d8ef74c733dedbfe53e85aa3049afcb30f
title: Créer des filtres de découpe
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1000949cc3c44e23edc992a67d03670d01c9f59f2965179ecfeb951ffdf5d869
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des filtres de découpe

Les filtres de séparation, également appelés séparateurs ou filtres de calcul, sont des filtres de dimension qui se comportent différemment selon qu’ils ont affaire à des sources de données multidimensionnelles ou des bases de données relationnelles.

Dans Tableau, les sources de données multidimensionnelles sont uniquement prises en charge par Windows.

Un filtre de séparation se retrouve dans les cas suivants :

- La dimension que vous placez sur l’étagère Filtres n’est utilisée sur aucune autre étagère de la vue.
- Le filtre est défini de manière à inclure plusieurs valeurs. Par exemple :
    
    ![Boîte de dialogue de filtre de calcul avec l’onglet Général sélectionné et les catégories Mobilier et Fournitures de bureau sélectionnées dans la liste des catégories.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/caclfilter_1.png)

Pour les sources de données relationnelles, le filtre de séparation n’a rien de spécial. Tableau recalcule les valeurs pour chaque mesure de la vue en utilisant les agrégations configurées.

Mais du fait que les sources de données multidimensionnelles contiennent des données qui sont agrégées dans la source de données, aucune agrégation ne peut être définie pour la part que le filtre de dimension découpe dans les valeurs de mesures individuelles. Tableau calcule donc automatiquement une somme. Et comme plusieurs valeurs sont définies, le résultat est la somme d’un groupe de sommes.

Par exemple, étudiez la vue ci-dessous : elle montre le bénéfice par région et par État.

![Un graphique à barres qui affiche le profit par région et par zone géographique.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/hve_calcfilter1.png)

Un filtre de séparation constitué des membres Q3 et Q4 de la dimension Quarter est ensuite appliqué aux données.

![Un menu de filtre pour une feuille de calcul affichant les options « Général », « Condition », « Haut », « Tous », « 0 », « 1 », « Trim 1 », « Trim 2 », « Trim 3 » et « Trim 4 ».](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/hve_calcfilter2.png)

Dans la vue résultante, le profit pour l’Oregon est désormais de 2 567 $. Ce résultat a été calculé à partir de la somme des valeurs de données de Q3 et de Q4.

![Un graphique à barres qui affiche le profit par région, le profit le plus élevé ayant été enregistré dans l’ouest de l’Oregon.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/hve_calcfilter3.png)

Le symbole de somme (Σ) que vous voyez sur l’étagère Filtres dans la vue ci-dessus indique qu’il s’agit d’un filtre de séparation. Si l’agrégation d’origine pour un champ n’est pas de type additif (par exemple Count Distinct), les valeurs que vous voyez après l’application d’un filtre de séparation peuvent être inattendues.