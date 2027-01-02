---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28c7979d9c59abf5cb4c37295d7fb696873d3aad1880b4f88cd072332c52a569
title: À propos de la migration d’identités
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/identity_migration.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/identity_migration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a92f2a9e6b24df961a6de8d52cd8a6efdab18306ec3f0ffef3a2aafd3f3c86c
description: Run the identity migration to move Tableau Server to use the Identity Service.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# À propos de la migration d’identités

Depuis la version 2022.1, Tableau Server stocke et gère les informations d’identité à l’aide du service d’identité. La migration d’identités est une condition préalable à la configuration et à l’utilisation de [pools d’identités](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm).

> [!WARNING]
> 
> **Important :** Si vous ne prévoyez pas d’utiliser la fonctionnalité de pools d’identités, nous vous recommandons de ne pas exécuter la migration d’identités. L’exécution de la migration d’identités sans prévoir d’utiliser des pools d’identités n’apportera aucun avantage à votre déploiement Tableau Server.

Pour les déploiements existants, si vous mettez à niveau Tableau Server vers la version 2022.1 (ou version ultérieure) et restaurez une sauvegarde de Tableau 2021.4 (ou version antérieure), vous pouvez débuter la migration d’identités après la mise à niveau de Tableau Server pour renseigner le nouveau service d’identité. La migration d’identités renseigne des tables supplémentaires du service d’identité pour tous les utilisateurs de Tableau Server, qui sont ensuite utilisées pour authentifier les utilisateurs via le service d’identité. La migration s’exécute en arrière-plan et n’interrompt ni interfère l’utilisation de Tableau Server par vos utilisateurs.

En tant qu’administrateur, vous pouvez surveiller et gérer la migration, notamment en modifiant le moment où la migration s’exécute ou en résolvant tout conflit de migration potentiel, via une page dédiée à la **migration d’identités** disponible sur la page Utilisateurs de Tableau Server. Cette page est disponible pendant toute la durée du processus de migration.

## Résumé des étapes pour les déploiements existants

Pour les déploiements nouveaux et existants, vous devez configurer Tableau Server pour utiliser le service d’identité une fois la migration terminée afin de tirer parti des améliorations de la structure d’identités et configurer les pools d’identités.

> [Étape 1 : Avant de commencer](#step1)
> 
> [Étape 2 : Activer le nouveau schéma et la fonctionnalité de connexion](#step2)
> 
> [Étape 3 : Démarrer la migration d’identités](#step3)
> 
> [Étape 4 : Terminer la migration d’identités](#step4)
> 
> [Étape 5 : Configurer Tableau Server pour utiliser le service d’identité](#step5)
> 
> [Étape 6 : Activer les pools d’identités](#step6)

### Mots clés

- **Service d’identité :** service dans Tableau Server 2022.1 (et versions ultérieures) qui est responsable de l’administration des identités des utilisateurs, y compris l’authentification et le provisionnement. Le service utilise un schéma d’identité dans lequel les identités des utilisateurs sont représentées par des tables du service d’identité et la table héritée « system\_users ».
- **Pools d’identités** – un outil de gestion des identités qui utilise les informations de provisionnement et d’authentification pour permettre l’accès des utilisateurs à Tableau Server. Les pools d’identités permettent un flux de travail de gestion des identités plus centralisé et flexible, basé sur le Service d’identité pour le stockage et la gestion des identités des utilisateurs dans Tableau Server.
- **Ancien mode de magasin d’identités :** schéma d’identité limité utilisé par Tableau Server 2021.4 (et versions antérieures), où les identités des utilisateurs sont uniquement représentées par la table héritée « system\_users ».
- **Migration d’identités :** le processus d’audit qui évalue les identités d’utilisateur existants de Tableau Server, interroge les magasins d’identité externes en amont pour obtenir des informations d’identité supplémentaires (le cas échéant) et importe ces informations d’identité supplémentaires dans le service d’identité.
- **Magasin d’identités externe :** type de magasin d’identités externe et en amont de Tableau Server où toutes les informations d’identité sont stockées et gérées par un service d’annuaire externe (Active Directory (AD) ou LDAP). S’il est configuré, Tableau Server se synchronise avec l’annuaire externe afin qu’une copie des informations d’identité existe dans Tableau Server.
- **Magasin d’identités local :** type de magasin d’identités fourni par Tableau Server. S’il est configuré, Tableau Server stocke et gère les informations d’identité dans le référentiel Tableau Server sans aucun annuaire externe configuré pour ces informations.
- **Utilisateur système :** utilisateur de Tableau Server. Un utilisateur correspond à un enregistrement de connexion (« system\_users ») à la fois dans le service d’identité (via la table « system\_users\_identities ») et dans l’ancien mode de magasin d’identités. Un enregistrement « system\_users » peut potentiellement être associé à plusieurs identités d’utilisateur et permettre de se connecter à plusieurs sites. Le lien entre un enregistrement « system\_users » et des sites est défini dans la table « users ».

### Objet de la migration d’identités

Lorsque vous créez une sauvegarde Tableau Server, les informations d’identité sont enregistrées dans le schéma d’identité utilisé par la version de Tableau Server pour laquelle la sauvegarde a été créée. La migration est nécessaire pour renseigner les informations d’identité du schéma d’identité utilisé dans la sauvegarde vers le schéma d’identité utilisé par le service d’identité.

**Schéma d’identité de Tableau Server 2021.4 et versions antérieures**

![Un diagramme d’un service d’applications avec deux cases intitulées « system\_users » et « domains ».](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_tables_legacy.png)

Le schéma d’identité utilisé par l’ancien mode de magasin d’identités se compose de deux tables, « system\_users » et « domains ».

**Schéma d’identité de Tableau Server 2022.1 et versions ultérieures**

![Un diagramme illustrant les tables de base de données pour le service d’identité.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_tables.png)

Le schéma d’identité utilisé par le service d’identité inclut les anciennes tables « system\_users » et des tables supplémentaires du service d’identité (\*\_identity\_stores et \*identities) qui capturent davantage d’informations d’identité. Les tables supplémentaires permettent de réduire les problèmes pouvant être causés par des modifications en amont dans les magasins d’identités externes.

### Que se passe-t-il pendant la migration d’identités

Lorsque les informations sur les identités des utilisateurs sont migrées, les informations d’identité stockées dans la table héritée « system\_users » sont complétées par les tables du service d’identité.

Le type de tables de service d’identité avec lesquelles les informations d’identité sont complétées dépend du type de magasin d’identités pour lequel Tableau Server est configuré : local, Active Directory (AD) ou Lightweight Directory Access Protocol (LDAP).

- Pour les types de magasins d’identité **AD**, les tables du service d’identité héritent uniquement des attributs non ambigus ou des attributs qui ne sont pas stockés dans le même enregistrement de base de données.
    
    Par exemple, sAMAccountNAme et userPrincipalName (UPN) peuvent être stockés dans le même enregistrement de nom d’une table « systems\_users » héritée, ce qui peut se produire à la suite d’une série complexe de règles. Dans la plupart des cas, la migration peut interpréter correctement et migrer avec succès l’identité de l’utilisateur. Toutefois, si la migration produit des résultats ambigus, vous devez soit reconnaître manuellement l’ambiguïté, soit résoudre manuellement le conflit à l’aide de la page dédiée à la migration d’identités. Pour plus d’informations, consultez [Résoudre les conflits de migration d’identité](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_conflicts.htm).
- Pour les types de magasins d’identités **LDAP**, comme les types de magasins d’identités AD, les tables du service d’identité héritent uniquement d’attributs non ambigus. Dans la plupart des cas, la migration peut interpréter correctement et migrer avec succès l’identité de l’utilisateur. Toutefois, si la migration produit des résultats ambigus, vous devez soit reconnaître manuellement l’ambiguïté, soit résoudre manuellement le conflit à l’aide de la page dédiée à la migration d’identités. Pour plus d’informations, consultez [Résoudre les conflits de migration d’identité](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_conflicts.htm).
- Pour les magasins d’identités de type **Local**, les tables du service d’identité héritent directement des champs d’utilisateur et de domaine. Cela signifie qu’aucune information supplémentaire ou résolution manuelle n’est requise de votre part. Lorsque Tableau Server est configuré pour ce type de magasin d’identités, la migration d’identités des utilisateurs se produit après le processus de restauration de la sauvegarde de Tableau Server.

## Effectuer la migration d’identités

### Étape 1 : Avant de commencer

Avant de commencer, identifiez votre version de Tableau Server et sa méthode de mise à niveau (le cas échéant) ci-dessous pour déterminer quelles sont les prochaines étapes de la migration d’identités.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Mise à niveau à partir de</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Mise à niveau vers</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Méthode de mise à niveau</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">Étapes suivantes</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">S.O.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server versions&nbsp;2022.1.0 (et ultérieures), 2022.3.0 (et ultérieures) et 2023.1 (et ultérieures)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nouvelle installation</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Accédez à l’<a href="#step2">Étape&nbsp;2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server versions&nbsp;2022.1-2022.1.7, 2022.3-2022.3.9 ou 2023.1-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server versions&nbsp;2022.1.8 (et ultérieures), 2022.3.10 (et ultérieures) et 2023.1.6 (et ultérieures)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">S.O.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Avez-vous activé le nouveau schéma pour la connexion (c’est-à-dire, <code>wgserver.authentication.legacy_identity_mode.enabled -v false</code>)?</p><ul><li><p>Si non, allez à l’<a href="#step2">Étape&nbsp;2</a>.</p></li><li><p>Si oui, allez à l’<a href="#step6">Étape&nbsp;6</a>.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server version&nbsp;2021.4.x ou version antérieure</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server versions&nbsp;2022.1.8 (et ultérieures), 2022.3.10 (et ultérieures) et 2023.1.6 (et ultérieures)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">S.O.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Accédez à l’<a href="#step2">Étape&nbsp;2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server version&nbsp;2021.4.x ou version antérieure</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server versions&nbsp;2022.1.0-2022.1.7, 2022.3.0-2022.3.9 ou 2023.1.0-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Si vous effectuez une mise à <b>niveau Bleu/Vert ou une mise</b> <b>à niveau manuelle de</b> Tableau Server en 1) installant Tableau Server sur une nouvelle machine, puis 2) <b>en sauvegardant et en restaurant Tableau Server à l’aide des commandes <a href="https://help.tableau.com/current/server-linux/fr-ca/cli_maintenance_tsm.htm#tsm">tsm maintenance (backup et restore)</a></b>, vous devez prendre des mesures supplémentaires pour lancer la migration.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aller à <a href="https://help.tableau.com/current/server-linux/fr-ca/identity_migration_troubleshoot.htm" class="xref">Résoudre les problèmes liés à la migration des identités</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Si vous effectuez une <b>mise à niveau «&nbsp;sur place&nbsp;» d’un serveur unique ou de plusieurs nœuds</b> de Tableau Server à l’aide de la méthode décrite ici, aucune étape supplémentaire n’est requise de votre part pour lancer la migration. La migration démarre une fois la mise à niveau de Tableau Server vers la version&nbsp;2022.1 (ou ultérieure) terminée.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Accédez à l’<a href="#step2">Étape&nbsp;2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Si vous <b>mettez à niveau manuellement</b> Tableau Server en 1) installant Tableau Server sur une nouvelle machine, puis 2) <b>en exportant et en important les informations de configuration et de topologie à l’aide de commandes <a href="https://help.tableau.com/current/server-linux/fr-ca/cli_settings_tsm.htm">tsm settings (export et import)</a></b>, aucune étape supplémentaire n’est non plus requise de votre part pour lancer la migration. La migration démarre une fois le processus d’importation terminé sur la nouvelle machine Tableau Server.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Accédez à l’<a href="#step2">Étape&nbsp;2</a>.</td></tr></tbody></table>

### Étape 2 : Activer le nouveau schéma et la fonctionnalité de connexion

Avant de démarrer la migration d’identités, le nouveau schéma d’identité doit être activé par la commande tsm [features.NewIdentityMode](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm#identity_mode_new); et pour continuer à autoriser la connexion à Tableau Server pendant le déroulement du processus de migration d’identités par les commandes tsm [wgserver.authentication.legacy\_identity\_mode.enabled](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm#legacy_identity_mode) ou [tsm authentication legacy-identity-mode <commands>](https://help.tableau.com/current/server-linux/fr-ca/cli_authentication_tsm.htm#tsm_identity_mig_legacy).

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé) du groupement.
2. Exécutez la commande suivante :
    
    ```
    tsm configuration set -k features.NewIdentityMode -v true
    ```
3. Exécutez les commandes suivantes en fonction de la version de Tableau Server que vous exécutez :
    
    - Pour Tableau Server versions 2022.1.8 (et ultérieures), 2022.3.10 (et ultérieures), 2023.1.6 (et ultérieures) :
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v true
        tsm pending-changes apply
        ```
    - Pour Tableau Server versions 2022.1.0-2022.1.7, 2022.3-2022.3.9 ou 2023.1-2023.1.5 :
        
        ```
        tsm authentication legacy-identity-mode enable
        tsm pending-changes apply
        ```
    
    **Remarque :** L’exécution de ces commandes entraîne le redémarrage de Tableau Server.

### Étape 3 : Démarrer la migration d’identités

**Remarque :** Si vous avez effectué une mise à niveau de Tableau Server versions 2022.1-2022.1.7, 2022.3-2022.3.9 ou 2023.1-2023.1.5, la migration d’identités démarre par défaut et vous pouvez passer à l’[Étape 4 : Terminer la migration d’identités](#step4) ci-dessous.

Pour démarrer la migration d’identités, vous devez activer la fonctionnalité de migration d’identités à l’aide de la commande tsm [features.IdentityMigrationBackgroundJob](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm#identity_migration).

1. Exécutez la commande suivante :
    
    ```
    tsm configuration set -k features.IdentityMigrationBackgroundJob -v true
    ```

Une fois la migration d’identités commencée, vous verrez une notification dans Tableau Server qui vous relie à la page Migration d’identités. La page Migration d’identités vous permet de surveiller l’état de la migration d’identités et les conflits d’identité qui doivent être résolus.

### Étape 4 : Terminer la migration d’identités

**Remarque** : Ignorez cette étape pour les nouvelles installations.

Pour terminer la migration d’identités, tous les conflits d’identité doivent être résolus ou reconnus avant de pouvoir activer le service d’identité pour Tableau Server.

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour une instance multisite de Tableau Server), puis cliquez sur la page Migration d’identité pour vérifier que la migration a commencé.
    
    Vous pouvez surveiller et gérer sa progression à l’aide de la page dédiée à la migration des identités disponible sur la page Utilisateurs de Tableau Server. Pour plus d’informations, consultez [Gérer la migration des identités](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_manage.htm).
3. Résolvez ou reconnaissez tous les conflits d’identité comme décrit dans [Résoudre les conflits de migration d’identité](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_conflicts.htm) afin que l’onglet Tous les échecs affiche « 0 » comme dans l’image ci-dessous.
    
    ![Résumé de la migration d’identité n’indiquant aucun échec.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_failures_acknowledge.png)
4. Effectuez l’_une_ des actions suivantes :
    
    - Pour exécuter la tâche de migration d’identité maintenant, en regard de l’en-tête Vue d’ensemble de la migration, cliquez sur la flèche déroulante Modifier la planification, puis sélectionnez Exécuter maintenant.
        
        ![Menu déroulant pour modifier la programmation de la migration avec les options Désactiver ou Exécuter maintenant.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_overview_runnow.png)
    - Vous pouvez également attendre que la tâche de migration s’exécute à la prochaine heure planifiée.
5. Une fois la migration terminée, à partir de la page Migration d’identité, vérifiez que la vue d’ensemble de la migration indique 100 % terminé.
    
    ![Barre de progression de la migration d’identité indiquant un achèvement de 100 %.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_complete.png)

### Étape 5 : Configurer Tableau Server pour utiliser le service d’identité

Une fois la migration d’identité terminée, configurez Tableau Server de manière à utiliser le service d’identité .

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé) du groupement.
2. Exécutez les commandes suivantes en fonction de la version de Tableau Server que vous exécutez :
    
    - Pour Tableau Server versions 2022.1.8 (et ultérieures), 2022.3.10 (et ultérieures), 2023.1.6 (et ultérieures) :
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - Pour Tableau Server versions 2022.1-2022.1.7, 2022.3-2022.3.9 ou 2023.1-2023.1.5 :
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Remarque :** après avoir exécuté l’une des commandes ci-dessus, la page dédiée à la migration des identités est supprimée et n’est plus accessible. La page n’est accessible que lorsque `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` is `true` ou `tsm authentication legacy-identity-mode` est activé.

Une fois que Tableau Server est configuré pour utiliser le service d’identité, lorsque les utilisateurs se connectent à Tableau Server, Tableau Server recherche leurs identités d’utilisateur à l’aide de leurs identifiants dans le magasin d’identités configuré. À partir des identifiants, les identifiants universels uniques (UUID) sont renvoyés et utilisés pour correspondre aux identités d’utilisateur Tableau Server existantes. Ce processus génère ensuite des sessions pour les utilisateurs et termine le workflow d’authentification.

### Étape 6 : Activer les pools d’identités

Une fois la migration d’identités terminée et le service d’identité activé, activez la fonctionnalité de pools d’identités en vue de la configuration des [pools d’identité](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_manage.htm).

1. Exécutez les commandes suivantes :
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Remarque :** L’exécution de ces commandes entraîne le redémarrage de Tableau Server.

## Autres articles de cette section