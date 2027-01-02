---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d64015080dc918555e4bbc9d7cf944347b7a6a95ae685534cb857cea2ddcd0d6
title: Planifier votre déploiement Bridge
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a4c5eace66f6f8578258c094629eebafcb5f19ba35b4838298fd4e39c1221b6
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Planifier votre déploiement Bridge

En tant qu’administrateur de site, si vous configurez ou mettez à niveau Tableau Bridge pour la première fois, vous devez mettre en œuvre un ensemble de recommandations, de meilleures pratiques et de tâches de planification afin d’optimiser Bridge pour votre entreprise.

Pour une vue d’ensemble générale de Bridge, consultez [Utiliser Tableau Bridge pour garder les données à jour](https://help.tableau.com/current/online/fr-ca/qs_refresh_local_data.htm).

Avant de déployer Bridge, passez en revue l’information suivante. Elle vous aidera, en tant qu’administrateur de site, à comprendre les différents composants de Bridge, l’interaction entre ces composants et leur impact sur votre déploiement de Bridge.

### Logiciel Bridge

Bridge est un logiciel autonome, fourni sans frais supplémentaires, à utiliser en conjonction avec Tableau Cloud. Bridge est un client léger que vous installez derrière un pare-feu pour activer la connectivité entre des données de réseau privé et Tableau Cloud.

Pour profiter des dernières mises à jour de sécurité et de fonctionnalités, installez toujours la dernière version du client Bridge depuis la page [Téléchargements](https://www.tableau.com/fr-ca/support/releases/bridge). Pour plus d’informations, consultez la rubrique [Installer Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_install.htm).

Dans la plupart des cas, vous serez propriétaire de la configuration et de la gestion de plusieurs clients, ou de pools de clients, dans votre entreprise.

- les clients ne peuvent être enregistrés que sur un seul site à la fois.
- Aucune limite ne s’applique quant au nombre de clients qui peuvent être associés à un site.

### Pilotes de base de données

Pour faciliter la connectivité entre les données du réseau privé et Tableau Cloud, Bridge exige que les pilotes communiquent avec certaines bases de données. Certains logiciels de pilote sont installés avec le client. D’autres logiciels de pilote doivent être téléchargés et installés séparément. Pour plus d’informations, consultez la section [Installer Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_install.htm#database-drivers) dans la rubrique Installer Bridge.

### Capacité des pools

Par défaut, les tâches d’actualisation des données, les requêtes en direct et les sources de données ou connexions virtuelles qui utilisent des connexions à des extraits actualisées avec des programmations d’actualisation Bridge sont réparties et font l’objet d’un équilibrage de charge entre les clients disponibles dans un pool. Tableau Cloud envoie chaque tâche à l’un des clients connectés dans le pool. Vous ne pouvez pas choisir quel client exécute une tâche. Les clients affichés comme **Déconnecté** ne reçoivent pas de tâches.

| Tâche d’actualisation des données | Prise en charge de la mise en pool | Capacité de simultanéité |
| --- | --- | --- |
| Requête en direct | Oui | 16 requêtes en direct par client |
| Connexion à un extrait – Programmation d’actualisation Bridge (sources de données publiées) | Oui | 10 actualisations par client ([configurable](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm#poolcapacity)) |
| Connexion aux extraits - Ancienne programmation Bridge | Non |  1 actualisation par client |

Remarque sur l’utilisation simultanée des requêtes en direct :

- La capacité de 16 requêtes en direct par client est configurée par défaut et non par le client.
- Lorsqu’un client atteint cette limite, les autres requêtes entrantes sont mises en attente dans une file de ce client spécifique; elles ne sont pas rejetées et ne sont pas attribuées à nouveau à un autre client ni transférées à ce dernier.
- Tableau Cloud sélectionne parmi les clients connectés du pool sans tenir compte de la charge actuelle des clients.
- De plus, une limite distincte par site s’applique simultanément à votre déploiement.

Bridge est conçu pour l’évolutivité verticale et horizontale. Lors de la configuration de votre déploiement Bridge, tenez compte des points suivants :

- Pour un pool de clients limité fonctionnant sur des machines à spécifications plus élevées, chaque client peut être mis à l’échelle pour exécuter davantage de tâches d’actualisation planifiés en parallèle.
- Pour un pool de clients plus important fonctionnant sur des machines à spécifications inférieures, bien que chaque client puisse exécuter moins de tâches d’actualisation, chaque client fournit toujours un débit et une capacité élevés pour le pool dans son ensemble.

Pour plus d’information sur la capacité du site Tableau, consultez [Capacité de travaux simultanés](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm#concurrent-jobs-capacity).

### Accès aux données et authentification

Les données sous-jacentes auxquelles une source de données ou une connexion virtuelle se connecte exigent souvent une authentification. Si l’authentification est requise, le publicateur ou le propriétaire peut configurer le mode d’obtention des identifiants pour la base de données.

Pour les sources de données

Les options de configuration d’authentification pour les sources de données sont : Inviter l’utilisateur ou Mot de passe intégré.

Si la source de données est définie sur « Inviter l’utilisateur », les identifiants pour la base de données ne sont pas stockés avec la connexion. Cela signifie qu’un utilisateur qui ouvre la source de données (ou le classeur utilisant la source de données) doit entrer ses propres identifiants pour la base de données afin d’accéder aux données. Si une source de données est configurée avec le mot de passe intégré, les identifiants pour la base de données sont enregistrés avec la connexion et utilisés par toute personne qui accède à la source de données (ou au classeur utilisant la source de données). Pour plus d’informations, consultez [Définir les identifiants pour accéder à vos données publiées](https://help.tableau.com/current/pro/desktop/fr-ca/publishing_sharing_authentication.htm).

**Pour les connexions virtuelles**

Les identifiants de la base de données sont stockés avec une connexion virtuelle et utilisés par quiconque accède à la connexion virtuelle.

### Gestion de contenu

Dans la plupart des cas, l’administrateur de site possède et gère les clients Bridge. Les propriétaires de contenu gèrent eux-mêmes les sources de données ou les connexions virtuelles pour des tâches allant de la publication à la mise à jour des identifiants pour la base de données et aux programmations d’actualisations.

### Limites de délai d’expiration

Tableau Cloud (et non Bridge) applique un délai d’expiration de 15 minutes. Cette limite s’applique, pour chaque requête, aux requêtes en direct et aux actualisations d’extraits de source de données intégrée (EDS), et englobe le temps d’attente dans la file d’attente du client Bridge. Une session utilisateur peut être prolongée, car elle peut contenir plusieurs requêtes individuelles. Cette limite de 15 minutes ne s’applique pas aux actualisations d’extrait de sources de données publiées (PDS), qui respectent un délai d’expiration par défaut de 24 heures (configurable par le client).

Lorsque la limite de 15 minutes est atteinte :

- Vous recevrez une erreur d’expiration du délai dans l’interface.
- Tableau Cloud cesse d’attendre la réponse. Toutefois, la requête qui s’exécute sur la base de données sous-jacente n’est ni annulée ni interrompue.
- La requête continue de s’exécuter sur la base de données et consomme la capacité du client Bridge jusqu’à la fin de son exécution.
- Une fois la requête terminée, le résultat obtenu après le délai est ignoré.

Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm#timeout).

### Recommandations matérielles

Le tableau suivant affiche des recommandations sur le matériel destiné aux environnements virtuels exécutant Bridge. Ces lignes directrices sont basées sur le nombre d’actualisations simultanées dont vous avez besoin pour que chaque client puisse s’exécuter en parallèle.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">Actualisations s’exécutant en parallèle par client</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16 Go</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32&nbsp;Go</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">SSD NVMe</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150&nbsp;Go</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300&nbsp;Go</td></tr></tbody></table>

**Considérations relatives à l’espace disque**

L’espace libre requis est déterminé par la taille combinée des extraits de données (fichiers .hyper) qui sont créés en parallèle sur le client Bridge. Ce processus est similaire à la création d’un extrait dans Tableau Desktop, où le fichier d’extrait doit être sauvegardé temporairement sur le disque.

Pour planifier l’espace disque, calculez la taille maximale des sources de données que vous prévoyez d’actualiser simultanément. Vérifiez que le lecteur système comporte au moins cet d’espace libre, ainsi qu’une mémoire tampon, pour accueillir les fichiers temporaires.

Pour Tableau Bridge sous Windows, il est important de tenir compte de l’utilisation temporaire du disque dans votre planification. Consultez la section [Planification de l’espace disque pour Windows](#disk-windows) ci-dessous.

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

Pour utiliser Bridge sous Linux, vous devez créer une image Docker personnalisée, installer le package RPM, puis exécuter Bridge dans l’image du conteneur. Le projet Bridge sur Linux est pris en charge sur Red Had et Amazon Linux. Pour plus d’informations, consultez [Installer Bridge pour conteneurs Linux](https://help.tableau.com/current/online/fr-ca/to_bridge_linux_install.htm).

## **Déploiement de Windows**

Tableau recommande d’installer le client Bridge sur un ordinateur derrière votre pare-feu. Exécutez un seul client Bridge par ordinateur, et configurez-le en mode Service. N’exécutez pas plusieurs clients sur le même ordinateur. Il s’agit, par exemple, de se connecter depuis des comptes utilisateur Windows distincts ou d’utiliser des comptes Tableau Cloud différents. Cette pratique déstabilise le client et provoque des arrêts de service inattendus.

**Remarque :** Si plusieurs clients s’exécutent sous différents comptes utilisateur Windows, Tableau Cloud consigne chacun comme un client distinct en ajoutant un numéro au nom de l’ordinateur (par exemple, MYPC\_1). Les deux pourront alors s’afficher comme « Connectés ». Dans ce cas, déconnectez-vous et fermez Bridge sur tous les comptes utilisateur secondaires pour éviter les conflits avec votre déploiement en **mode Service**.

- Microsoft Windows 10 ou ultérieur, 64 bits
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Remarque** : Windows Server 2025 n’est pas encore pris en charge. Pour plus d’informations, consultez l’article de la base de connaissances du produit [Tableau Server n’est pas compatible avec Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1).
- Les processeurs doivent prendre en charge les ensembles d’instructions SSE4.2 et POPCNT

Pour plus d’informations, consultez [Exigences du client Windows](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm#reqs).[Exigences du client Windows](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm#reqs)

### Planification de l’espace disque pour Windows

Lors du déploiement de Tableau Bridge sous Windows, le souci majeur de la planification de l’espace disque est de s’assurer qu’une quantité suffisante d’espace libre est disponible sur le lecteur système (généralement C:), peu importe l’emplacement d’installation de l’application Tableau Bridge :

- Comportement par défaut : Contrairement à Tableau Server qui déplace tous ses fichiers vers le lecteur d’installation choisi, le client Tableau Bridge utilise les paramètres de profil Windows par défaut de l’utilisateur qui l’exécute.
- Emplacement d’utilisation : L’espace disque important requis pour les actualisations d’extraits est utilisé par les fichiers temporaires (TEMP/TMP) et par le dossier Mon référentiel Tableau Bridge.
- Dépendance du lecteur système : À moins que l’administrateur Windows n’ait explicitement modifié les paramètres de profil par défaut de l’utilisateur, les répertoires TEMP et les profils utilisateur résident sur le lecteur système (par exemple, C:), même si le client Bridge est installé sur un lecteur distinct (par exemple, D:).

Vérifiez toujours que le lecteur système (C:) dispose de suffisamment d’espace disque libre pour gérer les fichiers temporaires générés lors de la création d’extraits, car il s’agit de l’emplacement par défaut des dossiers TEMP/TMP.

### Comptes requis pour Windows

Il existe deux types de comptes requis par votre déploiement Bridge : un compte de services Windows et un compte Tableau Cloud.

**Compte de services Windows**

Les clients Tableau Bridge peuvent fonctionner dans l’un des deux modes suivants : Application ou Service. Pour exécuter le client en mode Service, un compte de services Windows avec le privilège « se connecter en tant qu’utilisateur » est requis. Le mode Service permet au client de s’exécuter en continu sans utilisateur connecté dédié. Le mode Service est recommandé pour prendre en charge 1) les sources de données ou les connexions virtuelles avec des connexions en direct à des données de réseau privé, et 2) l’équilibrage de charge (mise en pool) de clients. Pour plus d’informations sur chaque mode, consultez [À propos du client Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm).

**Remarque :** Nous recommandons qu’un maximum de 10 clients s’exécutent sous un seul compte de services Windows.

**Compte Tableau Cloud**

Tableau Cloud authentifie le client par l’utilisateur qui est connecté au client et assure sa gestion. Par conséquent, un compte d’administrateur de site Tableau Cloud est nécessaire pour effectuer certaines tâches de gestion, comme l’ajout ou la suppression d’un client d’un pool, à la fois sur le client et le site Tableau Cloud.

L’un des rôles sur le site suivants est nécessaire pour gérer Bridge :

- Administrateur de site - Creator
- Administrateur de site - Explorer

Les rôles sur le site non administrateur, Creator et Explorer, peuvent publier des sources de données, actualiser des données et utiliser Bridge pour faciliter les connexions en direct et extraites entre Tableau Cloud et les données du réseau privé. Le rôle Creator ou Explorer et Data Management sont nécessaires pour publier des connexions virtuelles et actualiser les données avec Bridge.

#### Capacité de programmation

Étant donné que les clients Bridge peuvent facilement être connectés et déconnectés, vous pouvez utiliser des scripts pour programmer la capacité Bridge (c’est-à-dire le nombre de machines client en cours d’exécution) avant les charges de travail prévues en matière d’actualisation des données.

Par exemple, si vos clients Bridge fonctionnent sur des machines virtuelles sur AWS, les ressources AWS suivantes peuvent vous aider à démarrer avec la programmation : 

- [AWS Instance Scheduler](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [Comment puis-je arrêter et démarrer mes instances à l’aide d’AWS Instance Scheduler?](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [Comment puis-je arrêter et démarrer des instances Amazon EC2 à intervalles réguliers à l’aide de Lambda?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Déploiement d’un nouveau client Bridge sur Windows

Pour déployer Bridge, procédez comme suit :

1. Pour chaque ordinateur, connectez-vous à l’aide de votre compte de services Windows et installez le client le plus récent.
2. Après l’installation, connectez-vous au client à l’aide de vos identifiants d’administrateur de site Tableau Cloud afin que le client [s’exécute sous le mode Service](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm) (activé par défaut).
3. Ouvrez un navigateur, connectez-vous à Tableau Cloud à l’aide de vos identifiants d’administrateur de site et accédez à la page Paramètres de Bridge pour vérifier les points suivants :
    
    1. [Les clients installés sont correctement liés au site.](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [Les clients font partie du pool de clients.](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. [Surveillez](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) les requêtes en direct Bridge à l’aide de la vue administrative Sources de données connectées à Bridge et actualisez les travaux à partir de la page Travaux dans Tableau Cloud.

## Mise à niveau d’un déploiement Bridge existant

Comme pour les versions précédentes, les améliorations d’entreprise de cette version sont conçues pour compléter votre déploiement Bridge existant. Comme pour les autres déploiements, nous recommandons les étapes suivantes ci-dessous.

**Remarques :** 

- Les sites des pools par défaut ne peuvent pas être configurés pour accéder à un réseau privé spécifique. Pour réduire l’étendue de l’accès à ce pool et activer des fonctionnalités de programmation plus avancées, nous vous recommandons de créer de nouveaux pools et de les mapper à des domaines spécifiques. Pour plus d’informations, consultez [Étape 2 : Configurer un pool](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#step2).
- Étant donné que les pools Bridge sont mappés et actualisent les données à partir de domaines spécifiques, nous vous recommandons vivement de mettre à jour les sources de données d’extraction qui contiennent des connexions à plusieurs domaines de l’une des manières suivantes :
    
    - Consolider les emplacements de données sous-jacents afin que les connexions soient dans le même domaine
    - Modifier le type de connexion de chaque connexion pour utiliser une requête en direct
    - Convertir chaque connexion en une source de données
    - Configurez des règles de routage au niveau du projet pour diriger le trafic d’un domaine à l’autre. Pour plus d’informations, consultez [Gérer les règles de routage.](https://help.tableau.com/current/online/fr-ca/routing_rules.htm)
- Si vous utilisez 1) Tableau Desktop sur un Mac, 2) si vous publiez une source de données basée sur des fichiers à partir d’un partage de fichiers réseau Windows, ensuite 3) si vous configurez une programmation d’actualisation Bridge, les actualisations échoueront. Si cette source de données basée sur des fichiers est une ressource critique pour votre organisation, envisagez plutôt de configurer une ancienne programmation Bridge. Pour plus d’informations, consultez [Configurer une ancienne programmation Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm#Set).
- Les sources de données existantes, y compris toutes les sources de données basées sur des fichiers, qui sont déjà configurées avec des anciennes programmations Bridge associées à des clients spécifiques continueront à s’exécuter comme prévu. **Important :** la prise en charge des anciennes programmations Bridge sera supprimée dans la version 2025.2. Pour assurer une transition en douceur, nous vous recommandons d’utiliser des programmations d’actualisation Bridge. Pour plus d’informations, consultez [Migrer des anciennes programmations Bridge vers les programmations d’actualisation Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm#migrate).

### Étapes de mise à niveau

1. Ajouter de nouveaux clients.
2. Créer de nouveaux pools, mapper des domaines à un pool et attribuer des versions de clients à des pools.
    
    Suivez les procédures décrites dans [Étape 2 : Configurer un pool](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#step2), [Étape 3 : Configurer les règles de routage pour vos pools](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#step3) et [Étape 4 : Ajouter les clients à un pool](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#step4).
3. Si vous disposez d’anciennes programmations Bridge, demandez aux propriétaires des sources de données de convertir les (anciennes) programmations. Consultez [Migrer des anciennes programmations Bridge vers les programmations d’actualisation Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules).
    
    > [!IMPORTANT]
    > 
    > **Important :** nous recommandons aux propriétaires de sources de données de lancer le processus en convertissant les programmations d’actualisation pour les sources de données d’extrait qui sont les moins essentielles pour les activités quotidiennes. En effet, la conversion des anciennes programmations Bridge en programmations d’actualisation Bridge entraîne la suppression immédiate des programmations d’actualisation existantes.
4. Mettez à niveau tous les clients existants. Pour plus d’informations, consultez [Installer Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_install.htm#upgrade).
5. Ajouter les clients existants à un pool.

Après la mise à niveau, assurez-vous que les clients mis à niveau s’exécutent en tant que service Windows, puis ajoutez ces clients au pool. Pour plus d’informations, consultez [Étape 4 : Ajouter les clients à un pool](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#step4).

## Autres articles de cette section