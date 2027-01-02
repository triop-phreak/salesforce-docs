---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb558fee3b557823b4f5a8b040f9472c0e2db4ce141ce449408b500fc26f668e
title: Installer le Serveur RMT à la ligne de commande
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47e9f4173f6664c87edc21ce97a7a5cbaa4020e071b331ebee1a1b9131d92041
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Installer le Serveur RMT à la ligne de commande

Le Serveur Resource Monitoring Tool (Serveur RMT) héberge l’application Web avec laquelle les utilisateurs interagissent. Il effectue également une grande partie du traitement en arrière-plan pour collationner et surveiller les données envoyées par les Agents. Vous devez installer le Serveur RMT sur un matériel dédié.

Cette rubrique décrit les étapes que vous pouvez appliquer pour installer le Serveur RMT à la ligne de commande. L’installation à la ligne de commande est prise en charge à la fois sur les systèmes d’exploitation Windows et Linux.

Nous veillons à mettre en œuvre l’une des valeurs fondamentales de notre entreprise, à savoir l’égalité, et à cette fin, nous avons modifié la terminologie afin d’être le plus inclusifs possible. Étant donné que la modification des termes à certains endroits peut entraîner un changement radical, nous conservons la terminologie existante. Il se peut donc que vous continuiez à voir les termes dans les commandes et options de l’interface en ligne de commande, dans les dossiers d’installation, dans les fichiers de configuration et dans d’autres instances. Pour plus d’informations, consultez [À propos de l’Aide de Tableau](https://help.tableau.com/current/tableau/fr-ca/about-tableau-help.htm).

**Pour installer le Serveur RMT :**

1. **Installer le Serveur RMT :**
    
    1. Téléchargez le programme d’installation .rpm ou .deb du Serveur RMT et enregistrez-le à un emplacement auquel vous pouvez accéder depuis l’ordinateur où vous prévoyez d’installer le Serveur RMT.
    2. Connectez-vous en tant qu’utilisateur doté d’un accès sudo à l’ordinateur où vous souhaitez installer le Serveur RMT.
    3. Exécutez la commande suivante pour installer le Serveur RMT, où <version> utilise le format majeure-mineure-maintenance :
        
        Pour les distributions de type RHEL, y compris CentOS :
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        Pour les distributions Ubuntu :
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    Cela installe le package et les prérequis, y compris RabbitMQ, Erlang, et une base de données PostgreSQL. La base de données PostgreSQL est utilisée pour stocker les données d’utilisation collectées depuis Tableau Server. Le processus se poursuit avec l’installation du Serveur RMT.
2. **Initialiser le serveur RMT :**
    
    Vous devez explicitement accepter le contrat de licence de l’utilisateur final (CLUF) lorsque vous initialisez le serveur RMT. Vous avez également la possibilité de spécifier des configurations autres que les configurations par défaut. Pour initialiser le serveur RMT avec une configuration par défaut, exécutez cette commande :
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    Le CLUF se trouve dans le dossier `/opt/tableau/tabrmt/master/docs`.
    
    À compter de la version 2023.1, vous pouvez spécifier un compte personnalisé Exécuter en tant que destiné à être utilisé par RMT, ainsi que d’autres options de configuration. Par défaut, RMT crée et utilise un compte appelé `rmt-master` sous lequel il sera exécuté. Pour spécifier un compte personnalisé Exécuter en tant que destiné à être utilisé par le serveur RMT, incluez l’option `--unprivileged-user` lorsque vous exécutez le script d’initialisation. Pour en savoir plus sur tous les commutateurs disponibles pour le script `initialize-rmt-master`, consultez les [Options de script d’initialisation du serveur RMT](https://help.tableau.com/current/server-linux/fr-ca/rmt-install-init-server-opts.htm#RMTServerInitOpts).
3. **Configuration du serveur RMT :**
    1. Exécutez la commande suivante en tant qu’utilisateur `tabrmt-master` :
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        Les options de configuration peuvent être fournies soit par l’invite de commande, soit par un fichier de configuration. Si vous ne spécifiez pas d’options, les valeurs par défaut seront appliquées à l’exception du mot de passe de l’administrateur. Le nom d’utilisateur de l’administrateur sera défini sur admin et vous serez invité à fournir le mot de passe.
        
        Exemple de commande incluant le paramètre de mot de passe requis :
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        Le tableau suivant répertorie les exigences et les options couramment utilisées pour configurer le Serveur RMT. Pour une liste complète des options de configuration, consultez [Utilitaire de ligne de commande rmtadmin](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-cmdline.htm).
        
        **Remarque :** l’option Nécessite HTTPS garantit des communications sécurisées entre le Serveur RMT et les utilisateurs. Lorsque vous exigez HTTPS pour les communications, vous devez également sélectionner un mode que le certificat doit utiliser pour ces communications. Le tableau ci-dessous présente les différentes options. Pour en savoir plus sur ces modes et certificats, consultez [Mode de certificat SSL et exigences](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-installation.htm#SSL-Linux).
        
        <table class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Option</th><th>Obligatoire?</th><th><p>Par défaut</p></th><th>Description</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Oui</p><p>Le mot de passe peut être inclus dans la ligne de commande ou fournir un fichier avec le mot de passe à utiliser. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.</p></td><td>S.O.</td><td>Mot de passe de l’utilisateur administrateur.</td></tr><tr><td>admin-password-file</td><td><p>Non</p><p>Le mot de passe peut être inclus dans la ligne de commande ou fournir un fichier avec le mot de passe à utiliser. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.</p></td><td>S.O.</td><td><p>Fichier où le mot de passe de l’utilisateur administrateur est stocké.</p><p class="note"><b>Remarque&nbsp;:</b> l’utilisateur <code>tabrmt-master</code> doit avoir accès à ce fichier.</p></td></tr><tr><td>admin-username</td><td>Non</td><td>admin</td><td>Nom d’utilisateur de l’utilisateur administrateur.</td></tr><tr><td>http-port</td><td>Non</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>Non</td><td>True</td><td>Rediriger le trafic http vers HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>Non</td><td><p><b>"Default"</b></p><p>Options disponibles&nbsp;:</p><p>Par défaut</p><p>Local</p></td><td><p>Type de recherche de certificat à effectuer pour le certificat HTTPS.</p><p><b>Par défaut&nbsp;:</b> ce mode utilise le certificat auto-signé par défaut fourni par le programme d’installation.</p><p><b>Local&nbsp;:</b> Ce mode vous permet de spécifier un certificat basé sur un fichier dans le dossier <i>/var/opt/tableau/tabrmt/master/config.</i></p></td></tr><tr><td>https-certificate-local-name</td><td><p>Non</p><p>Remarque&nbsp;: en l’absence de spécification, <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> est installé avec un certificat auto-signé et utilisera ce certificat pour les communications HTTPS.</p></td><td>Null</td><td>Nom du fichier de certificat HTTPS sans l’extension de fichier.</td></tr><tr><td>https-certificate-local-password</td><td>Non</td><td>Null</td><td>Mot de passe à utiliser pour le certificat HTTPS.</td></tr><tr><td>https-certificate-local-password-file</td><td>Non</td><td>Null</td><td>Chemin du fichier contenant le mot de passe à utiliser pour le certificat HTTPS.</td></tr></tbody></table>
4. **Créer un environnement :**
    
    1. Exécutez la commande suivante pour créer un environnement :
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configurez l’environnement à l’aide des options disponibles pour cette commande. Voici quelques options de configuration clés à prendre en compte :
        
        - L’API REST Tableau Server et les configurations du référentiel Tableau Server sont utilisées pour communiquer avec Tableau Server. La configuration du référentiel Tableau Server est facultative, mais constitue une méthode préférée pour accéder à Tableau Server.
        - Vous avez la possibilité de configurer une connexion chiffrée sécurisée lorsque RMT se connecte au référentiel Tableau Server. Afin d’utiliser les connexions SSL entre RMT et la base de données du référentiel Tableau Server, Tableau Server doit être configuré pour utiliser SSL. Pour plus d’information, consultez [Configurer SSL pour la communication Postgres interne](https://help.tableau.com/current/server-linux/fr-ca/ssl_config_postgres.htm).
        
        Le tableau suivant répertorie certaines des options courantes. Pour voir la liste complète des options, consultez [Utilitaire de ligne de commande rmtadmin](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Option</th><th>Obligatoire?</th><th>Par défaut</th><th>Description</th></tr></thead><tbody><tr><td>--name</td><td>Oui</td><td>S.O.</td><td>Nom de l’environnement.</td></tr><tr><td>--gateway-url</td><td><p>Oui</p><p>&nbsp;</p></td><td>S.O.</td><td><p>URL utilisée pour accéder à la passerelle Tableau Server.</p></td></tr><tr><td>--version</td><td>Oui</td><td>S.O.</td><td>Version de Tableau Server que cet environnement surveillera.</td></tr><tr><td>--api-username</td><td>Non</td><td>Null</td><td>Nom d’utilisateur du compte utilisé pour se connecter aux API de Tableau Server. Le compte utilisateur doit être un administrateur Tableau Server ayant accès à tous les sites Tableau Server.</td></tr><tr><td>--api-password</td><td><p>Non</p><p>(Si vous spécifiez le nom d’utilisateur de l’API Tableau, vous fournirez soit le mot de passe, soit le chemin du fichier et le fichier contenant le mot de passe)</p></td><td><p>Null</p></td><td><p>Mot de passe du compte utilisateur de l’API Tableau Server utilisé pour se connecter aux API Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>Non</td><td>Null</td><td>Chemin d’accès au fichier et nom du fichier contenant le mot de passe du compte utilisateur de l’API Tableau Server.</td></tr><tr><td>--repository-server</td><td>Oui</td><td><p>Null</p></td><td>Il s’agit du nom du serveur pour la base de données PostgreSQL qui est installée avec Tableau Server</td></tr><tr><td>--repository-port</td><td>Oui</td><td>Null</td><td>Numéro de port de la base de données du référentiel Tableau Server.</td></tr><tr><td>--repository-username</td><td>Oui</td><td>Null</td><td><p>Nom d’utilisateur utilisé pour la connexion à la base de données PostgreSQL installée avec le référentiel Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accède directement à la base de données du référentiel Tableau&nbsp;Server pour des raisons de performances. Pour que cela fonctionne, l’accès au référentiel doit être activé, avec un mot de passe défini pour l’utilisateur de la base de données <b>readonly</b>. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/perf_collect_server_repo.htm#Get" class="xref">Activer l’accès au référentiel Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Oui</td><td>Null</td><td><p>Mot de passe pour le compte utilisateur utilisé pour se connecter à la base de données PostgreSQL qui est installée avec Tableau&nbsp;Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accède directement à la base de données du référentiel Tableau&nbsp;Server pour des raisons de performances. Pour que cela fonctionne, l’accès au référentiel doit être activé, avec un mot de passe défini pour l’utilisateur de la base de données <b>readonly</b>. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/perf_collect_server_repo.htm#Get" class="xref">Activer l’accès au référentiel Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Non</td><td>Null</td><td>Chemin comprenant le nom de fichier où le mot de passe du compte utilisateur utilisé pour se connecter à la base de données PostgreSQL qui est installée avec Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Non</p></td><td>Préférence</td><td><p>Mode SSL du référentiel Tableau Server&nbsp;:</p><p><b>Préférez</b> SSL ou <b>Exigez</b> SSL pour configurer les connexions SSL au référentiel Tableau.</p><p><b>Désactivez</b> pour ne jamais utiliser SSL lors des connexions au référentiel Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Non</p></td><td>Null</td><td>Vous pouvez choisir soit de fournir l’empreinte digitale générée par Tableau Server, soit de copier le fichier<b> server.crt</b> sur l’ordinateur du serveur Resource Monitoring Tool (Serveur RMT). Si vous choisissez de copier le fichier certificat, vous n’avez pas à fournir l’empreinte digitale. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/ssl_config_direct_cx.htm" class="xref">Configurer Postgres SSL pour autoriser les connexions directes depuis les clients</a>.</td></tr></tbody></table>
    2. Téléchargez le fichier bootstrap et enregistrez-le à un emplacement accessible depuis les nœuds Tableau Server.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **Étape facultative (uniquement si vous n’utilisez pas SSD) :** Resource Monitoring Toolest optimisé pour SSD par défaut. Si vous n’utilisez pas de matériel SSD, exécutez la commande :
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**Pour installer le Serveur RMT :**

1. **Exécuter le programme d’installation du Serveur RMT :**
    
    1. Téléchargez le programme d’installation du serveur RMT et enregistrez-le à un emplacement accessible depuis l’ordinateur où vous prévoyez d’installer le Serveur RMT.
    2. Ouvrez l’invite de commande en tant qu’administrateur.
    3. Accédez à l’emplacement du programme d’installation du Serveur RMT et exécutez le fichier exe à l’aide de la commande suivante :
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **Remarque :** utilisez le commutateur /silent ou /quiet pour exécuter l’installation sans surveillance et sans afficher d’interface utilisateur ou d’invites.
        
        L’emplacement par défaut est généralement : _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_. Pour fournir un emplacement d’installation différent, exécutez la commande suivante :
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        La liste complète de tous les commutateurs et propriétés de commande d’installation est disponible dans [cette section](#Windows-install-switches) ci-dessous.
    
    Cela installe le package et les prérequis, y compris RabbitMQ, Erlang, et une base de données PostgreSQL. La base de données PostgreSQL est utilisée pour stocker les données d’utilisation collectées depuis Tableau Server. Le processus se poursuit avec l’installation du Serveur RMT.
2. **Configuration du serveur RMT :**
    1. Exécutez la commande suivante et fournissez les options suivantes :
        
        `rmtadmin master-setup [options]`
        
        Les options de configuration peuvent être fournies soit par l’invite de commande, soit par un fichier de configuration. Si vous ne spécifiez pas d’options, les valeurs par défaut seront appliquées à l’exception du mot de passe de l’administrateur. Le nom d’utilisateur de l’administrateur sera défini sur admin et vous serez invité à fournir le mot de passe.
        
        Exemple de commande incluant le paramètre de mot de passe requis :
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        Le tableau suivant répertorie les exigences et les options couramment utilisées pour configurer le Serveur RMT. Pour une liste complète des options de configuration, consultez [Utilitaire de ligne de commande rmtadmin](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-cmdline.htm).
        
        **Remarque :** l’option Nécessite HTTPS garantit des communications sécurisées entre le Serveur RMT et les utilisateurs. Lorsque vous exigez HTTPS pour les communications, vous devez également sélectionner un mode que le certificat doit utiliser pour ces communications. Le tableau ci-dessous présente les différentes options. Pour en savoir plus sur ces modes et certificats, consultez [Installer Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-installation.htm#ssl-win).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col></colgroup><thead><tr><th>Option</th><th>Obligatoire?</th><th>Par défaut</th><th>Description</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Oui</p><p>Le mot de passe peut être inclus dans la ligne de commande ou fournir un fichier avec le mot de passe à utiliser. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.</p></td><td>S.O.</td><td>Mot de passe de l’utilisateur administrateur.</td></tr><tr><td>admin-password-file</td><td><p>Non</p><p>Le mot de passe peut être inclus dans la ligne de commande ou fournir un fichier avec le mot de passe à utiliser. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.</p></td><td>S.O.</td><td>Fichier où le mot de passe de l’utilisateur administrateur est stocké.</td></tr><tr><td>admin-username</td><td>Non</td><td>admin</td><td>Nom d’utilisateur de l’utilisateur administrateur.</td></tr><tr><td>http-port</td><td>Non</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>Non</td><td>True</td><td>Rediriger le trafic http vers HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>Non</td><td><p><b>Par défaut </b></p><p>Options disponibles&nbsp;:</p><ul><li>Par défaut</li><li>Magasin</li><li>Local</li></ul></td><td><p>Type de recherche de certificat à effectuer pour le certificat HTTPS.</p><p><b>Par défaut&nbsp;:</b> ce mode utilise le certificat auto-signé par défaut fourni par le programme d’installation.</p><p><b>Magasin&nbsp;:</b> Ce mode vous permet d’entrer l’empreinte numérique d’un certificat dans le magasin de certificats Windows.</p><p><b>Local&nbsp;:</b> Ce mode vous permet de spécifier un certificat basé sur un fichier dans le dossier <i>&lt;installation directory&gt;\config</i>. Par défaut, l’emplacement est<i> C\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i>.</p></td></tr><tr><td>https-certificate-store-thumbprint</td><td>Non</td><td>Null</td><td>Certificat HTTPS hash/thumbprint à rechercher en mode certificat ‘store’.</td></tr><tr><td>https-certificate-local-name</td><td>Non</td><td><p>Null</p><p>Remarque&nbsp;: en l’absence de spécification, <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> est installé avec un certificat auto-signé et utilisera ce certificat pour les communications HTTPS.</p></td><td>Nom du fichier de certificat HTTPS sans l’extension de fichier.</td></tr><tr><td>https-certificate-local-password</td><td>Non</td><td>Null</td><td>Mot de passe à utiliser pour le certificat HTTPS.</td></tr><tr><td>https-certificate-local-password-file</td><td>Non</td><td>Null</td><td>Chemin du fichier contenant le mot de passe à utiliser pour le certificat HTTPS.</td></tr></tbody></table>
3. **Créer un environnement :**
    
    1. Exécutez la commande suivante pour créer un environnement :
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configurez l’environnement à l’aide des options disponibles pour cette commande. Voici quelques options de configuration clés à prendre en compte :
        
        - L’API REST Tableau Server et les configurations du référentiel Tableau Server sont utilisées pour communiquer avec Tableau Server. La configuration du référentiel Tableau Server est facultative, mais constitue une méthode préférée pour accéder à Tableau Server.
        - Vous avez la possibilité de configurer une connexion chiffrée sécurisée lorsque RMT se connecte au référentiel Tableau Server. Afin d’utiliser les connexions SSL entre RMT et la base de données du référentiel Tableau Server, Tableau Server doit être configuré pour utiliser SSL. Pour plus d’information, consultez [Configurer SSL pour la communication Postgres interne](https://help.tableau.com/current/server-linux/fr-ca/ssl_config_postgres.htm).
        
        Le tableau suivant répertorie certaines des options courantes. Pour voir la liste complète des options, consultez [Utilitaire de ligne de commande rmtadmin](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Option</th><th>Obligatoire?</th><th>Par défaut</th><th>Description</th></tr></thead><tbody><tr><td>--name</td><td>Oui</td><td>S.O.</td><td>Nom de l’environnement.</td></tr><tr><td>--gateway-url</td><td><p>Oui</p><p>&nbsp;</p></td><td>S.O.</td><td><p>URL utilisée pour accéder à la passerelle Tableau Server.</p></td></tr><tr><td>--version</td><td>Oui</td><td>S.O.</td><td>Version de Tableau Server que cet environnement surveillera.</td></tr><tr><td>--api-username</td><td>Non</td><td>Null</td><td>Nom d’utilisateur du compte utilisé pour se connecter aux API de Tableau Server. Le compte utilisateur doit être un administrateur Tableau Server ayant accès à tous les sites Tableau Server.</td></tr><tr><td>--api-password</td><td><p>Non</p><p>(Si vous spécifiez le nom d’utilisateur de l’API Tableau, vous fournirez soit le mot de passe, soit le chemin du fichier et le fichier contenant le mot de passe)</p></td><td><p>Null</p></td><td><p>Mot de passe du compte utilisateur de l’API Tableau Server utilisé pour se connecter aux API Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>Non</td><td>Null</td><td>Chemin d’accès au fichier et nom du fichier contenant le mot de passe du compte utilisateur de l’API Tableau Server.</td></tr><tr><td>--repository-server</td><td>Oui</td><td><p>Null</p></td><td>Il s’agit du nom du serveur pour la base de données PostgreSQL qui est installée avec Tableau Server</td></tr><tr><td>--repository-port</td><td>Oui</td><td>Null</td><td>Numéro de port de la base de données du référentiel Tableau Server.</td></tr><tr><td>--repository-username</td><td>Oui</td><td>Null</td><td><p>Nom d’utilisateur utilisé pour la connexion à la base de données PostgreSQL installée avec le référentiel Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accède directement à la base de données du référentiel Tableau&nbsp;Server pour des raisons de performances. Pour que cela fonctionne, l’accès au référentiel doit être activé, avec un mot de passe défini pour l’utilisateur de la base de données <b>readonly</b>. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/perf_collect_server_repo.htm#Get" class="xref">Activer l’accès au référentiel Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Oui</td><td>Null</td><td><p>Mot de passe pour le compte utilisateur utilisé pour se connecter à la base de données PostgreSQL qui est installée avec Tableau&nbsp;Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accède directement à la base de données du référentiel Tableau&nbsp;Server pour des raisons de performances. Pour que cela fonctionne, l’accès au référentiel doit être activé, avec un mot de passe défini pour l’utilisateur de la base de données <b>readonly</b>. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/perf_collect_server_repo.htm#Get" class="xref">Activer l’accès au référentiel Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Non</td><td>Null</td><td>Chemin comprenant le nom de fichier où le mot de passe du compte utilisateur utilisé pour se connecter à la base de données PostgreSQL qui est installée avec Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Non</p></td><td>Préférence</td><td><p>Mode SSL du référentiel Tableau Server&nbsp;:</p><p><b>Préférez</b> SSL ou <b>Exigez</b> SSL pour configurer les connexions SSL au référentiel Tableau.</p><p><b>Désactivez</b> pour ne jamais utiliser SSL lors des connexions au référentiel Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Non</p></td><td>Null</td><td>Vous pouvez choisir soit de fournir l’empreinte digitale générée par Tableau Server, soit de copier le fichier<b> server.crt</b> sur l’ordinateur du serveur Resource Monitoring Tool (Serveur RMT). Si vous choisissez de copier le fichier certificat, vous n’avez pas à fournir l’empreinte digitale. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/ssl_config_direct_cx.htm" class="xref">Configurer Postgres SSL pour autoriser les connexions directes depuis les clients</a>.</td></tr></tbody></table>
    2. Téléchargez le fichier bootstrap et enregistrez-le à un emplacement accessible depuis les nœuds Tableau Server.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### Propriétés et commutateurs d’installation Windows

Commutateurs :

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Commutateur</th><th>Description</th><th>Commentaires</th></tr></thead><tbody><tr><td><code>/install | /uninstall</code></td><td>Exécutez le programme d’installation pour installer ou désinstaller <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td><td><p>Par défaut, l’interface utilisateur et toutes les invites sont affichées lors de l’installation. Si aucun répertoire n’est spécifié à l’aide de la propriété InstallFolder sur une nouvelle installation, C:<i>\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i> est présupposé. Si <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> est déjà installé, le programme d’installation présuppose le même emplacement que l’installation actuelle.</p><p>Pour supprimer complètement <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>, y compris le répertoire de données, utilisez <code>/uninstall DELTEDATADIR=1</code></p></td></tr><tr><td><code>/passive</code></td><td>Exécutez le programme d’installation avec un minimum d’interface utilisateur et aucune invite.</td><td>&nbsp;</td></tr><tr><td><code>/quiet | /silent</code></td><td>Exécutez le programme d’installation en mode automatisé complètement silencieux. Aucune interface Web ou invite n’est affichée.</td><td>Utilisez soit /quiet, soit /silent, mais pas les deux.</td></tr><tr><td><code>/norestart</code></td><td>Exécutez le programme d’installation sans redémarrer Windows, même si un redémarrage est nécessaire.</td><td>Dans certains cas rares, un redémarrage ne peut pas être supprimé, même lorsque cette option est utilisée. Ceci se produit le plus souvent lorsqu’un redémarrage antérieur du système a été ignoré, par exemple lors de l’installation d’autres logiciels.</td></tr><tr><td><code>/log &lt;log-file&gt;</code></td><td>Enregistrez les détails sur le chemin d’accès et le fichier spécifiés. Par défaut, les fichiers journaux sont créés dans %TEMP% avec un nom de fichier du type Tableau_Resource_Monitoring_Tool_&lt;version_code&gt;.</td><td><p>Si aucun emplacement de fichier n’est spécifié, le fichier journal est écrit sur le dossier TEMP (<i>C:\Users\&lt;username&gt;\AppData\Local\Temp</i>). Après l’installation, consultez ce fichier journal pour vérifier qu’il n’y a pas d’erreurs.</p><p>Par exemple&nbsp;: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p></td></tr></tbody></table>

Propriétés :

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Propriété</th><th>Description</th><th>Commentaires</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Installez sur un emplacement d’installation autre que par défaut.</td><td><p>Spécifie l’emplacement d’installation de RMT. S’il n’est pas utilisé, RMT est installé sur <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Exemple&nbsp;: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Acceptez le contrat de licence de l’utilisateur final (CLUF). Requis pour l’installation calme, silencieuse et passive à la fois sur le nœud initial et les nœuds supplémentaires. 1 = vrai, accepter le CLUF, 0 = faux, ne pas accepter le CLUF.</td><td>S’il n’est pas inclus lorsque vous utilisez /passive, /silent ou /quiet, l’installation échoue en silence. S’il est inclus mais défini sur 0, l’installation échoue.</td></tr></tbody></table>

## Qui peut le faire?

Pour installer Resource Monitoring Tool, vous devez remplir tous les critères suivants :

**Windows**

- Autorisations d’administrateur sur la machine où vous installez Resource Monitoring Tool.
- Rôle sur le site d’administrateur Tableau Server.
- Compte administrateur Resource Monitoring Tool.

Linux

- Accès sudo complet pour le compte utilisateur utilisé pour installer l’Agent.
- Compte administrateur Resource Monitoring Tool

## Étape suivante

[Installer l’Agent à la ligne de commande](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-agent-install-cli.htm)