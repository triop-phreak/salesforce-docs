---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4efd5b47c71946de740934a5cc5db7ae74879403fbcde47c3c96120fc00e2245
title: Installer Tableau Server avec un répertoire de fichiers externe
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/server_external_filestore_storage_new_install.md
canonical_url: https://help.tableau.com/current/server/fr-fr/server_external_filestore_storage_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d7480b392176294db36f47adfebe3a755b876cf155eb163ea499b8a2fba500f
description: Install Tableau Server with External File Store on a network share.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server avec un répertoire de fichiers externe

Cette rubrique vous guide à travers le processus de configuration d’un partage réseau qui sera votre répertoire de fichiers pour une nouvelle installation de Tableau Server. Si vous tentez cette opération sur une installation existante de Tableau Server utilisant un répertoire de fichiers local, voir [Reconfigurer le répertoire de fichiers](https://help.tableau.com/current/server/fr-fr/server_external_filestore_storage_reconfigure.htm).

## Conditions préalables

- Vous devez utiliser Tableau Server 2020.1 ou version ultérieure.
- Vous devez disposer d’un partage réseau utilisable comme option de stockage. Pour obtenir des recommandations sur la solution de stockage, consultez la section [Considérations sur les performances en cas d’utilisation d’un répertoire de fichiers externe](https://help.tableau.com/current/server/fr-fr/server_external_filestore_performance.htm).
    
    Utilisez **Partage SMB** pour les installations Windows.
    
    Estimation de la taille de stockage : vous devez prendre en compte la quantité de stockage nécessaire pour la publication et l’actualisation d’extraits. Vous devez également prendre en compte la taille de la sauvegarde du référentiel, sauf si vous choisissez spécifiquement d’effectuer la sauvegarde de votre référentiel séparément, comme décrit dans la rubrique [Option 2 : Sauvegarder le référentiel séparément](https://help.tableau.com/current/server/fr-fr/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extraits :
        - Considérez le nombre d’extraits qui seront publiés sur Tableau Server et la taille de chaque extrait. Testez vos besoins en publiant plusieurs extraits sur Tableau Server, puis en vérifiant l’espace disque utilisé. Vous pouvez utiliser cette quantité d’espace disque pour vous aider à déterminer le nombre d’extraits qui seront publiés sur Tableau Server dans la durée ainsi que l’augmentation de taille de chaque extrait existant.
        - Considérez l’espace requis par le répertoire temporaire pendant une actualisation d’extrait. Le répertoire temporaire, sur lequel un extrait est stocké pendant une actualisation, peut demander jusqu’à trois fois la taille de fichier finale de l’extrait.
    - Sauvegarde du référentiel :
        - Pour obtenir une estimation des données du référentiel, vérifiez la taille du répertoire `<data directory>/pgsql/data/base`.
        - Pour obtenir la taille exacte des données du référentiel, ouvrez le fichier de sauvegarde et utilisez la taille du fichier `workgroup.pg_dump`.
- Les capacités Advanced Management doivent être activées sur votre serveur. Pour en savoir plus sur Advanced Management, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server/fr-fr/itm_intro.htm).

## Installer Tableau Server avec un répertoire de fichiers externe

Vous pouvez installer Tableau Server avec un répertoire de fichiers en utilisant un partage réseau pour stocker les données de Tableau Server. Cette solution remplace la nécessité d’exécuter le processus Répertoire de fichiers localement. Pour en savoir plus sur cette solution et ses avantages, consultez [Répertoire de fichiers externe Tableau Server](https://help.tableau.com/current/server/fr-fr/server_external_filestore_storage.htm).

Utilisez les étapes suivantes pour installer votre Tableau Server avec le répertoire de fichiers externe pendant l’installation :

### Étape 1 : Configurer un partage réseau

Sur votre serveur de fichiers :

1. Créez et partagez un répertoire à utiliser comme répertoire de fichiers externe Tableau Server.
2. Assurez-vous que le partage réseau est accessible en tant que répertoire au même emplacement sur tous les nœuds du Tableau Server.
3. Créez le répertoire Tableau dans votre partage réseau et donnez un accès complet au compte **Network Service** et au compte d’utilisateur du domaine que vous prévoyez d’utiliser pour le compte **Exécuter en tant qu’utilisateur**.
    
    Nous vous recommandons d’appeler le répertoire '**tableau**'.
    
    `\\hostname\<network share>\tableau\`
    
    **Remarque :**  
    \- Le compte Network Service peut être utilisé pour accéder à des ressources sur des ordinateurs distants dans le même domaine Active Directory, mais nous vous recommandons de configurer un compte de domaine pour le compte **Exécuter en tant que service** à utiliser dans ce scénario. Pour plus d’informations, consultez [Compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-fr/runas.htm).  
    \- Les services qui fonctionnent comme le compte Network Service accèdent aux ressources du réseau en utilisant les informations d’identification du compte de l’ordinateur dans le format _<domain\_name>\\<computer\_name>$_.  
    Si vous utilisez Active Directory pour gérer les autorisations et l’accès aux utilisateurs, voici un moyen recommandé de gérer les autorisations pour votre partage réseau :  
    \- Créez un groupe de sécurité Active Directory.  
    \- Ajoutez les comptes d’ordinateur pour le cluster Tableau avec le compte **Exécuter en tant qu’utilisateur** à ce groupe.  
    \- Accordez au groupe de sécurité l’accès au partage réseau. De cette façon, si vous avez besoin d’ajouter ou de supprimer un ordinateur sur le cluster, vous pouvez simplement apporter la modification au groupe de sécurité.
4. **Vérifiez que le partage réseau est correctement configuré** : depuis Tableau Server, exécutez une commande pour écrire sur un partage réseau et vérifiez que vous êtes en mesure d’écrire dessus.

### Étape 2 : Télécharger et installer TSM

1. Téléchargez le programme d’installation de Tableau Server.
2. Ouvrez une invite de commande en tant qu’utilisateur doté d’un accès administrateur à l’ordinateur où vous souhaitez installer Tableau Server.
3. Exécutez le programme d’installation depuis la ligne de commande en utilisant les options /SILENT et /ACCEPTEULA :
    
    `tableau-setup-tsm-<branch>.<build>-x64.exe/SILENT/ACCEPTEULA`
    
    **Remarque :** il existe différentes options d’installation que vous pouvez spécifier lors de l’installation depuis l’interface en ligne de commande par exemple, pour modifier les chemins d’installation et de journalisation, ou pour spécifier le port du contrôleur TSM. Pour obtenir la liste complète des commutateurs que vous pouvez spécifier lors de l’installation depuis l’interface en ligne de commande, consultez [Commutateurs d’installation et propriétés pour Tableau Server](https://help.tableau.com/current/server/fr-fr/silent_installer_flags.htm).

### Étape 3 : Activer et enregistrer Tableau Server

Fournissez la clé Tableau Server et la clé Advanced Management dans l’étape d’activation. Vous devrez exécuter la commande suivante deux fois, d’abord avec la clé produit Tableau Server et ensuite avec la clé produit Advanced Management :

`tsm licenses activate -k <product key>`

### Étape 4. Activer le répertoire de fichiers externe

La configuration de Tableau Server avec un référentiel externe ne peut être effectuée qu’à l’aide de l’interface en ligne de commande TSM.

1. Activez la fonction de stockage réseau à l’aide des commandes tsm suivantes :
    
    `tsm topology external-services storage enable --network-share \\hostname\<network share>\tableau\`
    
    Le programme d’installation crée automatiquement la structure de répertoires suivante dans le partage :
    
    **Sauvegardes des données PostgreSQL :**
    
    _tableau\_data\\tabsvc\\repository\_backup_
    
    **Remarque :** ce répertoire sera créé la première fois que vous créez une sauvegarde.
    
    **Extraits et révisions des classeurs :**
    
    _tableau\_data tabsvc\\dataengine\\extracts_
    
    tableau\_data\\tabsvc\\dataengine\\revisions

### Étape 5 : Configurer les paramètres du nœud initial

Suivez les instructions fournies dans la rubrique [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server/fr-fr/config_general.htm).

### Étape 6 : Terminer l’installation

Vous devez créer un compte administrateur initial pour Tableau Server.

- Si vous avez configuré un magasin d’identités local lors de l’installation, spécifiez le nom et le mot de passe que vous souhaitez utiliser.
- Si vous avez configuré un magasin d’identités LDAP ou Active Directory lors de l’installation, vous devez spécifiez un compte utilisateur appartenant au répertoire.

Pour créer l’utilisateur initial, exécutez la commande tabcmd suivante :

`tabcmd initialuser --server localhost:80 --username '<new-admin-username>'`

Après l’exécution de la commande, l’interpréteur vous invite à saisir un mot de passe d’administration.

### Étape 7 : Tâches postérieures à l’installation

Après avoir créé le compte d’administrateur Tableau Server, continuez votre déploiement en parcourant les étapes de configuration décrites dans les rubriques [Tâches postérieures à l’installation](https://help.tableau.com/current/server/fr-fr/config_post_install.htm).

## Qui peut le faire ?

Les administrateurs Tableau Server peuvent installer et configurer Tableau Server et le répertoire de fichiers externe. En outre, vous devez disposer des autorisations et de l’accès nécessaires pour configurer le partage réseau à utiliser avec Tableau Server.

## Suivant

[Sauvegarde et restauration avec un répertoire de fichiers externe](https://help.tableau.com/current/server/fr-fr/server_external_filestore_storage_backup_restore.htm)