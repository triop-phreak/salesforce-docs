---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 688e1a3c80b12c6b85cb2ac8202e82b930700af9653c546e839b1da6a48dc785
title: Utiliser les relations pour l’analyse des données multi-tables
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd9c4af38ef246acbb056e3e85925440224f741643bfd9d62246b644042d82ae
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Utiliser les relations pour l’analyse des données multi-tables

Les tables que vous faites glisser dans l’espace de travail de l’onglet Source de données utilisent des relations. Les relations sont une manière flexible de combiner les données pour l’analyse sur plusieurs tables dans Tableau.

Considérez une relation comme un contrat entre deux tables. Lorsque vous créez une visualisation avec des champs issus de ces tables, Tableau intègre les données depuis ces tables en utilisant ce contrat pour créer une requête avec les jointures appropriées.

Nous vous recommandons d’utiliser les relations comme première approche pour combiner vos données, car elles rendent la préparation et l’analyse des données plus faciles et plus intuitives. [Utilisez des jointures seulement lorsque vous en avez absolument besoin](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables). Découvrez les bases de la création de relations dans cette vidéo de 5 minutes.

**Remarque** : L’interface de modification des relations présentée dans cette vidéo diffère légèrement de la version actuelle, mais possède les mêmes fonctionnalités.

En savoir plus sur le fonctionnement des relations dans ces billets du blog Tableau :

- [Relations, 1ère partie : Présentation des nouvelles fonctionnalités de modélisation des données dans Tableau](https://www.tableau.com/fr-fr/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relations, 2ème partie : Conseils et astuces](https://www.tableau.com/fr-fr/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relations, 3ème partie : Poser des questions sur plusieurs tables liées](https://www.tableau.com/fr-fr/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Consultez également les podcasts vidéo consacrés aux relations sur le site [Action Analytics](https://action-analytics.com/library/), par exemple [Pourquoi Tableau a-t-il inventé les relations ?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Cliquez sur « Video Podcast » dans [Library](https://action-analytics.com/library/) (Bibliothèque) pour afficher plus de titres.

À partir de Tableau version 2024.2, le modèle de données Tableau prend en charge l’analyse multi-faits et les dimensions partagées via des relations multi-faits. Pour plus d’informations, consultez [À propos des modèles de données avec relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_mfr_multiple_base_tables.htm), [Dans quels cas utiliser un modèle avec relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_mfr_when_to_use.htm) et [Créer un modèle de données avec relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_mfr_build.htm).

Vous créez une nouvelle source de données et un nouveau classeur ?

Faites glisser une table sur l’espace de travail Source de données pour commencer à créer votre source de données.

Une source de données peut être composée d’une table unique contenant tous les champs de dimensions et de mesures dont vous avez besoin pour l’analyse...

![Modèle de données avec une analyse sur une seule table.](/tableau/current/fr-fr/server-linux/fr-fr/Img/data_model_singletableanalysis.gif)

Ou vous pouvez créer une source de données à plusieurs tables en faisant glisser des tables supplémentaires et en définissant leurs relations...

![Créer une relation de données dans le volet Source de données.](/tableau/current/fr-fr/server-linux/fr-fr/Img/data_model_createrelationship.gif)

Visionnez cette vidéo d’une minute sur la prise en main de l’utilisation des relations.

**Remarque** : L’interface de modification des relations présentée dans cette vidéo diffère légèrement de la version actuelle, mais possède les mêmes fonctionnalités.

Pour plus d’informations sur l’utilisation des relations, consultez [Relier vos données](https://help.tableau.com/current/pro/desktop/fr-fr/relate_tables.htm), [Différences entre relations et jointures](https://help.tableau.com/current/server-linux/fr-fr/datasource_relationships_learnmorepage.htm), [Modèle de données Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_datamodel.htm) et [Créer et définir des relations](https://help.tableau.com/current/pro/desktop/fr-fr/relate_tables.htm#create-and-define-relationships).

Pour plus d’informations, consultez [Ce qui a changé pour les sources de données et l’analyse](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_datamodel_whatschanged.htm) et [Questions sur les relations, le modèle de données et les sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_datamodel_faq.htm).

Vous ouvrez un ancien classeur ou une ancienne source de données ?

Lorsque vous ouvrez un classeur ou une source de données pré-2020.2 dans la version 2020.2, votre source de données apparaît comme une seule table logique dans l’espace de travail, avec le nom « Données migrées » ou le nom de la table d’origine. Vos données sont préservées et vous pouvez continuer à utiliser le classeur comme vous le faisiez auparavant.

![Si votre source de données contenait plusieurs tables liées ou réunies, la table logique unique s’affichait avec le nom « Données migrées ».](/tableau/current/fr-fr/server-linux/fr-fr/Img/data_model_migrated_data.gif)

Pour voir les tables physiques qui constituent la table logique unique, double-cliquez sur cette table logique pour l’ouvrir dans la couche physique. Vous verrez ses tables physiques sous-jacentes, y compris les jointures et les unions.

Pour plus d’informations, consultez [Ce qui a changé pour les sources de données et l’analyse](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_datamodel_whatschanged.htm) et [Questions sur les relations, le modèle de données et les sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_datamodel_faq.htm).

## Autres articles de cette section