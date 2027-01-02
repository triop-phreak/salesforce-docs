---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 933d3d03494f6e1f798e52a8ad5c2bb3fbfab7991873a21b08514348e7266ee8
title: Installer Bridge pour conteneurs Linux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_linux_install.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_linux_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0458fffde9a379b88d72d8e101725b9d508d50b318019e9680542415f34a27d9
description: Install Tableau Bridge for Linux in a Docker container.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Installer Bridge pour conteneurs Linux

Bridge pour Linux procure l’évolutivité et les capacités de gestion rationalisée des charges de travail conteneurisées. Les instructions suivantes décrivent un moyen simple d’exécuter Bridge pour Linux et supposent que vous connaissez les bases de la plateforme Docker et des termes clés utilisés dans l’écosystème.

## Installer et exécuter Bridge à partir d’un conteneur Docker

Pour utiliser Bridge sous Linux, vous devez créer une image Docker personnalisée, installer le package RPM, puis exécuter Bridge dans l’image du conteneur.

Notes d’installation :

- Vous pouvez déployer plusieurs conteneurs Bridge sous Linux sur un même ordinateur.
- Les solutions sans serveur utilisant des adresses IP dynamiques ne sont pas prises en charge.
- Les anciennes programmations Bridge ne sont pas prises en charge. Consultez [Migrer des (anciennes) programmations Bridge vers les programmations en ligne](https://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm) pour plus d’informations.

### Conditions préalables

- Installation du moteur Docker. Pour l’image de base du conteneur Docker, Bridge sur Linux est pris en charge par :
    
    - Amazon Linux 2023
    - Red Hat Enterprise Linux 8
    - Red Hat Enterpirse Linux 9
    
    **Remarque** : CentOS n’est pas pris en charge.
- Le dernier package RPM pour Tableau Bridge depuis la page [Téléchargements](https://www.tableau.com/fr-ca/support/releases/bridge) sur le site Web de Tableau.
- Connaissance du système d’exploitation Linux.
- Interpréteur de scripts shell de base.
- Expérience de Docker.
- [Jeton d’accès personnel](https://help.tableau.com/current/online/fr-ca/security_personal_access_tokens.htm) (PAT) ou [jeton d’accès unifié](https://help.tableau.com/current/api/cloud-manager/fr-ca/docs/unified_access_tokens.html) (UAT) pour l’administrateur de site Tableau. Vous devez utiliser un PAT ou un UAT dédié pour chaque client Bridge. Tableau prend en charge 104 jetons d’accès personnel par utilisateur.
- Si votre hôte Bridge doit se connecter à un partage distant, vous devrez créer une section pour le mappage UNC dans votre fichier Dockerfile. Consultez [Connexion à des fichiers plats et à des extraits basés sur des fichiers](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm#remote-share).
- Bridge pour Linux ne prend pas en charge les anciennes programmations Bridge. Consultez [Migrer des (anciennes) programmations Bridge vers les programmations Online](https://help.tableau.com/current/online/fr-ca/%3Chttps://help.tableau.com/current/online/fr-ca/to_sync_schedule.htm#Migrate from Bridge \(legacy\) to Online schedules>).

### Étape 1 : Créer une image de conteneur Bridge

Les étapes suivantes sont les instructions de base pour créer une image de base de Bridge sous Linux. Pour plus d’informations, consultez [Présentation de Docker](https://docs.docker.com/get-started/overview/).[](https://docs.docker.com/get-started/overview/)

Après l’installation de Docker, seul l’utilisateur racine est autorisé à exécuter des commandes. Vous pouvez exécuter des commandes Docker avec `sudo` ou par un utilisateur qui est membre du groupe Docker.

**Important :** Les images de base varient en fonction des différents pilotes et plateformes. Les exemples suivants visent à illustrer le processus de création d’une image de base. Vous devez adapter le processus de création à votre environnement particulier.

1. Téléchargez le package Bridge `.rpm` depuis la page [Téléchargements](https://www.tableau.com/fr-ca/support/releases/bridge) sur le site Web de Tableau.
2. (Facultatif) Vous pouvez modifier les paramètres de configuration de manière à modifier la façon dont le client s’exécute. Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm).
3. Créez un répertoire de travail et déplacez le package `.rpm` dans le répertoire.
    
    `cd ~`
    
    `$ mkdir Docker`
    
    `$ cd Docker`
    
    `$ mv <RPM_location>.rpm .`
4. Créez un fichier Dockerfile dans le répertoire de travail. Par exemple :
    
    `$ touch Dockerfile`
5. Modifiez le fichier Dockerfile et ajoutez-y les commandes à exécuter `yum update.`
    
    **Exemple de Red Hat**
    
    Pour Red Hat 8 :
    
    `FROM registry.access.redhat.com/ubi8/ubi:latest`
    
    `RUN yum -y update`
6. Modifiez le fichier Dockerfile, puis saisissez les commandes permettant de copier, installer et supprimer le package RPM pour Bridge de l’image :
    
    - **Option 1** : Utilisez `--mount`, par exemple :
        
        FROM registry.access.redhat.com/ubi8/ubi:latest
        RUN --mount=type=bind,source=<your\_bridge\_rpm>.rpm,target=/tmp/bridge.rpm \\
         set -eux; \\
         yum -y update; \\
         ACCEPT\_EULA=y yum install -y /tmp/bridge.rpm; \\
         yum -y clean all; \\
         rm -rf /var/cache/yum
    - **Option 2**: Télécharger le rpm directement>, par exemple,
        
        FROM registry.access.redhat.com/ubi8/ubi:latest
        RUN set -eux; \\
         yum -y update; \\
         curl -fsSL https://repo.example.com/bridge.rpm -o /tmp/bridge.rpm; \\
         ACCEPT\_EULA=y yum install -y /tmp/bridge.rpm; \\
         rm -f /tmp/bridge.rpm; \\
         yum -y clean all; \\
         rm -rf /var/cache/yum
7. Créez une nouvelle image de conteneur en exécutant la commande build `docker`.
    
    Par exemple, la commande suivante crée une image dans le répertoire courant et l’identifie avec le mot `​"bridge_base"`:
    
    `docker buildx build --platform=linux/amd64 -t bridge_base .`
8. Vérifiez que l’image de base que vous avez créée figure dans la liste des images :
    
    `docker images | grep bridge`

### Étape 2 : Installer les pilotes

Le client Bridge nécessite des pilotes pour faciliter la connectivité entre les données du réseau privé et Tableau Cloud. En ce qui concerne les pilotes, rendez-vous sur [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers), sélectionnez la source de données, puis sélectionnez Linux pour le système d’exploitation.

1. L’installation peut se faire de manière interactive après le lancement de l’image de base, ou une couche supérieure de la couche de base peut être écrite sur des Dockerfiles séparés.
    
    **Exemple**
    
    Après avoir copié le package RPM du pilote MySQL dans le répertoire, vous pouvez créer un répertoire de travail distinct pour superposer les pilotes MySQL en utilisant le Dockerfile suivant :
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `COPY mysql-connector-odbc-8.0.26-1.el8.x86_64.rpm`
    
    `RUN yum install -y mysql-connector-odbc-8.0.26-1.el8.x86_64.rpm`
    
    **Remarque :** Les pilotes MySQL et Amazon Aurora MySQL nécessitent de configurer les paramètres régionaux et d’installer les langpacks dans l’image :  
    Exemple :  
    `RUN yum install -y glibc-langpack-en`  
    `ENV LANG=en_US.UTF-8 LANGUAGE=en_US:en LC_ALL=en_US.UTF-8`
    
    **Exemple**
    
    Installez un pilote JDBC postgres. Cette action peut aussi être effectuée dans un Dockerfile séparé.
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `COPY postgresql-42.3.3.jar /opt/tableau/tableau_driver/jdbc/`
    
    **Exemple**
    
    Installez le pilote Amazon Redshift.
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `yum install -y unixODBC`
    
    `yum --nogpgcheck localinstall -y`
    
    `AmazonRedshiftODBC-64-bit-2.1.7.0.x86_64.rpm`
    
    `odbcinst -i -d -f /opt/amazon/redshiftodbcx64/odbcinst.ini`
2. Créez une nouvelle image :

`docker image build -t bridge_final .`

L’image `bridge_final` utilise l’image mise en cache à l’étape précédente et automatise l’installation du pilote pour toutes vos instances Bridge. Si vous disposez d’un référentiel d’images, vous pouvez publier l’image dans le référentiel et la distribuer à toutes les machines sur lesquelles vous souhaitez exécuter Bridge.

### Étape 3 : Installer les packs de langues et définir les paramètres régionaux dans Docker

1. Installez les packs de langues dans vos conteneurs Docker :
    
    `RUN yum install -y glibc-langpack-en`
2. Définissez les paramètres régionaux dans le Docker en utilisant `ENV LC_ALL en_US.UTF-8`. Vous pouvez également définir les paramètres régionaux en ajoutant ce qui suit au fichier `/etc/profile` :
    
    `export LANG="en_US.utf8"`
    
    `export LANGUAGE="en_US.utf8"`
    
    `export LC_ALL="en_US.utf8"`

**Remarque** : Si votre hôte Bridge se connecte à un partage réseau distant pour les extraits basés sur des fichiers (Excel, CSV), consultez [Configurer des actualisations d’extraits basés sur des fichiers pour les fichiers partagés (facultatif)](#Configur).

### Étape 4 : Exécuter le conteneur Bridge

L’image de base étant créée, vous pouvez la déployer en utilisant diverses méthodes. Les étapes de base sont les suivantes :

1. Créer des jetons
2. Démarrez l’instance du conteneur Bridge.
3. Assignez l’agent à un pool.

#### Créer des jetons

Avant de lancer le déploiement du conteneur, créez un [Jeton d’accès personnel](https://help.tableau.com/current/online/fr-ca/security_personal_access_tokens.htm) (PAT) ou un [Jeton d’accès unifié](https://help.tableau.com/current/api/cloud-manager/fr-ca/docs/unified_access_tokens.html) (UAT). Un PAT ou un UAT est requis pour se connecter à l’agent.

**Considérations et exigences**:

- Tableau Cloud prend en charge 104 jetons d’accès personnel par utilisateur. Nous vous recommandons d’utiliser un PAT ou un UAT par client.
- Les noms de jetons suivants doivent correspondre : le `patTokenId` ou le `jwTokenFile` (utilisés lors de l’exécution de la commande `run-bridge.sh`), le nom du jeton dans le fichier JSON, et le nom du jeton que vous spécifiez lors de la génération du jeton.
- Si vous utilisez un jeton UAT, vous devez inclure les étendues Oauth requises : `"tableau:remote_agents:*"`, `"tableau: jobs:read"`, `"tableau:file_uploads:*"`, `"tableau:datasources:*"`

#### Instance de démarrage

La méthode interactive dans cette procédure explique les étapes nécessaires pour démarrer le worker. Lorsque vous quittez l’application, le conteneur cesse de fonctionner.

- Exécutez cette commande pour accéder en tant que `root` à l’invite de l’interface de commande du conteneur :
    
    `docker container run -it bridge_final /bin/bash`

Les autres commandes sont exécutées dans le cadre de cette session interactive du conteneur.

1. Ajoutez le jeton PAT ou UAT à un fichier plat au format JSON. Par exemple : `/home/jSmith/Documents/MyTokenFile.txt`
2. Exemple de syntaxe de jeton :
    
    `{"MyToken" : "uLICC7e8SUS8ZNGe8RIFn4u==:lRihmYHI0XBKle7e8S4uSORXGqAkAl4"}`
3. Modifiez les autorisations du fichier pour restreindre l’accès à l’utilisateur actuel. Par exemple : `chmod 600 MyTokenFile.txt`
4. Démarrez une instance du conteneur Bridge en exécutant la commande `run-bridge.sh`. Le processus diffère selon le type de jeton que vous utilisez :
    
    **Exemple de commande du jeton PAT**
    
    /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e --patTokenId="Mytoken" --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --patTokenFile="/home/jSmith/Documents/MyTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"
    
    **Exemple de commande du jeton UAT**
    
    /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --jwTokenFile="jwTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"
    
    paramètres run-bridge.sh
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>Paramètres globaux</strong></th></tr><tr><td><code>--client</code></td><td>(Obligatoire) Nom que vous souhaitez attribuer au worker.</td></tr><tr><td><code>--site</code></td><td>(Obligatoire) Nom du site tel qu’il apparaît dans l’URI. Ne saisissez pas le chemin de l’URI.</td></tr><tr><td><code>--userEmail</code></td><td>(Obligatoire) Courriel de l’utilisateur associé au jeton.</td></tr><tr><td><code>-e</code></td><td>(Facultatif) Par défaut, le worker exécute le client Bridge en tant que service d’arrière-plan. Pour exécuter le worker au premier plan, incluez l’argument&nbsp;-e.</td></tr><tr><td><code>--poolId</code></td><td>(Facultatif) Identifiant de pool attribué au client. Consultez <a href="#UsingPoolID" class="xref">Utiliser un identifiant de pool</a>.</td></tr></tbody></table>
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>PAT&nbsp;: paramètres obligatoires</strong></th></tr><tr><td><code>--patTokenId</code></td><td>Identifiant du jeton d’accès personnel. Consultez <a href="https://help.tableau.com/current/online/fr-ca/security_personal_access_tokens.htm">Jetons d’accès personnels</a> pour plus d’informations.</td></tr><tr><td><code>--patTokenFile</code></td><td>Nom de fichier et chemin d’accès au fichier texte du jeton d’accès personnel.</td></tr></tbody></table>
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>UAT&nbsp;: paramètre obligatoire</strong></th></tr><tr><td><code>--jwTokenFile</code></td><td>Nom de fichier et chemin d’accès au fichier texte du jeton UAT.</td></tr></tbody></table>

**Remarque** : Si vous installez des versions plus anciennes de Bridge pour Linux, vous devez exécuter une commande différente pour démarrer le worker. Pour les versions 2024.2 et antérieures, démarrez le worker avec la commande `TabBridgeClientWorker` (pas la commande `run-bridge.sh`). Toutes les options de commande sont les mêmes.

**Agent démarré**

Le message suivant indique que l’agent est démarré. `“Service started: ...”`

**Arrêter le worker**

Utilisez `Control-C` pour arrêter le subordonné. Au lieu de redémarrer le subordonné, vous pouvez lancer un nouveau subordonné pour l’image du conteneur.

#### Attribution au pool par défaut

Si vous n’avez pas attribué de pool avec l’option de commande `--poolId`, le client est attribué au pool par défaut. Si vous souhaitez utiliser le client avec des domaines ou des connexions virtuelles spécifiques, vous pouvez attribuer le client à un pool désigné dans l’interface utilisateur. Pour ce faire, accédez au menu Tableau Cloud Accueil \> Paramètres \> Bridge. Pour plus d’informations, consultez [Configurer le pool pour les clients Bridge](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm).

#### Utiliser un identifiant de pool

Lors du démarrage du Bridge Worker à l’aide de la commande `run-bridge.sh`, le `poolId` est facultatif. Toutefois, le comportement du client dépend de son inscription sur un site et de son affectation à un pool. Tableau Bridge ne peut se connecter qu’à un seul site Tableau Cloud à la fois. Le client est enregistré sur un site lorsque vous vous déconnectez et vous reconnectez.

**Si aucun identifiant de pool n’est fourni**

- Si le client Bridge a été enregistré, le statut du client reste le même :
    - Si le client est affecté à un pool, il reste affecté au pool, qu’il s’agisse d’un pool nommé ou d’un pool par défaut.
    - Si le client n’est pas affecté à un pool, il restera non attribué.
- Si le client Bridge est nouveau (vous ne vous êtes jamais connecté à Tableau Cloud), le client est affecté au pool par défaut.

**Si un identifiant de pool est fourni**

- Si l’identifiant de pool est fourni et qu’il est correct, le client Bridge est affecté au pool nommé.
- Si l’identifiant de pool est fourni et qu’il est incorrect :
    - Si le client Bridge n’est pas enregistré, alors le client est affecté au pool par défaut.
    - Si le client Bridge est enregistré, le statut du client reste le même, qu’il soit affecté à un pool nommé, à un pool par défaut ou qu’il soit non attribué.

#### Trouver l’identifiant de pool

Pour trouver l’identifiant de pool, accédez à la page Paramètres \> Bridge et cliquez sur le nom du pool. Par exemple :

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_pool_id.png)

## Mise à niveau du client Bridge pour Linux

En restant synchronisé avec la dernière version de Bridge, vous pouvez profiter des dernières fonctionnalités et correctifs inclus avec chaque nouvelle version du client Bridge.

Vous ne pouvez pas exécuter une mise à niveau sur place pour le conteneur. Au lieu de cela, vous devez créer une nouvelle image de conteneur avec les derniers fichiers binaires Bridge, puis ajouter le client Bridge au pool aux côtés de la version précédente. Après avoir validé la fonctionnalité, supprimez le client Bridge précédent. Suivez ces étapes :

1. Installez et configurez le nouveau client Tableau Bridge comme indiqué dans les sections ci-dessus.
2. Ajoutez le nouveau client Bridge au pool concerné. Consultez [Configurer les pools](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm).
3. Surveillez l’intégrité des tâches Bridge pour valider la stabilité avant de passer à l’étape suivante.
4. Supprimez le ou les clients Bridge précédent(s) du pool. Ouvrez le pool, identifiez l’ordinateur du client à supprimer, puis cliquez sur **Supprimer**.
5. Attendez la fin du délai d’actualisation de l’extrait sur le client Bridge. Le délai d’actualisation par défaut est 24 heures. Pour plus d’informations, consultez [dataSourceRefreshSettings](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm#dataSourceRefreshSettings).
6. Une fois le délai d’actualisation écoulé, vous pouvez supprimer l’instance précédente du client Bridge.

### Configurer des actualisations d’extraits basés sur des fichiers pour les fichiers partagés (facultatif)

**Remarque** : Effectuez ces étapes uniquement si votre conteneur Tableau Bridge sous Linux doit actualiser des extraits à partir de sources de données basées sur des fichiers partagés (par exemple, des fichiers Excel ou CSV situés sur des partages réseau).

Cette configuration gère à la fois les sources de données publiées (SDP) et les sources de données intégrées (SDI). Alors que Tableau Cloud utilise des fichiers de mappage UNC pour traduire les chemins d’accès réseau (`\\fileserver\share\data.xlsx`) pour les SDP, les conteneurs Linux nécessitent d’autres liens symboliques de répertoire dans le conteneur pour gérer les actualisations de SDI, dont les chemins littéraux atteignent le système de fichiers du conteneur (`/fileserver/share/data.xlsx`).

#### Étape 1 : Monter le partage sur l’ordinateur hôte

Montez le partage de fichiers distant sous `/mnt/remotes` (répertoire parent recommandé par Tableau) :

sudo mkdir -p /mnt/remotes/<share-leaf>
sudo mount -t cifs //<fileserver>/<share> /mnt/remotes/<share-leaf> \\
-o <auth-options-appropriate-to-your-file-server>

Conservez ce montage dans `/etc/fstab` pour qu’il soit rétabli automatiquement au redémarrage du système. Confirmez l’accès en exécutant `ls` `/mnt/remotes/<share-leaf>`.

#### Étape 2 : Créer le fichier de mappage UNC

Créez un fichier de mappage à l’emplacement `/mnt/remotes/uncmap` en utilisant des barres obliques délimitées par des deux-points. Incluez les entrées pour les noms d’hôte complets et les noms d’hôte simples :

`//<fileserver.example.com>/<share>:/mnt/remotes/<share-leaf>`

`//<fileserver>/<share>:/mnt/remotes/<share-leaf>`

#### Étape 3 : Lancer le conteneur Bridge

Exécutez le conteneur à l’aide de la liaison de montage et de la variable d’environnement :

`docker run -d \`  
`--mount type=bind,source=/mnt/remotes,target=/mnt/remotes \`  
`-e TABLEAU_BRIDGE_UNC_MAP_OVERRIDE=/mnt/remotes/uncmap \`  
`... <your other Bridge flags> ... \`  
`<bridge-image>`

#### Étape 4 : Ajouter des liens symboliques au conteneur

Ajoutez des liens symboliques pour que le chemin UNC littéral soit résolu correctement. Cette étape est requise pour l’actualisation des SDI sous Linux. Pour étendre le Dockerfile de Bridge, procédez comme suit :

FROM <tableau-bridge-image>:<version>  
\# Make the literal UNC path resolvable at the filesystem level.  
\# Add one symlink per case variant your workbooks embed  
\# (Linux is case-sensitive; Windows-authored workbooks may embed either).  
RUN mkdir -p /<fileserver>/<share-parent> \\  
&& ln -sf /mnt/remotes/<share-leaf> /<fileserver>/<share-parent>/<share-leaf>   
&& ln -sf /mnt/remotes/<share-leaf> /<fileserver>/<share-parent>/<Share-Leaf-CapCase>

**Remarque** : Si vous ne pouvez pas restaurer l’image du conteneur, exécutez les commandes `mkdir` et `ln -sf` dans le conteneur en cours d’exécution en utilisant des exécutables Docker après chaque démarrage du conteneur.4.

#### Étape 5 : Suivre les flux de travail de publication requis dans Tableau Desktop

Vérifiez que les classeurs et les sources de données remplissent ces conditions préalables de publication :

- Utilisez des chemins UNC : connectez-vous toujours et publiez en utilisant un chemin UNC (par exemple, `\\<fileserver>\<share>\<file>.xlsx`). N’utilisez pas de lettres de lecteur mappé (`Z:\`) ni de chemins locaux (`C:\`).
- Décochez « Fichiers externes » : décochez la case « Inclure les fichiers externes » dans Tableau Desktop avant de publier.
- Affectez à un pool configuré : affectez votre client Bridge à un pool de clients configurés. Le pool par défaut ne prend pas en charge les actualisations de sources de données intégrées. Mappez le pool au domaine de votre partage de fichiers.

#### Résoudre les problèmes d’actualisations basées sur des fichiers

Consultez le tableau suivant pour résoudre les problèmes d’actualisations basées sur des fichiers :

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 286px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Symptôme</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Cause probable</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Vérification recommandée</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">L’actualisation de la SDP réussit, mais celle de la SDI échoue après 0&nbsp;ms avec l’erreur NOT_FOUND</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Le chemin UNC littéral ne peut pas être résolu dans le système de fichiers du conteneur.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vérifiez la création des liens symboliques dans le conteneur (consultez <a href="#Step" class="xref">Étape&nbsp;4&nbsp;: Ajouter des liens symboliques au conteneur</a>).</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">L’actualisation de la SDI échoue et le client Bridge est affecté au pool par défaut</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Le pool par défaut ne prend pas en charge les SDI</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Déplacez le client vers un pool configuré.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Les actualisations des SDP et des SDI échouent</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Le montage de l’hôte est défectueux ou les fichiers ne sont pas lisibles par l’utilisateur du montage</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Exécutez<code> ls /mnt/remotes/&lt;share-leaf&gt;</code> depuis l’hôte.</p></td></tr></tbody></table>

## Résolution des problèmes

### Installation d'anciennes versions

Si vous installez des versions plus anciennes de Bridge pour Linux, vous devez exécuter une commande différente pour démarrer le worker. Pour les versions 2024.2 et antérieures, démarrez le worker avec la commande `TabBridgeClientWorker` (pas la commande `run-bridge.sh`).

Toutes les options de commande sont les mêmes que celles documentées ci-dessus dans [Étape 4 : Exécuter le conteneur Bridge](#runBridgeContainer).

Par exemple : 

/opt/tableau/tableau\_bridge/bin/TabBridgeClientWorker -e --patTokenId="Mytoken" --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --patTokenFile="/home/jSmith/Documents/MyTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"

### Erreur de démarrage du worker

Dans certains cas, l'erreur suivante s’affiche après l’exécution de la commande `run-bridge.sh` :

`Missing log in parameters. Aborting the attempt to start service worker.`

La plupart du temps, il suffit de réexécuter la commande avec les options d’origine et l’option `-e` pour résoudre le problème. L’option `-e` exécute le service worker de Bridge au premier plan.

Si vous exécutez le client Bridge en arrière-plan et qu’une erreur de démarrage s’affiche, vérifiez que tous les paramètres d’entrée incluent les chemins d’accès aux fichiers requis. Par exemple, en mode arrière-plan, le contexte utilisateur n’est pas fourni pour résoudre un chemin d’accès au fichier de jeton.

### Utilisation des fichiers journaux

Les fichiers journaux sont stockés dans le dossier `My_Tableau_Bridge_Repository/Logs` de l’utilisateur. Pour enregistrer des fichiers journaux dans un dossier `tmp` , exécutez la commande suivante :

docker container run --volume /tmp/bridge\_logs:/root/Documents/My\_Tableau\_Bridge\_Repository/Logs -it bridge\_final /bin/bash

Dans cet exemple, l’emplacement est /tmp/bridge\_logs. L’utilisation de la commande Docker simplifie l’enregistrement des fichiers journaux et évite de devoir copier manuellement les fichiers journaux de Bridge du conteneur à votre système de fichiers locaux.

### Échec du pilote MySQL

Si les `LC_MESSAGES` ne sont pas définis avec les paramètres régionaux `UTF-8`, des problèmes de lecture et d’affichage peuvent se produire. Vous pouvez modifier le fichier `/etc/profile` ou relancez le worker en utilisant la commande suivante :

LC\_ALL=en\_US.UTF-8 /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e

### Le client Bridge s'arrête de manière inattendue en raison de l'expiration du jeton d'accès personnel

Lorsqu'un jeton d'accès personnel (PAT) expire, le client Bridge est déconnecté de Tableau Cloud et peut entraîner l'arrêt du conteneur. Depuis le client Bridge, vous pouvez vérifier si votre PAT a expiré en exécutant la commande Démarrer au premier plan. Si le jeton d’accès personnel est expiré, l’erreur suivante s’affiche :

`The client credentials are invalid. To complete the request, reset the credentials, and sign in to the Tableau Bridge client.`

Si vous êtes le propriétaire d'origine du PAT, vous pouvez également vérifier si le PAT est expiré en visitant Gérer les paramètres du compte dans Tableau Cloud. Pour résoudre le problème, vous devrez générer un nouveau PAT et suivre les étapes ci-dessus, [Étape 4 : Exécuter le conteneur Bridge](#runBridgeContainer).

### Erreurs de délai d’expiration des extraits intégrés et des connexions en direct intégrées

La version 24.3 de Bridge sur Linux a apporté des améliorations significatives de la performances pour les extraits intégrés et les connexions en direct intégrées. Si vous rencontrez des erreurs de délai d’expiration sur les versions antérieures, nous vous recommandons d’effectuer une mise à niveau vers la version 24.3 de Bridge sur Linux ou une version ultérieure. Si cela ne résout pas le problème, publiez la source de données séparément du classeur.