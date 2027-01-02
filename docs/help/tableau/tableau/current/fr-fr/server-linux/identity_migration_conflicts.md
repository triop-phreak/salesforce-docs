---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: feff45caaeb89653c93cba1367302bba3b5f435fd42aa8bf6de092dde03becf0
title: Résoudre les conflits de migration d’identité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/identity_migration_conflicts.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/identity_migration_conflicts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bce4d1a95eee56b8659cd7d1dbe96ab22615efba256f174b5657d26f6c772f8d
description: Resolve identity conflicts that block the Tableau Server identity migration.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Résoudre les conflits de migration d’identité

Lors de la migration des identités, Tableau Server peut rencontrer certaines identités utilisateur qui ne peuvent pas être migrées en utilisant le service d’identité. Lorsque les identités des utilisateurs ne peuvent pas être migrées, elles deviennent des conflits d’identité que vous, en tant qu’administrateur, devez résoudre manuellement.

Pour que les identités des utilisateurs soient migrées correctement, vous devez résoudre ou traiter tous les conflits d’identité pour que la migration d’identité puisse être exécutée à l’aide de la page dédiée Migration d’identité .

## Étape 1 : Résoudre les conflits d’identité

Vous pouvez résoudre les conflits d’identité de plusieurs façons selon le type de conflit. Quel que soit le type de conflit, toutes les identités d’utilisateur doivent être résolues ou traitées pour que vous puissiez passer à l’[Étape 2](#step2) ci-dessous et que le processus de migration d’identité puisse se terminer.

Lorsque des conflits d’identité se produisent, la migration d’identité regroupe les conflits en différents types. Ces types permettent de préciser la raison pour laquelle la migration ne parvient pas à migrer automatiquement l’identité de l’utilisateur.

Des conflits d’identité peuvent survenir pour plusieurs raisons. Par exemple, un conflit d’identité peut se produire lorsque la migration a identifié un utilisateur Tableau Server qui correspond à plusieurs identités d’utilisateur dans le magasin d’identités externe.

Lorsque des conflits d’identité sont identifiés, vous pouvez les résoudre à l’aide d’une des options suivantes :

- **Réessayer la migration** : Cette option déplace les identités d’utilisateur sélectionnées dans la file d’attente pour qu’elles soient à nouveau migrées. Après une réexécution des tâches de migration, il est possible que les conflits d’identité se résolvent d’eux-mêmes, que les conflits d’identité d’origine se produisent de nouveau ou que de nouveaux conflits d’identité apparaissent.
- **Reconnaître** : Cette option déplace les identités d’utilisateur sélectionnées vers l’onglet Reconnu. Lorsque vous reconnaissez les identités utilisateur, vous comprenez que 1) ces utilisateurs n’ont pas d’identités utilisateur correspondantes dans un magasin d’identités et ne seront donc pas migrés, et 2) ces utilisateurs ne pourront pas se connecter à Tableau Server après avoir activé l’Identité Service à l' [Étape 3](#step3) ci-dessous.
- **Réévaluer** : Une fois ces conflits reconnus, à partir de l’onglet Confirmé, cette option restaure les identités utilisateur sélectionnées à leur état de conflit. Cette option vous donne la possibilité de voir le conflit d’origine, de résoudre le conflit ou de reconnaître à nouveau le conflit d’identité.

### Aide-mémoire : conflits d’identité

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Type de conflit</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">S’applique à la configuration</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Raison du conflit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;font-weight: bold;">Action</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tous les échecs</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tout</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cet onglet capture tous les conflits d’identité classés dans les onglets Aucune correspondance, Ambigu, Dupliqué, Non local et Inconnu.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou confirmer</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Aucune correspondance</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Les identités utilisateur n’ont pas d’utilisateurs correspondants dans le magasin d’identités externe.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou confirmer</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ambigu</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pour les identités utilisateur spécifiées, il existe plusieurs correspondances possibles dans le magasin d’identités externe.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration, confirmer ou sélectionnez l’une des identités utilisateur suggérées</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dupliquer</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Deux identités d’utilisateur ont été créées à l’aide d’un compte AD. Il s’agit d’un artefact de fonctionnalité héritée qui n’est pas pris en charge dans le service d’identité.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou confirmer</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Identités utilisateur associées à un magasin d’identités qui n’est pas local. Ce conflit se produit parce que des modifications manuelles non prises en charge ont été apportées</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou confirmer</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Inconnu</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tout</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ce conflit peut indiquer une erreur interne de Tableau Server ou un conflit d’identité causé par une raison non répertoriée dans ce tableau.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou confirmer</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Confirmé</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tout</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cet onglet capture toutes les identités utilisateur qui ne seront pas migrées. Ces utilisateurs ne pourront pas se connecter à Tableau Server une fois que Tableau Server sera configuré pour utiliser le service d’identité.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Réessayer la migration ou confirmer</td></tr></tbody></table>

Pour résoudre un conflit, procédez comme suit.

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour un Tableau Server multisite), puis cliquez sur la page Migration d’identité.

1. Sélectionnez une ou plusieurs identités d’utilisateur dans l’onglet Tous les échecs ou dans l’un des onglets spécifiques aux conflits.
2. Dans le menu déroulant Actions, cliquez sur Réessayer la migration ou Confirmer.
    
    Si vous sélectionnez « Réessayer la migration », les identités utilisateur peuvent générer différents types de conflits. Dans ce cas, résolvez les conflits selon les besoins jusqu’à ce que l’onglet Tous les échecs affiche « 0 » comme dans l’image ci-dessous.
    
    ![Résumé de la migration d’identité indiquant zéro échec.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_failures_acknowledge.png)
    
    **Remarque :** les identités d’utilisateurs reconnues sont ignorées dans les synchronisations de groupes Active Directory (AD) et LDAP à l’avenir. Si les utilisateurs associés à ces identités d’utilisateurs ont besoin d’accéder à Tableau Server ultérieurement, consultez [Résoudre les problèmes liés à la migration d’identité](https://help.tableau.com/current/server-linux/fr-fr/identity_migration_troubleshoot.htm#acknowledged) pour plus d’informations.

## Étape 2 : Terminer la migration d’identité

Pour terminer la migration d’identité, en plus de tous les conflits d’identité résolus ou traités, toutes les tâches de migration doivent être exécutés avant que vous puissiez activer le service d’identité pour Tableau Server.

1. Effectuez l’_une_ des actions suivantes :
    
    - Pour exécuter les tâches de migration d’identité maintenant, en regard de l’en-tête Vue d’ensemble de la migration, cliquez sur la flèche de la liste déroulante Modifier la programmation, puis sélectionnez Exécuter maintenant.
        
        ![Menu déroulant pour modifier la programmation de migration avec des options pour désactiver ou exécuter maintenant.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_overview_runnow.png)
    - Vous pouvez également attendre que la migration s’exécute à la prochaine heure programmée.
2. Dans la page Migration d’identité, vérifiez que l’aperçu de la migration indique 100 % terminé.
    
    ![Barre de progression de la migration d’identité indiquant que le processus est terminé à 100 %.](/tableau/current/fr-fr/server-linux/fr-fr/Img/id_mig_complete.png)

## Étape 3 : Configurer Tableau Server pour utiliser le service d’identité

Une fois la migration d’identité terminée, configurez Tableau Server pour utiliser le service d’identité afin de garantir une structure d’identité plus sécurisée et immuable pour le processus de gestion et d’authentification des utilisateurs.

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

## Étape 4 : S’assurer que les pools d’identités sont activés

1. Exécutez les commandes suivantes :
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Remarque :** l’exécution de ces commandes entraîne le redémarrage de Tableau Server.