---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed2eaf84df7a513b468da7b1f35385a32f49aee79936d7a5a6d36a102fe6ff8b
title: Migrer Tableau Server de Windows vers Linux
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/restore_from_backup_linux.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/restore_from_backup_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86ceef66e3ed8c5a55980c3a83fc7730dbf0f39c1e69b8136ad9baaa903a02a5
description: Migrate Tableau Server from Windows to Linux by restoring a backup.
---
[Passer au contenu principal](#main-content)

# Migrer Tableau Server de Windows vers Linux

Les clients exécutant Tableau Server sur Windows peuvent migrer vers Linux en prenant une sauvegarde de leur installation Tableau existante, et en la restaurant sur une nouvelle installation sur Linux. Cette rubrique décrit les étapes nécessaires pour effectuer cette migration. Vous ne pouvez pas migrer ou mettre à niveau depuis une version bêta de Tableau Server sur Linux vers la version officielle distribuée.  

Les étapes de base de migration de Tableau Server sur Windows vers Tableau Server sur Linux incluent :

1. [Étape 1 : Planifier votre migration](#PlanMigration)—Planifiez votre migration, y compris la collecte de toutes les informations nécessaires pour réussir. Lors de cette étape, vous devrez vous familiariser avec les différences potentielles entre Tableau Server sur Windows et Tableau Server sur Linux.
2. [Étape 2 : Créer une sauvegarde](#CreateWinBackup)—Créez une sauvegarde de Tableau Server sur Windows.
3. [Étape 3 : Installer Tableau Server sur Linux et restaurer la sauvegarde Windows](#InstallandRestore)—Installez une nouvelle instance de Tableau Server sur Linux dans un environnement de test pour pouvoir tester la migration, puis restaurez votre sauvegarde Windows. La restauration de votre sauvegarde Windows restaure le contenu Tableau (utilisateurs, projets, sites, classeurs et sources de données), mais ne restaure pas les personnalisations. Vous devez donc consacrer un peu de temps à configurer Tableau Server sur Linux pour répondre aux besoins de votre organisation. En cas d’installation multinœud, vous devez ajouter des nœuds et les configurer séparément.
4. [Étape 4 : Tester Tableau Server sur Linux](#TestTSLinux)—Essayez Tableau Server sur Linux pour vérifier que le contenu est tel qu’attendu, et que les utilisateurs peuvent effectuer toutes les actions qu’ils effectuent sur Windows. Examinez plus particulièrement les changements identifiés comme différences potentielles entre Tableau Server sur Windows et Tableau Server sur Linux. Incluez les principales parties prenantes lors des tests afin de tirer parti de leur savoir et de faciliter la communication concernant les changements à venir.
5. [Étape 5 : Installer Tableau Server sur Linux dans votre environnement de production et restaurer la sauvegarde Windows](#InstallProd)—Une fois que vous êtes satisfait des performances de Tableau Server sur Linux, installez Tableau dans votre environnement de production Linux et restaurez la sauvegarde Windows.

## Étape 1 : Planifier votre migration

La réussite de votre migration de Windows vers Linux nécessite quelques étapes préparatoires. Vérifiez que les conditions suivantes sont remplies :

- **Magasin d’identités** : Vous pouvez uniquement restaurer à partir d’une sauvegarde présentant le même type de banque d’identités que le serveur en cours d’exécution. Par exemple, une sauvegarde à partir d’un serveur utilisant l’authentification locale peut être restaurée sur une instance Tableau Server initialisée avec l’authentification locale, mais une sauvegarde depuis un serveur utilisant l’authentification Active Directory ne peut pas être restaurée sur un serveur initialisé avec l’authentification locale. Pour modifier le magasin d’identités depuis un magasin d’identités local en un magasin d’identités externe, consultez [Changement de magasin d’identités](https://help.tableau.com/current/server-linux/fr-fr/reconfig_change_auth.htm).
- **Administrateur du serveur** : vous devez disposer d’un mot de passe pour au moins un des comptes utilisateur dotés de privilèges Administrateur du serveur depuis le déploiement source (Windows) de Tableau Server. Vous devez utiliser le même utilisateur que l’administrateur du serveur dans le déploiement migré vers Linux.
- **Nouvelle installation de Tableau Server pour Linux** : lorsque vous installez Tableau Server sur Linux plus tard dans cette rubrique, veillez à utiliser la même banque d’identités que celle utilisée sur Windows, et ne créez pas d’utilisateurs ou de contenu. Lorsque vous restaurez le fichier de sauvegarde Windows sur le déploiement Linux de Tableau Server, l’ensemble des données utilisateur et du contenu est remplacé par le fichier de sauvegarde Windows.
- **Différences entre Windows et Linux** : prenez connaissance des différences entre Tableau Server sur Windows et sur Linux pour en avoir conscience et pouvoir les examiner dans votre environnement de test.
    
    - Il se peut que vous deviez installer toutes les polices personnalisées sur votre ordinateur Linux et qu’elles offrent un rendu différent sur Linux par rapport à Windows.
    - Les options de connexion pour Linux sont un sous-ensemble de celles disponibles pour Tableau Server sur Windows. Vérifiez les types de connexion disponibles et assurez-vous que celles dont vous avez besoin sont prises en charge.

## Étape 2 : Créer une sauvegarde

Utilisez TSM pour créer la sauvegarde.

Si vous migrez depuis Tableau Server sur Windows :

1. Connectez-vous à l’ordinateur exécutant Tableau Server sur Windows.
2. Ouvrez une invite de commande en tant qu’administrateur.
3. Exécutez la commande suivante :
    
    tsm maintenance backup -f <filename> -d
    
    Incluez l’indicateur `-d` de manière à inclure la date dans le nom du fichier de sauvegarde.

Pour plus d’informations, consultez [Sauvegarder les données Tableau Server](https://help.tableau.com/current/server/fr-fr/db_backup.htm) dans l’aide de Tableau Server sur Windows.

## Étape 3 : Installer Tableau Server sur Linux et restaurer la sauvegarde Windows

Dans un environnement de test, installez Tableau Server sur Linux :

- Installez Tableau Server pour Linux selon la procédure [Installer et configurer Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/install_config_top.htm). Utilisez la même banque d’identités que sur votre déploiement Windows et ne créez pas d’utilisateurs ni de contenu.

Restaurez la sauvegarde Tableau Server sur Windows :

1. Copiez le fichier de sauvegarde Windows sur l’ordinateur exécutant Tableau Server sur Linux. Par défaut, le processus de restauration recherche le fichier dans cet emplacement :
    
    `` `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` ``
    
    Vous pouvez modifier l’emplacement. Pour plus d’informations, consultez [Chemins d’accès des fichiers tsm](https://help.tableau.com/current/server-linux/fr-fr/cli_default_filepaths_tsm.htm).
2. Entrez la commande suivante pour arrêter Tableau Server :
    
    `tsm stop`
3. Exécutez la commande suivante pour restaurer à partir du fichier de sauvegarde :
    
    `tsm maintenance restore -f <filename.tsbak>`
    
    où `<filename.tsbak>` est le nom de votre fichier de sauvegarde, par exemple `tabserver-2017-10-20.tsbak`.
    
    Pour plus d’informations, consultez [tsm maintenance restore](https://help.tableau.com/current/server-linux/fr-fr/cli_maintenance_tsm.htm#tsm3)
4. Entrez la commande suivante pour démarrer Tableau Server :
    
    `tsm start`

Après la restauration de votre contenu Tableau, il vous faudra peut-être configurer Tableau Server. Par exemple, si vous migrez depuis une installation multinœud, vous devrez ajouter les nœuds supplémentaires et les configurer. Vous devrez aussi configurer toutes les personnalisations que vous aviez effectuées sur Windows, y compris copier des fichiers d’image ou de logo le cas échéant.

## Étape 4 : Tester Tableau Server sur Linux

Une fois que vous avez installé Tableau Server sur Linux et restauré votre sauvegarde Windows, vous pouvez tester la nouvelle version de Tableau Server. Étant donné que le processus de restauration ne restaure que le contenu sur Tableau, il vous faudra peut-être mettre à jour la configuration, la topologie (en ajoutant des nœuds supplémentaires par exemple), et toutes les personnalisations que vous avez sur votre installation Windows.

Pensez aussi à vous familiariser avec les différences entre Windows et Linux, ainsi qu’avec les problèmes potentiels. Testez les fonctions de base, ainsi que les aspects spéciaux du serveur sur lequel repose votre organisation. Par exemple, il se peut que votre organisation utilise des données clés avec Tableau. Testez ces données pour être sûr d’obtenir le résultat attendu.

Domaines à envisager de tester :

- **Accès utilisateur**. Vérifiez que les utilisateurs de Tableau Server, y compris les administrateurs, peuvent se connecter. Testez votre processus normal de connexion des utilisateurs. Demandez à quelques-un des vos utilisateurs de prendre part au test pour s’assurer qu’ils parviennent à se connecter comme prévu et qu’ils voient le même contenu que s’ils avaient accès à votre environnement de production.
- **Affichage des vue administratives intégrées**. Avec cette version de Tableau Server sur Linux, vous devez installer les pilotes PostgreSQL manuellement, et les vues administratives en dépendent. Vérifiez que vous avez installé les pilotes nécessaires en accédant aux vues administratives intégrées. Pour plus d’informations, consultez [Vues administratives](https://help.tableau.com/current/server-linux/fr-fr/adminview.htm) .
- **Disponibilité des sources de données**. Tableau Server sur Linux prend en charge un sous-ensemble des sources de données qui se trouvent dans Tableau Server sur Windows. Vous devez vérifier que les sources de données utilisées par votre organisation sont prises en charge sur Linux, et installer les pilotes nécessaires. Pour plus d’informations sur les sources de données prises en charge, consultez [Spécifications techniques de Tableau Server](https://www.tableau.com/fr-fr/products/techspecs#server). Pour plus d’informations sur l’installation des pilotes, consultez [Pilotes de base de données](https://help.tableau.com/current/server-linux/fr-fr/dbdriver.htm).
- **Accéder à des source de données basée sur des fichiers sur des lecteurs partagés**. Les sources de données telles que les fichiers Excel sur les lecteurs réseau nécessitent des actions spéciales pour pouvoir être accessibles depuis Linux. Vous-même ou votre département informatique devez monter ces lecteurs et mettre à jour tous les classeurs en utilisant ces sources de données. Pour plus d’informations sur la connexion à des lecteurs réseau, consultez la [Communauté Tableau](https://community.tableau.com/s/question/0D54T00000G54qOSAR/tableau-server-on-linux-connecting-to-a-windows-shared-directory).
- **Affichage des classeurs publiés** Demandez aux utilisateurs qui sont familiers avec le contenu d’essayer d’afficher des classeurs publiés pour vous assurer qu’ils apparaissent comme prévu. Testez les vues intégrées dans les pages Web (par exemple, dans les pages SharePoint). Gardez notamment à l’esprit que les polices peuvent différer entre Windows et Linux, et que vous devrez peut-être ajouter certaines polices personnalisées à votre ordinateur Linux, ou les remplacer par d’autres polices si elles ne sont pas disponibles sur Linux. Les dispositions des tableaux de bord peuvent également différer, en raison des différences de polices.
- **Processus du serveur**. Connectez-vous à Tableau Server en tant qu’un administrateur de serveur, puis ouvrez la page État du serveur pour vérifier que tous les services et processus s’exécutent comme prévu. Gardez à l’esprit les changements intentionnels dus aux modifications apportées dans la version 10.5. Pour plus d’informations, consultez [Moteur de données Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/data_engine2_intro.htm).
- **Publication de classeurs et de sources de données**. Demandez aux utilisateurs de publier et d’afficher des classeurs et des sources de données de Tableau Desktop pour vous assurer que tout fonctionne normalement. Il vous faudra peut-être installer des pilotes pour prendre en charge les connexions de source de données que vous utilisez. Consultez [Pilotes de base de données](https://help.tableau.com/current/server-linux/fr-fr/dbdriver.htm).
- **Abonnements et actualisations d’extraits**. Exécutez manuellement quelques actualisations d’extraits pour vérifier qu’elles se sont correctement déroulées. Exécutez quelques actualisations d’extraits clés pour vérifier qu’elles se sont correctement déroulées.
- **Autorisations**. Confirmez que les autorisations sont toujours définies comme prévu pour les utilisateurs et le contenu.
- **Utilitaires de ligne de commande et API**. Le cas échéant, testez les utilitaires de ligne de commande (tsm et tabcmd) et l’accès au programme via les API.

## Étape 5 : Installer Tableau Server sur Linux dans votre environnement de production et restaurer la sauvegarde Windows

Une fois que vous avez terminé la phase de test et identifié les points nécessitant des modifications supplémentaires de votre part, ou une communication à l’attention de vos utilisateurs, vous êtes prêt à installer Tableau Server sur Linux dans votre environnement de production et à restaurer la sauvegarde Windows. Pour cela, procédez comme décrit ci-dessus.