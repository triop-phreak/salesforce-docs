---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 793ec3275800a4e3972e8446dc879aaf0ecdcfe8970796eec152814a49ab67f9
title: Gérer la migration d’identité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bd5aa64fe1c117c0e9f3d87701d216a18db6ee669ecdb8b177fe75100d61fbc
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Gérer la migration d’identité

En tant qu’administrateur, vous pouvez surveiller et gérer la migration d’identité, y compris la modification du moment où les tâches de migration s’exécutent, via la page dédiée Migration d’identité disponible sur la page Utilisateurs de Tableau Server. Cette page est disponible pendant toute la durée du processus de migration.

![Page de présentation de la migration d’identité.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_main.png)

Les travaux de migration sont conçus pour s’exécuter en arrière-plan sans interrompre l’utilisation de Tableau Server ni interférer avec elle. Si nécessaire, cependant, vous pouvez effectuer des ajustements qui affectent la fréquence d’exécution des tâches de migration, le moment où elles s’exécutent et leur durée d’exécution.

En règle générale, la migration peut prendre entre 3 minutes et 10 jours, selon la taille de votre déploiement Tableau Server et toute modification des paramètres par défaut que vous apportez pendant la migration. Par exemple, si vous avez 10 000utilisateurs, la migration peut prendre environ 30 minutes.

**Remarque :** Pendant l’exécution des tâches de migration, toutes les fonctionnalités d’authentification et liées à l’utilisateur fonctionnent normalement.

## Gérer les tâches de migration d’identité

Vous pouvez gérer les aspects suivants de la migration d’identité.

Résoudre les conflits d’identité

Pour passer en revue les conflits d’identité que vous pourriez rencontrer lors de la migration, consultez [Résoudre les conflits de migration d’identité](https://help.tableau.com/current/server-linux/fr-fr/identity_migration_conflicts.htm).

Modifier la planification quotidienne des tâches de migration

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour un Tableau Server multisite), puis cliquez sur la page Migration d’identité.

1. À côté de l’en-tête Vue d’ensemble de la migration, cliquez sur le bouton Modifier la planification.
2. Dans la boîte de dialogue Modifier la planification, modifiez le moment et la fréquence d’exécution des tâches.
    
    **Remarque :** Vous pouvez ignorer les options Priorité et Exécution dans cette boîte de dialogue.
    
    ![Boîte de dialogue Modifier la programmation avec des options permettant de modifier la fréquence des migrations.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_schedule.png)
3. Une fois que vous avez terminé, cliquez sur Mettre à jour.

Lancer une tâche de migration

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour un Tableau Server multisite), puis cliquez sur la page Migration d’identité.

1. Dans n’importe quel onglet, sélectionnez un utilisateur ou plusieurs utilisateurs.
2. Dans le menu Actions, sélectionnez Réessayer la migration ou Confirmer , selon ce que vous devez faire.
    
    ![Menu déroulant Actions de migration d’identité avec des options Réessayer la migration ou Confirmer.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_actions.png)
3. À côté de l’en-tête Vue d’ensemble de la migration, cliquez sur la flèche déroulante Modifier la planification.
4. Sélectionnez Exécuter maintenant.
    
    ![Menu déroulant pour modifier la programmation de migration avec l’option Exécuter maintenant en surbrillance.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_runnow.png)

Suspendre la migration d’identité

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour un Tableau Server multisite), puis cliquez sur la page Migration d’identité.

1. À côté de l’en-tête Vue d’ensemble de la migration, cliquez sur la flèche déroulante Modifier la planification.
2. Sélectionnez Désactiver.

Redémarrer la migration d’identité

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour un Tableau Server multisite), puis cliquez sur la page Migration d’identité.

1. À côté de l’en-tête Vue d’ensemble de la migration, cliquez sur la flèche déroulante Modifier la planification.
2. Sélectionnez Activer.

## Modifier les paramètres de migration d’identité

Pour réduire toute contrainte potentielle que la migration d’identité pourrait avoir sur votre Tableau Server, la migration est configurée pour s’exécuter avec les paramètres par défaut répertoriés ci-dessous.

### Paramètres de migration

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Type</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Commande tsm</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Par défaut</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Procédure</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Programmation de travaux</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N/A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3h00 du matin, tous les jours jusqu’à ce qu’ils soient terminés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Configurable depuis la page Migration d’identité, voir <a href="#schedule" class="xref">Modifier la planification quotidienne des tâches de migration</a> ci-dessus.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Demandes d’identité d’utilisateur par seconde (taux)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jusqu’à 5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><p>Si nécessaire, vous pouvez utiliser la commande <code>tsm authentication identity-migration</code> pour modifier les paramètres de migration répertoriés ci-dessus en suivant les étapes ci-dessous.</p><ol><li value="1">Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé) du cluster.</li><li value="2"><p>Exécutez une ou les deux commandes décrites dans <a href="https://help.tableau.com/current/server-linux/fr-fr/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a>.</p><p>Par exemple, pour modifier les valeurs par défaut de durée d’exécution et de taux pour une tâche individuelle à partir de leurs valeurs par défaut, vous pouvez exécuter la commande suivante&nbsp;:</p><p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code></p></li></ol></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Durée d’exécution du travail individuel</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120&nbsp;minutes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>Activer la migration d’identité</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>En activant la migration d’identité, Tableau Server peut utiliser Service d’identité pour stocker et gérer les informations d’identité des utilisateurs.</p><ol><li value="1"><p>Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (sur lequel TSM est installé) du cluster.</p></li><li value="2"><p>Exécutez la commande suivante&nbsp;:</p><p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code></p></li></ol><p><b>Remarque :</b> la migration d’identité et le Service d’identité sont une condition préalable pour certaines fonctionnalités telles que les <a href="https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm" target="_blank">pools d’identités</a>. Pour plus d’informations sur la commande tsm, voir <a href="https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm#identity_migration" class="xref">features.IdentityMigrationBackgroundJob</a>.</p></td></tr></tbody></table>

### Désactiver la migration d’identité

Si vous avez effectué une mise à niveau vers les versions 2021.4.21, 2022.1.17, 2022.3.9 et 2023.1.5 de Tableau Server, vous devrez peut-être désactiver la migration d’identité. Si la migration d’identité est désactivée, Tableau Server ne peut pas utiliser le Service d’identité pour stocker et gérer les informations d’identité des utilisateurs.

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (sur lequel TSM est installé) du cluster.
2. Exécutez la commande suivante :
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**Remarque :** la migration d’identité et le Service d’identité sont une condition préalable pour certaines fonctionnalités telles que les [pools d’identités](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm).

## Terminer la migration d’identité et configurer le service d’identité

Une fois tous les conflits d’utilisateurs résolus ou traités et les tâches de migration exécutées, vous devez configurer Tableau Server pour utiliser le service d’identité afin de terminer le processus de migration d’identité.

### Étape 1 : Valider et terminer la migration d’identité

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour un Tableau Server multisite), puis cliquez sur la page Migration d’identité pour vérifier que la migration a démarré.
    
    Vous pouvez surveiller et gérer sa progression à l’aide de la page dédiée à la migration d’identité, qui est disponible sur la page Utilisateurs de Tableau Server. Pour en savoir plus, consultez [Gérer la migration d’identité](#).
3. Résolvez ou reconnaissez tous les conflits d’identité comme décrit dans [Résoudre les conflits de migration d’identité](https://help.tableau.com/current/server-linux/fr-fr/identity_migration_conflicts.htm) afin que l’onglet Tous les échecs affiche « 0 » comme dans l’image ci-dessous.
    
    ![Résumé de la migration d’identité indiquant zéro échec.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_failures_acknowledge.png)
4. Effectuez l’_une_ des actions suivantes :
    
    - Pour exécuter la tâche de migration d’identité maintenant, en regard de l’en-tête Vue d’ensemble de la migration, cliquez sur la flèche de la liste déroulante Modifier la planification, puis sélectionnez Exécuter maintenant.
        
        ![Menu déroulant pour modifier la programmation de migration avec des options pour désactiver ou exécuter maintenant.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_overview_runnow.png)
    - Vous pouvez également attendre que la tâche de migration s’exécute à la prochaine heure planifiée.
5. Une fois la migration terminée, dans la page Migration d’identité, vérifiez que l’aperçu de la migration indique 100 % terminé.
    
    ![Barre de progression de la migration d’identité indiquant que le processus est terminé à 100 %.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_complete.png)

### Étape 2 : Configurer Tableau Server pour utiliser le service d’identité

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé) du cluster.
2. Exécutez les commandes suivantes en fonction de la version de Tableau Server que vous exécutez :
    
    - Pour Tableau Server versions 2022.1.8 (et ultérieures), 2022.3.10 (et ultérieures), 2023.1.6 (et ultérieures) et versions ultérieures :
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - Pour Tableau Server versions 2022.1-2022.1.7, 2022.3-2022.3.9 ou 2023.1-2023.1.5 :
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Remarque :** une fois que vous avez exécuté l’une des commandes ci-dessus, la page dédiée à la Migration d’identité est supprimée et n’est plus accessible. La page est accessible uniquement lorsque `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` est défini sur `true` ou que `tsm authentication legacy-identity-mode` est activé.

Une fois que Tableau Server est configuré pour utiliser le service d’identité, lorsque les utilisateurs se connectent à Tableau Server, Tableau Server recherche leurs identités utilisateur à l’aide de leurs identifiants dans le magasin d’identités configuré. À partir des identifiants, les identifiants universels uniques (UUID) sont renvoyés et utilisés pour être associés aux identités utilisateur Tableau Server existantes. Ce processus génère ensuite des sessions pour les utilisateurs et termine le workflow d’authentification.

### Étape 3 : Activer les pools d’identités

1. Exécutez les commandes suivantes :
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Remarque :** l’exécution de ces commandes entraîne le redémarrage de Tableau Server.