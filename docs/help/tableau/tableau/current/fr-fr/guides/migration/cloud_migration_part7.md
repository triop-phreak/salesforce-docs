---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 030fb3e8d8e046598421268e8989f86c7574f6b3890d48fcd2779fc7db08050c
title: Liste de contrôle pour la migration des utilisateurs
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b010b804ee20caf8fb75f57e47477b3ba6861811fd418cf1234b296365feb31
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Liste de contrôle pour la migration des utilisateurs

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm). Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Bienvenue dans Tableau Cloud !

Vous êtes ici car votre administrateur Tableau a récemment migré votre environnement Tableau Server vers [Tableau Cloud](https://online.tableau.com/), la plate-forme d’analytique entièrement gérée de Tableau.

Dans le cadre de votre migration, les tâches suivantes ne prendront que quelques minutes de votre temps pour garantir une transition en douceur vers Tableau Cloud. Si vous utilisiez l’une des fonctionnalités ci-dessous sur Tableau Server, elles devront être recréées sur Tableau Cloud. Consultez cette liste pour comprendre quelles fonctionnalités doivent être recréées et suivez les étapes indiquées.

Travaillez avec votre administrateur Tableau pour accéder à la fois à Tableau Server et à Tableau Cloud pendant que vous migrez ces éléments.

- **Actions d’URL** : vous devrez mettre à jour les actions d’URL provenant de Tableau Server afin qu’elles pointent vers les URL de Tableau Cloud, ou vous pouvez utiliser des variables de champ mises à jour. Consultez la section [Actions d’URL](https://help.tableau.com/current/pro/desktop/fr-fr/actions_url.htm).
- **Abonnements** : vous devrez vous réabonner aux vues, aux classeurs et aux flux sur le site Tableau Cloud. Voir [Créer un abonnement à une vue ou à un classeur.](https://help.tableau.com/current/online/fr-fr/subscribe_user.htm)
- **Vues personnalisées** : une vue personnalisée est une copie d’une vue avec application de vos sélections et filtres. Vous devrez réappliquer les vues personnalisées sur votre site Tableau Cloud. Voir [Utiliser des vues personnalisées.](https://help.tableau.com/current/pro/desktop/fr-fr/customview.htm)
- **Sécurité au niveau des lignes** : les noms d’utilisateurs et de groupes peuvent changer lors d’une migration. Si vous avez utilisé des groupes et des noms d’utilisateur dans des solutions de sécurité au niveau des lignes dans les stratégies de données, sources de données ou classeurs Tableau, vous devrez les mettre à jour après une migration.
- **Loupes Parlez aux données** : vous devrez reconfigurer les loupes Parlez aux données sur Tableau Cloud. Voir [Créer des loupes qui adaptent Parlez aux données à des publics spécifiques](https://help.tableau.com/current/pro/desktop/fr-fr/ask_data_lenses.htm).
- **Favoris** : vous devez recréer vos favoris. Vous pouvez ajouter tout type de contenu à vos favoris, à l’exception des sources de données intégrées. Voir [Marquer les favoris](https://help.tableau.com/current/pro/desktop/fr-fr/favorites.htm).
- **Collections** : les utilisateurs devront recréer les collections dans Tableau Cloud.
- **Paramètres du compte utilisateur** : mettez à jour vos paramètres de messagerie et les options de l’interface utilisateur. Voir [Modifier vos paramètres de compte](https://help.tableau.com/current/pro/desktop/fr-fr/useracct.htm).
- **Informations d’identification enregistrées pour les sources de données** : vous devez mettre à jour l’ensemble des sources de données et des flux qui incluaient auparavant vos informations d’identification enregistrées. Voir [Gérer les informations d’identification enregistrées pour les connexions de données](https://help.tableau.com/current/pro/desktop/fr-fr/manage_stored_credentials.htm).
- **Webhooks** : vous devez recréer des Webhooks sur Tableau Cloud. Voir [Webhooks Tableau](https://help.tableau.com/current/developer/webhooks/fr-fr/index.html).
- **Solutions d’intégration** : si les vues Tableau Server sont intégrées dans d’autres applications, ces solutions devront être mises à jour pour utiliser les configurations Tableau Cloud. Cela inclut, mais sans s’y limiter, l’URL de l’élément de contenu, la manière dont la page Web interagit avec les éléments et l’authentification à la visualisation.
- **Extensions de tableau de bord** : selon le cas d’utilisation, vous devrez peut-être adapter les extensions de tableau de bord au nouvel environnement Tableau Cloud. Voir [Extensions de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_extensions.htm). Votre administrateur Tableau peut avoir besoin de [configurer la prise en charge des extensions de tableau de bord sur votre site Cloud](https://help.tableau.com/current/online/fr-fr/dashboard_extensions_server.htm).
- **Data Management** : si votre organisation dispose des fonctionnalités Data Management (soit via un module Data Management précédemment acheté, soit en achetant Tableau Enterprise), vous devez mettre à jour les avertissements sur la qualité des données et les descriptions des champs. Voir [Connexions virtuelles et politiques des données.](https://help.tableau.com/current/online/fr-fr/dm_vconn_overview.htm)

## Workflow de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part1.htm)
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2.htm)
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part3.htm)
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part4.htm)
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part5.htm)
7. [Ajouter des utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part6.htm)
8. **Vous êtes à cette étape** : Liste de contrôle pour la migration des utilisateurs