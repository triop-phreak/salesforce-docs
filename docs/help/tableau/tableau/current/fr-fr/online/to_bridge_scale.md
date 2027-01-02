---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3e677f63e03afd3b79735cf6c2938d26c2b70e41a640d4aa6c0dfe6dbc965bb
title: Planifier votre déploiement Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fa3e09f1d64fca311269f7f9baecc5ffc811e2d84f3301cee015dcf11bb72d9
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Planifier votre déploiement Bridge

En tant qu’administrateur de site, si vous configurez ou mettez à niveau Tableau Bridge pour la première fois, vous devez implémenter un ensemble de recommandations, de meilleures pratiques et de tâches de planification afin d’optimiser Bridge pour votre entreprise.

Pour une vue d’ensemble générale de Bridge, consultez [Utiliser Tableau Bridge pour garder les données à jour](https://help.tableau.com/current/online/fr-fr/qs_refresh_local_data.htm).

Avant de déployer Bridge, passez en revue les informations suivantes. Elles vous aideront, en tant qu’administrateur de site, à comprendre les différents composants de Bridge, l’interaction entre ces composants et leur impact sur votre déploiement de Bridge.

### Logiciel Bridge

Bridge est un logiciel autonome, fourni sans frais supplémentaires, à utiliser en conjonction avec Tableau Cloud. Bridge est un client léger que vous installez derrière un pare-feu pour activer la connectivité entre les données de réseau privé et Tableau Cloud.

Pour profiter des dernières mises à jour de sécurité et de fonctionnalités, installez toujours la dernière version du client Bridge depuis la page [Téléchargements](https://www.tableau.com/fr-fr/support/releases/bridge). Pour en savoir plus, consultez la rubrique [Installer Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_install.htm).

Dans la plupart des cas, vous serez propriétaire de la configuration et de la gestion de plusieurs clients, ou pools de clients, au sein de votre entreprise.

- les clients ne peuvent être enregistrés que sur un seul site à la fois.
- Aucune limite ne s’applique quant au nombre de clients qui peuvent être associés à un site.

### Pilotes de base de données

Pour faciliter la connectivité entre les données de réseau privé et Tableau Cloud, Bridge exige que les pilotes communiquent avec certaines bases de données. Certains logiciels de pilote sont installés avec le client. D’autres logiciels de pilote doivent être téléchargés et installés séparément. Pour plus d’informations, consultez la section [Installer Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_install.htm#database-drivers) dans la rubrique Installer Bridge.

### Capacité des pools

Par défaut, les tâches d’actualisation des données, les requêtes en direct et les sources de données ou les connexions virtuelles utilisant des connexions à des extraits actualisés avec des programmations d’actualisation Bridge font l’objet d’une distribution et d’un équilibrage de charge en fonction des clients disponibles dans un pool. Tableau Cloud envoie chaque travail à l’un des clients connectés du pool. Vous ne pouvez pas choisir le client qui exécute un travail. Les clients affichant l’état **Déconnecté** ne reçoivent pas de travaux.

| Tâche d’actualisation des données | Prise en charge de la mise en pool | Capacité de simultanéité |
| --- | --- | --- |
| Requête en direct | Oui | 16 requêtes en direct par client |
| Connexion à un extrait - Programmation d’actualisation Bridge (sources de données publiées) | Oui | 10 actualisations par client ([configurable](https://help.tableau.com/current/online/fr-fr/to_sync_change_computer_site.htm#poolcapacity)) |
| Connexion à un extrait - Ancienne programmation Bridge | Non |  1 actualisation par client |

Remarque sur le nombre de requêtes en direct simultanées :

- La capacité de 16 requêtes en direct par client est un paramètre par défaut, et non un paramètre client configurable.
- Lorsqu’un client atteint cette limite, toutes les demandes entrantes supplémentaires attendent dans une file d’attente sur ce client spécifique. Elles ne sont pas rejetées et ne sont pas réaffectées ni déplacées vers un autre client.
- Tableau Cloud sélectionne parmi les clients connectés dans le pool sans tenir compte de la charge actuelle des clients.
- Une limite distincte par site s’applique aussi simultanément à votre déploiement.

Tableau Bridge est conçu pour évoluer verticalement et horizontalement. Lors de la configuration de votre déploiement Bridge, tenez compte des points suivants :

- Pour un pool de clients limité fonctionnant sur des machines à spécifications plus élevées, chaque client peut être mis à l’échelle pour exécuter davantage de travaux d’actualisation planifiés en parallèle.
- Pour un pool de clients plus important fonctionnant sur des machines à spécifications inférieures, bien que chaque client puisse exécuter moins de travaux d’actualisation, chaque client fournit toujours un débit et une capacité élevés pour le pool dans son ensemble.

Pour plus d’informations sur la capacité du site Tableau, consultez [Capacité de travaux simultanés](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm#concurrent-jobs-capacity).

### Accès aux données et authentification

Les données sous-jacentes auxquelles une source de données ou une connexion virtuelle se connecte exigent souvent une authentification. Si l’authentification est requise, le publicateur ou le propriétaire peut configurer le mode d’obtention des informations d’identification pour la base de données.

Pour les sources de données

Les options de configuration de l’authentification sont : Inviter l’utilisateur ou Mot de passe intégré.

Si la source de données est définie sur « Inviter l’utilisateur », les informations d’identification pour la base de données ne sont pas stockées avec la connexion. Cela signifie qu’un utilisateur qui ouvre la source de données (ou le classeur utilisant la source de données) doit entrer ses propres informations d’identification pour la base de données afin d’accéder aux données. Si une source de données est configurée avec le mot de passe intégré, les informations d’identification pour la base de données sont enregistrées avec la connexion et utilisées par toute personne qui accède à la source de données (ou au classeur utilisant la source de données). Pour plus d’informations, consultez [Définir les informations d’identification pour accéder à vos données publiées](https://help.tableau.com/current/pro/desktop/fr-fr/publishing_sharing_authentication.htm).

**Pour les connexions virtuelles**

Les informations d’identification pour la base de données sont stockées avec la connexion à une connexion virtuelle et utilisées par toute personne qui accède à la connexion virtuelle.

### Gestion du contenu

Dans la plupart des cas, l’administrateur de site possède et gère les clients Bridge. Les propriétaires de contenu gèrent eux-mêmes les sources de données ou les connexions virtuelles pour des tâches allant de la publication à la mise à jour des informations d’identification pour la base de données et l’actualisation des programmations.

### Limites de délai d’expiration

Tableau Cloud (et non Bridge) applique une limite de délai d’expiration de 15 minutes. Cette limite s’applique par demande aux requêtes en direct et aux actualisations d’extraits de source de données intégrée (EDS), et elle inclut le temps passé dans la file d’attente du client Bridge. Une session utilisateur peut durer plus longtemps dans l’ensemble car une session peut contenir plusieurs requêtes individuelles. Cette limite de 15 minutes ne s’applique pas aux actualisations d’extraits de source de données publiée (PDS), qui respectent un délai d’expiration par défaut de 24 heures (configurable par le client).

Lorsque la limite de 15 minutes est atteinte :

- Vous recevez un message d’erreur de délai d’expiration dans l’interface.
- Tableau Cloud cesse d’attendre la réponse. Toutefois, cela n’annule ni n’arrête la requête en cours d’exécution sur la base de données sous-jacente.
- La requête continue de s’exécuter sur la base de données, consommant la capacité du client Bridge jusqu’à ce qu’elle se termine.
- Lorsque la requête aboutit enfin, le résultat tardif est ignoré.

Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_change_computer_site.htm#timeout).

### Recommandations matérielles

Le tableau suivant affiche des recommandations sur le matériel pour les environnements virtuels exécutant Bridge. Ces lignes directrices sont basées sur le nombre d’actualisations simultanées dont vous avez besoin pour que chaque client puisse s’exécuter en parallèle.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">Actualisations s’exécutant en parallèle par client</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16&nbsp;Go</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32&nbsp;Go</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">SSD NVMe</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150&nbsp;Go</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300&nbsp;Go</td></tr></tbody></table>

**Considérations sur l’espace disque**

L’espace libre requis est déterminé par la taille combinée des extraits de données (fichiers .hyper) qui sont créés en parallèle sur le client Bridge. Ce processus est similaire à la création d’un extrait dans Tableau Desktop, où le fichier d’extrait doit être enregistré temporairement sur le disque.

Pour planifier l’espace disque, calculez la taille maximale des sources de données que vous prévoyez d’actualiser simultanément. Assurez-vous que le lecteur système dispose d’au moins autant d’espace libre, ainsi que d’une mémoire tampon, pour accueillir les fichiers temporaires.

Pour Tableau Bridge sur Windows, il est important de tenir compte de l’utilisation temporaire du disque dans votre planification. Reportez-vous à la section ci-dessous, [Planification de l’espace disque pour Windows](#disk-windows).

**Environnements virtuels**

Tous les produits Tableau fonctionnent dans des environnements virtualisés lorsqu’ils sont configurés avec le système d’exploitation Windows sous-jacent approprié et les exigences matérielles minimales.

- Amazon EC2
- Environnements Citrix (sans streaming)
- Google Cloud Platform
- Microsoft Azure
- Microsoft Hyper-V
- Parallels
- VMware

## Déploiement Linux

Pour utiliser Bridge sous Linux, vous devez créer une image Docker personnalisée, installer le package RPM, puis exécuter Bridge à partir de l’image du conteneur. Le projet Bridge sous Linux est pris en charge sur Red Hat et Amazon Linux. Pour plus d’informations, voir [Installer Bridge pour Linux pour les conteneurs](https://help.tableau.com/current/online/fr-fr/to_bridge_linux_install.htm).

## **Déploiement Windows**

Tableau recommande d’installer le client Bridge sur un ordinateur dédié derrière votre pare-feu. Exécutez un seul client Bridge par ordinateur et configurez-le en mode Service. N’exécutez pas plusieurs clients sur le même ordinateur. Cela inclut les connexions à partir de comptes utilisateur Windows distincts ou l’utilisation de différents comptes Tableau Cloud. Cette pratique déstabilise le client et déclenche des arrêts inattendus du service.

**Remarque :** si plusieurs clients s’exécutent sous des comptes utilisateur Windows différents, Tableau Cloud répertorie chacun d’eux comme un client distinct en ajoutant un numéro au nom de l’ordinateur (par exemple MYPC\_1), et les deux peuvent s’afficher comme Connecté. Si vous constatez cela, déconnectez-vous et fermez Bridge sur tous les comptes utilisateur secondaires pour éviter les conflits avec votre déploiement en **mode Service**.

- Microsoft Windows 10 ou ultérieur, 64 bits
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Remarque :** Windows Server 2025 n’est pas encore pris en charge. Pour plus d’informations, consultez l’article de la Base de connaissances du produit [Tableau Server n’est pas compatible avec Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1).
- Les processeurs doivent prendre en charge les ensembles d’instructions SSE4.2 et POPCNT

Pour plus d’informations, consultez [Exigences du client Windows](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm#reqs).[Exigences du client Windows](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm#reqs)

### Planification de l’espace disque pour Windows

La principale préoccupation pour la planification de l’espace disque lors du déploiement de Tableau Bridge sur Windows est de s’assurer qu’il y a suffisamment d’espace libre disponible sur le lecteur système (généralement, le lecteur C :), quel que soit l’emplacement où l’application Tableau Bridge est installée :

- Comportement par défaut : à la différence de Tableau Server qui déplace tous ses fichiers vers le lecteur d’installation choisi, le client Tableau Bridge utilise les paramètres de profil Windows par défaut de l’utilisateur qui l’exécute.
- Lieu d’utilisation : l’espace disque important requis pour les actualisations d’extraits est utilisé par les fichiers temporaires (TEMP/TMP) et le dossier Mon dossier Tableau Bridge.
- Dépendance du lecteur système : à moins que l’administrateur Windows n’ait explicitement modifié les paramètres de profil par défaut de l’utilisateur, les répertoires TEMP et les profils utilisateur résident sur le lecteur système (par exemple, C:), même si le client Bridge est installé sur un lecteur distinct (par exemple, D:).

Vérifiez toujours que le lecteur système (C :) dispose de suffisamment d’espace disque libre pour gérer les fichiers temporaires générés lors de la création de l’extrait, car il s’agit de l’emplacement par défaut pour les dossiers TEMP/TMP.

### Comptes requis pour Windows

Il existe deux types de comptes requis par votre déploiement Bridge : un compte de services Windows et un compte Tableau Cloud.

**Compte de services Windows**

Les clients Tableau Bridge peuvent fonctionner dans l’un des deux modes suivants : Application ou Service. Pour exécuter le client en mode Service, il faut un compte de services Windows avec le privilège « Connexion en tant qu’utilisateur ». Le mode Service permet au client de s’exécuter en continu sans utilisateur connecté dédié. Le mode Service est recommandé pour prendre en charge 1) les sources de données ou les connexions virtuelles avec des connexions en direct aux données de réseau privé, et 2) l’équilibrage de charge (mise en pool) de clients. Pour plus d’informations sur chaque mode, voir [À propos du client Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm).

**Remarque :** nous recommandons d’exécuter un maximum de 10 clients sous un seul compte de services Windows.

**Compte Tableau Cloud**

Tableau Cloud authentifie le client par l’utilisateur qui est connecté au client et assure sa gestion. Par conséquent, un compte d’administrateur de site Tableau Cloud est nécessaire pour effectuer certaines tâches de gestion, comme l’ajout ou la suppression d’un client d’un pool, à la fois sur le client et le site Tableau Cloud.

L’un des rôles sur le site suivants est nécessaire pour gérer Bridge :

- Administrateur de site - Creator
- Administrateur de site - Explorer

Les rôles sur le site non administrateur, Creator et Explorer, peuvent publier des sources de données, actualiser des données et utiliser Bridge pour faciliter les connexions en direct et extraites entre Tableau Cloud et les données du réseau privé. Un rôle Creator ou Explorer et le module Data Management sont requis pour publier des connexions virtuelles et conserver les données avec Bridge.

#### Capacité de programmation

Étant donné que les clients Bridge peuvent facilement être connectés et déconnectés, vous pouvez utiliser des scripts pour programmer la capacité Bridge (à savoir le nombre de machines client en cours d’exécution) en anticipation des charges de travail liées à l’actualisation des données.

Par exemple, si vos clients Bridge fonctionnent sur des machines virtuelles sur AWS, les ressources AWS suivantes peuvent vous aider à démarrer avec la programmation : 

- [AWS Instance Scheduler](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [Comment puis-je arrêter et démarrer mes instances à l’aide d’AWS Instance Scheduler ?](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [Comment puis-je arrêter et démarrer des instances Amazon EC2 à intervalles réguliers à l’aide de Lambda ?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Nouveau déploiement Bridge sur Windows

Pour déployer Bridge, procédez comme suit :

1. Pour chaque ordinateur, connectez-vous à l’aide de votre compte de services Windows et installez le client le plus récent.
2. Après l’installation, connectez-vous au client à l’aide de vos identifiants d’administrateur de site Tableau Cloud afin que le client [s’exécute en mode Service](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm) (activé par défaut).
3. Ouvrez un navigateur, connectez-vous à Tableau Cloud à l’aide de vos identifiants d’administrateur de site et accédez à la page Paramètres de Bridge pour vérifier les points suivants :
    
    1. [Les clients installés sont correctement liés au site.](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [Les clients font partie du pool de clients.](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. [Surveillez](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) les requêtes Bridge en direct à l’aide de la vue administrative Sources de données connectées à Bridge et les travaux d’actualisation à partir de la page Travaux dans Tableau Cloud.

## Mettre à niveau un déploiement Bridge existant

Comme pour les versions précédentes, les améliorations d’entreprise de cette version sont conçues pour compléter votre déploiement Bridge existant. Comme pour les autres déploiements, nous recommandons les étapes suivantes ci-dessous.

**Remarques :** 

- Vous ne pouvez pas configurer les sites avec des pools par défaut de manière à ce qu’ils accèdent à un réseau privé spécifique. Pour réduire l’étendue de l’accès à ce pool et activer des fonctionnalités de programmation plus avancées, nous vous recommandons de créer de nouveaux pools et de les mapper à des domaines spécifiques. Pour plus d’informations, consultez [Étape 2 : Configurer un pool](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#step2).
- Étant donné que les pools Bridge sont mappés à des domaines spécifiques et actualisent les données depuis ces domaines, nous vous recommandons vivement de mettre à jour les sources de données d’extraits contenant des connexions à plusieurs domaines de l’une des manières suivantes :
    
    - Consolider les emplacements de données sous-jacents afin que les connexions soient dans le même domaine
    - Modifier le type de connexion de chaque connexion pour utiliser la requête en direct
    - Convertir chaque connexion à une source de données
    - Configurez des règles de routage à l’échelle du projet pour diriger le trafic entre les domaines. Pour plus d’informations, consultez [Gestion des règles de routage](https://help.tableau.com/current/online/fr-fr/routing_rules.htm).
- Si vous utilisez 1) Tableau Desktop sur un Mac, 2) la publication d’une source de données basée sur des fichiers à partir d’un partage de fichiers réseau Windows, puis 3) la configuration d’une programmation d’actualisation Bridge, les actualisations échoueront. Si cette source de données basée sur des fichiers est une ressource critique pour votre organisation, envisagez plutôt de configurer une ancienne programmation Bridge. Pour plus d’informations, consultez [Configurer une ancienne programmation Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_schedule.htm#Set).
- Les sources de données existantes, y compris toutes les sources de données basées sur des fichiers, qui sont déjà configurées avec des anciennes programmations Bridge et associées à des clients spécifiques continueront de s’exécuter comme prévu. **Important :** la prise en charge des anciennes programmations Bridge sera supprimée dans la version 2025.2. Pour assurer une transition en douceur, nous vous recommandons d’utiliser des programmations d’actualisation Bridge. Pour plus d’informations, consultez [Migrer des anciennes programmations Bridge vers les programmations d’actualisation Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_schedule.htm#migrate).

### Étapes de mise à niveau

1. Ajouter de nouveaux clients.
2. Créer de nouveaux pools, mapper des domaines à un pool et affecter des clients de la version aux pools.
    
    Suivez les procédures décrites dans [Étape 2 : Configurer un pool](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#step2), [Étape 3 : Configurer les règles de routage pour vos pools](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#step3) et [Étape 4 : Ajouter des clients à un pool](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#step4).
3. Si vous utilisez d’anciennes programmations Bridge, demandez aux propriétaires de sources de données de convertir les (anciennes) programmations. Consultez [Migrer des anciennes programmations Bridge vers les programmations d’actualisation Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules).
    
    > [!IMPORTANT]
    > 
    > **Important :** nous recommandons aux propriétaires de sources de données de lancer le processus en convertissant les programmations d’actualisation pour les sources de données d’extrait qui sont les moins essentielles pour les activités quotidiennes. En effet, la conversion des anciennes programmations Bridge en des programmations d’actualisation Bridge entraîne la suppression immédiate des programmations d’actualisation existantes.
4. Mettre à niveau des clients existants. Pour plus d’informations, consultez [Installer Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_install.htm#upgrade).
5. Ajouter des clients existants à un pool.

Après la mise à niveau, assurez-vous que les clients mis à niveau s’exécutent en tant que service Windows, puis ajoutez-les au pool. Pour plus d’informations, consultez [Étape 4 : Ajouter des clients à un pool](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#step4).

## Autres articles de cette section