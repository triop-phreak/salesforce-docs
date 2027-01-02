---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb23a8f057e4471c380069a1c574246d22cbbd780fbf72a2811f29b4f9912fd5
title: Migrer des sources de données, des classeurs et des flux Tableau Prep vers Tableau Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/migration/cloud_migration_part3.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23e178ea2e7904970b73d3d96b6cd1d856c6ecb69b5d7aa8bffdc9f03150499f
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Migrer des sources de données, des classeurs et des flux Tableau Prep vers Tableau Cloud

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud.](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm) Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Pour de nombreuses organisations effectuant une migration manuelle, il peut être judicieux de demander aux utilisateurs (ou à un sous-ensemble d’utilisateurs) de migrer le contenu qu’ils connaissent bien vers le nouveau site Tableau Cloud. Les étapes de la migration de contenu décrites dans cette rubrique peuvent être effectuées par les utilisateurs (ayant un rôle Creator) de votre organisation.

## Avant de commencer

Avant d’entreprendre une migration de contenu, nous vous conseillons une fois de plus de dresser un inventaire complet et de procéder au nettoyage complet de votre environnement Tableau Server existant. Consultez [Nettoyage : êtes-vous satisfait de votre contenu?](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part1.htm#Cleaning)

**Gardez les lumières de Tableau Server allumées!** Au cours de votre processus de migration, veillez à ce que l’ensemble du contenu et des processus métier restent opérationnels dans votre système Tableau Server. Ne mettez pas votre environnement Tableau Server hors service avant d’avoir vérifié et validé que votre contenu et vos procédures ont été correctement migrés vers Tableau Cloud.

## Étape 1 : Créer des projets pour votre site avec une stratégie d’accès minimum

Nous vous recommandons de configurer votre nouveau site Tableau Cloud avec une stratégie d’accès minimum. Vous devez savoir qu’un utilisateur peut commencer à accéder au contenu de la plate-forme aussitôt qu’il est ajouté à Tableau Cloud.

Avant de commencer, nous vous recommandons de consulter la section [Démarrage rapide : Autorisations](https://help.tableau.com/current/online/fr-ca/qs_permissions.htm) pour vous rappeler la façon dont les autorisations interagissent et héritent dans Tableau. Si ces concepts vous sont familiers dans le contexte de Tableau Server, vous pouvez vous lancer. Les autorisations Tableau Cloud utilisent la même logique que celle de Server.

Suivez les étapes ci-après pour configurer des projets avec une stratégie d’accès minimum.

1. Configurez des [autorisations de modèle](https://help.tableau.com/current/online/fr-ca/permissions_capabilities.htm) sur le projet par défaut avant de créer d’autres projets.
2. Supprimez les autorisations pour le groupe Tous les utilisateurs. En cochant l’option Supprimer tous les utilisateurs, les projets sont configurés avec des autorisations explicites pour les utilisateurs qui doivent accéder au contenu.
3. [Créer des groupes](https://help.tableau.com/current/online/fr-ca/to_add_users_groups.htm). Les groupes simplifient la gestion des autorisations à mesure que votre organisation et/ou votre contenu évolue.

Pour en savoir plus sur les autorisations de projet, consultez [Utiliser les projets pour gérer l’accès au contenu](https://help.tableau.com/current/online/fr-ca/projects.htm).

## Étape 2 : Ajouter des utilisateurs avec des rôles Creator

Après avoir configuré la stratégie d’accès minimum, vous pouvez ajouter tous les utilisateurs qui migreront du contenu. Si vous ne comptez pas sur les utilisateurs pour migrer le contenu, vous pouvez les ajouter à un stade ultérieur du processus. Consultez [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part5.htm).

Suivez les instructions suivantes pour ajouter des utilisateurs ayant le rôle Creator :

- Passez en revue les rôles sur le site : [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-ca/users_site_roles.htm).
- Vous pouvez [ajouter des utilisateurs manuellement](https://help.tableau.com/current/online/fr-ca/sites_addusers.htm) ou [les importer à l’aide d’un fichier CSV](https://help.tableau.com/current/online/fr-ca/users_import.htm).
- Après avoir ajouté des utilisateurs et défini leurs rôles, ajoutez-les aux groupes concernés que vous avez définis à l’étape précédente.

## Étape 3 : Migrer des sources de données publiées

Si plusieurs classeurs utilisent une seule source de données publiée, vous ne devez migrer la source de données publiée qu’une seule fois.

1. Sur Tableau Desktop, connectez-vous à votre environnement Tableau Server, accédez au(x) classeur(s) que vous souhaitez migrer, puis cliquez sur Télécharger.
2. Dans le menu Données de Tableau Desktop, sélectionnez la source de données, sélectionnez Créer une copie locale, puis enregistrez la copie locale de la source de données.
3. À partir d’une feuille, sélectionnez Données > Remplacer la source de données. Saisissez les options suivantes :
    
    - Actuelle: la copie locale actuelle Remplacement : la copie locale que vous avez sauvegardée
    - Dans le volet Données, cliquez avec le bouton droit sur la source de données publiée d’origine, puis sélectionnez Fermer.
4. Sélectionnez Serveur puis cliquez sur Se déconnecter.
5. Sélectionnez la source de données dans le menu Données, puis sélectionnez Publier sur Serveur.
6. Dans Tableau Desktop, connectez-vous à Tableau Cloud, puis publiez la source de données.
7. Si nécessaire, programmez une actualisation de cette source de données dans Tableau Cloud. Pour plus d’information, consultez [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part4.htm).

Si la récente source de données publiée est la seule source de données du classeur, suivez les deux étapes suivantes pour publier également le classeur. Si le classeur comporte plusieurs sources de données publiées, passez à l’étape suivante.

1. Lors de la publication de la source de données, prenez le soin de cocher l’option Mettre à jour le classeur pour utiliser la source de données publiée.
2. Sélectionnez Serveur > Publier le classeur pour publier le classeur sur Tableau Cloud.

## Étape 4 : Migrer des classeurs avec plusieurs sources de données publiées

Répétez le processus suivant pour toutes les sources de données publiées que vous souhaitez migrer vers Tableau Cloud.

1. Sur Tableau Desktop, connectez-vous à votre environnement Tableau Server, accédez à la source de données publiée que vous souhaitez migrer, puis cliquez sur Télécharger.
2. Le fichier s’ouvre dans Tableau Desktop. Dans le menu Données de Tableau Desktop, sélectionnez la source de données, sélectionnez Créer une copie locale, puis enregistrez la copie locale de la source de données.
3. Dans le volet Données, cliquez avec le bouton droit sur la source de données publiée d’origine, puis sélectionnez Fermer.
4. Répétez les étapes 2 à 3 pour toutes les sources de données publiées dans le classeur.
5. Sélectionnez Serveur puis cliquez sur Se déconnecter.
6. À partir d’une feuille, sélectionnez Données > Remplacer la source de données. Saisissez les options suivantes :
    
    - Actuelle : la copie locale actuelle
    - Remplacement : la copie locale que vous avez sauvegardée
7. Après avoir remplacé toutes les sources de données publiées, sélectionnez Sélectionner > Publier le classeur pour publier le classeur sur Tableau Cloud.

Si le classeur comporte également une source de données intégrée nécessitant Tableau Bridge, ces sources de données doivent être publiées séparément, comme lors de la migration. Consultez [Publier une source de données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources.htm).

## Étape 5 : Migrer des classeurs avec des sources de données intégrées

1. Sur Tableau Desktop, connectez-vous à votre environnement Tableau Server, accédez au(x) classeur(s) que vous souhaitez migrer, puis cliquez sur **Télécharger**.
2. Sélectionnez **Serveur** puis cliquez sur **Se déconnecter**.
3. Sélectionnez **Serveur**, puis cliquez sur **Se connecter** pour vous connecter à Tableau Cloud.
4. Si la source de données intégrée nécessite Tableau Bridge dans le cadre d’une actualisation automatique et qu’il s’agit d’un **fichier** (tels que .cvs et .xlsx), suivez les instructions de l’article [Publier des données sur site (Tableau Cloud uniquement)](https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources.htm#publish-onpremises-data-tableau-cloud-only).
5. Si la source de données ne nécessite pas Tableau Bridge **ou** qu’il ne s’agit pas d’un fichier, **sélectionnez Serveur > Publier un classeur**.

## Étape 6 : Migrer des flux Tableau Prep

Pour toutes les données du nuage accessibles au public, vous devrez peut-être activer Tableau Cloud pour les interroger. Pour activer la connectivité, consultez [Autoriser l’accès aux données dans le nuage publiées sur Tableau Cloud](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/fr-ca/publish_tableau_online_ip_authorization.htm).

Répétez la procédure suivante pour tous les flux Tableau Prep publiées que vous souhaitez migrer vers Tableau Cloud. Exécutez cette procédure sur un ordinateur qui exécute [Tableau Prep Builder](https://www.tableau.com/fr-ca/products/prep/download).

1. Connectez-vous à votre environnement Tableau Server, accédez au flux que vous souhaitez migrer, puis cliquez sur Télécharger.
2. Le flux s’ouvrira dans Tableau Prep Builder :
    1. Si le flux se connecte à au moins une source de données publiée, vous serez automatiquement invité à vous connecter à votre serveur. Si vous ne recevez pas automatiquement une invite de connexion, dans le menu du haut, sélectionnez Serveur > Se connecter et connectez-vous à Tableau Server.
    2. Accédez à partir du menu du haut et sélectionnez Serveur. Dans Connecté à l’URL du serveur, cliquez sur Se déconnecter.
    3. Si le flux se connecte à au moins une source de données publiée, l’avertissement ci-après apparaît :  
        ![](/tableau/current/fr-ca/guides/migration/fr-ca/Img/prep-migrate_583x269.png)
    4. Cliquez sur Se déconnecter.
3. Accédez au menu du haut et sélectionnez Serveur > Se connecter > Connexion rapide à Tableau Cloud pour vous connecter à Tableau Cloud.
4. Si le flux ne contient pas la moindre source de données publiée, passez à l’étape suivante. Si le flux se connecte à au moins une source de données publiée
    1. Ouvrez le volet Connexions et connectez-vous à la nouvelle version de la source de données publiée sur Tableau Cloud.
    2. Faites glisser et déposer la nouvelle connexion pour remplacer l’étape de saisie existante de la source de données publiée Tableau Server.
    3. Dans le menu contextuel Connexions, cliquez avec le bouton droit sur la connexion existante et supprimez la source de données publiée de Tableau Server.
    4. Répétez les étapes pour toutes les autres sources de données publiées connectées dans le flux.
5. Si votre flux génère une ou plusieurs sources de données publiées, accédez aux étapes de sortie et mettez-les à jour pour référencer la nouvelle source de données publiée sur Tableau Cloud.
    - Répétez les étapes pour toutes les autres sources de données publiées générées dans le flux.
6. Une fois toutes les sources de données publiées remplacées, sélectionnez Serveur \> Publier le flux ou cliquez sur le bouton Publier dans le coin supérieur droit pour publier le flux sur Tableau Cloud.

## Flux de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part1.htm)
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2.htm)
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2-5.htm)
4. **Vous êtes dirigé(e) ici** : Migrer des sources de données, des classeurs et des flux vers Tableau Cloud
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part4.htm)
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part5.htm)
7. [Ajouter les utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part6.htm)
8. [Liste de contrôle pour la migration de l’utilisateur final](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part7.htm)