---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9605f8a1ff7f81a3ce86d7f25a4f4c9b107f7e9134ac49454da28e0302d68b39
title: Installer l’Agent à la ligne de commande
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-admin-agent-install-cli.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-admin-agent-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db2ed4613d60f0a5df73a8c535c2891325ea3471cbde26051a84aa7295d1641c
description: Install the Resource Monitoring Tool Agent using the command line.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Installer l’Agent à la ligne de commande

L’Agent est un processus léger qui consomme un minimum de ressources serveur et envoie les données au Serveur Resource Monitoring Tool (Serveur RMT). Installez l’Agent Resource Monitoring Tool sur chacun de vos nœuds Tableau Server. Pour installer et enregistrer un Agent, téléchargez le fichier de configuration bootstrap de l’Agent et enregistrez-le à un emplacement accessible depuis les nœuds de l’Agent Resource Monitoring Tool.

Cette rubrique décrit les étapes que vous pouvez utiliser pour installer l’Agent Resource Monitoring Tool à la ligne de commande. L’installation à la ligne de commande est prise en charge à la fois sur les systèmes d’exploitation Windows et Linux.

Nous veillons à mettre en œuvre l’une des valeurs fondamentales de notre entreprise, à savoir l’égalité, et à cette fin, nous avons modifié la terminologie afin d’être le plus inclusifs possible. Étant donné que la modification des termes à certains endroits peut entraîner un changement radical, nous conservons la terminologie existante. Il se peut donc que vous continuiez à voir les termes dans les commandes et options de l’interface en ligne de commande, dans les dossiers d’installation, dans les fichiers de configuration et dans d’autres instances. Pour plus d’informations, consultez [À propos de l’Aide de Tableau](https://help.tableau.com/current/tableau/fr-ca/about-tableau-help.htm).

## Avant l’installation

- Téléchargez le fichier bootstrap et enregistrez-le à un emplacement accessible par les nœuds sur lesquels vous allez installer l’agent RMT. **Les fichiers bootstrap ne sont valables que 24 heures après le téléchargement. Vous devrez régénérer le fichier bootstrap si celui que vous utilisez remonte à plus de 24 heures.**
- L’enregistrement de l’agent devra communiquer par un point de terminaison https et par RabbitMQ pour fonctionner. Assurez-vous que les deux ports 443 et 5672 sont ouverts pour ces communications.

**Pour installer et configurer l’Agent :**

1. Téléchargez le fichier bootstrap et enregistrez-le à un emplacement accessible depuis les nœuds Tableau Server.
    
    `rmtadmin bootstrap-file --env=<myenvironment> --filename<The absolute or relative path including the file name>`
2. Exécutez le programme d’installation de l’Agent :
    1. Téléchargez le programme d’installation de l’Agent et enregistrez-le à un emplacement où vous pouvez accéder depuis les ordinateurs Tableau Server.
    2. Ouvrez l’invite de commande en tant qu’administrateur.
    3. Accédez à l’emplacement du programme d’installation de l’Agent et exécutez le fichier **exe** à l’aide de la commande suivante :
        
        `Tabrmt-Agent-64bit-<version>.exe /silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password>`
        
        À partir de la version 2021.4, vous devez spécifier un compte Exécuter en tant qu’utilisateur pour l’agent. Ce compte est utilisé pour accéder à Tableau Server afin de recueillir des informations de surveillance.
        
        Pour le compte Exécuter en tant qu’utilisateur, spécifiez le même compte que vous utilisez actuellement pour le compte d’utilisateur de Tableau Server. Si les informations de compte que vous fournissez ne sont pas les mêmes que celles de Tableau Server, l’agent ne pourra pas collecter les données de surveillance sur ce nœud.
        
        - Utilisez RUN\_AS\_NETWORK\_SERVICE=1 si votre Tableau Server est configuré pour utiliser le compte de service réseau en tant qu’utilisateur Exécuter en tant qu’utilisateur.
        - Utilisez RUN\_AS\_USER\_CUSTOM=1 si votre Tableau Server est configuré pour utiliser un utilisateur personnalisé. Utilisez les mêmes informations d’identification de compte que celles spécifiées pour Tableau Server.
        
        L’emplacement par défaut est généralement : _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\agent_. Pour fournir un emplacement d’installation différent, exécutez la commande suivante :
        
        `Tabrmt-Agent-64bit-<version>.exe/silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password> InstallFolder="D:\Tableau Resource Monitoring Tool\agent"`
        
        > [!TIP]
        > 
        > **Remarque :** utilisez le commutateur /silent ou /quiet pour exécuter l’installation sans surveillance et sans afficher d’interface utilisateur ou d’invites.
3. Enregistrez l’Agent :
    1. Exécutez la commande suivante pour enregistrer l’Agent :
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --server-description=<server description> --username <name of the RMT admin user> --password <password for the user account>`
        
        Le tableau suivant énumère les options de configuration utilisées pour enregistrer l’Agent :
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Option</th><th>Obligatoire?</th><th><p>Par défaut</p></th><th>Description</th></tr></thead><tbody><tr><td>Fichier --bootstrap</td><td>Oui</td><td>&lt;none&gt;</td><td>Emplacement du fichier de bootstrap.</td></tr><tr><td>--username</td><td>Oui</td><td>&lt;none&gt;</td><td>Il s’agit généralement de l’utilisateur administrateur que vous avez créé lors de l’installation du Serveur RMT.</td></tr><tr><td>--password</td><td>Oui</td><td>&lt;none&gt;</td><td>C’est le mot de passe du compte utilisateur</td></tr><tr><td>--password-file</td><td><p>Non</p><p>Le mot de passe peut être inclus dans la ligne de commande ou dans un fichier contenant le mot de passe. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.</p></td><td>&lt;none&gt;</td><td>Chemin d’accès comprenant le nom du fichier où le mot de passe est stocké.</td></tr><tr><td>--server-name</td><td>Non</td><td>Nom d’hôte de la machine</td><td>Nom de l’ordinateur sur lequel l’Agent est installé. Si aucune option n’est fournie, ce champ sera par défaut le nom d’hôte de la machine.</td></tr><tr><td>--server-description</td><td>Non</td><td>&lt;none&gt;</td><td>Description de l’ordinateur sur lequel l’Agent est installé. Si aucune option n’est fournie, ce champ reste vide.</td></tr></tbody></table>
        
        ### Propriétés et commutateurs d’installation Windows
        
        **Commutateurs :**
        
        | Commutateur | Description | Commentaires |
        | --- | --- | --- |
        | `/passive` | Exécutez le programme d’installation avec un minimum d’interface utilisateur et aucune invite. |   |
        | `/quiet | /silent` | Exécutez le programme d’installation en mode automatisé complètement silencieux. Aucune interface Web ou invite n’est affichée. | Utilisez soit /quiet, soit /silent, mais pas les deux. |
        
        Propriétés :
        
        <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Propriété</th><th>Description</th><th>Commentaires</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Installez sur un emplacement d’installation autre que par défaut.</td><td><p>Spécifie l’emplacement d’installation de RMT. S’il n’est pas utilisé, RMT est installé sur <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Exemple&nbsp;: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\agent"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Acceptez le contrat de licence de l’utilisateur final (CLUF). Requis pour l’installation calme, silencieuse et passive à la fois sur le nœud initial et les nœuds supplémentaires. 1 = vrai, accepter le CLUF, 0 = faux, ne pas accepter le CLUF.</td><td>S’il n’est pas inclus lorsque vous utilisez /passive, /silent ou /quiet, l’installation échoue en silence. S’il est inclus mais défini sur 0, l’installation échoue.</td></tr></tbody></table>

**Pour installer et configurer l’Agent :**

1. **Installation :**
    1. Téléchargez le programme d’installation .rpm ou .deb de l’Agent et enregistrez-le à un emplacement auquel vous pouvez accéder depuis l’ordinateur sur lequel vous prévoyez d’installer l’Agent.
    2. Exécutez la commande suivante pour installer l’Agent, où <version> utilise le format majeur-mineur-maintenance :
        
        Pour les distributions de type RHEL, y compris CentOS :
        
        `sudo yum install Tabrmt-Agent-x86_64-<version>.rpm`
        
        Pour Ubuntu :
        
        `sudo apt install Tabrmt-Agent-amd64-<version>.deb`
2. **Initialiser l’agent RMT :**
    
    Vous devez explicitement accepter le contrat de licence de l’utilisateur final (CLUF) lorsque vous initialisez l’agent RMT. Vous avez également la possibilité de spécifier des configurations autres que les configurations par défaut. Pour initialiser l’agent RMT avec une configuration par défaut, exécutez cette commande :
    
    sudo /opt/tableau/tabrmt/agent/install-scripts/initialize-rmt-agent --accepteula
    
    Le CLUF se trouve dans le dossier `/opt/tableau/tabrmt/agent/docs`.
    
    À compter de la version 2023.1, vous pouvez spécifier un compte personnalisé Exécuter en tant que destiné à être utilisé par RMT, ainsi que d’autres options de configuration. Par défaut, RMT crée et utilise un compte appelé `rmt-agent` sous lequel il sera exécuté. Pour spécifier un compte personnalisé Exécuter en tant que destiné à être utilisé par l’agent RMT, incluez l’option `--unprivileged-user` lorsque vous exécutez le script d’initialisation. Pour en savoir plus sur tous les commutateurs disponibles pour le script `initialize-rmt-agent`, consultez les [Options de script d’initialisation de l’agent RMT](https://help.tableau.com/current/server/fr-ca/rmt-install-init-agent-opts.htm#RMTServerInitOpts).
3. **Enregistrement :**
    1. Déconnectez-vous puis connectez-vous en tant qu’utilisateur _tabrmt-agent_ afin de pouvoir exécuter les commandes rtmadmin qui exigent toujours l’exécution en tant qu’utilisateur _tabrmt-agent_. De plus, lorsque vous vous reconnecterez, vous créerez une nouvelle session dans laquelle les modifications apportées aux membres du groupe auront pris effet.
        
        `sudo su --login tabrmt-agent`
    2. Exécutez la commande suivante et indiquez le chemin où se trouve le fichier bootstrap. Fournissez un nom convivial ainsi qu’une description du nœud où l’agent est installé.
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --agent-description=<server description> --username=<name of the RMT admin user>`
        
        Le mot de passe de l’utilisateur administratif RMT vous sera demandé.
        
        **Remarque :** l’utilisateur `tabrmt-agent` exécute par défaut les commandes depuis le répertoire actif de base : `/var/opt/tableau/tabrmt/agent`. Vous devez donc spécifier le chemin de fichier complet en conséquence. Par exemple, si vous avez placé le fichier bootstrap dans le dossier `/var/opt/tableau/tabrmt/agent/bootstrap/` tel que recommandé, le chemin de fichier serait `/var/opt/tableau/tabrmt/agent/bootstrap/<bootstrap_file_name>.json`
        
        Le tableau suivant énumère les options de configuration utilisées pour enregistrer l’Agent :
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Option</th><th>Obligatoire?</th><th>Par défaut</th><th>Description</th></tr></thead><tbody><tr><td>Fichier --bootstrap</td><td>Oui</td><td>&lt;none&gt;</td><td>Emplacement du fichier de bootstrap.</td></tr><tr><td>--username</td><td>Oui</td><td>&lt;none&gt;</td><td>Il s’agit généralement de l’utilisateur administrateur que vous avez créé lors de l’installation du Serveur RMT.</td></tr><tr><td>--password</td><td>Oui</td><td>&lt;none&gt;</td><td>C’est le mot de passe du compte utilisateur</td></tr><tr><td>&nbsp;</td><td><p>Non</p><p>Le mot de passe peut être inclus dans la ligne de commande ou dans un fichier contenant le mot de passe. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.</p></td><td>&lt;none&gt;</td><td>Chemin d’accès comprenant le nom du fichier où le mot de passe est stocké.</td></tr><tr><td>--server-name</td><td>Non</td><td>Nom d’hôte de la machine</td><td>Nom de l’ordinateur sur lequel l’Agent est installé. Si aucune option n’est fournie, ce champ sera par défaut le nom d’hôte de la machine.</td></tr><tr><td>--server-description</td><td>Non</td><td>&lt;none&gt;</td><td>Description de l’ordinateur sur lequel l’Agent est installé. Si aucune option n’est fournie, ce champ reste vide.</td></tr></tbody></table>

### Installation de l’Agent sur une installation Tableau Server distribuée

Exécutez les étapes décrites ci-dessus sur chacun des nœuds de Tableau Server. Dans l’interface Web du Serveur RMT, vous devriez être en mesure de voir tous les nœuds sur lesquels l’Agent est installé.

## Qui peut le faire?

Pour installer Resource Monitoring Tool, vous devez remplir tous les critères suivants :

**Windows :**

- Autorisations d’administrateur sur la machine où vous installez Resource Monitoring Tool.
- Rôle sur le site d’administrateur Tableau Server.

**Linux :**

- Accès sudo complet pour le compte utilisateur utilisé pour installer l’Agent.

## Étape suivante

[Configurer Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-config-index-config.htm)