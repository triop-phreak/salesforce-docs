---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b0990754b5f5fc089c4c4648745875d17b470c240b9bda53728fbb2038e1d01
title: Résoudre les problèmes de Bridge
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_troubleshoot.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db3414548d4eaf05720b07e90100048ee6b621a1b986d0ac27995c736611469b
description: Troubleshoot common Tableau Bridge issues.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes de réseau privé

Différentes parties du flux de travail Tableau Bridge nécessitent une coordination avec Tableau Desktop et Tableau Cloud. Selon la tâche que vous vous êtes fixée, les données sous-jacentes que vous utilisez et la connexion de source de données (connexion en direct ou extrait) et selon les symptômes que vous constatez, certaines étapes de dépannage peuvent exiger que vous travailliez dans un de ces produits respectifs, ou les deux, en plus du client lui-même.

Les problèmes et les étapes à suivre pour résoudre ces problèmes peuvent s’appliquer aux propriétaires des sources de données ou aux administrateurs de site.

## Comprendre les problèmes courants après la mise à niveau

Après la mise à niveau à Bridge, vous remarquerez peut-être quelques changements dans vos flux de travail spécifiques à Bridge.

**Impossible de configurer des actualisations de 15 minutes ou 30 minutes**

Les programmes d'actualisation Bridge ne s'exécutent que toutes les 60 minutes. Cependant, vous pouvez avoir plusieurs programmations d’actualisation sur la même source de données. Pour permettre une actualisation plus fréquente, configurez quatre programmations d'actualisation sur la même source de données. Ensuite, faites en sorte que les quatre programmations commencent par incréments de 15 minutes et se répètent toutes les heures. Cela entraînera des actualisations qui commenceront toutes les 15 minutes.

**Remarque :** Lors de l’utilisation des anciennes programmations Bridge, le propriétaire de la source de données doit être le même utilisateur que celui connecté au client chargé d’actualiser la source de données. Selon la façon dont la gestion des clients est administrée dans votre entreprise, il se peut que votre administrateur de site doive devenir le propriétaire de votre source de données.

**Impossible de trouver le bouton « Actualiser cet extrait » ou « Sélectionner où exécuter les actualisations »**

Depuis Bridge 2020.2, les programmations Bridge sont mieux intégrées aux programmations de Tableau Cloud et peuvent être consultées et configurées directement au même emplacement que les programmations de Tableau Cloud. Pour plus d’informations sur les programmations Bridge, consultez [Configurer une programmation d’actualisation de réseau privé](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm).

**Vous ne trouvez pas l’option Exécuter maintenant**

L’option **Exécuter maintenant** dans Tableau Cloud n’est pas disponible dans les pages Sources de données individuelles pour les sources de données utilisant les anciennes programmations Bridge. Dans la plupart des cas, l’actualisation manuelle d’une source de données utilisant une ancienne programmation Bridge ne peut être effectuée qu’à partir du client auquel la source de données est liée.

**Impossible d’actualiser les sources de données qui utilisent des relations**

Bridge 2019.4 (ou versions antérieures) ne prend pas en charge les sources de données créées avec des [Relations](https://help.tableau.com/current/pro/desktop/fr-ca/whatsnew_desktop.htm#https://help.tableau.com/current/pro/desktop/fr-ca/whatsnew_desktop.htm#relate_data) dans Tableau 2020.2 (ou ultérieur). Pour que vos données du réseau privé restent à jour, assurez-vous d’exécuter la dernière version du client. Pour obtenir le dernier client, consultez la page [Téléchargements](https://www.tableau.com/fr-ca/support/releases/bridge).

**Certaines sources de données ne sont pas répertoriées ou sont manquantes dans le client**

Les sources de données qui utilisent les programmations d’actualisation Bridge ou dont les programmations ont été migrées de manière à utiliser les programmations d’actualisation Bridge ne sont pas visibles depuis le client. En tant qu’administrateur de site, vous pouvez surveiller les sources de données avec les programmations d’actualisation Bridge à l’aide de la page Travaux. Pour plus d’informations, consultez [À propos des travaux d’actualisation Bridge](https://help.tableau.com/current/online/fr-ca/server_backgrounder_job_management.htm#bridge).

Les sources de données qui utilisent les requêtes en direct et les anciennes programmations Bridge (qui incluent les programmations créées avec Bridge 2020.1 et antérieur) continuent de s’afficher dans le client.

## Localiser Bridge

Si vous ne trouvez pas le client Bridge ou l’option d’utilisation de Bridge, essayez une ou plusieurs des suggestions ci-dessous.

**Impossible de trouver le programme d’installation de Bridge**

Pour télécharger le client, accédez à la page [Téléchargements](https://www.tableau.com/fr-ca/support/releases/bridge) sur le site Web de Tableau et cliquez sur le bouton Télécharger. Pour plus d’information sur le programme d’installation de Bridge et le processus d’installation, consultez la rubrique [Installer Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_install.htm) dans l’aide en ligne de Tableau Cloud.

**Impossible de trouver Bridge sur mon ordinateur**

Après avoir installé le client sur votre ordinateur, vous pouvez effectuer l’une des tâches suivantes pour ouvrir le client :

- Double-cliquez sur le raccourci Bridge (![Un logo bleu et blanc avec un symbole de croix stylisée, représentant l’icône de raccourci Tableau Bridge.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_shortcut.png)) sur votre bureau.
- Depuis votre bureau, dans la barre d’état système Windows, cliquez sur l’icône Bridge (![Un signe plus blanc avec un contour noir.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_tray.png)).
- À l’aide de l’explorateur de fichiers Windows, recherchez **Tableau Bridge** pour localiser le client.
- Si Tableau Desktop est installé sur le même ordinateur que le client, ouvrez Tableau Desktop et sélectionnez Serveur > Démarrer le client Tableau Bridge.
    
    **Remarque :** cette tâche ouvre le client correct si vous utilisez Tableau Desktop 2018.2 et versions ultérieures. Si vous utilisez Tableau Desktop 2018.1 et antérieur, l’utilisation de l’option Démarrer le client Tableau Bridge entraîne l’ouverture d’une version plus ancienne du client.

**Impossible de trouver l’option Bridge dans la boîte de dialogue de publication**

La raison pour laquelle vous ne voyez pas nécessairement l’option Bridge dans la boîte de dialogue de publication dépend de ce que vous publiez sur Tableau Cloud : une source de données ou un classeur.

Si vous publiez une source de données : 

- La source de données est basée sur des fichiers. De ce fait, l’option d’utilisation de Bridge s’affiche _après_ que vous avez publié avec succès la source de données sur Tableau Cloud.
    
    Après avoir publié avec succès la source de données, vous voyez s’afficher la boîte de dialogue Publication terminée qui vous permet de programmer des actualisations pour votre source de données basée sur des fichiers à l’aide de Bridge pendant que vous êtes dans Tableau Cloud. Pour plus d’information sur les programmations d’actualisations à l’aide de Bridge pendant que vous êtes dans Tableau Cloud, consultez [Configurer une programmation d’actualisation de réseau privé](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm).
- La source de données se connecte aux données auxquelles Tableau Cloud peut accéder directement.
    
    Si Tableau Cloud peut accéder aux données directement, vous n’avez pas besoin d’utiliser Bridge pour garder les données à jour. Pour obtenir la liste des connecteurs utilisés par Tableau pour accéder aux données directement, consultez [Autoriser les connexions en direct aux données hébergées sur une plateforme de nuage](https://help.tableau.com/current/online/fr-ca/to_connect_live_sql.htm#connectors).
- La source de données se connecte aux données qui ne sont pas prises en charge par Bridge.
    
    Pour obtenir la liste des connecteurs pris en charge par Bridge, consultez [Types de connexions](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm#connectors).

## Résoudre les problèmes d’installation

**Utilisation de macOS ou Linux**

Bridge n’est pas pris en charge sur le système d’exploitation macOS. Pour utiliser Bridge, vous devez utiliser un ordinateur Windows ou Linux. Pour plus d’informations sur les autres exigences système, consultez [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm#reqs).

**Administrateur local sur l’ordinateur**

Le compte utilisateur Windows auquel vous êtes connecté doit être membre du groupe des administrateurs locaux. Pour plus d’informations sur les exigences d’installation minimales, consultez [Avant d’installer Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_install.htm#before). Pour plus d’informations sur la configuration système requise, consultez [À propos du client Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm#client-requirements).

## Résoudre les problèmes de connexion

**Utilisation de plusieurs sites Tableau Cloud ou connexion de Bridge à un site incorrect**

Assurez-vous que vous avez saisi le nom d’utilisateur et le mot de passe corrects pour le site Tableau Cloud auquel le client est associé. Si vous suspectez qu’un nom d’utilisateur et un mot de passe incorrects sont enregistrés pour un site, ou que le client est connecté au site incorrect, utilisez l’option Dissocier dans le client pour supprimer son association avec le site et effacer le mot de passe.

## Identifier les causes des problèmes liés aux actualisations programmées

Plusieurs symptômes peuvent indiquer que les actualisations programmées ne fonctionnent pas comme attendu. Les symptômes peuvent notamment inclure les phénomènes suivants :

- En tant qu’administrateur de site ou propriétaire de la source de données, vous voyez une alerte sur Tableau Cloud vous informant qu’une actualisation programmée n’a pas pu aboutir.
- En tant qu’administrateur de site ou propriétaire de la source de données, vous recevez une notification par courriel de Tableau vous informant qu’une actualisation Bridge n’a pas pu aboutir.
- En tant que propriétaire de la source de données, vous recevez une notification par courriel de Tableau vous indiquant qu’une actualisation de Bridge n’a pas pu démarrer comme prévu parce que le client Bridge ne fonctionnait pas.
- Vous voyez une alerte dans le client à côté de la source de données dont l’actualisation a échoué.
- La vue contient des donnés obsolètes.

Si l’un des symptômes ci-dessus s’applique à votre situation, suivez la procédure ci-dessous. Si la procédure ne résout pas le problème, essayez une ou plusieurs tâches sous la procédure pour identifier la cause du problème d’actualisation.

1. Ouvrez le client, cliquez sur la source de données, puis cliquez sur le bouton Détails pour consulter le message d’erreur.
2. Si le message d’erreur ne fournit pas suffisamment d’informations pour résoudre le problème d’actualisation, accédez à la [Base de connaissances Tableau](https://www.tableau.com/fr-ca/support/knowledgebase) et recherchez le problème d’actualisation.

**Important :** Si le message d’erreur « There was a problem and the data engine could not start properly » (Un problème est survenu et le moteur de données n’a pas pu démarrer correctement) s’affiche et que vous exécutez la version 2018.2- 2018.3 du client, Tableau recommande vivement la mise à niveau vers la version 2019.1 ou ultérieure. Pour plus d’informations, consultez l’article [Erreur « There was problem and the data engine could not start properly »](https://kb.tableau.com/articles/Issue/error-there-was-problem-and-the-data-engine-could-not-start-properly-when-refreshing-data-in-tableau-bridge?lang=fr-ca) dans la Base de connaissances de Tableau.

Si la base de connaissances Tableau ne répond pas à votre problème spécifique, essayez une ou plusieurs des tâches suivantes :

- **Valider l’information d’authentification dans le client :** si une source de données requiert une authentification, vérifiez que les identifiants corrects pour la base de données sont référencées par le client, même si c’est déjà le cas dans Tableau Cloud. Pour des détails sur l’intégration des identifiants pour la base de données dans le client, consultez [Intégrer ou mettre à jour des identifiants pour la base de données](https://help.tableau.com/current/online/fr-ca/to_sync_client_settings.htm#embed-credentials).
- **Mettre à niveau le client :** mettez à niveau à la version la plus récente du client. Vous pouvez obtenir la version la plus récente du client depuis la page [Téléchargements](https://www.tableau.com/fr-ca/support/releases/bridge) sur le site Web de Tableau. Pour plus d’informations sur l’installation, consultez [Installer Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_install.htm).  
    **Remarque :** en raison d’un problème qui empêche Bridge 2018.2-2018.3 d’effectuer des actualisations d’extraits, Tableau vous recommande vivement de mettre à niveau à Bridge 2019.1 ou ultérieur.
- **Vérifier que le client est en cours d’exécution :** Connectez-vous à l’ordinateur sur lequel le client est installé et assurez-vous qu’il fonctionne. Après avoir vérifié que le client est en cours d’exécution, vous pouvez exécuter une actualisation manuelle de la source de données ou attendre la prochaine actualisation programmée.

- **Vérifier que la source de données basée sur des fichiers utilise un chemin d’accès UNC :** si vous utilisez une source de données basée sur des fichiers avec des anciennes programmations Bridge, vérifiez que le client référence le chemin d’accès UNC. Pour plus d’informations, consultez [Modifier le chemin d’accès du fichier pour une source de données](https://help.tableau.com/current/online/fr-ca/to_sync_client_settings.htm#file-path).
- **Vérifier si les exigences du mode Application ou du mode Service sont remplies :** si le client est configuré pour s’exécuter en mode Application, vous devez être connecté à l’ordinateur sur lequel le client s’exécute pour que les actualisations programmées se déroulent correctement. Si votre client est configuré pour s’exécuter en mode Service, vous n’avez pas besoin d’être connecté à l’ordinateur sur lequel le client s’exécute. Par contre, l’ordinateur doit être allumé.
- **Vérifier que toutes les connexions dans la source de données sont prises en charge par Bridge :**
    
    Si vous actualisez une source de données multiconnexion (à savoir une source de données utilisant une jointure entre bases de données), vérifiez que toutes les connexions dans la source de données sont prises en charge par Bridge. Si une ou plusieurs connexions ne sont pas prises en charge, Bridge ne peut pas actualiser la source de données tant que la connexion non prise en charge n’est pas supprimée. Pour une liste des connecteurs pris en charge, consultez [Types de connexions](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm#connectors). Pour supprimer une connexion d’une source de données, vous devez modifier la source de données dans Tableau Desktop. Pour plus d’informations, consultez [Modification d’une source de données publiée](https://kb.tableau.com/articles/HowTo/edit-a-published-data-source?lang=fr-ca) dans la Base de connaissances Tableau.
- **Actualiser manuellement la source de données :** L’actualisation manuelle de la source de données peut vous aider à déterminer si le problème provient du client ou d’une autre partie du flux de travail Bridge, par exemple la publication depuis Tableau Desktop ou la source de données elle-même.
    
    - **Depuis le client** - Pour déterminer si le problème est limité à l’actualisation programmée spécifique ou à toutes les actualisations programmées gérées par le client, effectuez une programmation manuelle de la source de données publiée depuis le client.
        
        1. Ouvrez le client.
        2. Survolez la source de données dont l’actualisation programmée ne fonctionne pas, et cliquez sur l’icône Exécuter maintenant (![L’icône Exécuter maintenant.](/tableau/current/fr-ca/online/fr-ca/Img/bridge_runnow.png)) pour démarrer l’actualisation manuellement.
        
        Si l’actualisation manuelle réussit, vous disposez d’une solution temporaire au problème d’actualisation. Si l’actualisation échoue, consultez l’erreur dans le client pour vous aider à résoudre le problème.
    - **Depuis Tableau Desktop** - Pour déterminer si le problème est un problème du client ou un problème avec la source de données publiée, vous pouvez effectuer une actualisation manuelle de la source de données depuis Tableau Desktop.
        
        1. Ouvrez Tableau Desktop.
        2. Dans le volet Connexion, cliquez sur Tableau Server et connectez-vous à la source de données publiée qui ne s’actualise pas.
        3. Dans le menu Données, sélectionnez une source de données, puis sélectionnez Serveur de données Tableau > Actualiser à partir de la source.
        
        Si l’actualisation à partir de la source réussit, vous disposez d’une solution temporaire au problème d’actualisation. Si l’actualisation échoue avec la même erreur que celle affichée dans le client, contactez l’[Assistance technique Tableau](https://www.tableau.com/fr-ca/support/case) sur le site Web de Tableau.
    - **Depuis Tableau Desktop, créez une copie locale de la source de données** - Pour déterminer si le problème ne provient pas du processus de publication ou de Tableau Cloud en général, commencez par créer une copie locale, puis actualisez manuellement la source de données publiée.
        
        1. Ouvrez Tableau Desktop.
        2. Dans le volet Connexion, cliquez sur Tableau Server et connectez-vous à la source de données publiée qui ne s’actualise pas.
        3. Dans le menu Données, sélectionnez la source de données puis sélectionnez Créer une copie locale.
        4. Dans le menu Données, sélectionnez la copie locale de la source de données, puis sélectionnez Actualiser.
        
        Si l’actualisation depuis une copie locale de la source de données réussit, vous disposez d’une solution temporaire au problème d’actualisation. Le problème provient probablement du processus de publication.
- **Actualiser la source de données à l’aide de l’utilitaire de ligne de commande Tableau Extract :** l’actualisation de la source de données à l’aide de l’utilitaire de ligne Tableau Extract est une autre manière de déterminer si le problème est spécifique au client ou à la source de données, ou à une autre partie du flux de travail Bridge. Cette méthode peut également fournir une manière automatisée ou temporaire d’actualiser l’extrait. Pour plus d’informations sur la configuration et l’utilisation de l’utilitaire de ligne de commande Tableau Extract, consultez [Automatiser les tâches d’actualisation des extraits à la ligne de commande](https://help.tableau.com/current/online/fr-ca/to_refresh_extract_commandline.htm).
    
    Si l’actualisation depuis l’utilitaire de ligne de commande réussit, vous disposez d’une solution temporaire au problème d’actualisation. Si l’actualisation échoue, contactez l’[assistance technique de Tableau](https://www.tableau.com/fr-ca/support/case) sur le site Web de Tableau.
- **Les actualisations programmées semblent s’exécuter en dehors du calendrier :**
    
    Après la mise à niveau de Tableau Cloud à 2019.2, le propriétaire d’une source de données peut recevoir plusieurs notifications par courriel lorsqu’une actualisation programmée ne peut pas démarrer car le client n’est pas en cours d’exécution. Étant donné qu’un propriétaire de source de données peut recevoir jusqu’à cinq notifications par courriel consécutives par jour pour un maximum de dix sources de données qu’il possède, il est possible que les mises à jour programmées s’exécutent en dehors des heures prévues. En tant que propriétaire de la source de données, vous pouvez recevoir les notifications pour les raisons suivantes :
    
    - **L’ordinateur depuis lequel le client s’exécute n’est pas allumé.** Pour arrêter les notifications dans ce cas de figure, assurez-vous que l’ordinateur hébergeant le client est allumé et que le client lui-même s’exécute avant la prochaine actualisation programmée. Si la source de données d’un extrait n’a pas besoin d’être actualisée régulièrement, vous pouvez aussi envisager de supprimer la programmation et de l’actualiser manuellement à partir du client dès que nécessaire. Pour plus d’informations sur la suppression d’une programmation, consultez [Arrêter d’actualiser les données par l’intermédiaire de Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_signout_unlink.htm#remove-schedule).
    - **Les sources de données d’extraits continuent d’être associées à un client qui n’est plus utilisé.** Pour arrêter les notifications dans ce cas de figure, en tant qu’administrateur de site, vous pouvez supprimer le client du site. Pour plus d’informations, consultez [Arrêter d’actualiser les données par l’intermédiaire de Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_signout_unlink.htm#remove-client).  
        Si vous n’êtes pas un administrateur de site, considérez ce qui suit :
        - Si la source de données d’un extrait n’a pas besoin d’être actualisée, vous pouvez supprimer la source de données du client. Pour plus d’informations, consultez [Arrêter d’actualiser les données par l’intermédiaire de Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_signout_unlink.htm#remove-ds).
        - Si la source de données d’un extrait doit être actualisée, mais seulement rarement, vous pouvez modifier le client associé à cette source de données d’extrait (et sa programmation). Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm#change-computer).

**Les actualisations cessent de répondre pour les sources de données qui utilisent des connexions basées sur JDBC**

**Remarque :** Bridge fournit une prise en charge limitée des sources de données qui utilisent des pilotes JDBC pour se connecter à des bases de données non prises en charge. Pour plus de détails, consultez [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm#limited).

Les actualisations pour les sources de données d’extrait dont les connexions reposent sur des lecteurs JDBC peuvent échouer avec des erreurs de délai d’expiration, ou les actualisations elles-mêmes cessent de répondre ou se bloquent en raison de pics du processeur ou de la mémoire RAM. Dans la plupart des cas, ces problèmes d’actualisation surviennent en cas d’actualisations simultanées de sources de données utilisant des connexions JDBC gérées par un client sur une machine qui ne dispose pas de suffisamment de ressources matérielles pour prendre en charge les connexions JDBC gourmandes en ressources. Pour vous aider à résoudre ce type de problème, consultez les suggestions suivantes :

- **Si vous êtes un administrateur de site gérant les clients de votre entreprise**, consultez les fichiers journaux, _jprotocolserver\_<process\_id>_ et _stdout\_jprotocolserver\_<process\_id>_, dans le dossier Fichiers journaux de Mon référentiel Tableau Bridge. Cliquez ensuite l’une des options suivantes :
    
    - Réduisez le nombre d’actualisations simultanées autorisées par le client. Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm#poolcapacity).
    - Envisagez d’augmenter les cœurs de processeur et la mémoire RAM sur la machine exécutant le client Bridge pour mieux gérer les connexions JDBC gourmandes en ressources.
- **Si vous êtes le propriétaire de la source de données**, mettez à jour les sources de données pour utiliser à la place un connecteur intégré à Tableau. Pour plus d’informations, consultez [Connecteurs pris en charge personnalisées](https://help.tableau.com/current/pro/desktop/fr-ca/exampleconnections_overview.htm) dans l’Aide utilisateur de Tableau.

**Problèmes d’actualisation après avoir changé le type de réseau en réseau privé**

Si vous avez mis à jour le type de réseau associé à une source de données, de Tableau Cloud vers Réseau privé ou de Réseau privé vers Tableau Cloud, vous devez recréer les programmations existantes associées à la source de données. Pour plus d’informations, consultez [Remarque sur la modification de type de réseau](https://help.tableau.com/current/online/fr-ca/to_bridge_vpc.htm#vpc_type_change).

**Problèmes d’actualisation lorsqu’une source de données publiée possède plusieurs connexions de données**

Après la publication d’une source de données en ligne basée sur des fichiers sur Tableau Cloud, l’actualisation d’extrait peut échouer lorsque la source de données publiée possède plusieurs connexions de données. Par défaut, Tableau Cloud utilise Bridge lorsqu’une source de données publiée possède plusieurs connexions de données. Vous pouvez modifier le type de connexion des actualisations d’extraits pour les programmations d’actualisation Bridge afin d’utiliser Tableau Cloud au lieu de Bridge. Pour en savoir plus, consultez [Modifier le type de connexion d’une actualisation pour utiliser Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_sync_signout_unlink.htm#use_cloud).

**Problèmes d’actualisation des données basées sur des fichiers publiées à partir de Tableau Desktop sur un Mac**

Si vous utilisez 1) Tableau Desktop sur un Mac, 2) si vous publiez une source de données basée sur des fichiers à partir d’un partage de fichiers réseau Windows, ensuite 3) si vous configurez une programmation d’actualisation Bridge, les actualisations échoueront. Si cette source de données basée sur des fichiers est une ressource critique pour votre organisation, envisagez plutôt de configurer une ancienne programmation Bridge. Pour plus d’informations, consultez [Configurer une ancienne programmation Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm#Set).

## Identifier les causes des problèmes liés aux requêtes en direct

Les problèmes liés aux requêtes en direct sont généralement dus à la non-activation de l’option ou au fait que Bridge ne prend pas en charge le type de la source de données.

**Requêtes en direct présentant des durées ou des délais d’expiration prolongés**

Si l’exécution des requêtes en direct dure plus longtemps ou dépasse le délai d’expiration de 15 minutes, comparez la métrique `Duration` à la métrique `ProcessingTime` dans les fichiers journaux `LiveQueryMetrics`. La limite du délai d’expiration de 15 minutes imposée par Tableau Cloud s’applique à chaque requête. Elle englobe le temps d’attente de la requête dans la file du client Bridge avant le début du traitement. Lorsque `Duration` dépasse nettement `ProcessingTime`, les requêtes attendent longtemps dans la file d’attente du client en raison des limites de simultanéité.

**La requête continue de s’exécuter sur la base de données après un délai d’expiration**

Si une requête en direct atteint la limite de 15 minutes, l’utilisateur reçoit un message d’erreur de délai d’expiration. Tableau Cloud cesse d’attendre les résultats, mais il n’annule pas la requête sur la base de données privée. La requête continue de s’exécuter et d’utiliser la capacité de Bridge jusqu’à la fin de son exécution. Tableau Cloud rejette la réponse différée.

**Le client affiche par intermittence l’état Déconnecté lors de transferts de résultats volumineux**

Un client Bridge peut afficher par intermittence l’état **Déconnecté** dans Tableau Cloud lorsqu’il transfère vers le nuage des ensembles de résultats de requête trop volumineux. Lorsqu’un client transfère de grandes charges utiles, la bande passante réseau ou la saturation des sockets peut différer temporairement le ping de pulsation que le client envoie périodiquement à Tableau Cloud. Cloud l’affiche alors comme **Déconnecté**. Une fois le transfert terminé, l’état redevient **Connecté**. Si ce problème est fréquent, pensez à optimiser les requêtes pour réduire le nombre de lignes retournées, ou à ajouter d’autres clients au pool pour répartir la charge des requêtes. Pour plus d’informations sur la configuration des pools, consultez [Gérer les pools](https://help.tableau.com/current/online/fr-ca/to_bridge_manage.htm).

**Aucune source de données « en direct » n’est répertoriée dans le client**

Plusieurs choses doivent se produire pour que les sources de données « en direct » s’affichent dans le client. Tout d’abord, l’administrateur de site doit activer la mise en pool pour le site. Deuxièmement, l’administrateur de site doit également ajouter au moins un client au pool. Enfin, la source de données doit être publiée avec une connexion en direct. Ces trois facteurs doivent être réunis pour que les sources de données « en direct » s’affichent dans le client.

**L’option de publier avec une source de données en direct ou avec l’option « Conserver la connexion à une source de données en direct » pendant la publication est manquante**

L’option d’utiliser Bridge pour prendre en charge les requêtes en direct pour une source de données du réseau privé doit être activée par votre administrateur de site Tableau Cloud à l’aide de la mise en commun. Si l’option n’est pas disponible pour vous pendant la publication, contactez votre administrateur de site afin qu’il active l’option. Si vous êtes un administrateur de site, consultez [Configurer les pools](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm).

Vous êtes invité à saisir les informations d’identification pour la base de données

Si la source de données exige une authentification par la base de données, les informations d’identification doivent être intégrées dans la source de données au moment de la publication. Si elles ne sont pas intégrées dans la source de données au moment de la publication, vous pouvez les ajouter à la source de données publiée sur Tableau Cloud.

1. Connectez-vous à Tableau Cloud et accédez à la source de données.
2. Dans la page Source de données, sous l’onglet Connexions, cochez la case en regard de la connexion.
3. Dans le menu Actions, choisissez Modifier les connexions.
4. Sélectionnez Mot de passe intégré à la connexion et entrez les identifiants pour la base de données nécessaires.
    
    ![Une fenêtre qui permet à l’utilisateur de modifier une connexion de données.](/tableau/current/fr-ca/online/fr-ca/Img/to_datasource_live_embedcredentials.png)

**Vous utilisez une source de données basée sur des fichiers ou sur des fichiers de statistiques**

Bridge ne prend pas en charge les sources de données avec des connexions en direct à des source de données basées sur des fichiers ou sur des fichiers de statistiques. Pour conserver les données à jour pour ces types de sources de données, vous pouvez publier des extraits et configurer une actualisation d’extrait pour chaque source de données à la place. Pour obtenir la liste des connecteurs pris en charge par Bridge, consultez [Types de connexions](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm#connectors). Pour plus d’informations sur la configuration des programmations d’actualisation, consultez [Configurer une programmation d’actualisation de réseau privé](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm).

**La source de données ne s’affiche comme étant « en direct » dans le client :**

Si elle ne s’affiche pas comme « en direct » dans le client, la source de données a probablement été publiée en tant qu’extrait. Pour vérifier que la source de données a été publiée en tant qu’extrait, suivez la procédure ci-dessous.

1. Connectez-vous à Tableau Cloud et accédez à la source de données.
2. Dans la page Source de données, vérifiez si la source de données contient un onglet « Actualisations d’extraits » ou une icône d’extrait (![Icône d’extrait.](/tableau/current/fr-ca/online/fr-ca/Img/to_ds_extract.png)). Si la source de données affiche l’onglet, elle a été publiée en tant qu’extrait.
    
    ![Une page d’inventaire pour un extrait de données avec sa programmation d’actualisation.](/tableau/current/fr-ca/online/fr-ca/Img/to_datasource_extract.png)

Pour résoudre le problème, republiez la source de données depuis Tableau Desktop en veillant à sélectionner l’option Conserver la connexion à une source de données en direct. Cette option indique à Bridge de conserver une connexion en direct à vos données.

![Une boîte de dialogue permettant de publier une source de données sur Tableau Online avec la possibilité de se connecter en direct ou de créer un extrait.](/tableau/current/fr-ca/online/fr-ca/Img/to_publish_bridge_live.png)

**Le client s’exécute en mode Application**

Si vous utilisez Bridge 2018.2 et ultérieur, une fois que l’administrateur de site a activé la mise en pool, les requêtes en direct sont prises en charge à la fois dans les modes Application et Service. Toutefois, si le client s’exécute en mode Application, vous devez être connecté pour conserver les données à jour.

Si vous utilisez Bridge 2018.1 et antérieur, même si les requêtes en direct sont activées par l’administrateur de site, Bridge ne peut pas prendre en charge les requêtes en direct en mode Application. Le client doit s’exécuter en mode Service pour prendre en charge les requêtes en direct.

Pour plus d’informations sur l’exécution du client en mode Application ou Service, consultez [Mode Application versus mode Service](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm#mode).

## Comprendre les autres problèmes courants

**Délai avant le remplissage de la liste des sources de données dans le client**

Comptez un bref délai, généralement de quelques minutes, pour le remplissage de la liste des sources de données dans le client. Il s’agit d’un comportement attendu. Le client communique avec Tableau Cloud pour obtenir la liste des sources de données avant que le programme puisse afficher cette information.

**Message « No linked data found » dans le client**

Si le client affiche un indicateur vert et l’état « Connecté » mais affiche également un message « No linked data found », consultez les suggestions ci-dessous en fonction du type de source de données que vous vous attendez à voir.

Si vous vous attendez à voir une source de données d’extrait utilisant une ancienne programmation Bridge répertoriée dans le client, essayez l’opération suivante :

- Vérifiez que la programmation d’actualisation d’extrait est affectée au client correct. Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm#add-computer).

Si vous vous attendez à voir une source de données avec une connexion en direct ou une source de données d’extrait utilisant des programmations d’actualisation Bridge, essayez une ou plusieurs des opérations suivantes :

- Vérifiez que la source de données a été publiée avec une connexion en direct.
    
    1. Connectez-vous à Tableau Cloud et accédez à la source de données.
    2. Dans la page Source de données, vérifiez si la source de données contient un onglet « Actualisations d’extraits » ou une icône d’extrait (![Icône d’extrait.](/tableau/current/fr-ca/online/fr-ca/Img/to_ds_extract.png)). Si la source de données affiche l’onglet, elle a été publiée en tant qu’extrait.
        
        ![Une page d’inventaire pour un extrait de données avec sa programmation d’actualisation.](/tableau/current/fr-ca/online/fr-ca/Img/to_datasource_extract.png)
- Assurez-vous qu’au moins un client fait partie du pool afin de faciliter les sources de données avec des connexions en direct. Pour cela, communiquez avec votre administrateur de site. Si vous êtes un administrateur de site, vérifiez que vous avez activé la mise en pool pour le site et le client. Pour plus d’informations, consultez [Configurer les pools](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#set-up-bridge-client).

**Indicateur rouge et état « Déconnecté » dans le client**

Si le client affiche un indicateur rouge et l’état « Déconnecté », essayez les tâches suivantes, dans l’ordre indiqué :

1. Dans le menu du client, cliquez sur Réparer.
2. Si l’étape 1 ne résout pas le problème, dans le menu déroulant Mode, sélectionnez Application et attendez quelques secondes. Revenez à Service et attendez quelques secondes.
3. Si l’étape 2 ne résout pas le problème, redémarrez l’ordinateur. Assurez-vous qu’aucune actualisation programmée n’est en cours.

Dans certains cas, le client affiche un indicateur rouge et l’état « Déconnecté » si le client s’exécute sur un ordinateur qui est « verrouillé ». Cela signifie que le client pourra uniquement se connecter à un ensemble minimum de domaines. Pour une liste de l’ensemble minimum de domaines auquel le client doit se connecter pour fonctionner, consultez [Filtrage de proxy de tranfert](https://help.tableau.com/current/online/fr-ca/to_bridge_security.htm#domain_filtering).

**Courriels d’abonnement manquants**

Les [Abonnements](https://help.tableau.com/current/online/fr-ca/subscribe_user.htm) initiés par l’actualisation des données ne sont pas pris en charge pour les vues et les classeurs comptant sur Bridge pour garder les données à jour. Cela signifie que vous ne recevez pas d’abonnement par courriel quand ces conditions s’appliquent : 1) les abonnements sont configurés pour l’option Lors de l’actualisation des données et 2) les vues ou les classeurs auxquels vous êtes abonnés s’appuient sur des sources de données d’extrait qui sont actualisées à l’aide de Bridge. Pour utiliser des abonnements dans ce cas, envisagez de configurer vos abonnements de manière à utiliser Selon la programmation sélectionnée à la place. Pour plus d’informations, consultez [Résoudre les problèmes liés aux abonnements](https://help.tableau.com/current/online/fr-ca/subscribe_trouble.htm#cant-set-subscription-frequency-to-when-data-refreshes).

**Le bouton « Tester la connexion » ne prend pas en charge les connexions Bridge**

Tester la connexion prend uniquement en charge les sources de données qui se connectent à Tableau Cloud. Au lieu de tester votre connexion avec ce bouton, envisagez d’exécuter une actualisation manuelle pour tester la connexion à la place. Pour plus d’informations sur l’exécution d’une actualisation manuelle, consultez [Démarrer manuellement une tâche d’actualisation](https://help.tableau.com/current/online/fr-ca/to_refresh_extract_manual.htm).

**Le même ordinateur apparaît plus d’une fois dans un pool (le nom de l’ordinateur se termine par \_1)**

Plusieurs clients Bridge s’exécutent sur le même ordinateur, sous des comptes utilisateur Windows différents. Un seul client est pris en charge par ordinateur. Vérifiez qu’un seul client fonctionne en **mode Service**. Dans les autres profils d’utilisateur Windows, déconnectez-vous de Bridge et quittez le client. Pour connaître les exigences liées à un seul client, consultez [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_scale.htm).

## Comprendre les erreurs courantes

Lorsque vous utilisez Bridge, il est possible que vous voyiez s’afficher l’une des erreurs suivantes.

_"Une erreur s’est produite lors de la communication avec Tableau Server : Sur Tableau Bridge, aucun client n’est configuré pour que votre site gère les connexions en direct."_ ou _"Impossible de se connecter à la base de données"_

Vous pouvez voir cette erreur lorsque vous vous connectez à une source de données publiée dont l’actualisation des données est facilitée par Bridge. Pour résoudre ces erreurs, essayez les tâches suivantes dans l’ordre indiqué.

- Veillez à ce que le client soit ajouté au pool. Pour cela, communiquez avec votre administrateur de site. Si vous êtes un administrateur de site, vérifiez que vous avez activé la mise en pool pour le site et au moins un client. Pour plus d’informations, consultez [Configurer les pools](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#set-up-bridge-client).
- Assurez-vous que le client affiche un indicateur vert et l’état « Connecté ». s’il affiche un indicateur rouge ou l’état « Déconnecté », consultez [Indicateur rouge et état « Déconnecté » dans le client](#disconnected).

_"Cette source de données exige le chemin d’accès correct au fichier"_ ou _"Impossible d’actualiser la source de données en raison d’une opération non prise en charge"_

Si vous utilisez une source de données basée sur des fichiers ou sur des fichiers de statistiques (avec des anciennes programmations Bridge), vous pouvez voir cette erreur parce que le chemin d’accès référencé par le client est le chemin d’accès du lecteur mappé au lieu du chemin UNC. Pour résoudre ce problème, vous devez mettre à jour le chemin de l’emplacement du fichier dans le client. Pour plus d’informations, consultez [Modifier le chemin d’accès du fichier pour une source de données](https://help.tableau.com/current/online/fr-ca/to_sync_client_settings.htm#file-path).

Lors de l’actualisation sur Tableau Cloud, il est possible que vous voyiez s’afficher l’erreur suivante :

**« Erreur : Échec de mise en file d’attente de _n_ tâches »**

Cette erreur peut se produire si vous avez choisi d’utiliser l’option Exécuter maintenant sur plusieurs sources de données et qu’une ou plusieurs sources de données se connectent à des données de fichiers. L’option Exécuter maintenant ne peut être utilisée que pour les sources de données qui utilisent les programmations d’actualisation Bridge.

### Connexions virtuelles

Lorsque vous essayez de créer une connexion virtuelle, il est possible que vous voyiez s’afficher l’une des erreurs suivantes : 

- **INVALID\_ARGUMENT :**
    
    « _INVALID\_ARGUMENT : impossible d’afficher la vue à cause des paramètres du site Tableau Cloud qui affectent la source de données utilisée par cette vue. Communiquez avec votre administrateur de site pour connecter au moins un client Tableau Bridge au site._ »
    
    Cette erreur peut se produire lorsqu’il n’y a pas de clients Bridge 2021.4 dans un pool pour effectuer des tâches d’actualisation des données pour les connexions virtuelles qui connectent les données du réseau privé. Pour résoudre cette erreur, communiquez avec l’administrateur de votre site pour s’assurer que les clients de la version 2021.4 sont en cours d’exécution et dans un état connecté, et que le pool est mappé au domaine où se trouvent les données sous-jacentes.
- **UNKNOWN :**
    
    « _UNKNOWN : erreur de connexion inconnue à la base de données. Le message d’erreur ci-dessous contient des renseignements supplémentaires, mais vous devrez peut-être demander à l’administrateur de la base de données d’examiner les fichiers journaux de la base de données._ »
    
    Cette erreur peut se produire lorsque le domaine dans lequel se trouvent les données sous-jacentes de la connexion virtuelle ne correspond pas à un pool Bridge spécifique. Pour résoudre cette erreur, communiquez avec l’administrateur de votre site pour vous assurer que le domaine où se trouvent les données sous-jacentes est mappé à un pool Bridge et qu’au moins un client Bridge 2021.4 est en cours d’exécution, dans un état connecté, et qu’il est affecté à un pool.

## Préparer et envoyer des fichiers journaux à l’assistance technique Tableau

Si les étapes de dépannage décrites dans cet article ne vous aident pas à isoler ou à résoudre le problème que vous rencontrez avec Bridge, vous pouvez solliciter l’aide de Tableau. Avant de demander de l’aide à Tableau, envisagez les étapes ci-dessous pour collecter et envoyer les fichiers journaux nécessaires du client Bridge dont Tableau aura besoin pour diagnostiquer et résoudre le problème.

### Préparer des fichiers journaux propres

**Sur un client Windows :**

1. Sur l’ordinateur, fermez le client :
    
    - Si votre client s’exécute en mode Application, depuis le menu du client, sélectionnez Quitter.
    - Si votre client s’exécute en mode Service, basculez le client sur le mode Application, puis dans le menu du client, sélectionnez Quitter.
2. Accédez au dossier **Mon référentiel Tableau Bridge** et ouvrez-le.
    
    L’emplacement par défaut du dossier Mon référentiel Tableau Bridge est C :\\Users\\jsmith\\Documents\\My Tableau Bridge Repository.
3. Dans le dossier Mon référentiel Tableau, renommez le dossier **Fichier journal**, par exemple Logs\_archive. En changeant le nom de ce dossier, le client crée un nouveau dossier « Fichiers journaux ».
4. Ouvrez l’invite de commande en tant qu’administrateur.
5. Passez au dossier bin de Tableau Bridge. Par exemple : C :\\Program Files\\Tableau\\Tableau Bridge\\bin.
6. Exécutez la commande suivante `TabBridgeClient.exe -DLogLevel=Debug`
    
    **Remarque :** vous devez respecter la casse de la commande ci-dessus. Si vous ne saisissez pas la commande exactement telle qu’elle est écrite, les fichiers journaux ne captureront pas le problème au niveau de détail nécessaire au diagnostic du problème.
    
    Après cette étape, le client s’ouvre automatiquement.

**Sur des clients Linux (conteneurs) :**

1. Ouvrez une session de terminal shell en tant qu’utilisateur administrateur racine et définissez la variable d’environnement pour les fichiers journaux :  
    `export TAB_ENV_LOGLEVEL=debug`
    
    Cette commande est sensible à la casse.
2. Lancez le service d’application Bridge.

  
exporter TAB\_ENV\_LOGLEVEL=debug  

### Reproduire le problème

Après avoir préparé le client en vue de créer de nouveaux fichiers journaux, essayez de reproduire le problème que vous rencontrez avec Bridge. Lorsque vous reproduisez le problème, les nouveaux fichiers journaux peuvent capturer des détails spécifiques sur le problème. Ces détails sont essentiels pour que Tableau puisse isoler, diagnostiquer et résoudre le problème.

### Envoyer les fichiers journaux

1. Une fois le problème reproduit, cliquez avec le bouton droit sur l’icône Bridge dans la barre d’état système Windows et sélectionnez Quitter pour arrêter Bridge. Cette étape garantit que toutes les erreurs sont enregistrées dans le fichier journal.
2. À l’aide de l’explorateur de fichiers Windows, accédez au dossier **Mon référentiel Tableau Bridge** et ouvrez-le.
3. Faites un clic droit sur le dossier **Fichiers journaux** et sélectionnez **Envoyer à** > **Dossier compressé**.
4. Communiquez avec l’[Assistance technique Tableau](https://www.tableau.com/fr-ca/support/case) sur le site Web de Tableau.
    
    **Remarque :** si le fichier .zip que vous avez créé à l’étape 2 dépasse 5 Mo, consultez [Envoi de fichiers volumineux](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=fr-ca) dans la base de connaissances Tableau.
5. Localisez et démarrez Bridge. Si le client s’exécutait auparavant en mode Service, assurez-vous que le Service est sélectionné dans le client.

## Résoudre les problèmes de vidage

### Le vidage ne s’exécute pas

- **Vérifier la configuration** : vérifiez que `enableDraining` est actif dans le fichier de configuration utilisé par le processus en cours.
- **Vérifier la méthode d’arrêt** : vérifiez que le conteneur a été arrêté de manière ordonnée (`docker stop`, `podman stop` et suppression du pod) et non de manière forcée (`docker kill`, `kill -9` ou délai de grâce de 0).
- **Vérifier le délai de grâce** : vérifiez que le délai de grâce de l’orchestrateur était assez long pour le démarrage du vidage.

### Les actualisations plantent lors de l’arrêt du conteneur

- **Prolonger le délai d’expiration de l’orchestrateur** : vérifiez que le délai de grâce de votre environnement d’exécution de conteneur (`--time` ou `terminationGracePeriodSeconds`) est défini sur une valeur supérieure à `drainingTimeOutInSeconds`.
- **Rechercher les plafonnements de délai d’attente dans les fichiers journaux** : examinez les fichiers journaux pour confirmer que la durée effective du délai d’attente correspond à la valeur configurée.
- **Examiner les erreurs de tâche spécifiques** : consultez les fichiers journaux d’exécution des tâches sur Tableau Cloud pour déterminer si le plantage a été causé par un signal `SIGKILL` précoce ou par une erreur d’actualisation externe.