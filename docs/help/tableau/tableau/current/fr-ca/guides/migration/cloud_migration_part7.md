---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7341763b7062b5ffeead85a4151faaaf3a98df183c10c6299d4c6d0fbbca67eb
title: Liste de contrôle pour la migration de l’utilisateur final
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da22c7b1825b1216157918e6ba8a88f75d42c0e84379839d851692458df5ff4d
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Liste de contrôle pour la migration de l’utilisateur final

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud.](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm) Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Bienvenue sur Tableau Cloud!

Vous êtes ici car votre administrateur Tableau a récemment migré votre environnement Tableau Server vers [Tableau Cloud](https://online.tableau.com/), la plateforme d’analyse entièrement gérée de Tableau.

Dans le cadre de votre migration, les tâches suivantes nécessitent quelques minutes de votre temps pour garantir une transition en douceur vers Tableau Cloud. Si vous utilisiez l’une des fonctionnalités ci-dessous sur Tableau Server, elles devront être recréées sur Tableau Cloud. Consultez cette liste pour comprendre quelles fonctionnalités doivent être recréées et suivez les étapes fournies pour le faire!

Travaillez avec votre administrateur Tableau pour accéder à la fois à Tableau Server et à Tableau Cloud pendant que vous migrez ces éléments.

- **Actions d’URL** : vous devrez mettre à jour les actions d’URL provenant de Tableau Server afin qu’elles pointent vers les URL de Tableau Cloud, ou vous pouvez utiliser des variables de champ mises à jour. Consultez [Actions URL](https://help.tableau.com/current/pro/desktop/fr-ca/actions_url.htm).
- **Abonnements** : vous devrez vous réabonner aux vues, aux classeurs et aux flux sur le site Tableau Cloud. Consultez [Créer un abonnement à une vue ou à un classeur](https://help.tableau.com/current/online/fr-ca/subscribe_user.htm).
- **Vues personnalisées** : Une vue personnalisée est une vue dans laquelle vos sélections et filtres sont appliqués. Vous devrez réappliquer les vues personnalisées sur votre site Tableau Cloud. Consultez [Utiliser des vues personnalisées](https://help.tableau.com/current/pro/desktop/fr-ca/customview.htm).
- **Sécurité au niveau des lignes** : Les noms d’utilisateurs et de groupes peuvent changer lors d’une migration. Si vous avez utilisé des groupes et des noms d’utilisateur dans les solutions de sécurité au niveau des lignes dans les stratégies de données, sources de données ou classeurs Tableau, v vous devez les mettre à jour après la migration.
- **Loupes Parlez aux données** : vous devrez reconfigurer les loupes Parlez aux données sur Tableau Cloud. Consultez [Créer des loupes qui adaptent Parlez aux données à des publics spécifiques](https://help.tableau.com/current/pro/desktop/fr-ca/ask_data_lenses.htm).
- **Favoris** : vous devez recréer vos favoris. Vous pouvez ajouter tout type de contenu à vos favoris, à l’exception des sources de données intégrées. Consultez [Marquer les favoris](https://help.tableau.com/current/pro/desktop/fr-ca/favorites.htm).
- **Collections** : Les utilisateurs devront recréer les collections dans Tableau Cloud.
- **Paramètres du compte utilisateur** : mettez à jour vos paramètres de messagerie et les options de l’interface utilisateur. Consultez [Gérer vos paramètres de compte](https://help.tableau.com/current/pro/desktop/fr-ca/useracct.htm).
- **Informations d’identification enregistrées pour les sources de données** : vous devez mettre à jour toutes les sources de données et tous les flux qui incluaient auparavant vos informations d’identification enregistrées. Consultez [Gérer les informations d’identification enregistrées pour les connexions de données](https://help.tableau.com/current/pro/desktop/fr-ca/manage_stored_credentials.htm).
- **Webhooks** : vous devez recréer des Webhooks sur Tableau Cloud. Consultez [Webhooks Tableau](https://help.tableau.com/current/developer/webhooks/fr-ca/index.html).
- **Solutions d’intégration** : si les vues Tableau Server sont intégrées dans d’autres applications, ces solutions devront être mises à jour pour utiliser les configurations Tableau Cloud. Cela inclut, mais sans s’y limiter, l’URL de l’élément de contenu, la manière dont la page Web interagit avec les éléments et l’authentification à la visualisation.
- **Extensions de tableau de bord** : selon le cas d’utilisation, les extensions de tableau de bord peuvent devoir être adaptées au nouvel environnement Tableau Cloud. Consultez [Extensions de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard_extensions.htm). Votre administrateur Tableau peut avoir besoin de [configurer la prise en charge des extensions de tableau de bord sur votre site Cloud](https://help.tableau.com/current/online/fr-ca/dashboard_extensions_server.htm).
- **Gestion des données** : Si votre organisation dispose de fonctionnalités de gestion des données (par Data Management acheté préalablement ou par l’achat de Tableau Enterprise), vous devez mettre à jour les avertissements sur la qualité des données et les descriptions des champs. Consultez [Connexions virtuelles et stratégies de données](https://help.tableau.com/current/online/fr-ca/dm_vconn_overview.htm).

## Flux de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part1.htm)
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2.htm)
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux Tableau Prep vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part3.htm)
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part4.htm)
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part5.htm)
7. [Ajouter les utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part6.htm)
8. **Vous êtes ici** : Liste de contrôle de la migration des utilisateurs