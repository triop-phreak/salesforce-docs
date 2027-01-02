---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 227a2ed97eeea397a9d6dc711c24e4724cebf00ec1b3257d1bdc0cffa6f3141c
title: À propos de Gestion des données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 377f781de52a2773ede7d2ec6d90f4b9f654110a5492aca8831fadba6c5663d2
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# À propos de Gestion des données

**Important :** À compter du 16 septembre 2024, la fonctionnalité de gestion des données ne sera plus vendu en tant qu’option complémentaire indépendante. Les fonctionnalités de Gestion des données sont disponibles uniquement si vous avez déjà acheté Gestion des données ou si vous achetez certaines éditions de licence : Tableau Enterprise, Tableau Cloud+ ou l’offre groupée Tableau+ (disponible pour Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponible pour Tableau Server).

Gestion des données est un ensemble de fonctions et de fonctionnalités qui aide les clients à gérer le contenu et les actifs de données Tableau dans leur environnement Tableau Server ou Tableau Cloud.

Tableau Prep Conductor est disponible depuis Tableau Server 2019.1 et Tableau Cloud 2019.3 pour programmer et surveiller les flux.

À partir de la version 2019.3 de Tableau, Tableau Catalog est inclus dans Gestion des données, ce qui met à votre disposition toute une gamme de fonctionnalités supplémentaires dans l’espace de gestion des données.Vous pouvez utiliser Tableau Catalog pour découvrir les données, conserver les ressources de données, communiquer la qualité des données, effectuer une analyse d’impact et tracer le lignage des données utilisées dans le contenu Tableau.

À partir de la version 2021.4 de Tableau, davantage de fonctionnalités de gouvernance et de sécurité sont ajoutées au Gestion des données : connexions virtuelles et stratégies de données.À l’aide de l’éditeur de connexion virtuelle, vous pouvez créer :

- Des connexions virtuelles qui fournissent un point d’accès central partageable aux données.
- Des stratégies de données pour appliquer la sécurité au niveau des lignes au niveau de la connexion.

## Fonctionnalités de Gestion des données

Le tableau suivant répertorie les fonctionnalités de Gestion des données, notamment Tableau Catalog, Tableau Prep Conductor, les connexions virtuelles et les stratégies de données.

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>Fonctionnalité</strong></th><th colspan="2">Description</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/dm_perms_assets.htm#perms" class="xref">Autorisations pour les métadonnées</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> vous permet de contrôler qui peut voir et gérer les ressources externes et quelles métadonnées sont affichées par lignage en définissant les autorisations.</td></tr><tr><td>Expérience de connexion élargie&nbsp;: découverte des données</td><td colspan="2">Que vous créiez vos vues sur le Web ou dans <a href="https://help.tableau.com/current/pro/desktop/fr-ca/examples_tableauserver.htm" target="_blank">Tableau Desktop</a>, vous pouvez désormais rechercher et vous connecter à des bases de données et des tables spécifiques utilisées par les sources de données publiées et les classeurs sur votre site <a href="https://help.tableau.com/current/server/fr-ca/creator_connect.htm" target="_blank">Tableau Server</a> ou <a href="https://help.tableau.com/current/online/fr-ca/creator_connect.htm" target="_blank">Tableau Cloud</a>.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/fr-ca/search.htm">Recherche étendue</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> étend la recherche pour inclure des résultats basés sur des colonnes, des bases de données et des tables.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/fr-ca/tags.htm" target="_blank">Ajouter des balises aux ressources externes</a></td><td colspan="2">Vous pouvez catégoriser les éléments dans Tableau Server et Tableau Cloud avec des balises, ce qui aide les utilisateurs à filtrer les ressources externes (bases de données, fichiers, tables et colonnes).</td></tr><tr><td><a href="https://help.tableau.com/current/server/fr-ca/datasource_certified.htm" target="_blank">Certifier les bases de données et les tables</a></td><td colspan="2">Aidez les utilisateurs à trouver des données fiables qui répondent aux normes que vous avez fixées en certifiant les bases de données et les tables.</td></tr><tr><td><a href="https://help.tableau.com/current/server/fr-ca/dm_dqw.htm">Configurer des avertissements sur la qualité des données</a></td><td colspan="2">Vous pouvez configurer des avertissements sur la qualité des données pour alerter les utilisateurs en cas de problèmes de qualité des données, par exemple des données périmées ou obsolètes.</td></tr><tr><td><a href="https://help.tableau.com/current/server/fr-ca/dm_lineage.htm" target="_blank">Analyse de ligage et d’impact</a></td><td colspan="2">L’outil Lignage permet de retrouver la source de vos données.Vous pouvez l’utiliser pour analyser l’impact des modifications apportées à vos données, identifier les utilisateurs susceptibles d’être touchés, et <a href="https://help.tableau.com/current/server/fr-ca/dm_lineage.htm#email" target="_blank">envoyer un courriel aux propriétaires</a> d’un classeur, d’une source de données ou d’un flux, ou contacts pour une base de données ou une table, à propos des mises à jour liées aux données.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/fr-ca/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">Détails des données</a></td><td colspan="2">Aidez les utilisateurs à mieux comprendre une visualisation publiée en voyant des informations sur les données utilisées.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/fr-ca/qs_content_page.htm#add-or-edit-descriptions">Ajouter des descriptions aux ressources</a></td><td colspan="2">Aidez les utilisateurs à trouver les données qu’ils recherchent en ajoutant des descriptions aux bases de données, aux tables et aux colonnes.</td></tr><tr><td rowspan="3">Ressources développeurs</td><td><a href="https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_metadata.htm" target="_blank">Méthodes de métadonnées de l’API REST de Tableau</a></td><td>Ajoutez, mettez à jour et supprimez des ressources externes de façon programmatique. Ajoutez des métadonnées supplémentaires au contenu Tableau et aux ressources externes comme les descriptions.</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/fr-ca/index.html" target="_blank">API de métadonnées Tableau</a></td><td><p>Interrogez de manière programmatique les métadonnées du contenu publié sur Tableau Server ou Tableau Cloud.Mettez à jour de manière programmatique certaines métadonnées en utilisant les <a href="https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_metadata.htm" target="_blank">methodes de métadonnées</a> dans l’API REST de Tableau Server.</p><p>(Remarque&nbsp;: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> nécessite <span class="mc-variable Variables.DM_sku variable">Gestion des données</span> pour accéder à l’API de métadonnées, contrairement à <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>.Cette exigence existe depuis la version d’octobre&nbsp;2026 de Tableau Cloud.Si vous utilisiez l’API de métadonnées sans <span class="mc-variable Variables.DM_sku variable">Gestion des données</span> à ce moment-là, vous pourrez continuer à le faire jusqu’en juin&nbsp;2027.)</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/fr-ca/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>Explorez et testez les requêtes par rapport au schéma d’API de métadonnées à l’aide d’un outil interactif intégré dans le navigateur (GraphiQL).</p><p>(Remarque&nbsp;: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> nécessite <span class="mc-variable Variables.DM_sku variable">Gestion des données</span> pour accéder à GraphiQL, contrairement à <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>.Cette exigence existe depuis la version d’octobre&nbsp;2026 de Tableau Cloud.Si vous utilisiez l’API de métadonnées sans <span class="mc-variable Variables.DM_sku variable">Gestion des données</span> à ce moment-là, vous pourrez continuer à le faire jusqu’en juin&nbsp;2027.)</p></td></tr></tbody></table>

### Tableau Prep Conductor

| Fonctionnalité | Description |
| --- | --- |
| Programmer des tâches de flux dans l’aide de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_conductor_online_schedule_flow_task.htm) ou [Tableau Serveur](https://help.tableau.com/current/server/fr-ca/prep_conductor_schedule_flow_task.htm). | Vous pouvez créer des tâches de flux programmées pour exécuter un flux à un moment précis ou de manière récurrente. |
| [Surveiller l’état et les performances des flux](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_monitor_flow.htm) | Configurer des notifications par courriel au niveau du site ou du serveur lorsque les flux échouent, afficher et reprendre les tâches de flux suspendues, et afficher les erreurs et les alertes. |
| [Vues administratives pour les flux](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_admin_views.htm) | Utilisez les vues administratives pour surveiller les activités liées aux flux, l’historique des performances et l’espace disque utilisé au niveau du serveur ou du site. |
| API REST de Tableau - [Méthodes de flux](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_flow.htm) | Planifiez les flux de manière programmatique. |

### Connexions virtuelles et stratégies de données

| Fonctionnalité | Description |
| --- | --- |
| [Créer une connexion virtuelle](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_create_conn.htm) | Un type de contenu Tableau qui vous permet de créer une connexion partageable et réutilisable aux données organisées. |
| [Créer une stratégie de données pour la sécurité au niveau des lignes](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_create_rlspolicy.htm) | Utilisez l’éditeur de connexion virtuelle pour créer des stratégies de données avec des conditions de stratégie qui appliquent la sécurité au niveau des lignes aux données au niveau de la connexion. |
| [Tester la sécurité au niveau de la ligne avec l’aperçu en tant qu’utilisateur](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_test_preview.htm) | Testez la stratégie de données avec Aperçu en tant qu’utilisateur pour vous assurer que les utilisateurs ne peuvent voir que leurs données. |
| [Planifier des actualisations d’extraits pour une connexion virtuelle](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_extract.htm) | Créez une planification d’actualisation d’extrait pour les tables de votre connexion, en vous assurant que les données sont actualisées pour tout contenu utilisant cette connexion virtuelle. |

## Autres articles de cette section