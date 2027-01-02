---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ad853d21c8705fdc91dd49ca4ae84df00455d449858044d890458d33e4f54bc
title: Résoudre les conflits de migration d’identité
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/identity_migration_conflicts.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/identity_migration_conflicts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ac121025b9e9202b65bb5310148eef8dc811da4994d1841bf9aa37c64e548bd
description: Resolve identity conflicts that block the Tableau Server identity migration.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Résoudre les conflits de migration d’identité

Pendant la migration des identités, Tableau Server peut rencontrer des identités d’utilisateurs qui ne peuvent pas être migrées de manière à utiliser le service d’identité. Lorsque les identités des utilisateurs ne peuvent pas être migrées, elles deviennent des conflits d’identité que vous, l’administrateur, devez résoudre manuellement.

Pour vous assurer que les identités des utilisateurs sont migrées correctement, vous devez résoudre ou traiter tous les conflits d’identité avant d’effectuer la migration d’identité en utilisant la page dédiée Migration d’identité.

## Étape 1 : Résoudre les conflits d’identité

Vous pouvez résoudre les conflits d’identité de plusieurs façons selon le type de conflit. Quel que soit le type de conflit, toutes les identités des utilisateurs doivent être résolues ou traitées avant de pouvoir passer à l’[étape 2](#step2) ci-dessous et avant d’effectuer la migration d’identité.

Lorsque des conflits d’identité se produisent, la migration d’identité regroupe les conflits en types. Ces types permettent de préciser la raison pour laquelle la migration ne parvient pas à migrer automatiquement l’identité de l’utilisateur.

Plusieurs raisons expliquent pourquoi des conflits d’identité peuvent se produire. Par exemple, un conflit d’identité peut se produire lorsque la migration a identifié un utilisateur Tableau Server qui correspond à plusieurs identités de l’utilisateur dans le magasin d’identités externe.

Lorsque des conflits d’identité sont identifiés, vous pouvez les résoudre en utilisant l’une des options suivantes :

- **Réessayer la migration** - Cette option remet les identités de l’utilisateur sélectionné dans la file d’attente pour qu’elles soient à nouveau migrées. Après une nouvelle exécution des tâches de migration, il est possible que les conflits d’identité se résolvent d’eux-mêmes, que les conflits d’identité d’origine se reproduisent ou que de nouveaux conflits d’identité apparaissent.
- **Acquitter** - Cette option déplace les identités de l’utilisateur sélectionné vers l’onglet Acquitté. Lorsque vous acquittez les identités des utilisateurs, vous comprenez que 1) les identités de ces utilisateurs ne correspondent pas dans un magasin d’identités et ne seront donc pas migrées, et 2) ces utilisateurs ne pourront pas se connecter à Tableau Server lorsque vous aurez activé le service d’identité à l’[étape 3](#step3) ci-dessous.
- **Réévaluer** - Lorsque les conflits auront été acquittés, dans l’onglet Acquitté, cette option ramène les identités des utilisateurs sélectionnés à leur état de conflit. Cette option vous donne la possibilité de voir le conflit initial, de résoudre le conflit ou d’acquitter à nouveau le conflit d’identité.

### Aide-mémoire : Conflits d’identité

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Type de conflit</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">S’applique à la configuration</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Raison du conflit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;font-weight: bold;">Action</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tous les échecs</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toutes installations</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cet onglet reprend tous les conflits d’identité classés dans les onglets Pas de correspondance, Ambigu, Double, Non local et Inconnu.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou acquitter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pas de correspondance</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Les identités des utilisateurs n’ont pas d’utilisateurs correspondants dans le magasin d’identités externe.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou acquitter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ambigu</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pour certaines identités des utilisateurs, il existe plusieurs correspondances possibles dans le magasin d’identités externe.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration, acquitter ou sélectionner l’une des identités d’utilisateurs suggérées</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Double</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Deux identités d’utilisateurs ont été créées à l’aide d’un compte&nbsp;AD. Il s’agit d’un artefact d’une ancienne fonctionnalité qui n’est pas prise en charge par le service d’identité.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou acquitter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Identités des utilisateurs associées à un magasin d’identités qui n’est pas local. Ce conflit se produit parce que des modifications manuelles qui ne sont pas prises en charge ont été apportées.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou acquitter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Inconnu</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toutes installations</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ce conflit peut indiquer une erreur interne de Tableau&nbsp;Server ou un conflit d’identité causé par une raison qui ne figure pas dans cette table.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réessayer la migration ou acquitter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Acquitté</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Toutes installations</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cet onglet reprend toutes les identités des utilisateurs qui ne seront pas migrées. Ces utilisateurs ne pourront pas se connecter à Tableau&nbsp;Server une fois que Tableau Server sera configuré pour utiliser le service d’identité.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Réessayer la migration ou acquitter</td></tr></tbody></table>

Pour résoudre un conflit, procédez comme suit.

1. Connectez-vous à Tableau Server en tant qu’administrateur.
2. Dans le volet de navigation de gauche, sélectionnez Utilisateurs (ou Tous les sites > Utilisateurs pour une instance multisite de Tableau Server), puis cliquez sur la page Migration d’identité.

1. Sélectionnez une ou plusieurs identités des utilisateurs dans l’onglet Tous les échecs ou dans l’un des onglets spécifiques au conflit.
2. Dans le menu déroulant Actions, cliquez sur Réessayer la migration ou Acquitter.
    
    Si vous sélectionnez « Réessayer la migration », les identités des utilisateurs peuvent générer différents types de conflits. Dans ce cas, résolvez les conflits selon les besoins jusqu’à ce que l’onglet Tous les échecs affiche « 0 » comme dans l’image ci-dessous.
    
    ![Résumé de la migration d’identité n’indiquant aucun échec.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_failures_acknowledge.png)
    
    **Remarque :** Les identités d’utilisateur reconnues sont ignorées lors des prochaines synchronisations de groupes Active Directory (AD) et LDAP. Si les utilisateurs associés à ces identités d’utilisateur doivent accéder à Tableau Server ultérieurement, consultez [Résoudre les problèmes liés à la migration des identités](https://help.tableau.com/current/server-linux/fr-ca/identity_migration_troubleshoot.htm#acknowledged) pour plus d’informations.

## Étape 2 : Effectuer la migration d’identité

Pour effectuer la migration d’identité, outre la résolution ou le traitement de tous les conflits d’identité, toutes les tâches de migration doivent être exécutées avant que vous puissiez activer le service d’identité pour Tableau Server.

1. Effectuez l’_une_ des actions suivantes :
    
    - Pour exécuter les tâches de migration d’identité maintenant, en regard de l’en-tête Présentation de la migration, cliquez sur la flèche déroulante Modifier la programmation, puis sélectionnez Exécuter maintenant.
        
        ![Menu déroulant pour modifier la programmation de la migration avec les options Désactiver ou Exécuter maintenant.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_overview_runnow.png)
    - Vous pouvez également attendre que la migration s’exécute à la prochaine heure programmée.
2. Sur la page Migration des identités, vérifiez que l’aperçu de la migration indique 100 % terminé.
    
    ![Barre de progression de la migration d’identité indiquant un achèvement de 100 %.](/tableau/current/fr-ca/server-linux/fr-ca/Img/id_mig_complete.png)

## Étape 3 : Configurer Tableau Server pour utiliser le service d’identité

Une fois la migration d’identité terminée, configurez Tableau Server pour utiliser le service d’identité afin de garantir une structure d’identité plus sécurisée et immuable pour le processus de provisionnement et d’authentification des utilisateurs.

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

## Étape 4 : S’assurer que les pools d’identités sont activés

1. Exécutez les commandes suivantes :
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Remarque :** L’exécution de ces commandes entraîne le redémarrage de Tableau Server.