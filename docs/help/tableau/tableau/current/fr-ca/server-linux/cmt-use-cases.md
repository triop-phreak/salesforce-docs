---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 108ee5823b7067302d5c11e990e3e5f4a6274e7d3339bed7984f55f0b11003c6
title: Cas d’utilisation de Tableau Content Migration Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cmt-use-cases.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cmt-use-cases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d2a2e76045735588b96b1c3d5989aaf4ff6f7e28ec8cb1b11a342e192c833bc
description: Explore Content Migration Tool use cases like content promotion, customization, and maintenance.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Cas d’utilisation de Tableau Content Migration Tool

Tableau Content Migration Tool, comme son nom l’indique, est principalement utilisé pour déplacer le contenu de Tableau Server d’un site vers un autre. L’outil contient également de nombreuses fonctionnalités qui le rendent fort utile pour plusieurs tâches liées à la migration de contenu et à la maintenance.

**Remarque :** dans de nombreux cas d’utilisation, nous appliquons le terme migration pour décrire le déplacement du contenu d’un environnement, d’un site ou d’un projet vers un autre. Toutefois, techniquement, Content Migration Tool copie le contenu et ne supprime pas et n’archive pas automatiquement le contenu original ou source.

Les renseignements ci-dessous décrivent certains cas d’utilisation courants où vous pouvez utiliser le Content Migration Tool.

## Promotion du contenu

Vous pouvez utiliser Content Migration Tool pour créer un contenu pour des sites de développement et effectuer des migrations de routine pour promouvoir le contenu sur des environnements intermédiaires ou de production.

Procédez comme suit pour promouvoir le contenu sur des environnements de production :

1. **Créez un plan** et sélectionnez le site utilisé pour le développement comme source et le site intermédiaire ou de production comme destination. Pour plus d’informations, consultez Créer un plan dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-1-start).
    
    Si vous migrez vos classeurs entre deux projets sur le même site, vos identifiants de connexion pour les sites source et de destination peuvent être très similaires ou identiques. Dans ce scénario, nous vous recommandons d’utiliser des jetons d’accès personnels pour rendre la connexion plus réutilisable. Pour plus d’informations, consultez [Jetons d’accès personnels](https://help.tableau.com/current/server-linux/fr-ca/security_personal_access_tokens.htm).
2. **Sélectionnez le contenu** à migrer depuis votre site source. Vous pouvez sélectionner des projets entiers, des classeurs et des sources de données spécifiques et des autorisations utilisateur. Pour plus d’informations, consultez Planification dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-2-planning).
3. Si vous devez apporter **des modifications ou des transformations** au contenu au cours de cette migration, vous pouvez également le configurer dans le plan. Cette opération est appelée **Mappage**. Voici les types de mappage que vous pouvez effectuer :
    
    - **Modifications apportées aux classeurs :** incluent le renommage des classeurs et la modification du projet de destination. Pour une liste complète des transformations de classeurs, consultez [Plans de migration : Classeurs](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_workbooks.htm).
        
        ![Un menu déroulant dans la fenêtre Migration qui répertorie les options permettant de renommer les classeurs, les projets, les préfixes et les suffixes.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-workbook-mapping-options.png)
    - **Modifications apportées aux sources de données :** incluent le remplacement des noms de table ou de schéma, les formules de calcul des paramètres et la définition de l’information de connexion. Pour une liste complète des transformations de sources de données, consultez [Plans de migration : Classeurs](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_workbooks.htm#step-3-workbook-transformations) (sources de données intégrées) et [Plans de migration : Sources de données publiées](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_datasources.htm#step-3-data-source-transformations) (sources de données publiées).
        
        ![Le menu déroulant Ajouter une transformation pour les transformations de source de données.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-datasource-mapping-options.png)
    - **Modifications apportées aux utilisateurs:** incluent les modifications de nom de domaine, d’utilisateur et de groupe dans la destination.
4. Une fois prêt, cliquez sur **Exécuter la migration** pour terminer la phase de planification et vous préparer à exécuter votre plan.
5. **Pour programmer** cette exécution régulièrement, vous pouvez la [scripter en tant que travail](https://help.tableau.com/current/server-linux/fr-ca/cmt-scripting_migration_example.htm) à l’aide de l’utilitaire d’exécution de Content Migration Tool et la programmer. Pour plus d’information sur l’utilisation de l’utilitaire d’exécution de Content Migration Tool, consultez [Utilisation de l’utilitaire d’exécution de console Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/fr-ca/cmt-deployment_console_runner.htm).

## Adapter le contenu pour les clients

Lorsque vous travaillez dans un scénario de conseil, vous pouvez personnaliser le contenu pour chacun de vos clients à l’aide de Content Migration Tool. Chaque classeur fonctionne comme un modèle pour votre plan de migration, vous permettant d’appliquer le style (texte, images, etc.) et de remplacer les sources de données pour des clients spécifiques.

**Procédez comme suit pour personnaliser le contenu pour vos clients :**

1. **Créez un plan** et sélectionnez le site de production comme source, et le site client comme destination. Pour plus d’informations, consultez Créer un plan dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-1-start).
2. Dans l’étape **Classeurs** du Plan de migration, utilisez des mappages et des transformations de classeur pour personnaliser votre contenu. Vous trouverez ci-dessous deux exemples de transformations fréquemment utilisées. Pour une liste complète des transformations de classeurs, consultez [Plans de migration : Classeurs](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_workbooks.htm).
    
    - Pour personnaliser le contenu, vous pouvez utiliser les transformations Remplacer l’image et Remplacer le texte pour mettre à jour le classeur avec le nom et le logo d’une entreprise cliente.
    - En ce qui concerne les sources de données, vous pouvez utiliser les transformations Remplacer le nom de la table/du schéma ou Définir SQL personnalisé pour modifier le contenu pour votre client.
3. **Vérifiez et exécutez** le plan. Une fois prêt, cliquez sur Exécuter la migration pour terminer la phase de planification et vous préparer à exécuter votre plan.

## Migration d’environnement

Vous pouvez utiliser Content Migration Tool pour migrer du contenu entre des environnements Tableau Server.

Procédez comme suit pour migrer du contenu entre des déploiements de Tableau :

1. **Créez un plan** et **sélectionnez le site** depuis lequel vous souhaitez migrer en tant que site source. Pour plus d’informations, consultez Créer un plan dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-1-start).
2. **Sélectionnez le contenu** à migrer depuis votre site source. Vous pouvez sélectionner des projets entiers, des classeurs et des sources de données spécifiques et des autorisations utilisateur.
3. **Créez des mappages d’autorisations utilisateur** pour personnaliser et sécuriser le contenu. Pour plus d’informations, consultez [Plans de migration : autorisations et propriété](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_users.htm).
    
    ![Un menu avec des options pour la planification, le mappage et l’exécution d’une migration, avec le mappage des utilisateurs en surbrillance.](/tableau/current/fr-ca/server-linux/fr-ca/Img/cmt-user-mapping-options.png)
4. **Vérifiez et exécutez** le plan. Une fois prêt, cliquez sur Exécuter la migration pour terminer la phase de planification et vous préparer à exécuter votre plan.

> [!TIP]
> 
> **Conseils**  
> \- Avant d’effectuer une migration de l’environnement, assurez-vous de bien comprendre les [Limitations de la migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-migration_limitations.htm) en cas d’utilisation de Content Migration Tool.  
> \- Vous pouvez migrer votre contenu par étapes, tester et valider le contenu de manière itérative avant l’achèvement de la migration finale. Il n’y a pas de temps d’arrêt du serveur lorsque vous utilisez cette méthode de migration. Elle peut remplacer l’importation/exportation de site.  
> \- La migration à l’aide de Content Migration Tool ne gère pas les identifiants intégrés, les abonnements et les vues personnalisées. Ceux-ci devront être migrés manuellement.

## Partage de contenu externe

Vous pouvez utiliser Content Migration Tool pour partager un contenu interne avec des collaborateurs externes, sans les autoriser à accéder à votre site. Vous préservez ainsi la sécurité de vos données et vous ne publiez qu’une sélection de classeurs et de sources de données. Une fois le contenu partagé, les collaborateurs se connectent à leur site Tableau Server pour afficher et apporter des modifications, sans affecter le contenu stocké sur votre serveur interne.

Avant de continuer, assurez-vous que le contenu que vous partagez est compatible entre le site interne (source) et le site externe (de destination). Le site externe doit exécuter la même version de Tableau que le site interne ou une version ultérieure. Pour plus d’information sur la compatibilité, consultez la section [Rendre les classeurs compatibles entre les versions](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_compatibility.htm) dans l’aide de Tableau Desktop.

**Procédez comme suit pour partager un contenu en externe :**

1. **Travaillez avec** l’administrateur du site externe pour déterminer un compte utilisateur doté de droits de publication sur le site. Vous utiliserez ce compte utilisateur pour créer le plan de migration. Pour plus d’informations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_site_roles.htm) et [Autorisations](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm).
2. **Préparer le contenu interne**. Une meilleure pratique consiste à séparer le contenu sur le serveur interne à un projet, avec des autorisations verrouillées et des règles de gouvernance strictes. Les classeurs et les sources de données doivent être clairement étiquetés pour indiquer que le contenu est destiné à une utilisation externe. Pour plus d’informations, consultez [Utiliser des projets pour gérer l’accès au contenu](https://help.tableau.com/current/server-linux/fr-ca/projects.htm).
    
    **Remarque :** le contenu partagé avec des sites externes doit utiliser des extraits de données à moins que la source de données ne soit accessible publiquement. Pour plus d’informations sur la création d’extraits et le remplacement de sources de données, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_data.htm) et [Remplacer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_replace.htm) dans l’aide de Tableau Desktop.
    
    Si vous avez implémenté la sécurité au niveau des lignes, ces sources de données doivent être mises à jour de manière à refléter les filtres utilisateur et d’autres détails pour le site externe. Pour plus d’informations sur la sécurité au niveau des lignes, consultez [Restreindre l’accès au niveau des lignes de données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_userfilters.htm) dans l’aide de Tableau Desktop.
3. **Créez un plan** et sélectionnez le site interne comme source, et le site externe comme destination. Pour plus d’informations, consultez Créer un plan dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-1-start).
4. **Sélectionnez le contenu** à partager avec le site externe. Vous pouvez sélectionner des projets entiers, des classeurs et des sources de données spécifiques et des autorisations utilisateur.
5. **Vérifiez et exécutez** le plan. Une fois prêt, cliquez sur Exécuter la migration pour terminer la phase de planification et vous préparer à exécuter votre plan.

## Validation des migrations de bases de données

Dans ce cas d’utilisation, vous avez l’intention de valider le contenu après une migration des bases de données sous-jacentes. Un exemple de migration de base de données est le déplacement de SQL Server vers Snowflake. CMT peut vous aider à valider le contenu créé à partir des deux sources de données qui est le même avant que vous ne finalisiez votre migration, mais il ne peut pas effectuer la migration de la base de données réelle.

Utilisez les étapes suivantes pour valider les migrations de bases de données :

1. **Créez un plan** et sélectionnez le site Tableau que vous voulez utiliser comme site source. Dans cet exemple, nous décrivons une migration entre projets sur le même site Tableau, sélectionnez donc le même site comme site de destination. Pour plus d’informations, consultez Créer un plan dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-1-start).
2. **Configurez la migration** pour copier votre contenu dans un nouveau projet. Appelons le projet **source** **Projet A**, et le nouveau projet ou le projet de **destination** **Projet B**.
    - Modifications apportées aux classeurs : créez un mappage de classeur pour remplacer le Projet A par le Projet B. Pour obtenir la liste complète des transformations de classeurs, consultez [Plans de migration : Classeurs](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_workbooks.htm).
    - Modifications apportées aux sources de données : créez un mappage de source de données pour modifier le Projet A en Projet B. Pour obtenir la liste complète des transformations de source de données, consultez [Plans de migration : Sources de données publiées](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_datasources.htm).
3. **Vérifiez et exécutez** le plan. Une fois prêt, cliquez sur **Exécuter la migration** pour terminer la phase de planification et vous préparer à exécuter votre plan.
4. **Mettez à jour le contenu** du **Projet B** avec les nouvelles connexions de base de données ou remplacez les sources de données. Cela doit être fait manuellement lors de la création.
5. **Testez chaque classeur** dans le **Projet A** avec la copie dans le **Projet B** et examinez les incohérences dans les données résultant du changement de source de données.
6. Après vous être assuré que tout fonctionne comme prévu, **remplacez le contenu** du projet A par le contenu mis à jour du projet B.
    
    **Remarque :** Si le contenu existe déjà dans le projet de destination et que vous ne sélectionnez pas les options de publication Remplacer les classeurs plus récents et Remplacer les sources de données plus récentes, le contenu ne sera pas copié sur le projet de destination.

## Migration de contenu géographique

Si vous gérez un environnement multi-sites distribué géographiquement, vous aurez besoin qu’une partie de ce contenu soit un contenu partagé et accessible sur tous les serveurs. Ce cas d’utilisation décrit comment migrer le contenu entre des serveurs répartis dans différentes zones géographiques. Le serveur peut se trouver dans le même pays ou sur différents continents.

> [!TIP]
> 
> **Meilleures pratiques :**  
> \- Nous vous recommandons de hiérarchiser le contenu dont vous avez le plus besoin. Content Migration Tool ne doit pas être utilisé pour copier des environnements de serveur entiers vers plusieurs zones géographiques.  
> \- Nous recommandons de migrer le contenu dans une seule direction, c’est-à-dire principal vers secondaire. Ici, nous utilisons le terme Principal pour indiquer le site source et Secondaire pour indiquer le site de destination. Vous pouvez avoir une ou plusieurs destinations en créant des plans de migration multiples.

Procédez comme suit pour migrer entre des environnements Tableau Server qui sont répartis dans différentes zones géographiques :

1. **Créez un plan** et sélectionnez le site Primaire comme source et le site Secondaire comme destination. Pour plus d’informations, consultez Créer un plan dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-1-start).
2. **Sélectionnez le contenu** que vous souhaitez partager entre principal et secondaire.
3. **Vérifiez et exécutez** le plan. Une fois prêt, cliquez sur Exécuter la migration pour terminer la phase de planification et vous préparer à exécuter votre plan.
4. **Pour programmer** cette exécution sur une base régulière, vous pouvez la [scripter en tant que travail](https://help.tableau.com/current/server-linux/fr-ca/cmt-scripting_migration_example.htm) à l’aide de l’utilitaire d’exécution de Content Migration Tool et la programmer. Pour plus d’information sur l’utilisation de l’utilitaire d’exécution de Content Migration Tool, consultez [Utilisation de l’utilitaire d’exécution de console Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/fr-ca/cmt-deployment_console_runner.htm).
5. **Vérifiez périodiquement le contenu** de la source pour déterminer s’il faut ajouter de nouveaux éléments au plan de migration.

## Consolider les sites

Si vous devez combiner le contenu de plusieurs sites en un seul site (si, par exemple, une restructuration organisationnelle a modifié la disposition de vos sites), vous pouvez utiliser Content Migration Tool à cette fin.

**Remarque :** Avant de consolider les sites, assurez-vous de bien comprendre les limitations qui s’appliquent à la migration de contenu à l’aide de Content Migration Tool. Pour plus d’informations, consultez [Limitations de la migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-migration_limitations.htm).

Procédez comme suit pour copier tous les classeurs et sources de données d’un site à un autre :

1. Créez un plan et sélectionnez le site que vous souhaitez consolider comme site source. Pour plus d’informations, consultez Créer un plan dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-1-start).
2. Sur la page Projets source, sélectionnez Tous les projets et cliquez sur Suivant.
    
    Si un projet portant le même nom existe sur le site de destination, le contenu sera migré vers le même dossier.
3. Sur la page Options du projet, sélectionnez vos préférences pour le site de destination et cliquez sur Suivant.
    
    Si le contenu existe déjà dans le projet de destination et que vous ne sélectionnez pas l’option de remplacement, le contenu ne sera pas copié sur le projet de destination.
4. Sur l’écran Sélection de classeur, sélectionnez Tous les classeurs.
5. (Facultatif) Si vous copiez des sources de données publiées :
    
    - Dans le menu de navigation de gauche, sous Sources de données publiées, cliquez sur Sélection.
    - Sélectionnez Toutes les sources de données.
6. Cliquez sur Exécuter la migration et passez en revue le plan de migration. Une fois que vous êtes satisfait, cliquez sur Exécuter au bas de l’écran pour exécuter la migration.

Répétez l’opération jusqu’à ce que vous ayez consolidé tous les sites. Pour plus d’informations, consultez Planification dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-2-planning).

## Tâches de maintenance

Vous pouvez utiliser Content Migration Tool pour effectuer diverses tâches de maintenance.

### Balisage du contenu obsolète

Vous pouvez utiliser Content Migration Tool pour gérer l’archivage du contenu obsolète. Par exemple, vous pouvez établir un plan qui s’exécute selon un calendrier régulier pour récupérer automatiquement le contenu balisé comme contenu obsolète et le déplacer vers un projet Archive. À terme, le contenu de ce projet peut être purgé du système. Pour plus d’informations, consultez [Plans de migration : Classeurs](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_workbooks.htm).

### Restauration du contenu

Vous pouvez utiliser Content Migration Tool pour restaurer le contenu supprimé (accidentellement ou intentionnellement) de Tableau Server de production avec un contenu issu d’un serveur de sauvegarde. Le processus de restauration est simple et ne nécessite pas de temps d’arrêt, à la différence de la restauration avec un fichier de sauvegarde.

Procédez comme suit pour restaurer un contenu depuis un serveur de sauvegarde :

1. **Créez un plan** et sélectionnez l’instance de sauvegarde Tableau Server comme source, et le serveur de production comme destination. Pour plus d’informations, consultez Créer un plan dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-1-start).
2. **Sélectionnez le contenu** à restaurer depuis l’instance de sauvegarde Tableau Server.
3. **Vérifiez et exécutez** le plan. Une fois prêt, cliquez sur Exécuter la migration pour terminer la phase de planification et vous préparer à exécuter votre plan.
4. **Vérifiez le contenu** sur le serveur de production.

### Sauvegarde partielle

Après avoir créé votre environnement de sauvegarde Tableau Server, vous pouvez utiliser Content Migration Tool pour transférer le nouveau contenu de l’environnement de production vers l’environnement Tableau Server de sauvegarde. Si vous n’avez pas configuré un environnement Tableau Server de sauvegarde, consultez le document technique [Récupération après sinistre pour Tableau Server](https://www.tableau.com/learn/whitepapers/disaster-recovery-tableau-server) pour plus d’information.

**Remarques :**  
\- Avant d’effectuer une sauvegarde partielle, assurez-vous de bien comprendre les [Limitations de la migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-migration_limitations.htm) en cas d’utilisation de Content Migration Tool. Vous devrez peut-être toujours effectuer périodiquement une sauvegarde et une restauration complètes pour sauvegarder tout le contenu de Tableau Server. Pour plus d’informations, consultez [Effectuer une sauvegarde et une restauration complètes de Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/backup_restore.htm).  
\- Content Migration Tool ne doit pas être utilisé pour effectuer votre première sauvegarde.

Suivez la procédure ci-après pour créer une sauvegarde partielle de votre contenu :

1. **Créez un plan** et sélectionnez l’instance de sauvegarde Tableau Server comme source, et le serveur de production comme destination. Pour plus d’informations, consultez Créer un plan dans la rubrique [Présentation du plan de migration](https://help.tableau.com/current/server-linux/fr-ca/cmt-depl_plan_overview.htm#step-1-start).
2. **Sélectionnez le contenu** que vous souhaitez sauvegarder. Vous pouvez sélectionner des projets entiers, des classeurs et des sources de données spécifiques et des autorisations utilisateur. Pour migrer uniquement un contenu nouveau, assurez-vous que les options de publication Remplacer les classeurs plus récents et Remplacer les sources de données plus récentes ne sont pas sélectionnées. Pour plus d’informations, consultez [Plans de migration : Classeurs](https://help.tableau.com/current/server-linux/fr-ca/cmt-plan_workbooks.htm).
3. **Vérifiez et exécutez** le plan. Une fois prêt, cliquez sur Exécuter la migration pour terminer la phase de planification et vous préparer à exécuter votre plan.
4. **Pour programmer** cette exécution sur une base régulière, vous pouvez la scripter en tant que travail à l’aide de l’utilitaire d’exécution de Content Migration Tool et la programmer. Pour plus d’information sur l’utilisation de l’utilitaire d’exécution de Content Migration Tool, consultez [Utilisation de l’utilitaire d’exécution de console Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/fr-ca/cmt-deployment_console_runner.htm).