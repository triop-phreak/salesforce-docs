---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6136d18c2868a045edbf5e23fb418a52fbbdcadc643e6739266fea88eacb830f
title: Installation de Resource Monitoring Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-admin-installation.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-installation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54a663c801320a437753c5977ca69a8c7d9b1b07bd0b732b423041060d7b3d1b
description: Install the Tableau Resource Monitoring Tool RMT Server and Agent.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Installer Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool comporte deux composants : Serveur RMT et Agent.

Les prérequis pour Resource Monitoring Tool et le Serveur RMT doivent être installés sur un matériel dédié afin qu’ils disposent des ressources nécessaires et qu’il n’y ait pas de conflit entre les ressources machine et d’autres programmes ou logiciels. Ceux-ci ne doivent pas être installés sur votre ordinateur Tableau Server, sauf dans des cas exceptionnels (par exemple, pour des démonstrations limitées dans des environnements hors production).

Les Agents sont installés sur tous les nœuds de Tableau Server que vous souhaitez surveiller.

Le programme d’installation pour l’installation de Resource Monitoring Tool se trouve sur le [site de téléchargement de Advanced Management](https://www.tableau.com/fr-ca/support/releases/server-management). Téléchargez tous les fichiers qui commencent par **Tabrmt**.

Nous veillons à mettre en œuvre l’une des valeurs fondamentales de notre entreprise, à savoir l’égalité, et à cette fin, nous avons modifié la terminologie afin d’être le plus inclusifs possible. Étant donné que la modification des termes à certains endroits peut entraîner un changement radical, nous conservons la terminologie existante. Il se peut donc que vous continuiez à voir les termes dans les commandes et options de l’interface en ligne de commande, dans les dossiers d’installation, dans les fichiers de configuration et dans d’autres instances. Pour plus d’informations, consultez [À propos de l’Aide de Tableau](https://help.tableau.com/current/tableau/fr-ca/about-tableau-help.htm).

## Historique des versions d’installation

Cette section décrit les modifications importantes apportées au processus d’installation. Utilisez cette section pour comprendre quelles modifications ont été apportées en fonction de votre version actuelle et de la version vers laquelle vous effectuez la mise à niveau.

- À partir de la version **2022.3**, vous avez la possibilité de configurer le service de messagerie RabbitMQ et la base de données PostgreSQL utilisée par Resource Monitoring Tool sur une plateforme infonuagique. Actuellement, AWS AMQ pour RabbitMQ et Amazon RDS pour la base de données PostgreSQL sont pris en charge. Avec cet ajout, vous pouvez choisir d’installer le référentiel et le service de file d’attente de messages avec RMT Server sur la même machine ou séparément sur la plateforme AWS.
- À partir de la version **2020.4**, Resource Monitoring Tool peut être installé sur des ordinateurs Linux. Auparavant, l’installation de Resource Monitoring Tool n’était prise en charge que sur les machines Windows.

## Avant d’installer Resource Monitoring Tool

- Passez en revue les exigences et les instructions suivantes :
    - [Configuration matérielle minimale requise et recommandations pour Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/fr-ca/rmt-min-hardware-req.htm)
    - [Liste de contrôle pré-installation - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/fr-ca/rmt-install-checklist.htm)
    - Le système d’exploitation suivant est pris en charge :
        
        - AlmaLinux :
            
            Version 2023.3.1 et versions ultérieures : AlmaLinux 8.x, AlmaLinux 9.x
        - Amazon Linux :
            
            Version 2023.3.1 et versions ultérieures : Amazon Linux 2 et Amazon Linux 2023
            
            Version 2023.3.0 et versions antérieures : Amazon Linux 2
        - CentOS :
            
            Version 2023.3.1 et versions ultérieures : Stream 8.x, Stream 9.x
        - Oracle :
            
            Version 2023.3.1 et versions ultérieures : Oracle 8.x, Oracle 9.x
        - Red Hat Enterprise Linux (RHEL) :
            
            Version 2023.3.1 et versions ultérieures : 9.x, 8.3+
            
            Version 2023.3.0 : 9.x, 8.3+
            
            Version 2023.1.x et versions antérieures : 8.3+
        - Rocky Linux :
            
            Version 2023.3.1 et versions ultérieures : Rocky Linux 8.x, Rocky Linux 9.x
        - Ubuntu :
            
            Version 2023.1.1 et versions ultérieures : dernières versions d’Ubuntu 16.04 LTS, 18.04 LTS (à l’exception de 17.04), 20.04 LTS, 22,04
            
            Version 2023.1.0 : dernières versions d’Ubuntu 16.04 LTS, 18.04 LTS (à l’exception de 17.04) et 20.04 LTS
            
            Version 2022.3 et versions antérieures : dernières versions d’Ubuntu 16.04 LTS et 18.04 LTS (à l’exception de 17.04)
        
        **Remarques supplémentaires sur les distributions Linux :**
        
        - Les distributions Red Hat Enterprise Linux (RHEL), CentOS, et Amazon Linux sont collectivement désignées dans cette documentation comme « de type RHEL ».
        - Les versions antérieures de CentOS et Ubuntu ne sont pas prises en charge parce que Tableau Server exige systemd pour la gestion des processus.
        - La version du programme d’installation avec le suffixe de fichier .deb s’installe sur les distributions Ubuntu.
            
            Depuis juillet 2022, les distributions Debian ne sont plus prises en charge. Pour plus d’informations, consultez la [Communauté Tableau](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).
        - Les kernels personnalisés ne sont pas pris en charge.
- Assurez-vous que l’installation Tableau Server que vous allez surveiller est sous licence avec Advanced Management. Vous devez posséder une licence Advanced Management valide pour utiliser Resource Monitoring Tool.
- Vérifiez la taille des fichiers journaux Tableau Server. Une fois l’Agent installé et configuré, les données historiques pertinentes des processus Resource Monitoring Tool sont traitées à partir des fichiers journaux Tableau Server avant que les données soient affichées. S’il y a une grande quantité de données historiques, le traitement des données peut demander un certain temps, ce qui est susceptible d’entraîner un retard dans le traitement des événements plus récents sur le serveur.
    
    Si le retard vous préoccupe et que des informations historiques ne vous sont pas indispensables, vous pouvez procéder ainsi pour nettoyer les fichiers existants :
    
    - [Supprimer les fichiers superflus](https://help.tableau.com/current/server-linux/fr-ca/maintenance_cleanup.htm) et considérez les [Instantanés de fichiers journaux (archives de fichiers journaux)](https://help.tableau.com/current/server-linux/fr-ca/logs_archive.htm) avant de supprimer les fichiers journaux.
    
    **Remarque :** Les données de performances telles que l’utilisation du processeur et de la mémoire ne sont pas collectées à l’aide des données de fichiers journaux historiques et sont collectées après l’installation et la configuration de l’Agent de sorte que le nettoyage des données historiques n’affecte pas les données de performances.
- Activez l’utilisateur intégré en lecture seule pour le référentiel Tableau Server. Cet utilisateur est utilisé lors de l’installation de l’agent Resource Monitoring Tool. **Ceci est requis depuis la version 2022.3.** Pour en savoir plus, consultez [Collecter des données avec le référentiel Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).
- Déterminez si vous souhaitez configurer le référentiel et le service de file d’attente de messages externes sur Resource Monitoring Tool.

### Configurer l’architecture

Une vue de haut niveau de l’installation Resource Monitoring Tool. Ce diagramme montre deux groupements Tableau Server surveillés par le Serveur RMT.

![Diagramme illustrant les relations entre un serveur principal et des grappes de serveurs Tableau pour la production et le développement ou les tests.](/tableau/current/fr-ca/server-linux/fr-ca/Img/rmt-setup-architecture.png)

Une vue détaillée des composants Resource Monitoring Tool installés sur le Serveur RMT et l’Agent.

![Diagramme des noms de service pour un serveur principal et un agent.](/tableau/current/fr-ca/server-linux/fr-ca/Img/rmt-setup-architecture-details-linux.png)

## Vue d’ensemble de l’installation

Le Serveur RMT peut être installé sur l’un ou l’autre système d’exploitation et ne dépend pas du système d’exploitation sur lequel l’Agent est installé. Cela signifie que vous pouvez installer le Serveur RMT et l’Agent sur des systèmes d’exploitation différents.

Toutefois, l’agent est installé sur les nœuds du groupement Tableau Server si bien que le choix du système d’exploitation pour l’agent dépend de l’installation Tableau Server.

Vous pouvez surveiller plusieurs groupements Tableau Server à l’aide du même Resource Monitoring Tool. Chaque groupement Tableau doit être configuré en tant qu’environnement distinct.

### Configuration externe

Le référentiel et le service de file d’attente de messages peuvent tous deux être hébergés en dehors du serveur RMT sur la plateforme AWS. Pour héberger le référentiel, utilisez l’instance AWS RDS et pour la file d’attente de messages, utilisez AWS AMQ. Pour plus de détails sur la configuration, des instructions pas à pas et d’autres détails, consultez :

- [Référentiel externe pour Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/fr-ca/rmt-external-repo.htm)
- [Service de mise en file d’attente de messages externes (RabbitMQ) pour Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/fr-ca/rmt-external-messagequeue.htm)

### Installation sur Linux

Sur les systèmes d’exploitation Linux, vous pouvez installer le Serveur RMT et l’Agent à la ligne de commande.

Voici les étapes de l’installation de Resource Monitoring Tool :

1. Installer le Serveur RMT [à la ligne de commande](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-master-install-cli.htm).
    
    Lorsque vous démarrez le programme d’installation de Resource Monitoring Tool, ce dernier installe certains programmes nécessaires pour exécuter Resource Monitoring Tool en premier. Les programmes installés incluent RabbitMQ, Erlang, et une base de données PostgreSQL dédiée. Le processus se poursuit avec l’installation du Serveur RMT.
2. Installez l’agent [à la ligne de commande](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-agent-install-cli.htm).
    
    Installez l’Agent sur chacun de vos nœuds Tableau Server. L’Agent envoie des détails sur l’utilisation et les performances de Tableau Server au Serveur RMT à des fins de génération de rapports.

### HTTPS

Une meilleure pratique consiste à utiliser HTTPS pour protéger les informations sensibles et les informations d’identification des utilisateurs.

Le paramètre **Exiger HTTPS** dans la configuration du serveur est utilisé pour les communications entre les utilisateurs et le Serveur RMT. Il est également utilisé lorsque vous enregistrez un Agent. Les communications régulières entre l’Agent et le Serveur RMT pour recueillir des données ont lieu par l’intermédiaire de Rabbit MQ.

Dans un premier temps, le Serveur RMT est installé avec un certificat auto-signé et utilisera ce certificat pour la communication HTTPS qui inclut la communication lors de l’enregistrement de l’Agent. Vous pouvez utiliser votre propre certificat pour remplacer le certificat auto-signé. Cette procédure peut avoir lieu pendant l’installation du Serveur RMT dans la page Configuration du serveur ou une fois l’installation terminée.

#### Mode de certificat SSL et exigences

Resource Monitoring Tool prend en charge les modes suivants d’utilisation des certificats SSL :

- **Par défaut :** ce mode utilise le certificat auto-signé par défaut fourni par le programme d’installation.
- **Local :** ce mode vous permet de spécifier un certificat basé sur un fichier dans le dossier `/var/opt/tableau/tabrmt/master/config`.

Suivez ces directives et exigences pour votre certificat :

- Vous devez avoir un certificat HTTPS (tel que X.509) pour les domaines appropriés. Cela dépend de vos politiques de sécurité locales et des exigences de certificat. Par exemple, si Resource Monitoring Tool utilise un relais proxy CName ou SSL, vous devrez peut-être utiliser un certificat SAN. Pour plusieurs sous-domaines, les certificats génériques sont pris en charge.
- Resource Monitoring Tool prend en charge uniquement les formats PKCS #12 et PEM.
- Le serveur Web Resource Monitoring Tool nécessite un certificat et une clé privée, et éventuellement une chaîne de confiance.
    
    La clé privée peut être RSA ou DSA.
    
    Elles peuvent être fournies dans un fichier unique ou des fichiers groupés.
    
    - Exemples de fichier unique :
        - PKCS #12 : Un seul fichier avec les extensions de fichier .pfx ou .p12.
        - PEM : certificat encodé PEM + clé privée (plus éventuellement des CA intermédiaires s’enchaînant jusqu’à la CA racine), dans un seul fichier avec l’extension .pem. Les éléments du fichier n’ont pas besoin d’être dans un ordre spécifique.
    - Exemples de fichier groupé :
        - Certificat encodé PEM dans un fichier .crt ou .cer PLUS
        - Clé privée encodée PEM dans un fichier .key PLUS (en option)
        - Autorité de certification cenodée PEM dans un ou plusieurs fichiers .ca

### Emplacements de fichiers et de répertoires par défaut :

#### Serveur RMT :

- Répertoire d’installation : `/opt/tableau/tabrmt/master`
- Fichier de configuration : `/var/opt/tableau/tabrmt/master/config.json`
- Fichiers journaux : `/var/opt/tableau/tabrmt/master/logs`

#### Agent :

- Répertoire d’installation : `/opt/tableau/tabrmt/agent`
- Bootstrap : `/var/opt/tableau/tabrmt/agent/bootstrap`
- Fichiers journaux : `/var/opt/tableau/tabrmt/agent/logs`

## Qui peut le faire?

Pour installer Resource Monitoring Tool, vous devez avoir tous les éléments suivants :

- Compte utilisateur avec accès sudo complet.
- Rôle sur le site d’administrateur Tableau Server.
- Compte administrateur Resource Monitoring Tool.

## Étape suivante

Installer le Serveur RMT :

- [À l’aide de l’interface Web](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-master-install.htm)
- [À la ligne de commande](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-master-install-cli.htm)

## Autres articles de cette section