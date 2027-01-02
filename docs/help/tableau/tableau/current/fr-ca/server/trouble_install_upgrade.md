---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff2120b694e28ad0309b4b2ca44d07f5101fc00618538c67c0ec633f059fc5be
title: Résoudre les problèmes d’installation et de mise à niveau de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/trouble_install_upgrade.md
canonical_url: https://help.tableau.com/current/server/fr-ca/trouble_install_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52f32c4118cb0918a60ddeeacc7393e121bed65d76a38cc7612a6978bc22aefd
description: Troubleshoot Tableau Server install and upgrade issues.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes d’installation et de mise à niveau de Tableau Server

Suivez les suggestions de cette rubrique pour résoudre les problèmes courants liés à Tableau Server. Pour connaître les étapes de dépannage supplémentaires selon le statut des processus de la page État, consultez [Résoudre les problèmes liés aux processus de serveur](https://help.tableau.com/current/server/fr-ca/service_status_troubleshoot.htm).

**Important :** Depuis la version 2026.3, Tableau Server installe des services requérant l’extension pgvector dans la base de données PostgreSQL (référentiel). Cette extension est déjà installée depuis Tableau Server version 2026.2. Toutefois, avec un référentiel externe, il faudra peut-être installer et configurer vous-même l’extension pgvector. Pour plus d’informations, consultez [À propos de Tableau Server et de l’extension pgvector dans PostgreSQL](https://help.tableau.com/current/server/fr-ca/server_repository_pgvector.htm).

## Étapes de dépannage générales

Vous pouvez résoudre de nombreux problèmes de Tableau Server en suivant des procédures simples :

1. Assurez-vous que l’espace disque est suffisant sur chaque ordinateur exécutant Tableau Server. Un espace disque insuffisant peut être à l’origine d’un échec d’installation, d’un échec de mise à niveau ou de problèmes d’exécution de Tableau Server.
2. Redémarrez Tableau Server. Vous pouvez résoudre les problèmes liés aux processus qui n’ont pas entièrement démarré en redémarrant Tableau Server de façon contrôlée. Pour redémarrer Tableau Server, utilisez la commande [`tsm restart`](https://help.tableau.com/current/server/fr-ca/cli_restart_tsm.htm#restart). Ceci arrête tous les processus associés à Tableau Server, puis les redémarre.
3. Réindexez Tableau Server. Vous pouvez résoudre les problèmes liés à l’indexation en réindexant Tableau Server. Pour réindexer Tableau Server, utilisez la commande [`tsm maintenance reindex-search`](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsmmaintenancereindex). Pour plus d’informations, consultez [Réindexer le serveur d’indexation et de recherche Tableau (2023.3 et versions ultérieures)](#Reindexing) ci-dessous.
4. Redémarrez l’ordinateur sur lequel Tableau Server est exécuté. Certains problèmes, tels que ceux liés à la connectivité des sources de données, peuvent être résolus par le redémarrage de l’ordinateur serveur.

## Problèmes d’installation courants de Tableau Server

### Emplacement des fichiers journaux d’installation

Les fichiers journaux d’installation sont écrits sur le répertoire `\Temp` du compte utilisateur exécutant le programme d’installation. Dans la plupart des cas, il se trouve à l’emplacement : `C:\Users\<user>\AppData\Local\Temp`.

Pour déterminer si le répertoire `\Temp` concerne l’utilisateur connecté, exécutez la commande suivante à l’invite de commande Windows : `ECHO %Temp%`.

### Le programme d’installation ne vous demande pas l’emplacement d’installation

Si vous installez Tableau Server pour la première fois, il vous est demandé d’indiquer l’emplacement d’installation souhaité. _Si vous ne voyez pas cette invite, il se peut qu’il reste des fichiers ou des répertoires d’une installation précédente, même si vous avez désinstallé Tableau._ Pour supprimer complètement toute trace de Tableau Server, exécutez le script `tableau-server-obliterate.cmd`, puis redémarrez l’ordinateur et essayez d’installer à nouveau.

**Important :** si vous avez créé une sauvegarde de Tableau (`<file>.tsbak`) que vous souhaitez conserver (par exemple pour la restaurer sur votre nouvelle installation), copiez ce fichier sur un emplacement sûr sur un autre ordinateur pour qu’il ne soit pas supprimé lors du nettoyage de votre ordinateur Tableau.

### Le programme d’installation ne redémarre pas Windows

Lorsque vous installez Tableau Server, le programme d’installation peut vous demander de redémarrer Windows à la fin de l’installation. Dans certains cas, cliquer sur Redémarrer ne redémarre pas l’ordinateur. Cela peut se produire lorsqu’un programme d’installation de composants tiers demande un redémarrage de Windows.

Si cliquer sur Redémarrer ne redémarre pas Windows, terminez l’installation en redémarrant manuellement Windows.

### L’installation de TSM échoue avec l’erreur « initialization failed »

Si vous tentez d’installer Tableau Server et que l’installation échoue avec cette erreur :

Tableau server initialization failed  
See install log at C:\\ProgramData\\Tableau\\Tableau Server\\logs

Ce peut être lié à un problème d’autorisations sur votre ordinateur. L’utilisateur est connecté à Windows et l’installation de Tableau nécessite des autorisations d’administrateur sur le lecteur C, sur les dossiers C :\\Windows et C :\\Windows\\System32, et sur le fichier cmd.exe. Ceci s’applique même si vous n’installez pas Tableau sur le lecteur C.

Pour plus d’informations, consultez la [Base de connaissances de Tableau](https://kb.tableau.com/articles/issue/errors-tableau-server-initialization-failed-and-initdb-could-not-execute-command?lang=fr-ca).

### L’écran d’initialisation de TSM ne s’affiche pas

Lorsque vous installez ou mettez à niveau Tableau Server, si le navigateur s’ouvre sans que rien ne s’affiche, vous devrez peut-être ajouter le nom d’hôte à la liste des sites de confiance. Vous pouvez également effacer le cache du navigateur ou utiliser un autre navigateur. Pour plus d’informations, consultez la [Base de connaissances de Tableau](https://kb.tableau.com/articles/issue/tsm-initialization-window-does-not-render-in-server-side-web-browser-window?lang=fr-ca).

### Plusieurs tentatives d’installation échouent

Si vous tentez d’installer Tableau Server et que l’installation échoue, toute tentative suivante d’installation risque d’échouer à moins que vous n’exécutiez le script `tableau-server-obliterate``.cmd` pour éliminer Tableau de l’ordinateur.

> [!IMPORTANT]
> 
> **Important :** vous devez exécuter le script `tableau-server-obliterate.cmd` à partir d’une invite de commande 64 bits. Par exemple, exécutez `cmd.exe` dans le dossier `C:\Windows\System32`. Si vous exécutez le script à partir d’une invite de commande 32 bits, le script ne supprimera pas complètement Tableau, et les installations suivantes peuvent échouer. Pour déterminer si vous exécutez une invite de commande 64 bits, saisissez `echo %processor_architecture%` dans votre fenêtre de commande. Si le résultat inclut « 64 » ( par exemple `AMD64`), l’invite de commande est une invite de 64 bits. Si le résultat inclut « x86 », vous exécutez une invite 32 bits. Pour plus d’informations, reportez-vous à la documentation Microsoft adaptée à vos versions de Windows.

Une tentative d’installation infructueuse peut laisser l’ordinateur dans un état susceptible d’entraîner l’échec des tentatives suivantes, avec des erreurs qui ne semblent pas directement liées à une précédente tentative d’installation.

Pour corriger ce problème, exécutez le script `tableau-server-obliterate``.cmd` afin de nettoyer toute trace de la précédente tentative d’installation, puis redémarrez l’ordinateur. Pour plus d’informations, consultez [Exécution du script tableau-server-obliterate](https://help.tableau.com/current/server/fr-ca/remove_tableau.htm#RunObliterate).

**Important :** si vous avez créé une sauvegarde de Tableau (`<file>.tsbak`) que vous souhaitez conserver (par exemple pour la restaurer sur votre nouvelle installation), copiez ce fichier sur un emplacement sûr sur un autre ordinateur pour qu’il ne soit pas supprimé lors du nettoyage de votre ordinateur Tableau.

### Le script obliterate génère une erreur : "refresh-environment-variables.cmd" n’est pas reconnu comme une commande interne ou externe

Si vous utilisez le panneau de configuration pour désinstaller Tableau Server puis que vous exécutez le script `tableau-server-obliterate.cmd` pour supprimer complètement Tableau de votre ordinateur, il se peut que le script génère une erreur au sujet de refresh-environment-variables. Ceci se produit parce qu’un second script appelé par le script obliterate n’a pas été déplacé vers le répertoire temp. Vous pouvez ignorer cette erreur.

### L’installation échoue du fait de la configuration matérielle

Tableau Server ne peut pas être installé si l’ordinateur sur lequel vous effectuez l’installation ne possède pas la configuration matérielle minimale requise. Les exigences s’appliquent à tous les ordinateurs sur lesquels vous installez Tableau Server. Pour plus de détails sur la configuration matérielle minimale requise, consultez [Configuration matérielle minimale requise et recommandée pour Tableau Server](https://help.tableau.com/current/server/fr-ca/server_hardware_min.htm).

### L’installation ou la mise à niveau échoue du fait de la configuration du processeur

Tableau Server exige que les processeurs prennent en charge les ensembles d’instructions SSE4.2 et POPCNT. Vous ne pouvez pas installer ou mettre à niveau Tableau Server sur des ordinateurs dont les processeurs ne prennent pas en charge ces ensembles d’instructions.

Vous pouvez voir ce message d’erreur en procédant à une nouvelle installation, ou en préparant la mise à niveau d’une installation existante : 

Your computer’s processor doesn’t meet the minimum requirements that Tableau requires to install the software. If you are using a VM, make sure Processor compatibility mode is off.

Les ensembles d’instructions SSE4.2 et POPCNT sont courants depuis plus de 10 ans et la plupart des processeurs récents les prennent en charge. Mais si vous recevez une erreur liée aux exigences minimales du processeur lorsque vous essayez d’installer ou de mettre à niveau Tableau Server sur une machine virtuelle (VM), il est possible que le mode de compatibilité du processeur soit activé sur la VM. Pour installer ou mettre à niveau Tableau avec succès sur une machine virtuelle, assurez-vous que le mode de compatibilité du processeur est désactivé.

## Problèmes de mise à niveau courants de Tableau Server

### Emplacement des fichiers journaux de mise à niveau

Par défaut, le fichier journal de mise à niveau, `app-upgrade.log`, est écrit sur `C:\ProgramData\Tableau\Tableau Server\logs`.

### Erreur : Impossible d’établir une connexion avec Active Directory

Tableau Server exige des connexions sécurisées avec Active Directory. Si votre instance actuelle de Tableau Server communique avec Active Directory sur un canal non chiffré, la mise à niveau échouera.

Pour résoudre ce problème, suivez l’une des étapes ci-dessous :

- Examinez et résolvez le problème de l’échec de la connexion sécurisée. Consultez la rubrique Microsoft, [Problèmes de connexion LDAP sur SSL](https://docs.microsoft.com/fr-ca/troubleshoot/windows-server/identity/ldap-over-ssl-connection-issues).
- Exécutez les commandes suivantes pour autoriser une connexion non sécurisée sur votre version actuelle de Tableau Server avant la mise à niveau :
    
    `tsm configuration set -k wgserver.domain.allow_insecure_connection -v true --force-keys`
    
    `tsm pending-changes apply`
    
    Une fois la mise à niveau terminée, nous vous recommandons de sécuriser le canal puis de définir cette option sur `false`.
    
    **Remarque :** par défaut (quand `wgserver.domain.allow_insecure_connection` est défini sur `false`), la synchronisation du groupe Active Directory échoue si le canal de communication avec Active Directory n’est pas chiffré.

### Les cartes ne s’affichent pas ou s’affichent incomplètement après la mise à niveau

Vérifiez que votre environnement est configuré pour autoriser l’accès au port 443 à `mapsconfig.tableau.com` et à `api.mapbox.com`.

Pour plus de détails sur les exigences d’accès à Internet, consultez [Communication avec Internet](https://help.tableau.com/current/server/fr-ca/plan_network.htm).

### Erreur de script mise à niveau : « Tableau Server Version change validation failed. » (Le changement de version de Tableau Server n’a pas pu être validé)

Lors de la mise à niveau, si vous exécutez le script `upgrade-tsm` depuis le répertoire `scripts.<version_code>` pour la version antérieure, la mise à niveau échouera avec une erreur :

Tableau Server Version change validation failed.
Tableau Server <version> is already installed.

Si cette erreur s’affiche, modifiez le répertoire `scripts.<version_code>`pour la version que vous venez d’installer et exécutez le script à partir de là.

### Lors de la mise à niveau sur plusieurs nœuds, l’initialisation d’un nœud supplémentaire échoue avec l’erreur « Enter your credentials again »

Si vous tentez d’initialiser un nœud supplémentaire lors de la mise à niveau de Tableau Server et que cette erreur s’affiche :

Enter your credentials again. The credentials you enter must provide administrative access to the computer where you generated the configuration file.

cela indique que le nœud ne peut pas se connecter au nœud initial, ni communiquer avec lui. Ce phénomène peut avoir plusieurs causes :

- Les identifiants que vous avez saisis ne sont pas valides, ou vous avez fait une erreur de saisie. Les informations d’identification doivent appartenir à un utilisateur doté d’autorisations administratives sur l’ordinateur sur lequel Tableau Server a été installé initialement. Vous n’avez pas besoin d’utiliser les informations d’identification de l’utilisateur qui a créé le fichier bootstrap, mais si vous le faites, vous avez l’assurance d’utiliser des informations d’identification valides.
- Le pare-feu local de l’ordinateur que vous tentez d’ajouter n’autorise pas la communication avec le nœud initial. Pour plus d’informations, consultez [Configuration du pare-feu local](https://help.tableau.com/current/server/fr-ca/requ.htm#firewall).

### La mise à niveau échoue du fait d’un espace disque insuffisant

Si l’espace disque est insuffisant pour que le programme d’installation de Tableau Server s’exécute et effectue la mise à niveau, l’installation échoue. La quantité d’espace disque requis dépend de la taille de votre base de données de référentiel, ainsi que du nombre et de la taille de vos extraits.

Pour libérer de l’espace disque :

1. Créez un instantané d’archive de fichiers journaux à l’aide de la commande [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsm4ziplogs).
    
    Après avoir créé le fichier ziplogs, conservez-le en lieu sûr, en dehors de votre installation de Tableau Server.
2. Nettoyez tous les fichiers inutiles à l’aide de la commande [`tsm maintenance cleanup`](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#cleanup). Pour plus d’informations, consultez [Supprimer les fichiers superflus](https://help.tableau.com/current/server/fr-ca/maintenance_cleanup.htm).

### Échec de la mise à niveau lors du travail RebuildSearchIndex

L’étape finale d’une mise à niveau consiste à reconstruire l’index de recherche. À ce stade, tous les services ont été mis à niveau, donc si ce travail échoue, vous pouvez réinitialiser manuellement le serveur de recherche. Vous n’avez pas besoin d’effacer et de recommencer.

L’erreur sera :

An error occurred while rebuilding search index.

Pour réinitialiser le serveur de recherche :

1. Sur le nœud initial, ouvrez une invite de commande en tant qu’administrateur.
    
    Il doit s’agir d’une nouvelle invite de commande car le script de mise à niveau met à jour l’environnement du système pour la nouvelle version.
2. Reconstruisez l’index de recherche à l’aide de la commande [tsm maintenance reindex-search](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsmmaintenancereindex) (2023.3 et versions ultérieures) ou de la commande [tsm maintenance reset-searchserver](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr) (2023.1 et versions antérieures).

### Échec de la mise à niveau

Après la mise à niveau de Tableau Server, la restauration d’une sauvegarde Tableau Server dans le cadre de votre processus de mise à niveau peut provoquer l’erreur suivante :

_« Impossible de restaurer la sauvegarde car Tableau Server utilise les nouvelles tables de service d’identité par défaut. »_

Ce problème se produit car Tableau Server 2022.1 (et versions ultérieures) utilise un schéma d’identité différent de celui que la sauvegarde utilise. Pour résoudre ce problème, consultez [Résoudre les problèmes liés à la migration des identités](https://help.tableau.com/current/server/fr-ca/identity_migration_troubleshoot.htm).

### Échec de la mise à niveau

La fonctionnalité de mise à niveau des points de contrôle vous permet de tenter à nouveau une mise à niveau qui avait échoué. En général, cette fonctionnalité est plus utile pour les administrateurs de serveur expérimentés et les professionnels de l’informatique qui sont à l’aise avec les fichiers journaux Tableau Server et sont prêts à effectuer des recherches dans ces fichiers journaux. La fonctionnalité peut par contre aider dans toutes les mises à niveau qui ont échoué, car elle vous permet de réexécuter le script upgrade-tsm. Le script sera en outre exécuté à partir de la dernière étape réussie, ce qui vous permet de gagner du temps. Pour les utilisateurs expérimentés, il est éventuellement possible d’identifier des problèmes tels que des problèmes d’espace disque, ou des problèmes d’autorisations, de les corriger et de réexécuter la mise à niveau.

Si vous effectuez une mise à niveau et que la mise à niveau échoue, les étapes suivantes peuvent vous aider à terminer la mise à niveau :

- Réexécutez le script `upgrade-tsm`. Les échecs de mise à niveau sont parfois dues à l’expiration du délai d’attente pendant le processus de mise à niveau, et la réexécution du script peut permettre à la mise à niveau de passer outre les problèmes de synchronisation intermittents ou occasionnels. C’est aussi une étape sûre et facile. La réexécution du script ne peut pas avoir d’impact négatif, et au pire, la mise à niveau échouera à nouveau au même point, mais sans nécessiter de repasser par les étapes précédentes.
    
    Le script est installé dans le répertoire `\scripts`  :
    
    Par défaut,
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\upgrade-tsm.cmd`
    
    Si votre mise à niveau Tableau Server échoue lorsque vous réexécutez le script upgrade-tsm et que vous êtes à l’aise avec les fichiers journaux Tableau Server, vous pouvez appliquer ces étapes de dépannage supplémentaires :
- Examinez la sortie du script dans la fenêtre de commande (réexécutez le script si la fenêtre de commande n’est plus ouverte). Vous devez exécuter le script dans une fenêtre de commande avec accès administrateur. Des messages d’erreur utiles peuvent vous aider à identifier la cause de l’échec de la mise à niveau et vous indiquer quelques pistes pour corriger le problème.
- Consultez le fichier `app-upgrade.log`. Toutes les erreurs affichées à la ligne de commande apparaîtront également dans le fichier `app-upgrade.log`, souvent avec plus de détails.
- Consultez le fichier `tabadmincontroller.log`. Les problèmes de mise à niveau qui ne sont pas facilement identifiables dans les deux cas ci-dessus sont probablement le résultat d’un problème dans un travail. Le fichier `tabadmincontroller.log` peut contenir des informations supplémentaires qui vous aident à diagnostiquer le problème.
    
    **Remarque :** Pour plus d’informations sur l’emplacement des fichiers journaux, consultez [Fichiers journaux et emplacement des fichiers journaux Tableau Server](https://help.tableau.com/current/server/fr-ca/logs_loc.htm).

### La mise à niveau échoue en raison de problèmes d’autorisation avec l’emplacement du fichier de sauvegarde/restauration

Le script de mise à niveau confirme les autorisations de l’emplacement du fichier de sauvegarde ou de restauration avant de lancer la mise à niveau. De cette manière, le fichier pourra être enregistré et lu depuis l’emplacement pendant la mise à niveau vers la nouvelle version de Tableau Server.

Autorisations requises pour l’emplacement du fichier de sauvegarde/restauration :

- NetworkService : autorisation de lecture/écriture/exécution
- Compte Exécuter en tant que service : autorisation de lecture/écriture/exécution

Les erreurs seront du type suivant :

The runas user does not have permission to read the backup file: <backup/restore basefilepath>.

Repository restore failed.
An error occurred during installation.
An error occurred while restoring repository.

L’emplacement utilisé par TSM pour la sauvegarde et la restauration est défini par la clé de configuration `basefilepath.backuprestore`. Sa valeur est définie par défaut avec les autorisations appropriées par le programme d’installation, mais celles-ci peuvent être affectées par les règles informatiques de l’entreprise, ou si vous modifiez l’emplacement vers un emplacement que vous avez créé vous-même. La version 2022.1 propose une nouvelle commande qui permet de vérifier les autorisations sur l’emplacement du fichier de sauvegarde/restauration immédiatement après sa création, de manière à éviter les problèmes d’autorisation. Pour plus de détails sur cette commande, consultez [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath).

Pour plus de détails sur le chemin d’accès au fichier de sauvegarde/restauration, consultez [Chemins d’accès des fichiers tsm](https://help.tableau.com/current/server/fr-ca/cli_default_filepaths_tsm.htm).

### Réussite de la mise à niveau, mais impossible d’accéder aux sources de données publiées

Dans des scénarios limités et spécifiques, après la mise à niveau de Tableau Server de la version 2021.3 vers les premières versions de 2023.1 ou 2023.3, les tentatives de connexion ou d'actualisation des sources de données publiées existantes échouent avec cette erreur :

java.io.FileNotFoundException: Unable to fetch data from any other host. This may indicate a lost or invalid folder.

Cela pourrait arriver si :

1. Vous mettez à niveau une installation de Tableau Server qui était la version 2021.3.x à tout moment (vous pouvez exécuter la version 2021.3 ou avoir effectué une mise à niveau de la version 2021.3 vers une version 2022.x)  
      
    _et_
2. Vous mettez à niveau cette installation _vers_ les premières versions de 2023.1 ou 2023.3

#### Aucun impact

Il n'y a aucun problème dans les situations suivantes :

- Dans tous les autres chemins de mise à niveau _à partir de_ 2021.3
- Dans tous les autres chemins de mise à niveau _vers_ 2023.1 ou 2023.3
- Dans toutes les nouvelles installations de 2023.1 et 2023.3

#### Informations complémentaires

Depuis le 16 septembre 2024, toutes les versions problématiques ont été supprimées du site de téléchargement. Si vous devez effectuer une mise à niveau vers la version 2023.1.x ou 2023.3.x, effectuez une mise à niveau vers les versions de maintenance 2023.1.16 ou ultérieures, ou 2023.3.9 ou ultérieures.

Pour plus d’informations à ce sujet, consultez [Known Issues](https://issues.salesforce.com/issue/a028c00000zJkyhAAC/tableau-server--following-upgrade-from-2022311-to-202334-published-data-sources-not-embedded-cannot-be-accessed).

## Problèmes courants d’importation de paramètres

### L’importation de fichiers de paramètres génère une erreur de validation « Non présent sur le nœud » en raison de services manquants

Si vous mettez à niveau en installant une nouvelle version de Tableau Server et en important un fichier de paramètres depuis une version antérieure, vous pouvez rencontrer des erreurs de validation de topologie lors de l’exécution de la commande `tsm settings import`.

Cela peut se produire lorsque vous exportez un fichier de paramètres à partir d’une ancienne version de Tableau Server et que vous l’importez dans une nouvelle version, et que de nouveaux services ont été ajoutés à Tableau entre les deux versions.

Les erreurs seront du type suivant (le service spécifique peut être différent) :

c:\\Users\\mytableau\\Desktop>tsm settings import -f 20183-export.json  
  
Pending topology set.  
There are 1 topology validation errors/warnings.  
  
Service 'elasticserver' is not present on any node in the cluster.  
Service: Elastic Server

Pour résoudre ce problème, ajoutez tous les services manquants à Tableau Server :

1. Pour tout service qui a généré une erreur de validation, ajoutez le service avec un nombre d’instances de 1.
    
    Par exemple, si le serveur Elastic n’est pas présent dans le groupement, définissez le nombre d’instances de processus sur 1 en utilisant le nom de service qui apparaît dans la première ligne du message d’erreur de validation :
    
    tsm topology set-process -n node1 -pr elasticserver -c 1
    
    Répétez cette étape pour chaque service qui entraîne une erreur.
2. Lorsque vous n’avez plus d’avertissements ou d’erreurs, appliquez les modifications en attente :
    
    tsm pending-changes apply

Vos paramètres devraient être importés avec succès.

### L’importation du fichier de paramètres provoque une erreur « La valeur de configuration que vous avez spécifiée ne correspond pas »

Si vous installez une nouvelle version de Tableau Server et que vous importez un fichier de paramètres depuis une version antérieure, vous pouvez rencontrer des erreurs de validation de configuration lors de l’exécution de la commande `tsm settings import`. Ces dernières peuvent se produire lorsqu’un fichier de paramètres inclut une valeur de configuration qui a depuis été supprimée de Tableau.

L’erreur sera du type suivant (la clé de configuration peut être différente) :

c:\\Users\\mytableau\\Desktop>tsm settings import -f 20183-export.json
Configuration error: At least one configuration value you specified does not match a known configuration key. This applies to the following keys: '\[features.TsmConfigFileService\]'
Use this parameter to override unknown key error: --force-keys

Pour résoudre ce problème, modifiez le fichier de paramètres que vous importez pour supprimer la référence à la clé ou aux clés de configuration dans l’erreur :

1. Copiez le fichier de paramètres JSON et enregistrez la copie pour la sauvegarde.
2. Ouvrez le fichier de paramètres JSON dans un éditeur de texte simple.
3. Recherchez et supprimez toute la ligne qui inclut la clé. Dans cet exemple, `features.TsmConfigFileService` :
    
    "configKeys" : {
      "config.version" : 19,
      "tabadmincontroller.port" : "8850",
      "endpoints.enabled" : false,
      "endpoints.health.enabled" : true,
      "features.TsmConfigFileService" : true,
      "tableau\_projects.language" : "en",
    
    Ce qui précède est un exemple d’une petite section d’un fichier de paramètres exportés et n’est pas conçu pour représenter l’ensemble du contenu du fichier.
4. Enregistrez le fichier de paramètres et importez-le à nouveau.

Il se peut que vous rencontriez des erreurs supplémentaires liées à la validation de la topologie. Pour plus d’informations sur la résolution de ces erreurs, consultez [L’importation de fichiers de paramètres génère une erreur de validation « Non présent sur le nœud » en raison de services manquants](#ImportValidationError) ci-dessus.

### Erreur « Vous ne pouvez pas modifier directement les instances du service de coordination »

Cette erreur peut se produire dans deux cas :

- Lorsque vous importez un fichier de paramètres Tableau Server dans une installation qui présente une topologie de service de coordination différente de celle du fichier de paramètres
- Lorsque vous essayez de configurer le service de coordination à l’aide de la commande `tsm topology set-process`.

#### Si cette erreur s’affiche après l’importation d’un fichier de paramètres :

Le fichier de paramètres Tableau Server présente une topologie de service de coordination différente de celle du serveur cible. Cela peut se produire si vous améliorez Tableau Server en installant une nouvelle version et en important un fichier de paramètres à partir d’une version antérieure. Si vous n’avez pas explicitement déployé un ensemble de service de coordination sur le serveur cible, il n’y a qu’une seule instance de service de coordination, sur le nœud initial.

Pour corriger cette erreur, vous pouvez soit corriger l’inadéquation dans la ligne de commande, soit modifier le fichier d’importation des paramètres. Vous pouvez également rejeter toutes les modifications en attente, déployer le service de coordination sur l’ordinateur cible pour correspondre aux paramètres du fichier d’importation et réimporter le fichier de paramètres.

Pour corriger l’inadéquation de la ligne de commande, pour chaque nœud qui génère une erreur, utilisez la commande de processus tsm topology set-process pour revenir au nombre d’instances du service de coordination.

1. Exécutez la commande `tsm pending-changes list`. La sortie vous indique les nœuds qui ont été modifiés.
2. Trouvez le(s) nœud(s) où le nombre de services de coordination est modifié.
    
    Par exemple, si le fichier de paramètres avait une instance de service de coordination sur node2, mais que le système cible n’avait pas d’instance de service de coordination sur ce nœud, le nombre pour node2 s’afficherait comme modifié de 0 à 1 par l’importation du fichier de paramètres :
    
    C:\\Windows\\system32>tsm pending-changes list
    Configuration
    There are no pending configuration changes.
    Topology
    node2:
                Coordination Service
                                    New Instance Count:1 
                                    Old Instance Count:0
3. Utilisez la commande `tsm topology set-process` pour définir à nouveau le compte sur la valeur « Ancienne Instance ».
    
    Pour l’exemple ci-dessus :
    
    tsm topology set-process -n node2 -c 0 -pr "Coordination Service"
4. Une fois que vous avez réinitialisé le nombre d’instances du service de coordination qui a été modifié, appliquez les modifications en attente :
    
    tsm pending-changes apply

#### Si vous voyez l’erreur lors de la configuration manuelle du nombre de processus pour le service de coordination :

Cette erreur peut également se produire si vous essayez de mettre à jour le Service de coordination directement, en utilisant la commande `tsm topology set-process` au lieu des commandes `tsm topology` pour gérer le Service de coordination. Si vous avez essayé cette solution :

1. Utilisez la commande `tsm pending-changes discard` pour ignorer les modifications en attente.
2. Utilisez les commandes correctes pour configurer le service de coordination. Pour plus d’informations, consultez [Déployer un ensemble de service de coordination](https://help.tableau.com/current/server/fr-ca/distrib_ha_zk.htm).

## Résolution des problèmes de connexion à TSM

### Impossible de se connecter à TSM

Si vous pouvez vous connecter à TSM depuis l’ordinateur où vous avez installé Tableau (en utilisant `https://localhost:8850` par exemple), mais que vous ne pouvez pas vous connecter depuis un autre ordinateur (en utilisant `https://<server-name>:8850`), vous devrez peut-être configurer le pare-feu local sur l’ordinateur Tableau Server.

Vous devez configurer le pare-feu manuellement. Pour plus d’informations, consultez [Configuration du pare-feu local](https://help.tableau.com/current/server/fr-ca/requ.htm#firewall).

## Démarrage de Tableau Server

### Tableau Server ne peut pas déterminer s’il a entièrement démarré

Dans certains cas, Tableau Server peut signaler qu’il n’a pas pu déterminer si tous les composants ont démarré correctement. Un message s’affiche : "Impossible de déterminer si tous les composants du service ont correctement démarré."

Si vous voyez ce message après le démarrage, vérifiez que Tableau Server fonctionne comme prévu en utilisant la commande [`tsm status -v`](https://help.tableau.com/current/server/fr-ca/cli_status_tsm.htm#status).

Si l’état indique le fonctionnement (« Status: RUNNING »), le serveur a bien démarré et vous pouvez ignorer ce message. Si l’état indique DEGRADED ou STOPPED, consultez "Tableau Server ne démarre pas" dans la section suivante.

### Tableau Server ne démarre pas

Si Tableau Server ne démarre pas ou si son état de fonctionnement est dégradé, exécutez la commande [`tsm restart`](https://help.tableau.com/current/server/fr-ca/cli_restart_tsm.htm#restart) à partir d’une invite de commande. Ceci ferme tous les processus en cours d’exécution et redémarre Tableau Server.

## Réindexer le serveur d’indexation et de recherche Tableau (2023.3 et versions ultérieures)

### Problèmes pouvant être résolus en recréant l’index du serveur d’indexation et de recherche

Les symptômes d’un index devant être reconstitué sont les suivants :

- Une liste vide de sites lorsqu’un utilisateur tente de se connecter
- Une liste vide de projets lorsqu’un utilisateur tente de sélectionner un projet
- Contenu manquant (classeurs, vues, tableaux de bord)
- Alertes inattendues ou inexactes (par exemple, une alerte "l’actualisation a échoué" sur un classeur qui n’inclut pas d’extrait)

Si vous constatez l’un de ces comportements, réinitialisez et recréez l’index du serveur d’indexation et de recherche à l’aide de la commande [`tsm maintenance reindex-search`](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsmmaintenancereindex).

## Réindexer la recherche et la recherche et de la navigation dans Tableau Server (2023.1 et versions antérieures)

### Problèmes pouvant être résolus en reconstituant l’index de recherche et de navigation

Les symptômes d’un index devant être reconstitué sont les suivants :

- Une liste vide de sites lorsqu’un utilisateur tente de se connecter
- Une liste vide de projets lorsqu’un utilisateur tente de sélectionner un projet
- Contenu manquant (classeurs, vues, tableaux de bord)
- Alertes inattendues ou inexactes (par exemple, une alerte "l’actualisation a échoué" sur un classeur qui n’inclut pas d’extrait)

Si vous constatez l’un de ces comportements, réinitialisez et reconstituez l’index de recherche et de navigation à l’aide de la commande [`tsm maintenance reset-searchserver`](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr).

## Activation de Tableau Server

### Échec de l’activation de la licence Tableau Server

Dans certains cas, l’activation des licences Tableau Server peut échouer. Les messages d’erreur peuvent aller d’un message très générique :

- An error has occurred

à des messages plus spécifiques :

- Function flxActCommonLicSpcPopulateFromTS returned error 50030, 71521,
- No license found for 'Tableau Server'

Pour résoudre ce problème, essayez ces solutions dans l’ordre indiqué :

#### Vérifier que vous avez accès au serveur de licences

Pour tester l’accès, saisissez l’URL et le port du serveur de licences dans un navigateur :

https://licensing.tableau.com:443

et :

https://atr.licensing.tableau.com/\_status/healthz

Si vous êtes en mesure d’accéder au serveur, un message « Test success » s’affiche pour le premier serveur, et un message « OK » s’affiche pour le second.

Tableau Server a besoin de se connecter aux emplacements Internet suivants à des fins de gestion des licences :

- atr.licensing.tableau.com :443
- licensing.tableau.com :443
- register.tableau.com :443
- o.ss2.us
- s.ss2.us
- crt.rootca1.amazontrust.com
- crt.sca1b.amazontrust.com
- crt.sca0a.amazontrust.com
- crt.sca1a.amazontrust.com
- crt.sca2a.amazontrust.com
- crt.sca3a.amazontrust.com
- crt.sca4a.amazontrust.com
- \*.digicert.com
- ocsp.\*.amazontrust.com
- crl.\*.amazontrust.com
- crt.rootg2.amazontrust.com

Les demandes envoyées aux domaines ci-dessus peuvent être sur le port 80 ou 443. Le port 80 est utilisé pour la validation des certificats (révocation, chaîne de certificats, etc.). Le port 443 est utilisé pour les connexions SSL.

Les demandes aux domaines `ocsp.*.amazontrust.com` et `crl.*.amazontrust.com` sont gérées par Amazon pour les informations de révocation de certificat. Consultez [Charactéristiques des certificats TLS](https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html) pour plus d’informations. Nous vous recommandons d’installer les certificats racine Amazon dans le magasin de confiance des certificats sur l’ordinateur qui exécute Tableau. Pour télécharger et installer les certificats racines Amazon, consultez [Certification Authorities](https://www.amazontrust.com/repository/#cas) sur le site Web Amazon Trust Services.

#### Vérifiez la date et l’heure

Vérifiez que la date et l’heure sur l’ordinateur Tableau Server initial sont correctes. Si l’horloge est réglée sur une date et heure antérieures à la date actuelle, Tableau Server ne peut pas être activé.

#### Vérifier que le service de licence FlexNet a démarré

Si la date et l’heure de l’ordinateur Tableau Server sont correctes, vérifiez que le service de licence FlexNet fonctionne sur l’ordinateur Tableau Server initial.

1. Sur l’ordinateur initial, dans le menu Démarrer de Windows, ouvrez services.msc.
2. Dans la boîte de dialogue Services, vérifiez que le statut du _Service de licence FlexNet 64_ (64 bits) ou _Service de licence FlexNet_ (32 bits) est Démarré.
    
    Si FlexNet n’est pas indiqué comme Démarré, faites un clic droit sur le service de licence FlexNet et sélectionnez Démarrer.
    
    Si l’option Démarrer s’affiche en grisé, il se peut que le service soit défini sur Désactivé. Pour activer le service :
    
    1. Faites un clic droit sur le service de licence FlexNet et sélectionnez Propriétés.
    2. Dans la liste déroulante Type de démarrage, sélectionnez Automatique.
    3. Cliquez sur le bouton Démarrer, puis cliquez sur OK.

#### Forcez une nouvelle lecture de la clé produit

1. Sur l’ordinateur Tableau Server initial, connectez-vous en tant qu’administrateur et ouvrez une invite de commande.
2. Choisissez par exemple le répertoire bin de Tableau Server. Par défaut, il s’agit du fichier suivant :
    
    `C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`
3. Entrez les commandes suivantes :
    
    tsm stop  
    lmreread
      
    tsm start

#### Envoyer le contenu du stockage approuvé au support Tableau

Si les services de licence FlexNet sont installés et en cours d’exécution, mais qu’une erreur continue à s’afficher, il y a peut-être un problème avec les données de la clé produit Tableau. Afin de résoudre ce problème, effectuez les étapes suivantes pour créer un fichier contenant les informations de clé enregistrées dans le stockage approuvé.

1. Sur l’ordinateur Tableau Server initial, connectez-vous en tant qu’administrateur et ouvrez une invite de commande.
2. Entrez la commande suivante :
    
    serveractutil -view > <machine\_name>-LicResults.txt
    
    Ceci crée le fichier `<machine_name>-LicResults.txt` dans votre répertoire actuel. Si vous ne disposez pas d’autorisations en écriture pour cet emplacement et qu’une erreur s’affiche, basculez sur un emplacement où vous êtes autorisé à créer un fichier et exécutez à nouveau la commande.
3. Communiquez avec l’assistance Tableau ([http://www.tableau.com/fr-ca/support/request](http://www.tableau.com/fr-ca/support/request)) et incluez le fichier `<machine_name>-LicResults.txt` que vous avez créé.

## Problèmes d’installation de tabcmd

### Installation de tabcmd séparément

tabcmd est automatiquement installé sur les nœuds Tableau Server lors de l’installation de Tableau Server. Par contre, si vous voulez l’exécuter sur un autre ordinateur, vous devez télécharger et installer tabcmd séparément. Pour plus d’informations, consultez [Installer tabcmd](https://help.tableau.com/current/server/fr-ca/tabcmd.htm#tabcmd-install).

### Problèmes d’installation de tabcmd sur Linux

tabcmd a besoin de Java 11 pour fonctionner correctement. Sur les systèmes de type RHEL, il sera installé comme une dépendance lorsque vous installerez tabcmd. Sur les systèmes de type Debian, vous devez installer Java 11 séparément s’il n’est pas déjà installé.

Depuis juillet 2022, les distributions Debian ne sont plus prises en charge. Pour plus d’informations, consultez la [Communauté Tableau](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).

#### Java n’est pas installé

Si vous voyez des erreurs du type suivant lors de l’installation de tabcmd, vérifiez que Java 11 est installé sur votre ordinateur Linux :

Cannot find 'java' in your PATH. Install 'java' and make sure it is in your PATH to continue.

#### La version incorrecte de Java est installée

Si vous voyez des erreurs du type suivant, vérifiez que Java 11 est installé :

Exception in thread "main" java.lang.UnsupportedClassVersionError: com/tableausoftware/tabcmd/Tabcmd : Unsupported major.minor version 52.0

ou

\*\*\* Uncaught exception NoClassDefFoundError: javax/xml/bind/JAXBException
\*\*\* See the logs for the stacktrace.