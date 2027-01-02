---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0dec6dc4187ad8f7f2c80312efb36028fb14b93d31c44763782453d2eb19cc9a
title: Utiliser des balises
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/tags.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/tags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5684d184a30f6ec74055415dcc2cf9e1463fdd74c0891a037ccc74946e48ee7e
description: Use tags to categorize and find content on Tableau Server and Tableau Cloud.
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utiliser des balises

Les balises sont des mots-clés que vous ajoutez aux éléments de Tableau Server et Tableau Cloud pour les classer. Les balises aident les utilisateurs à trouver et à filtrer le contenu de Tableau (classeurs, vues, métriques, sources de données et flux) et, avec Tableau Catalog, les ressources externes (bases de données, fichiers et tables). (L’ancienne fonctionnalité Métriques a été retirée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Pour plus d’informations, consultez [Créer et résoudre les problèmes liés aux métriques (retiré)](https://help.tableau.com/current/online/fr-ca/metrics_create.htm)().)

Si vous avez un rôle sur le site Explorer ou Creator, vous pouvez ajouter des balises et supprimer les balises que vous avez ajoutées. Les auteurs peuvent également ajouter des balises au contenu lorsqu’ils publient depuis Tableau Desktop ou Tableau Prep sur un site Tableau.

**Remarque :** Vous ne pouvez pas baliser les projets, les types de données ni les loupes Parlez aux données.

Tableau Catalog, qui fait partie de Gestion des données pour Tableau Server et Tableau Cloud, est nécessaire pour pouvoir ajouter des balises aux ressources externes (bases de données, fichiers, tables et colonnes). Pour plus d’informations sur Tableau Catalog, consultez « À propos de Tableau Catalog » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/dm_catalog_overview.htm).

## Voir les balises d’un élément

Les balises apparaissent dans les détails des classeurs, des métriques et des source de données. Cliquez sur une balise pour afficher une liste de tous les éléments de ce type associé à cette balise.

![Balises pour un classeur](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_workbook.png)

Pour les flux, les balises apparaissent en bas de la page Vue d’ensemble.

![Balises pour un flux](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_flow.png)

Lorsque Tableau Catalog est activé, les balises des ressources externes apparaissent dans la section À propos. Les tables incluent également une colonne Balises qui répertorie les balises pour chaque colonne de la table.

![Balises pour des ressources externes](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_table_with_col.png)

Lorsque vous naviguez dans le contenu en mode grille, les balises apparaissent dans les infobulles affichées lorsque vous survolez les images miniatures. Si un élément ne contient pas de balises, la section des balises ne s’affiche pas. Les ressources externes ne s’affichent pas sous forme de grille.

![Infobulle affichant les balises](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_1c.png)

## Recherche de contenu comportant des balises

Utilisez les balises pour rechercher du contenu via la recherche rapide

![Résultats de la recherche](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_quicksearch.png)

Ou utilisez des filtres pour effectuer une recherche dans la liste des balises.

![Filtre de balises](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_filter.png)

**Remarque :** le filtre de balises n’apparaît pas si vous examinez plusieurs types de contenu dans un projet. Pour accéder au filtre de balises à partir d’un projet, utilisez d’abord le sélecteur de type de contenu pour afficher un seul type de contenu pouvant contenir des balises, par exemple des classeurs.

## Quand et quand ne pas utiliser les balises

Le but des balises est d’aider les utilisateurs à filtrer le contenu afin de trouver des éléments pertinents. Étant donné que n’importe quel utilisateur peut ajouter des balises, elles ne sont pas recommandées dans les cas où vous devez contrôler étroitement la catégorisation du contenu. Par exemple, n’utilisez pas une balise pour prendre des décisions sur l’opportunité d’accorder l’accès à un contenu sensible.

Quand utiliser des balises :

- Ajoutez la balise « Ventes » au contenu de différents projets qui est pertinent pour les commerciaux, afin qu’ils puissent facilement le trouver.
- Ajoutez une balise au contenu créé au cours d’une initiative particulière, afin qu’elle puisse être visualisée ensemble, quels que soient les projets auxquels elle est intégrée.

Quand ne pas utiliser des balises :

- N’ajoutez pas de balises avec l’intention de les utiliser pour déterminer les autorisations pour le contenu. N’importe qui peut ajouter ces balises au contenu.
- N’ajoutez pas une balise pour indiquer si le partage de données avec certaines personnes est approuvé. Un autre utilisateur peut ajouter cette balise sans approbation.

## Ajout de balises

Si vous avez un rôle sur le site Explorer ou Creator, vous pouvez ajouter des balises à tous les éléments auxquels vous êtes autorisé à accéder. Vous n’avez pas besoin d’être le propriétaire d’un élément pour lui ajouter une balise. (Pour ajouter une balise à une colonne, consultez [Utiliser des balises](#column-tag).)

1. Accédez à une liste d’éléments.
2. Sélectionnez un ou plusieurs éléments auxquels ajouter une balise, puis sélectionnez Actions > Balise.
    
    ![Menu Actions](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_datasource.png)
3. Entrez une ou plusieurs balises dans la zone de texte, puis cliquez sur Enregistrer les balises.
    
    ![Liste des balises](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_addedit.png)

## Suppression de balises

Vous pouvez supprimer les balises que vous avez ajoutées.

1. Cliquez sur le menu Actions (...) pour un élément, puis sélectionnez Balise.
    
    ![Menu Actions (images miniatures)](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_1a.png)
2. Cliquez sur le symbole « **x** » situé en regard de la balise que vous souhaitez supprimer, puis cliquez sur Enregistrer les balises.
    
    ![X pour supprimer une balise](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tags_1e.png)

## Autres emplacements où les informations de balise sont visibles

Les balises que vous ajoutez sont visibles pour les autres personnes par auto-exécution lorsque les utilisateurs ajoutent leurs propres balises.

En plus de voir les informations de balise dans le produit ([Voir les balises d’un élément](#see-tags)), vous pouvez également faire apparaître les informations de balise à l’aide de l’API REST ou de l’API Metadata pour interroger les tâches liées au lignage. Pour plus d’informations sur ces API, consultez [API Metadata de Tableau](https://help.tableau.com/current/api/metadata_api/fr-ca/index.html) et API REST de Tableau - [Méthodes de métadonnées](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_metadata.htm).

### Non-correspondance du nombre d’éléments de balise

Lorsque vous recherchez des balises, le nombre d’éléments affichés pour une balise représente les éléments que vous avez l’autorisation d’afficher. Selon la configuration de votre site, lorsque vous examinez les données de lignée, le nombre d’éléments affichés pour une balise peut être le nombre total d’éléments, quelle que soit votre autorisation d’afficher ces éléments. Toutefois, toutes les informations sensibles sur les éléments que vous n’êtes pas autorisé à afficher seront masquées. Pour plus d’informations sur les données sensibles de lignage, consultez « Accès aux informations de lignage » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/dm_perms_assets.htm#access-lineage-information) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/dm_perms_assets.htm#access-lineage-information).