---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c25862ee81cd47a6f6a9a49bc182742676accfaad7a5ee734a1fb21627450e2
title: Gérer la migration des identités
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4999fd938b2943bfeb43c6fffda82a7f44489036f512f9f401d14adeb54c2c7f
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Gérer la migration des identités

En tant qu’administrateur, vous pouvez surveiller et gérer la migration des identités, et modifier notamment l’heure d’exécution des tâches de migration, sur la page dédiée à la migration d’identité disponible sur la page Utilisateurs Tableau Server. Cette page est disponible pendant toute la durée du processus de migration.

![Page de présentation de la migration d’identité.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_main.png)

Les tâches de migration sont conçues de manière à s’exécuter en arrière-plan sans interrompre ni perturber l’utilisation de Tableau Server. Toutefois, si nécessaire, vous pouvez effectuer des ajustements qui affectent la fréquence d’exécution des tâches de migration, le moment où elles s’exécutent et leur durée d’exécution.

En règle générale, la migration peut prendre entre 3 minutes à 10 jours, en fonction de la taille de votre déploiement Tableau Server et des modifications apportées aux paramètres par défaut pendant la migration. Par exemple, si vous avez 10 000 utilisateurs, la migration peut prendre environ 30 minutes.

**Remarque :** pendant l’exécution des tâches de migration, toutes les fonctionnalités d’authentification et d’utilisation fonctionnent normalement.

## Gérer les tâches de migration d’identité

Vous pouvez gérer les aspects suivants de la migration d’identité.

Résoudre les conflits d’identité

Pour passer en revue les conflits d’identité que vous pourriez rencontrer pendant la migration, consultez [Résoudre les conflits de migration d’identité](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_conflicts.htm).

Modifier la programmation quotidienne des tâches de migration

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour une instance multisite de Tableau Server), puis cliquez sur la page Migration d’identité.

1. En regard de l’en-tête Présentation de la migration, cliquez sur le bouton Modifier la programmation.
2. Dans la boîte de dialogue Modifier la programmation, modifiez l’heure et la fréquence d’exécution des tâches.
    
    **Remarque :** vous pouvez ignorer les options Priorité et Exécution dans cette boîte de dialogue.
    
    ![Boîte de dialogue Modifier la programmation avec des options permettant de modifier la fréquence des migrations.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_schedule.png)
3. Une fois que vous avez terminé, cliquez sur Mettre à jour.

Lancer une tâche de migration

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour une instance multisite de Tableau Server), puis cliquez sur la page Migration d’identité.

1. Dans n’importe quel onglet, sélectionnez un utilisateur ou plusieurs utilisateurs.
2. Dans le menu Actions, sélectionnez Réessayer la migration ou Acquitter, selon les mesures à prendre.
    
    ![Menu déroulant Actions de migration d’identité avec les options Réessayer la migration ou acquitter.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_actions.png)
3. En regard de l’en-tête Présentation de la migration, cliquez sur la flèche déroulante Modifier la programmation.
4. Sélectionnez Exécuter maintenant.
    
    ![Menu déroulant pour modifier la programmation de la migration avec l’option Exécuter maintenant mise en surbrillance.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_runnow.png)

Suspendre la migration d’identité

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour une instance multisite de Tableau Server), puis cliquez sur la page Migration d’identité.

1. En regard de l’en-tête Présentation de la migration, cliquez sur la flèche déroulante Modifier la programmation.
2. Sélectionnez Désactiver.

Redémarrer la migration d’identité

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour une instance multisite de Tableau Server), puis cliquez sur la page Migration d’identité.

1. En regard de l’en-tête Présentation de la migration, cliquez sur la flèche déroulante Modifier la programmation.
2. Sélectionnez Activer.

## Modifier les paramètres de migration d’identité

Pour limiter les possibles surcharges de la migration d’identité au niveau de votre Tableau Server, la migration est configurée pour s’exécuter avec les paramètres par défaut répertoriés ci-dessous.

### Paramètres de migration

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Type</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">tsm command</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Par défaut</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Procédure</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Programmation des tâches</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">S.O.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">03h00, tous les jours jusqu’à ce qu’elle soit effectuée</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Configurable depuis la page Migration d’identité, consultez <a href="#schedule" class="xref">Modifier la programmation quotidienne des tâches de migration</a> ci-dessus.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nombre de demandes d’identité de l’utilisateur par seconde (taux)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jusqu’à 5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><p>Si nécessaire, vous pouvez utiliser la commande <code>tsm authentication identity-migration</code> pour modifier les paramètres de migration répertoriés ci-dessus en suivant les étapes ci-dessous.</p><ol><li value="1">Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé) du groupement.</li><li value="2"><p>Exécutez l’une ou les deux commandes décrites dans <a href="https://help.tableau.com/current/server-linux/fr-ca/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a>.</p><p>Par exemple, pour modifier la durée d’exécution et le taux de chaque tâche par rapport à ses valeurs par défaut, vous pouvez exécuter la commande suivante&nbsp;:</p><p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code></p></li></ol></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Durée d’exécution de chaque tâche</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120&nbsp;minutes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>Activer la migration d’identité</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>En activant la migration d’identité, Tableau Server peut utiliser le service d’identité pour stocker et gérer les identifiants des utilisateurs.</p><ol><li value="1"><p>Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé) du groupement.</p></li><li value="2"><p>Exécutez la commande suivante&nbsp;:</p><p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code></p></li></ol><p><b>Remarque&nbsp;:</b> La migration d’identité et le service d’identité sont des conditions préalables à l’utilisation de certaines fonctionnalités telles que les <a href="https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm" target="_blank">pools d’identités</a>. Pour plus d’information sur la commande tsm, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm#identity_migration" class="xref">features.IdentityMigrationBackgroundJob</a>.</p></td></tr></tbody></table>

### Désactiver la migration d’identité

Si vous avez effectué une mise à niveau vers les versions 2021.4.21, 2022.1.17, 2022.3.9 et 2023.1.5 de Tableau Server, vous devrez peut-être désactiver la migration d’identité. En désactivant la migration d’identité, Tableau Server ne peut pas utiliser le service d’identité pour stocker et gérer les identifiants des utilisateurs.

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé) du groupement.
2. Exécutez la commande suivante :
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**Remarque :** La migration d’identité et le service d’identité sont des conditions préalables à l’utilisation de certaines fonctionnalités telles que les [pools d’identités](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm).

## Effectuer la migration d’identité et configurer le service d’identité

Une fois tous les conflits d’utilisateurs résolus ou traités et les tâches de migration exécutées, vous devez configurer Tableau Server de manière à utiliser le service d’identité pour terminer le processus de migration d’identité.

### Étape 1 : Valider et terminer la migration de l’identité

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour une instance multisite de Tableau Server), puis cliquez sur la page Migration d’identité pour vérifier que la migration a commencé.
    
    Vous pouvez surveiller et gérer sa progression à l’aide de la page dédiée à la migration des identités disponible sur la page Utilisateurs de Tableau Server. Pour plus d’informations, consultez [Gérer la migration des identités](#).
3. Résolvez ou reconnaissez tous les conflits d’identité comme décrit dans [Résoudre les conflits de migration d’identité](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_conflicts.htm) afin que l’onglet Tous les échecs affiche « 0 » comme dans l’image ci-dessous.
    
    ![Résumé de la migration d’identité n’indiquant aucun échec.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_failures_acknowledge.png)
4. Effectuez l’_une_ des actions suivantes :
    
    - Pour exécuter la tâche de migration d’identité maintenant, en regard de l’en-tête Vue d’ensemble de la migration, cliquez sur la flèche déroulante Modifier la planification, puis sélectionnez Exécuter maintenant.
        
        ![Menu déroulant pour modifier la programmation de la migration avec les options Désactiver ou Exécuter maintenant.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_overview_runnow.png)
    - Vous pouvez également attendre que la tâche de migration s’exécute à la prochaine heure planifiée.
5. Une fois la migration terminée, à partir de la page Migration d’identité, vérifiez que la vue d’ensemble de la migration indique 100 % terminé.
    
    ![Barre de progression de la migration d’identité indiquant un achèvement de 100 %.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_complete.png)

### Étape 2 : Configurer Tableau Server pour utiliser le service d’identité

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

### Étape 3 : Activer les pools d’identités

1. Exécutez les commandes suivantes :
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Remarque :** L’exécution de ces commandes entraîne le redémarrage de Tableau Server.