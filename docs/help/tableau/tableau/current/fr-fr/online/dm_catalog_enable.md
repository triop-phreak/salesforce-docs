---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3a135630c2133c2f1a5460976fe14b1d4098942b4cbd71172d355febae7ca67
title: Activer Tableau Catalog
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/fr-fr/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ede60a81cf3a29d3df2cbd94008057d4f0d38d5c1a89405b980b9ac707d56a8f
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Activer Tableau Catalog

[Tableau Catalog](https://help.tableau.com/current/online/fr-fr/dm_catalog_overview.htm) découvre et indexe tout le contenu de votre site Tableau Cloud ou Tableau Server, y compris les classeurs, les sources de données, les feuilles, les métriques et les flux. (L’ancienne fonctionnalité Métriques a été supprimée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Pour plus d’informations, consultez [Créer et dépanner des métriques (supprimé)](https://help.tableau.com/current/online/fr-fr/metrics_create.htm).) L’indexation est utilisée pour recueillir des informations sur le contenu, ou métadonnées, sur le schéma et le lignage du contenu. Ensuite, à partir des métadonnées, Catalog identifie l’ensemble des bases de données, fichiers et tables utilisés par le contenu de votre site Tableau Cloud ou Tableau Server.

Catalog est disponible avec la licence Data Management. Pour plus d’informations, consultez [À propos de Data Management](https://help.tableau.com/current/online/fr-fr/dm_overview.htm).

Outre Catalog, les métadonnées de votre contenu sont également accessibles depuis l’[API Tableau Metadata](https://help.tableau.com/current/api/metadata_api/fr-fr/index.html) et l’API REST de Tableau en utilisant des [méthodes de métadonnées](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_metadata.htm).

## Catalog sur Tableau Cloud

Catalog est automatiquement activé si votre site Tableau Cloud dispose de Data Management.

Si vous avez Tableau Cloud Standard et que vous mettez à niveau vers une édition qui inclut Data Management, un administrateur de site doit activer Catalog une fois :

1. Connectez-vous à Tableau Cloud à l’aide de vos identifiants d’administrateur.
2. Dans le panneau de navigation gauche, cliquez sur Paramètres.
3. Dans l’onglet Général, sous Tableau Catalog, sélectionnez la case Activer Tableau Catalog.

Lorsque votre site Tableau Cloud possède Data Management, le contenu existant sur votre site Tableau Cloud est indexé. La durée nécessaire à l’indexation du contenu dépend de la quantité de contenu. Après l’indexation initiale du contenu, Catalog surveille le contenu nouvellement publié et les autres modifications apportées aux ressources et poursuit l’indexation en arrière-plan.

Si votre site est rétrogradé au niveau Standard, Catalog est désactivé.

## Résolution des problèmes de Catalog

Vous-même ou vos utilisateurs pouvez rencontrer l’un des problèmes suivants lors de l’utilisation de Catalog.

#### Messages en cas de dépassement de limite de délai d’expiration et de limite de nœud

Pour éviter que les tâches Catalog susceptibles de renvoyer un grand nombre de résultats n’accaparent toutes les ressources système de , Catalog implémente à la fois des limites de délai d’expiration et de nombre de nœuds.

- **Limite de délai d’expiration**
    
    Lorsque des tâches Catalog atteignent la limite de délai d’expiration, vous-même et vos utilisateurs voyez s’afficher le message suivant :
    
    « _Affichage de résultats partiels, dépassement du délai de demande. Veuillez réessayer ultérieurement. »_ ou TIME\_LIMIT\_EXCEEDED
- **Limite de nombre de nœuds**
    
    Lorsque les tâches Catalog atteignent la limite de nombre de nœuds, vous-même et vos utilisateurs voyez s’afficher le message suivant :
    
    NODE\_LIMIT\_EXCEEDED