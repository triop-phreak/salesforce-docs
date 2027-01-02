---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd4dc34af532528056740e320beff8ff3abfd01e40a0cabefa3dfbfd731267e5
title: Installer le client Windows
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_window_install.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_window_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b804384daf0f7ec3814eb4acfb502be20c079fda22b80d712b0a25d5128163c
description: Install and upgrade the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Installer le client Windows

Pour les installations Windows, Tableau recommande d’installer le client Bridge sur une machine dédiée derrière votre pare-feu afin qu’il n’entre pas en concurrence avec les ressources d’autres applications.Un seul client peut être installé sur un ordinateur.

### Exigences du client Bridge

Les exigences d’administration et d’accès pour le client Bridge sont décrites ci-après.

- L’interface utilisateur du client Bridge est requise pour effectuer une connexion interactive à Tableau Cloud.
- _Profil d’utilisateur_ sur le lecteur de démarrage pour stocker le contenu de `My Tableau Bridge Repository.`
- L’utilisateur de connexion doit être l’administrateur local de la machine (ou équivalent) pour exécuter le client Bridge en mode Service.
- Accès au coffre-fort du système d’exploitation spécifique à l’utilisateur connecté actuel pour stocker :
    - Des jetons de connexion au serveur en ligne spécifiques à l’utilisateur de connexion actuel de la session Windows.
    - Des identifiants de connexion de données (informations de connexion simples) pour les demandes d’extraits à distance.

### Recommandations système

Bridge est disponible pour le système d’exploitation Windows.Vous pouvez également installer le client sur une machine virtuelle.Pour plus d’informations sur les versions de Windows prises en charge et les autres recommandations, consultez la page [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm).[Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm)

## Installer Bridge

Suivez la procédure ci-dessous pour installer un client Windows Bridge.Vous n’avez pas besoin d’une clé produit Tableau pour installer ou utiliser le client.

1. Téléchargez le programme d’installation depuis la page [Téléchargements](https://www.tableau.com/fr-fr/support/releases/bridge) sur le site Web de Tableau.Nous vous recommandons de télécharger la dernière version répertoriée sur la page pour profiter des dernières mises à jour de sécurité et de fonctionnalités.
2. Exécutez le programme d’installation.Vous pouvez installer le client à l’aide d’un compte de service Windows partagé.
    
    Le compte utilisé pour exécuter le client est le compte connecté à Windows au moment de la configuration.
    
    Si le client est configuré avec un compte d’utilisateur local individuel, vous ne pouvez pas le modifier en un compte de service partagé sans réinstaller Bridge.Pour changer de compte, désinstallez Bridge en tant qu’utilisateur actuel, connectez-vous au compte de service partagé, puis réinstallez et configurez Bridge.
    
    En mode service, le compte utilisateur Windows doit être membre du groupe d’administrateurs locaux sur l’ordinateur.En outre, pour actualiser les sources de données basées sur des fichiers, le compte doit disposer d’un accès de domaine au lecteur réseau partagé où les données de fichiers sont hébergées.
3. À l’invite, acceptez le contrat de licence pour continuer.
4. (Facultatif) Personnalisez l’installation en cliquant sur Personnaliser.Vous pouvez changer n’importe laquelle des options suivantes :
    
    - **Emplacement d’installation** : vous pouvez spécifier un emplacement différent pour installer le client.À moins que l’administrateur Windows n’ait explicitement modifié les paramètres de profil par défaut de l’utilisateur, les répertoires TEMP et les profils utilisateur résident sur le lecteur système (par exemple, C :), même si le client Bridge est installé sur un lecteur séparé (par exemple, D :).Il s’agit d’un élément important à prendre en compte pour la planification de la capacité et des performances des disques durs.Pour plus d’informations, consultez [Planification de l’espace disque pour Windows](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm#disk-windows).
    - **Créer un raccourci sur le Bureau** : Désélectionnez la case à cocher si vous ne souhaitez pas créer automatiquement un raccourci sur le Bureau pour Bridge.
    - **Créer un raccourci dans le menu Démarrer** : Désélectionnez la case à cocher si vous ne souhaitez pas ajouter automatiquement un raccourci Bridge au menu Démarrer
    - **Activer les rapports d’erreur :** si Bridge rencontre un problème et se ferme de manière inattendue, des fichiers de vidage et des journaux sont générés et envoyés à Tableau.Pour désactiver cette option, désélectionnez cette case à cocher pendant l’installation.Vous pouvez également désactiver cette option (ou la réactiver) dans le client après l’installation.Pour plus d’informations, consultez [Rapports d’erreur](#error_reports).
5. Cliquez sur Installer pour démarrer l’installation du client.

Une fois que le client est installé, vous pouvez démarrer le client en double-cliquant sur le raccourci Bridge sur votre Bureau ou depuis Tableau Desktop (s’il est installé sur le même ordinateur que Bridge).

### À propos de Mon dossier Tableau Bridge

Dans le cadre de l’installation de Bridge, un dossier appelé **Mon dossier Tableau Bridge** est créé sur l’ordinateur où le client est installé.Ce dossier de référentiel contient des sous-dossiers critiques, par exemple **Journaux** et **Configuration**, dont Bridge a besoin pour fonctionner correctement.

Le dossier de référentiel est créé sous le dossier Documents : _\\Users\\<user>\\Documents\\Mon dossier Tableau Bridge_.

**Important :** nous vous recommandons de ne pas modifier le dossier que Bridge utilise comme son référentiel.

## Mettre à niveau Bridge

En restant à jour avec la dernière version de Bridge, vous pouvez profiter des nouvelles fonctionnalités, des mises à jour de sécurité et des correctifs de performances.En fonction de votre environnement et de vos besoins de redondance, choisissez l’une des trois méthodes de mise à niveau ci-dessous.

### Méthode 1 : mise à niveau parallèle (recommandée)

Utilisez cette méthode pour les pools comportant un seul client Bridge lorsque vous devez minimiser les temps d’arrêt et garantir un état de secours.Cela implique d’installer la nouvelle version sur un matériel séparé.

**Pour effectuer une mise à niveau parallèle :**

1. **Installer le nouveau client** : installez le client Tableau Bridge le plus récent sur un nouvel ordinateur (consultez la section [Installer Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_install.htm)).
2. **Rejoindre le pool** : ajoutez ce nouveau client au même pool que votre client existant.(Consultez [Configurer les pools](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm)).
3. **Arrêter l’ancien client** : sur l’ancien ordinateur, arrêtez le client Bridge :

- En cas d’exécution en **mode Service** : passez en mode **Application** dans le coin inférieur gauche pour vous assurer que le service s’arrête complètement.
- Sélectionnez **Paramètres** > **Quitter**.

1. **Valider** : surveillez l’intégrité de vos travaux Bridge pour vous assurer que le nouveau client est stable.
2. **Désactiver** : une fois la stabilité confirmée, supprimez l’ancien client du pool :

- Ouvrez les paramètres du pool dans Tableau Cloud, identifiez l’ancien ordinateur et cliquez sur **Supprimer**.

- **Nettoyer** : attendez que le délai d’actualisation d’extrait soit écoulé (24 heures par défaut) avant de mettre hors service ou de réaffecter l’ancien matériel.

### Méthode 2 : Mise à niveau d’un pool avec plusieurs clients

Si votre pool contient déjà plusieurs clients actifs, la redondance inhérente au pool vous permet de le mettre à niveau sur place sans matériel supplémentaire.

**Pour mettre à niveau en toute sécurité :**

1. **Mettre à niveau un client** : sélectionnez un ordinateur dans le pool et suivez les étapes de **Mise à niveau non parallèle** ci-dessous.
2. **Isoler pour les tests** : une fois le premier client mis à niveau et de nouveau en ligne, arrêtez temporairement les autres clients (plus anciens) du pool pour forcer les tâches à passer par la nouvelle version.

**Remarque :** pour les arrêter, basculez du mode **Service** au mode **Application**, puis sélectionnez **Paramètres** > **Quitter**.

1. **Surveiller** : validez l’intégrité des travaux Bridge sur le client mis à niveau.
2. **Compléter le pool** : une fois la stabilité confirmée, répétez le processus de mise à niveau sur les autres ordinateurs du pool.

### Méthode 3 : Mise à niveau non parallèle (ordinateur unique)

Si vous ne pouvez pas utiliser de matériel distinct et devez mettre à niveau sur l’ordinateur existant, suivez ces étapes.

**Avertissement :** les travaux Bridge ne s’exécuteront pas pendant ce processus et vous ne disposerez pas d’une comparaison côte à côte pour la stabilité.

**Pour mettre à niveau sur un seul ordinateur** :

1. **Quitter le client actuel** : \* s’il s’exécute en **mode Service**, basculez d’abord sur le mode **Application** pour arrêter le service d’arrière-plan.

- Sélectionnez **Paramètres** > **Quitter**.

1. **Installer la mise à jour** : exécutez le programme d’installation de la nouvelle version de Tableau Bridge.Il remplacera la version existante tout en conservant votre configuration.
2. **Redémarrage** : après l’installation, le client démarre automatiquement.Si vous utilisiez précédemment le **mode Service**, basculez à nouveau le commutateur sur **Service**.

### Vérification après la mise à niveau

Quelle que soit la méthode utilisée, vérifiez toujours les points suivants après une mise à niveau :

- **Mode** : assurez-vous que le client est dans le bon mode (Service ou Application).
- **État** : vérifiez que le client affiche « Connecté » et « Prêt » dans l’interface Bridge.
- **Délais d’expiration** : pour les clients supprimés, reportez-vous à votre paramètre [dataSourceRefreshSettings](https://help.tableau.com/current/online/fr-fr/to_sync_change_computer_site.htm) si vous avez personnalisé le délai d’expiration par défaut de 24 heures.

## Rapports d’erreur

Vous pouvez contribuer à améliorer Bridge en envoyant automatiquement des rapports d’erreur à Tableau.Les rapports d’erreur sont composés de fichiers de vidage qui sont envoyés à Tableau lorsque le client Bridge doit se fermer de manière inattendue (incident).Ces fichiers sont utilisés par Tableau pour identifier les problèmes à l’origine de la fermeture inattendue du client et les résoudre.

**Important :** désactivez cette option si vos données sont soumises à des réglementations sur la confidentialité.

### Que contient un rapport d’erreur

Le package chiffré est constitué des fichiers suivants : fichiers de vidage de panne/principaux et fichiers manifest liés à la panne.

Les fichiers peuvent contenir des données incluant :

- Informations spécifiques à la machine.Par exemple : matériel, système d’exploitation, domaine, etc.
- Instantané du contenu de la mémoire au moment de la panne.Par exemple : sources de données contenant des extraits actualisés, sources de données contenant des requêtes en direct, etc.
- Informations que Bridge était en train de traiter au moment de l’incident, notamment des informations identifiant le client et pouvant servir à corriger l’erreur.Par exemple : qui utilise Bridge avec quel site, nom du client auquel l’utilisateur est connecté, etc.

Pour plus d’informations sur la manière dont Tableau traite les informations sensibles, consultez la [Politique de confidentialité de Tableau](https://www.tableau.com/fr-fr/privacy) sur le site Web de Tableau.

### Configurer les rapports d’erreur automatiques

Vous pouvez configurer Bridge pour qu’il envoie des rapports d’erreur automatiquement à l’un de ces deux moments : pendant le processus d’installation du client ou après l’installation directement sur le client.

#### Activez l’option de rapport d’erreur automatique pendant l’installation du client

Pendant l’installation, l’option d’envoi automatique de rapports d’erreur depuis le client est sélectionnée par défaut.Vous pouvez cependant supprimer la sélection.

![Un écran d’installation de Tableau Bridge avec des options pour créer des raccourcis sur le Bureau et activer les rapports d’erreurs.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_installer_error_reporting_WOdriver.png)

#### Désactiver l’option de rapport d’erreur automatique sur le client

Si vous avez décidé d’utiliser le paramètre par défaut pendant l’installation et que vous décidez ultérieurement que vous ne souhaitez pas autoriser l’envoi automatique de rapports d’erreur, vous pouvez modifier l’option depuis le menu du client.

![Le menu des paramètres de Tableau Bridge offrant la possibilité d’envoyer des rapports d’erreur.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_send_error_reports.png)

## Installer Bridge depuis la ligne de commande

Vous pouvez installer le client Bridge à la ligne de commande si vous êtes un administrateur local sur l’ordinateur.

### Syntaxe générale de ligne de commande

Voici la syntaxe servant à exécuter le programme d’installation de Bridge depuis la ligne de commande :

`tableauBridge<installer_name>.exe /option1 /option2 PROPERTY1 PROPERTY2`

Quelques remarques sur la syntaxe :

- Le fichier `tableau<installer_name>.exe` est le programme d’installation du client pour le produit et la version que vous installez.
- Les options spécifient la manière dont le processus d’installation doit s’exécuter,par exemple s’il doit afficher le résultat pendant l’installation et s’il doit créer des fichiers journaux.
- Les paramètres de propriétés spécifient les paramètres de configuration que le programme d’installation doit effectuer durant le processus d’installation.

#### Exemple de commande du programme d’installation

L’exemple suivant montre une commande du programme d’installation avec quelques options et paramètres de propriété.

`TableauBridge-20232.23.0611.2007-x64.exe/quiet /passive ACCEPTEULA=1`

Vous devez exécuter la commande depuis le répertoire où se trouve le fichier .exe ou spécifier un chemin d’accès complet vers l’emplacement du fichier .exe sur l’ordinateur.N’exécutez pas le programme d’installation depuis un répertoire partagé sur votre réseau.Au lieu de cela, téléchargez le fichier .exe dans un répertoire sur l’ordinateur où vous souhaitez installer le client.

### Options et propriétés du programme d’installation

Vous pouvez spécifier une ou plusieurs options dans la ligne de commande pour le programme d’installation.

#### Options du programme d’installation

Plusieurs remarques sur les options : 

- Chaque option a un préfixe sous la forme d’un trait oblique (/).
- Les options doivent venir avant les propriétés.

<table class="simple-table"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Option</th><th>Description</th></tr><tr><td><code>quiet</code></td><td>Exécuter le programme d’installation sans messages (état ou progrès de l’installation) et sans nécessiter aucune interaction de l’utilisateur.Le client n’est pas lancé une fois l’installation terminée.</td></tr><tr><td><code>passive</code></td><td>Exécuter le programme d’installation et afficher des boîtes de dialogue ainsi que l’état de l’installation.N’invite pas l’utilisateur à effectuer des saisies.Le client est lancé une fois l’installation terminée.</td></tr><tr><td><code>norestart</code></td><td>Supprimer toute tentative de redémarrage.Par défaut, le programme d’installation affiche une invitation avant de redémarrer à moins que vous n’exécutiez le programme d’installation en mode silencieux.</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>Enregistrer les informations de configuration sur le chemin d’accès et le fichier spécifiés.Spécifiez le chemin d’accès et le nom de fichier, par exemple <code>/log "c:\logs\logfile.txt"</code>.Le fichier journal par défaut est le répertoire système <code>%TEMP%</code>.</td></tr><tr><td><code>repair</code></td><td>Exécutez le programme d’installation pour réparer une installation existante de Bridge.</td></tr><tr><td><code>h</code></td><td>Aide&nbsp;: répertorie les options et propriétés du programme d’installation.</td></tr></tbody></table>

#### Propriétés du programme d’installation

Vous pouvez également inclure une ou plusieurs propriétés dans la ligne de commande pour le programme d’installation.

Quelques remarques sur les propriétés :

- Toutes ces propriétés peuvent être utilisées pour l’installation initiale du client.Elles ne peuvent pas être utilisées pour mettre à jour des paramètres après l’installation initiale.
- Le nom des propriétés est sensible à la casse.
- Il n’y a pas d’espace de part et d’autre du signe Égal.
- Chaque ensemble de propriété est délimité par un espace.
- Les propriétés viennent après les options.

<table class="simple-table" style="width: 100%;"><colgroup><col title="1" style="width: 22%;"><col title="2" style="width: 40%;"><col></colgroup><tbody><tr><th>Propriété</th><th>Description</th><th>Valeur</th></tr><tr><td><code>ACCEPTEULA</code></td><td>Accepter le contrat de licence de l’utilisateur final (CLUF).Si vous ne définissez pas cette option sur <code>1</code>, Bridge ne peut pas être installé en mode silencieux.</td><td>1=Accepter<br>0=Ne pas accepter (par défaut)</td></tr><tr><td><code>CRASHDUMP</code></td><td>Vous pouvez définir cette option sur «&nbsp;1&nbsp;» pour aider à améliorer Bridge par l’envoi automatique de rapports d’erreur à Tableau en cas de panne du client.Pour plus d’informations, consultez <a href="#error_reports" class="xref">Rapports d’erreur</a>.</td><td>1=Oui (par défaut)<br>0=Non</td></tr><tr><td><code>DESKTOPSHORTCUT</code></td><td>Créer un raccourci sur le Bureau.</td><td>1=Oui (par défaut)<br>0=Non</td></tr><tr><td><code>DRIVERDIR</code></td><td>Spécifiez un répertoire d’installation (autre que par défaut) pour les pilotes de base de données.Cette option crée le répertoire et crée une entrée dans le registre HKEY_LOCAL_MACHINE\.L’emplacement par défaut des pilotes est C:\\Program Files/Tableau/Drivers.</td><td>Un chemin tel que <code>D:\Drivers</code></td></tr><tr><td><code>INSTALLDIR</code></td><td><p>Spécifiez un répertoire d’installation autre que par défaut.</p><p>Si vous spécifiez un répertoire personnalisé pour l’emplacement d’installation et que vous comptez installer de futures distributions au même emplacement, vous devez spécifier un sous-dossier d’installation spécifique à la version.Sinon, vous devez d’abord désinstaller la version précédente.</p><p>Les installations côte-à-côte de plusieurs versions dans le même sous-répertoire ne sont pas prises en charge.</p></td><td>Un chemin tel que <code>D:\Software\Tableau Bridge</code>.</td></tr><tr><td><code>SKIPAPPLICATIONLAUNCH</code></td><td>Vous pouvez définir cette option sur «&nbsp;1&nbsp;» pour empêcher la nouvelle application de s’ouvrir automatiquement une fois le processus d’installation terminé.Cette option s’applique à l’installation manuelle.Cette option ne s’applique pas aux installations silencieuses, car Tableau Bridge ne s’ouvre pas automatiquement avec cette option.</td><td>1=Oui<br>0=Non (par défaut)</td></tr><tr><td><code>STARTMENUSHORTCUT</code></td><td>Créez une entrée Tableau Bridge dans le menu Démarrer de Windows.</td><td>1=Oui (par défaut)<br>0=Non</td></tr></tbody></table>

## Désinstaller Bridge

Bien qu’il ne soit pas nécessaire de désinstaller les versions précédentes du client Bridge lors de l’installation d’une version plus récente, vous pouvez désinstaller Bridge 2018.2 et ultérieur si vous n’en avez plus besoin sur votre ordinateur.

La méthode principale de désinstallation du client s’effectue via le panneau de configuration Windows.

Vous pouvez sinon utiliser la procédure suivante pour désinstaller Bridge à la ligne de commande.

1. Ouvrez l’invite de commande en tant qu’administrateur.
2. Dans l’emplacement d’installation du fichier .exe, exécutez la commande suivante :
    
    `tableau<installer_name>.exe /uninstall /quiet`