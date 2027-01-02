---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5a476cfb560a7a8dc0003acc0a0cd60ad2a65cbb452a4a7fbe2d6f11d5b7071
title: Utilitaire de ligne de commande rmtadmin
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-admin-cmdline.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-admin-cmdline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 899c23907ffc78bd5c8181f30d26a20a5c5a276a713f7f1b6796b1b0aa00d7da
description: Reference for the rmtadmin command line utility in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Utilitaire de ligne de commande rmtadmin

`rmtadmin.cmd`Resource Monitoring Tool inclut une interface en ligne de commande, située dans le dossier d’installation. Le dossier d’installation par défaut est :

- Serveur RMT `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\Master`
- Agent : `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\agent`

**Remarque :** vous devez exécuter l’invite de commande en tant qu’administrateur pour que ces commandes s’exécutent avec succès.

> `rmtadmin` est inclus à la fois dans les installations du **Serveur RMT** et de l’**Agent**. Certaines commandes peuvent varier selon que vous utilisez l’utilitaire de ligne de commande `rmtadmin` du Serveur RMT ou de l’Agent. Par exemple, la commande `users` ne fonctionne que depuis le _Serveur RMT_. La commande `ziplogs` est disponible partout mais n’inclut que les fichiers journaux de l’application sur laquelle la commande est exécutée.

Voici les commandes pouvant être utilisées par la ligne de commande `rmtadmin` :

**Remarque :** les commandes `rmtadmin` utilisent à la fois des paramètres de position et des options.  
Les paramètres de position doivent être spécifiés à l’aide de valeurs uniquement. Vous n’avez pas besoin de spécifier le mot-clé réel. Le mot-clé d’option et la valeur doivent être spécifiés à l’aide d’un signe égal.  
Exemple :  
`rmtadmin <command> <positional parameter value> --<option keyword>**=**<value>`

- [rmtadmin add-user](#rmtadmin_add-user)
- [rmtadmin agents](#rmtadmin_agents)
- [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file)
- [rmtadmin cleanup](#rmtadmin-cleanup)
- [rmtadmin create-admin-user](#rmtadmin-create-admin-user)
- [rmtadmin create-env](#rmtadmin-create-env)
- [rmtadmin delete-env](#rmtadmin-delete-env)
- [](#rmtadmin-data-access)[rmtadmin data-access](#rmtadmin-data-access)
- [rmtadmin delete-env-data](#rmtadmin_delete_env_data)
- [rmtadmin delete-server](#rmtadmin-delete-server)
- [rmtadmin delete-server-data](#rmtadmin-delete-server-data)
- [rmtadmin delete-user](#rmtadmin_delete-user)
- [rmtadmin deregister-agent](#rmtadmin-deregister-agent)
- [rmtadmin environments](#rmtadmin-environments)
- [rmtadmin get](#rmtadmin_get)
- [rmtadmin get-user](#rmtadmin_get-user)
- [rmtadmin help](#rmtadmin_help)
- [](#rmtadmin_master_setup)[rmtadmin master-setup](#rmtadmin_master_setup)
- [rmtadmin passwd](#rmtadmin_passwd)
- [rmtadmin query](#rmtadmin_query)
- [rmtadmin register](#rmtadmin_register)
- [rmtadmin restart](#rmt_restart)
- [rmtadmin rotate-mq-certificate](#rmtadmin_rotate_mq_cert-agent)
- [rmtadmin rotate-mq-certificates](#rmtadmin_rotate_mq_certs)
- [rmtadmin servers](#rmtadmin-servers)
- [rmtadmin service-setup](#rmtadmin-service-setup)
- [rmtadmin set](#rmtadmin_set)
- [rmtadmin start](#rmtadmin_start)
- [rmtadmin stop](#rmtadmin_stop)
- [rmtadmin status](#rmtadmin_status)
- [rmtadmin test-env](#rmtadmin_test_env)
- [rmtadmin update-baseline](#rmtadmin-update-baseline)
- [rmtadmin update-env](#rmtadmin-update-env)
- [rmtadmin users](#rmtadmin_users)
- [rmtadmin version](#rmtadmin_version)
- [rmtadmin ziplogs](#rmtadmin_ziplogs)

Nous veillons à mettre en œuvre l’une des valeurs fondamentales de notre entreprise, à savoir l’égalité, et à cette fin, nous avons modifié la terminologie afin d’être le plus inclusifs possible. Étant donné que la modification des termes à certains endroits peut entraîner un changement radical, nous conservons la terminologie existante. Il se peut donc que vous continuiez à voir les termes dans les commandes et options de l’interface en ligne de commande, dans les dossiers d’installation, dans les fichiers de configuration et dans d’autres instances. Pour plus d’informations, consultez [À propos de l’Aide de Tableau](https://help.tableau.com/current/tableau/fr-ca/about-tableau-help.htm).

## rmtadmin add-user

**Remarque :** ajouté dans la version 2024.2.

Crée un compte utilisateur avec le nom d’utilisateur donné s’il n’existe pas.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin add-user [options][global option]`

### Options

\--username

Le nom d’utilisateur du nouveau compte utilisateur à ajouter.

\--auth-mode

Le mode d’authentification pour le nouveau compte utilisateur. La valeur peut être `Local` ou `Delegated`.

\--password

Le mot de passe du compte utilisateur. Requis uniquement si le mode d’authentification est `Local`.

\--password-file

Chemin d’accès au fichier contenant le mot de passe du compte utilisateur. Vous pouvez l’utiliser si vous ne souhaitez pas saisir directement le mot de passe et que le mot de passe soit stocké dans un fichier accessible. Requis uniquement si le mode d’authentification est « Local ».

Rôles

\--download-log-bundles

Facultatif. Accorde à l’utilisateur le privilège de télécharger des lots de journaux.

\--download-tds-files

Facultatif. Accorde à l’utilisateur le privilège de télécharger des fichiers TDS.

\--generate-chargeback-report

Facultatif. Accorde à l’utilisateur le privilège de générer un rapport de rétrofacturation.

\--environment-management

Facultatif. Accorde à l’utilisateur le privilège de gérer l’environnement.

\--user-management

Facultatif. Accorde à l’utilisateur le privilège de gérer les utilisateurs.

\--webhook-management

Facultatif. Accorde à l’utilisateur le privilège de gérer l’URL de rappel.

**Exemple :**

rmtadmin add-user --username=<username> --password=<password> --auth-mode=<Local|Delegated> --download-log-bundles=\[T|F\] --download-tds-files=\[T|F\] --generate-chargeback-report=\[T|F\] --environment-management=\[T|F\] --user-management=\[T|F\] --webhook-management=\[T|F\]

**Remarque** : Le mode d’authentification locale est désactivé si la clé de configuration de `DisableLocalAuthentication` est réglée sur « true ».

## rmtadmin agents

**Remarque :** Ajouté dans la version 2021.2

Répertorie tous les Agents enregistrés sur les nœuds Tableau Server pour tous les environnements.

Utile pour savoir où l’Agent Resource Monitoring Tool est installé sur Tableau Server.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin agents [options][global option]`

### Options

\--env

Facultatif : utilisez cette option pour afficher la liste des Agents pour l’environnement spécifique. Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment**. Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.

\--keys

Facultatif : inclut la clé de l’Agent dans la sortie.

**Exemple :** `rmtadmin agents --env=<myenvironmentidentifier> --keys`

## rmtadmin bootstrap-file

**Remarque :** Ajouté dans la version 2021.2

Crée et enregistre le fichier d’amorçage utilisé pour enregistrer les Agents sur les nœuds Tableau Server.

Le fichier d’amorçage est créé et enregistré dans le chemin absolu ou le chemin relatif spécifié. Les chemins relatifs sont résolus dans le répertoire de travail actuel.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin bootstrap-file [options][global option]`

### Options

\--env

Obligatoire. Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment** . Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.  
L’Agent sur un nœud Tableau Server ne peut être enregistré que dans un environnement à la fois.

\--filename

Facultatif. Chemin absolu ou relatif incluant le nom du fichier. Les chemins relatifs sont résolus dans le répertoire de travail courant. En l’absence de spécification, le nom de fichier de sortie par défaut est utilisé.

\--force

Facultatif. Remplace le fichier existant qui porte le même nom.

**Exemple :** `rmtadmin bootstrap-file --env=<myenvironmentidentifier>`

## rmtadmin cleanup

**Remarque :** Ajouté dans la version 2021.2

Supprime les fichiers journaux datant de plus d’un certain nombre de jours. Par défaut, il supprime les fichiers journaux de plus de 31 jours.

**Cette commande fonctionne à la fois sur le Serveur RMT et l’Agent.**

**Remarque :** Si les processus Resource Monitoring Tool sont en cours d’exécution, les fichiers journaux actifs ne seront pas nettoyés par la commande. Si vous voulez être sûr que tous les fichiers sont supprimés, vous devrez arrêter RMT à l’aide de la commande [rmtadmin\_stop](#rmtadmin_stop), exécuter le nettoyage à l’aide de la commande suivante, `rmtadmin cleanup --log-files-retention=0`, puis redémarrer les processus à l’aide de la commande [rmtadmin\_start](#rmtadmin_start).

### Synopsis

`rmtadmin cleanup [option][global option]`

### Option

\--log-files-retention

Facultatif. Supprime les fichiers journaux antérieurs au nombre de jours spécifié.

**Exemple :** `rmtadmin cleanup --log-files-retention=<number of days>`

## rmtadmin create-admin-user

**Version :** Ajouté dans la version 2022.1

Crée un utilisateur administrateur initial s’il n’existe aucun autre utilisateur.

**Remarque :** Depuis la version 2023.1, vous pouvez créer plusieurs utilisateurs administrateurs.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin create-admin-user [options][global option]`

### Options

\--username

Facultatif. Nom d’utilisateur du compte utilisateur administrateur. Prend la valeur par défaut « admin » si aucune valeur n’est spécifiée.

\--password

Obligatoire. Mot de passe du compte utilisateur administrateur.

\--password-file

Facultatif. Chemin d’accès au fichier contenant le mot de passe du compte utilisateur administrateur. Vous pouvez l’utiliser si vous ne souhaitez pas saisir directement le mot de passe et que le mot de passe soit stocké dans un fichier accessible.

**Exemple :** `rmtadmin create-admin-user --username<admin user name> --password <password for the admin user account>`

## rmtadmin create-env

**Remarque :** Ajouté dans la version 2021.2

Crée un nouvel environnement.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin create-env [options][global option]`

### Options

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Option</th><th>Obligatoire?</th><th>Par défaut</th><th>Description</th></tr></thead><tbody><tr><td>--name</td><td>Oui</td><td>S.O.</td><td>Nom de l’environnement.</td></tr><tr><td>--gateway-url</td><td><p>Oui</p><p>&nbsp;</p></td><td>S.O.</td><td><p>URL utilisée pour accéder à la passerelle Tableau Server.</p></td></tr><tr><td>--version</td><td>Oui</td><td>S.O.</td><td>Version de Tableau Server que cet environnement surveillera.</td></tr><tr><td>--non-interactive</td><td><p>Non</p><p></p></td><td>Les invites interactives sont activées par défaut.</td><td>Désactive toutes les invites interactives.</td></tr><tr><td>--no-test</td><td><p>Non</p><p></p></td><td>Les tests de connexion à l’API et au référentiel sont activés par défaut.</td><td>Désactive le test des connexions à l’API et au référentiel.</td></tr><tr><td>--api-username</td><td>Non</td><td>Null</td><td>Nom d’utilisateur du compte utilisé pour se connecter aux API de Tableau Server. Le compte utilisateur doit être un administrateur Tableau Server ayant accès à tous les sites Tableau Server.</td></tr><tr><td>--api-password</td><td><p>Non</p><p>(Si vous spécifiez le nom d’utilisateur de l’API Tableau, vous fournirez soit le mot de passe, soit le chemin du fichier et le fichier contenant le mot de passe)</p></td><td><p>Null</p></td><td><p>Mot de passe du compte utilisateur de l’API Tableau Server utilisé pour se connecter aux API Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>Non</td><td>Null</td><td>Chemin d’accès au fichier et nom du fichier contenant le mot de passe du compte utilisateur de l’API Tableau Server.</td></tr><tr><td>--repository-server</td><td>Oui</td><td><p>Null</p></td><td>Il s’agit du nom du serveur pour la base de données PostgreSQL qui est installée avec Tableau Server.</td></tr><tr><td>--repository-database</td><td>Oui</td><td>Null</td><td>Il s’agit du nom de la base de données PostgreSQL qui est installée avec Tableau Server.</td></tr><tr><td>--repository-port</td><td>Oui</td><td>Null</td><td>Numéro de port de la base de données du référentiel Tableau Server.</td></tr><tr><td>--repository-username</td><td>Oui</td><td>Null</td><td><p>Nom d’utilisateur utilisé pour la connexion à la base de données PostgreSQL installée avec le référentiel Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accède directement à la base de données du référentiel Tableau&nbsp;Server pour des raisons de performances. Pour que cela fonctionne, l’accès au référentiel doit être activé, avec un mot de passe défini pour l’utilisateur de la base de données <b>readonly</b>. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server/fr-ca/perf_collect_server_repo.htm#Get" class="xref">Activer l’accès au référentiel Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Oui</td><td>Null</td><td><p>Mot de passe pour le compte utilisateur utilisé pour se connecter à la base de données PostgreSQL qui est installée avec Tableau&nbsp;Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accède directement à la base de données du référentiel Tableau&nbsp;Server pour des raisons de performances. Pour que cela fonctionne, l’accès au référentiel doit être activé, avec un mot de passe défini pour l’utilisateur de la base de données <b>readonly</b>. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server/fr-ca/perf_collect_server_repo.htm#Get" class="xref">Activer l’accès au référentiel Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Non, mais obligatoire si vous ne fournissez pas le mot de passe dans l’invite de commande ou directement dans un script.</td><td>Null</td><td>Chemin comprenant le nom de fichier où le mot de passe du compte utilisateur utilisé pour se connecter à la base de données PostgreSQL qui est installée avec Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Non</p></td><td>Préférence</td><td><p>Mode SSL du référentiel Tableau Server&nbsp;:</p><p><b>Préférez</b> SSL ou <b>Exigez</b> SSL pour configurer les connexions SSL au référentiel Tableau.</p><p><b>Désactivez</b> pour ne jamais utiliser SSL lors des connexions au référentiel Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Non</p></td><td>Null</td><td>Lors de la configuration de Tableau Server PostgreSQL pour autoriser les connexions directes, Tableau Server crée un certificat et des clés. Vous pouvez choisir soit de fournir l’empreinte digitale pour le certificat généré par Tableau Server, soit de copier le fichier<b> server.crt</b> sur l’ordinateur du Serveur Resource Monitoring Tool. Si vous choisissez de copier le fichier certificat, vous n’avez pas à fournir l’empreinte digitale. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server/fr-ca/ssl_config_direct_cx.htm" class="xref">Configurer Postgres SSL pour autoriser les connexions directes depuis les clients</a>.</td></tr></tbody></table>

**Exemple :** `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account> --gateway-url <Tableau Server Gateway URL> --version <Tableau Server version>`

## rmtadmin data-access

**Remarque :** Ajouté dans la version 2022.3

Active ou désactive l’accès à la base de données PostgreSQL. Remarque : L’accès à la base de données PostgreSQL est requis à partir de la version 2022.3 pour que Resource Monitoring Tool collecte avec succès toutes les données de surveillance de Tableau Server.

**Cette commande ne fonctionne que sur le Serveur RMT**

**Remarque :** la base de données PostgreSQL doit être redémarrée pour que cette configuration prenne effet..

### Synopsis

`rmtadmin data-access [positional parameter][options] [global option]`

### Paramètre de position

mode

Obligatoire. Le mode qui doit être utilisé pour l’accès aux données à distance à la base de données PostgreSQL. Les valeurs doivent être l’une des suivantes : _Aucun_, _Lecture seule_, _Admin_. Lorsqu’il est défini sur _Aucun_, l’accès aux données est désactivé. Lecture seule et Admin spécifient le compte utilisateur à utiliser pour accéder à la base de données.

### Options

\--

**Exemple :**

`rmtadmin data-access ReadOnly`

`rmtadmin restart --db`

## rmtadmin delete-env

**Remarque :** Ajouté dans la version 2021.2

Supprime un environnement spécifique et toutes les données qui ont été collectées pour cet environnement. Supprime également l’information de connexion et de topologie sur l’instance de Tableau Server que l’environnement surveille et annule l’enregistrement de tous les Agents Resource Monitoring Tool.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin delete-env [positional parameter][options] [global option]`

### Paramètre de position

env

Obligatoire. Il s’agit de l’identifiant généré par le système. Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment** . Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.

### Options

\--confirm

Facultatif. Confirmez que vous souhaitez supprimer l’environnement. Si vous ne fournissez pas cette option, vous serez invité à confirmer.

\--skip-agent-disconnect

Facultatif. Ignore la déconnexion de l’agent et poursuit le désenregistrement de l’agent. Utilisez cette option si vous pensez que l’Agent est inaccessible, par exemple, si le nœud Tableau Server a été supprimé ou que l’Agent a été désinstallé de ce nœud.

**Exemple :** `rmtadmin delete-env <myenvironmentidentifier>`

## rmtadmin delete-env-data

Supprime définitivement toutes les données relatives à Tableau Server collectées pour un environnement spécifique. L’information de configuration de l’environnement, de Tableau Server et d’enregistrement d’Agent ne seront pas supprimés.

Cette commande est utile pour effacer toutes les données existantes dans un environnement sans supprimer l’environnement lui-même. Après la suppression des données existantes, les nouvelles données envoyées par les agents continueront à être traitées.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin delete-env-data [positional parameter][option][global option]`

### Paramètre de position

env

L’identifiant pour lequel les données doivent être supprimées. Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment** . Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.

### Option

\--confirm

Facultatif. Confirmez que vous souhaitez supprimer les données d’environnement. Si vous ne fournissez pas cette option, vous serez invité à confirmer.

**Exemple :** `rmtadmin delete-env-data <myenvironmentidentifier>`

## rmtadmin delete-server

**Remarque :** Ajouté dans la version 2021.2

Supprime l’information de configuration du nœud Tableau Server de l’environnement, annule l’enregistrement de l’Agent sur ce nœud et supprime toutes les données de surveillance collectées spécifiques à ce nœud.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin delete-server [options][global option]`

### Options

\--env

Obligatoire. L’identifiant de l’environnement auquel le nœud Tableau Server est connecté. Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment** . Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.

\--hostname

Obligatoire pour supprimer l’information sur un ou plusieurs nœuds connectés à l’environnement et si **\--all** n’est pas spécifié.

Il s’agit du nom de machine du nœud Tableau Server. Utilisez des virgules pour séparer plusieurs valeurs si vous spécifiez plusieurs noms d’hôte.

\--all

Facultatif, mais obligatoire si **\--hostname** n’est pas spécifié.

Supprime l’information de tous les nœuds Tableau Server connectés à l’environnement.

\--skip-agent-disconnect

Facultatif. Ignore la déconnexion de l’agent et poursuit le désenregistrement de l’agent. Utilisez cette option si l’Agent est inaccessible, par exemple si le nœud a été supprimé de Tableau Server ou que l’Agent a été désinstallé de ce nœud.

\--confirm

Confirmez que vous souhaitez supprimer toute l’information sur le nœud Tableau Server. Si vous ne fournissez pas cette option, vous serez invité à confirmer.

**Exemple :** `rmtadmin delete-server --hostname=<machine name of the Tableau Server node>`

## rmtadmin delete-server-data

**Remarque :** Ajouté dans la version 2021.2

Supprime les données collectées à partir d’un ou de plusieurs nœuds Tableau Server. Les données supprimées ne concernent que les nœuds spécifiés. Si vous spécifiez _all_, toutes les données collectées à partir de tous les nœuds seront supprimées. La configuration de l’environnement, l’information de Tableau Server et les enregistrements d’Agent ne seront pas supprimés.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin delete-server-data [options][global option]`

### Options

\--env

Obligatoire. L’identifiant de l’environnement auquel le nœud Tableau Server est connecté. Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment** . Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.

\--hostname

Obligatoire pour supprimer l’information sur un ou plusieurs nœuds connectés à l’environnement et si **\--all** n’est pas spécifié.

Il s’agit du nom de machine du nœud Tableau Server. Utilisez des virgules pour séparer plusieurs valeurs si vous spécifiez plusieurs noms d’hôte.

\--all

Facultatif, mais obligatoire si **\--hostname** n’est pas spécifié.

Supprime les données de surveillance pour tous les nœuds Tableau Server connectés à l’environnement.

\--confirm

Confirmez que vous souhaitez supprimer toutes les données de surveillance des nœuds Tableau Server. Si vous ne fournissez pas cette option, vous serez invité à confirmer.

**Exemple :** `rmtadmin delete-server-data --env=<myenvironmentidentifier> --all`

## rmtadmin delete-user

**Remarque :** ajouté dans la version 2024.2.

Supprime le compte utilisateur avec le nom d’utilisateur donné, s’il existe.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin delete-user [options][global option]`

### Options

\--username

Le nom d’utilisateur du compte utilisateur à supprimer

**Exemple :**

rmtadmin delete-user --username=<username> 

## Annulation de l’enregistrement du rmtadmin

**Remarque :** Ajouté dans la version 2021.2

Annule l’enregistrement de l’Agent de l’environnement. Les données de surveillance de ce nœud ne seront plus collectées. Les données existantes resteront et ne seront pas supprimées.

**Cette commande fonctionne seulement lorsqu’elle est exécutée sur l’Agent RMT. Exécutez cette fonction sur l’agent dont vous souhaitez annuler l’enregistrement.**

### Synopsis

`rmtadmin deregister [options]`

### Options

\--confirm

Facultatif. Confirmez que vous souhaitez annuler l’enregistrement de l’agent. Cela contourne l’invite de confirmation.

\--ignore- master-errors

Facultatif. Ignore toutes les erreurs qui se produisent pendant la communication avec le serveur RTM lors de ce processus.

**Exemple :** `rmtadmin deregister --confirm`

## rmtadmin deregister-agent

**Remarque :** Ajouté dans la version 2021.2

Annule l’enregistrement de l’Agent spécifié de l’environnement. Les données de surveillance de ce nœud ne seront plus collectées. Les données existantes resteront et ne seront pas supprimées.

**Cette commande fonctionne seulement lorsqu’elle est exécutée sur le serveur RMT.**

### Synopsis

`rmtadmin deregister-agent [options][global option]`

### Options

\--env

Obligatoire si **\--key** n’est pas spécifié.

Il s’agit de l’identifiant de l’environnement dans lequel l’Agent est actuellement enregistré. Il s’agit de l’identifiant généré par le système. Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment** . Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.

\--key

Facultatif si **\--env** est spécifié.

Il s’agit de la clé de l’Agent. Utilisez des virgules pour séparer plusieurs valeurs. Vous pouvez obtenir les valeurs des clés en exécutant la commande [rmtadmin agents](#rmtadmin_agents).

\--hostname

Facultatif. Nom de la machine du nœud Tableau Server où l’Agent est installé. Utilisez des virgules pour séparer plusieurs valeurs.

\--all

Facultatif. Utilisez cette option pour annuler l’enregistrement des Agents sur tous les nœuds.

\--ignore-agent-errors

Facultatif. Ignore toutes les erreurs qui se produisent s’il est impossible d’établir une connexion avec les Agents pendant ce processus.

\--skip-agent-disconnect

Facultatif. Ignore la déconnexion de l’Agent et continue avec le désenregistrement de l’Agent. Utilisez cette option si vous pensez que l’Agent est inaccessible, par exemple si le nœud a été supprimé de Tableau Server ou que l’Agent a été désinstallé de ce nœud.

\--confirm

Facultatif. Confirmez que vous souhaitez désenregistrer les Agents. Si vous ne fournissez pas cette option, vous serez invité à confirmer.

**Exemple :** `rmtadmin deregister-agent --env=<myenvironmentidentifier> --all`

## rmtadmin environments

**Remarque :** Ajouté dans la version 2021.2

Répertorie tous les environnements sur le Serveur Resource Monitoring Tool.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin environments [global option]`

## rmtadmin get

Obtient la valeur actuelle d’une clé de configuration spécifiée.

Cette commande peut être utilisée à la fois sur le Serveur RMT et l’Agent.

### Synopsis

`rmtadmin get <config.key> [global option]`

### Paramètre de position

key

Nom de la clé de configuration.

**Exemple :** `rmtadmin get db:database`

### Clés de configuration prises en charge

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Clé</th><th>Type de données</th><th>S’applique à</th><th>DEFAULT</th><th>Description</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booléen</td><td>Serveur RMT</td><td>FALSE</td><td>Si TRUE, la création d’un utilisateur avec le mode d’authentification locale n’est pas autorisée. Ajouté dans la version&nbsp;2024.2</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booléen</td><td>Serveur RMT</td><td>FALSE</td><td>Si TRUE, la gestion des utilisateurs à partir de l’interface utilisateur n’est pas autorisée. Ajouté dans la version&nbsp;2024.2</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Entier</td><td>Serveur RMT</td><td>100000</td><td>Nombre maximal de lignes supprimées par lot lors des opérations de nettoyage PostgreSQL. Ajouté dans la version 2025.3.4</td></tr><tr class="even"><td><code>db:database</code></td><td>Chaîne</td><td>Serveur RMT</td><td>tabrmtdb</td><td>Nom de la base de données PostgreSQL utilisée par RMT.</td></tr><tr class="even"><td><code>db:readOnlyUsername</code></td><td>Chaîne</td><td>Serveur RMT</td><td>readonly</td><td>Nom d’utilisateur d’un compte utilisateur PostgreSQL qui dispose uniquement d’un accès en lecture seule aux données RMT.</td></tr><tr class="even"><td><code>db:readOnlyPassword</code></td><td>Chaîne</td><td>Serveur RMT</td><td>Généré par le programme d’installation.</td><td>Mot de passe de l’utilisateur en lecture seule PostgreSQL.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booléen</td><td>Serveur RMT</td><td>TRUE</td><td>Lorsque la valeur est TRUE (par défaut), la fonctionnalité antiverrouillage de domaine est activée. Ajouté dans la version&nbsp;2025.1.1. Cette fonctionnalité vous permet de configurer RMT pour bloquer toute tentative de connexion avant que le domaine ne soit verrouillé.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Entier</td><td>Serveur RMT</td><td>600</td><td>Durée pendant laquelle toutes les tentatives de connexion à Tableau Server seront limitées avant une nouvelle tentative de connexion. Ajouté dans la version&nbsp;2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Entier</td><td>Serveur RMT</td><td>3</td><td>Seuil du nombre de tentatives de connexion infructueuses consécutives à Tableau Server avant que l’antiverrouillage de domaine soit activé. Ajouté dans la version&nbsp;2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Chaîne</td><td>Serveur RMT et Agent</td><td>S.O.</td><td>Nom de l’hôte dans le certificat à utiliser lors de la connexion à RabbitMQ via TLS.</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booléen</td><td>Serveur RMT et Agent</td><td>FALSE</td><td>Activer/désactiver la connexion TLS à RabbitMQ.</td></tr><tr class="even"><td><code>mq:port</code></td><td>Entier</td><td>Serveur RMT et Agent</td><td>5672</td><td>Numéro de port hôte RabbitMQ.</td></tr><tr class="even"><td><code>mq:virtualHost</code></td><td>Chaîne</td><td>Serveur RMT et Agent</td><td>tabrmt</td><td>Connexion au Serveur RMT ou à l’Agent. Pour l’Agent, vous pouvez modifier ce paramètre en enregistrant l’Agent avec un fichier bootstrap. Pour le Serveur RMT, la valeur est gérée par le programme d’installation.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Chaîne</td><td>Serveur RMT</td><td>&nbsp;</td><td>Afficher un en-tête de réponse personnalisé précis.<p>Pour plus d’informations, consultez la section <a href="https://help.tableau.com/current/server/fr-ca/rmt-response-headers.htm" class="xref">En-têtes de réponse (RMT) Tableau Resource Monitoring Tool</a>.</p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Chaîne</td><td>Serveur RMT</td><td>&nbsp;</td><td>Afficher tous les en-têtes de réponse personnalisés.<p>Pour plus d’informations, consultez la section <a href="https://help.tableau.com/current/server/fr-ca/rmt-response-headers.htm" class="xref">En-têtes de réponse (RMT) Tableau Resource Monitoring Tool</a>.</p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booléen</td><td>Agent</td><td>TRUE</td><td>Activer/désactiver l’interface Web de l’Agent.</td></tr></tbody></table>

Utilisez la commande [set](#heading--set) pour afficher la valeur actuelle de la configuration.

## rmtadmin get-user

**Remarque :** ajouté dans la version 2024.2.

Répertorie les détails du compte utilisateur pour le nom d’utilisateur donné si le compte utilisateur existe. Les détails comprennent le nom d’utilisateur, le mode d’authentification et les privilèges de rôle.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin get-user [options][global option]`

### Options

\--username

Le nom d’utilisateur du compte utilisateur.

**Exemple :**

rmtadmin get-user --username=<username> 

## rmtadmin help

Affiche l’aide générale concernant l’interface de ligne de commande et les commandes disponibles.

**Cette commande peut être utilisée à la fois sur le Serveur RMT et l’Agent.**

### Synopsis

`rmtadmin help`

Afficher les informations d’aide et d’utilisation pour une commande spécifique :

**Cette commande peut être utilisée à la fois sur le Serveur RMT et l’Agent.**

`rmtadmin help [command]`

## rmtadmin master-setup

Configure le Serveur RMT avec des options spécifiées. Utilisé à la fois lors des configurations d’installation et de post-installation.

### Synopsis

`rmtadmin master-setup [options][global option]`

Les options de configuration sont énumérées ci-dessous :

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Option</th><th>Obligatoire?</th><th>Par défaut</th><th>Description</th></tr></thead><tbody><tr><td>--admin-password</td><td><p>Oui (requis pour l’installation initiale seulement)</p><p>Le mot de passe peut être inclus dans la ligne de commande ou fournir un fichier avec le mot de passe à utiliser. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.</p></td><td>S.O.</td><td>Mot de passe de l’utilisateur administrateur.</td></tr><tr><td>--admin-password-file</td><td><p>Oui (requis pour l’installation initiale seulement)</p><p>Le mot de passe peut être inclus dans la ligne de commande ou fournir un fichier avec le mot de passe à utiliser. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.</p></td><td>S.O.</td><td>Mot de passe de l’utilisateur administrateur.</td></tr><tr><td>--admin-username</td><td>Non</td><td>admin</td><td>Nom d’utilisateur de l’utilisateur administrateur.</td></tr><tr><td>--skip-admin-creation<p><strong>Ajouté&nbsp;:</strong>&nbsp;version&nbsp;2020.4.0</p><p><strong>Retiré&nbsp;:</strong>&nbsp;version&nbsp;2022.3.0</p></td><td><p>Non</p><p>Cette option doit être utilisée uniquement lorsque vous faites des mises à jour de configuration après l’installation.</p><p>Dans les versions où cette option n’est pas valide (2020.4.0 à 2022.2.x), si cette option n’est pas utilisée lors des mises à jour de configuration après l’installation, la commande échouera et aucune mise à jour ne sera effectuée.</p><p>Dans les versions&nbsp;2022.3.0 et ultérieures, la commande crée l’administrateur si nécessaire.</p></td><td>False</td><td><p>Ignorer la création de l’utilisateur administrateur et du mot de passe.</p></td></tr><tr><td>--http-port</td><td>Non</td><td>80</td><td>&nbsp;</td></tr><tr><td>--require-https</td><td>Non</td><td>False</td><td>Rediriger le trafic http vers HTTPS.</td></tr><tr><td>--https-certificate-mode</td><td>Non</td><td><p>’Default’</p><p>Options disponibles&nbsp;:</p><ul><li>Par défaut</li><li>Magasin (Windows uniquement)</li><li>Local</li></ul></td><td><p>Type de recherche de certificat à effectuer pour le certificat HTTPS.</p><p><b>Par défaut&nbsp;:</b> ce mode utilise le certificat auto-signé par défaut fourni par le programme d’installation.</p><p><b>Magasin&nbsp;:</b> Ce mode vous permet d’entrer l’empreinte numérique d’un certificat dans le magasin de certificats Windows.</p><p><b>Local&nbsp;:</b> ce mode vous permet de spécifier un certificat basé sur un fichier dans le dossier<b> config</b>.</p></td></tr><tr><td>--https-certificate-store-thumbprint</td><td>Non</td><td>Null</td><td>Certificat HTTPS hash/thumbprint à rechercher en mode certificat ‘store’.</td></tr><tr><td>--https-certificate-local-name</td><td>Non</td><td><p>Null</p><p>Remarque&nbsp;: en l’absence de spécification, <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> est installé avec un certificat auto-signé et utilisera ce certificat pour les communications HTTPS.</p></td><td>Nom du fichier de certificat HTTPS.</td></tr><tr><td>--https-certificate-local-password</td><td>Non</td><td>Null</td><td>Mot de passe à utiliser pour le certificat HTTPS.</td></tr><tr><td>--https-certificate-local-password-file</td><td>Non</td><td>Null</td><td>Chemin du fichier contenant le mot de passe à utiliser pour le certificat HTTPS.</td></tr><tr><td>--confirm</td><td>Non</td><td>Invite de confirmation.</td><td>Confirme le redémarrage du Serveur RMT.</td></tr><tr><td>--host</td><td><p>Non</p><p class="note"><b>Remarque&nbsp;:</b> nous déconseillons de modifier cette valeur.</p></td><td>Valeur de configuration actuelle ou nom de la machine.</td><td>URL préférée pour accéder au serveur Resource Monitoring Tool. Le serveur écoutera tous les adresses IP quel que soit le nom d’hôte.</td></tr><tr><td>--db-config=external</td><td>Non</td><td>Aucun.<br>Ceci n’est utilisé que lorsque le référentiel est configuré en dehors de RMT Server.</td><td>Utilisez-le pour configurer RMT Server afin qu’il utilise un référentiel externe. Vous n’avez pas besoin de le spécifier si vous souhaitez que la base de données PostgreSQL soit installée localement.</td></tr><tr><td>--db-server</td><td>Non</td><td>Valeur de configuration actuelle ou par défaut du programme d’installation.</td><td><p>Il s’agit du nom du serveur pour la base de données PostgreSQL qui est installée avec <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Si vous utilisez un référentiel externe hébergé sur AWS RDS, il doit s’agir du nom de l’instance RDS.</p></td></tr><tr><td><p>--db-ssl-mode</p><p>Version&nbsp;:&nbsp;Ajouté dans la version&nbsp;2023.1.0</p></td><td>Non</td><td><code>Prefer</code></td><td><p>Cela détermine le chiffrage SSL/TLS de la connexion à la base de données PostgreSQL qui est installée avec <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Les options sont <code>Prefer </code> (par défaut), <code>VerifyCA</code>, et <code>VerifyFull</code>. Pour plus d’information, consultez la <a href="https://www.npgsql.org/doc/security.html?tabs=tabid-1#encryption-ssltls" target="_blank">Documentation Npgsql</a>.</p></td></tr><tr><td>--db-port</td><td>Non</td><td>Valeur de configuration actuelle ou par défaut du programme d’installation.</td><td>Numéro de port pour le serveur de données.</td></tr><tr><td>--db-username</td><td>Non</td><td>Valeur de configuration actuelle ou par défaut du programme d’installation.</td><td><p>Nom d’utilisateur utilisé pour la connexion à la base de données PostgreSQL installée avec <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Si vous utilisez un référentiel externe hébergé sur AWS RDS, il doit s’agir de «&nbsp;postgres&nbsp;».</p></td></tr><tr><td>--db-password</td><td>Non</td><td>Valeur de configuration actuelle ou par défaut du programme d’installation.</td><td><p>Mot de passe pour le compte utilisateur utilisé pour se connecter à la base de données PostgreSQL qui est installée avec <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Si vous utilisez un référentiel externe hébergé sur AWS RDS, il s’agit du mot de passe utilisateur que vous avez créé lors de la création de l’instance RDS.</p></td></tr><tr><td>--mq-config=external</td><td>Non</td><td>Aucun <br>Cette option n’est spécifiée que lorsque le service de messagerie est hébergé à l’extérieur de RMT Server.</td><td>Cette option configure RMT Server pour utiliser un service de messagerie Rabbit MQ externe.</td></tr><tr><td>--mq-server</td><td>Non</td><td>Valeur de configuration actuelle ou par défaut du programme d’installation.</td><td>Nom du serveur de file d’attente de message.</td></tr><tr><td>--mq-port</td><td>Non</td><td>Valeur de configuration actuelle ou par défaut du programme d’installation.</td><td>Port de file d’attente de message.</td></tr><tr><td>--mq-vhost</td><td>Non</td><td>Valeur de configuration actuelle ou par défaut du programme d’installation.</td><td>Hôte virtuel de file d’attente de message.</td></tr><tr><td>--mq-username</td><td>Non</td><td>Valeur de configuration actuelle ou par défaut du programme d’installation.</td><td>Nom d’utilisateur utilisé pour se connecter à la file d’attente de messages.</td></tr><tr><td>--mq-password</td><td>Non</td><td>Valeur de configuration actuelle ou par défaut du programme d’installation.</td><td>Mot de passe du compte utilisateur utilisé pour se connecter à la file d’attente de messages.</td></tr><tr><td>--mq-enable-tls</td><td>Non</td><td>Valeur de configuration actuelle ou <b>false</b>.</td><td>Nécessite une connexion TLS pour se connecter à la file d’attente de messages.</td></tr><tr><td>--mq-tls-certificate-host</td><td>Non</td><td>Valeur de configuration actuelle ou <b>null</b>.</td><td>Nom canonique du serveur de file d’attente de message. Doit correspondre au nom sur le certificat.</td></tr><tr><td>--password-salt</td><td>Non</td><td>Aléatoire</td><td><p>Valeur salt globale utilisée pour hacher le mot de passe.</p><p>S’applique aux comptes utilisateur locaux créés dans <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-length</td><td>Non</td><td>Valeur de configuration actuelle ou <b>10</b>.</td><td><p>Longueur minimale pour le mot de passe.</p><p>S’applique aux comptes utilisateur locaux créés dans <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-numeric</td><td>Non</td><td>Valeur de configuration actuelle ou <b>1</b>.</td><td><p>Nombre minimum requis de caractères numériques dans le mot de passe.</p><p>S’applique aux comptes utilisateur locaux créés dans <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-special</td><td>Non</td><td>Valeur de configuration actuelle ou <b>1</b>.</td><td><p>Le nombre minimum de caractères spéciaux requis dans le mot de passe.</p><p>S’applique aux comptes utilisateur locaux créés dans <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-latin</td><td>Non</td><td>Valeur de configuration actuelle ou <b>5</b>.</td><td><p>Nombre minimum requis de caractères latins dans le mot de passe.</p><p>S’applique aux comptes utilisateur locaux créés dans <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-require-mixed-case</td><td>Non</td><td>Valeur de configuration actuelle ou <b>true</b>.</td><td><p>Requiert des caractères à casse mixte dans les mots de passe.</p><p>S’applique aux comptes utilisateur locaux créés dans <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--auth-timeout-minutes</td><td>Non</td><td>Valeur de configuration actuelle ou <b>240</b>.</td><td>Le nombre de minutes avant l’expiration de l’authentification utilisateur pour la session.</td></tr><tr><td>--auth-sliding-expiration</td><td>Non</td><td>Configuration actuelle ou <b>true</b>.</td><td>Indique s’il faut ou non réinitialiser le délai d’expiration d’authentification avec l’activité de l’utilisateur.</td></tr></tbody></table>

**Exemples :**

**Pour spécifier le mot de passe admin :** `rmtadmin master-setup --admin-password=<password> --skip-admin-creation`

**Pour mettre à jour le port après l’installation :** `rmtadmin master-setup --http-port=8000 --skip-admin-creation`

## rmtadmin passwd

Réinitialise le mot de passe d’un compte utilisateur Resource Monitoring Tool spécifique.

Cette commande ne fonctionne que sur le Serveur RMT.

### Synopsis

`rmtadmin passwd [positional parameter][global option]`

### Paramètre de position

username

Nom de l’utilisateur pour lequel vous souhaitez modifier le mot de passe.

**Exemple :** `rmtadmin passwd <username>`

## rmtadmin query

Exécute une requête SQL brute sur la base de données Resource Monitoring Tool et enregistre les résultats dans un fichier de sortie.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin query [positional parameter][options] [global option]`

### Paramètre de position

sql

Texte de commande SQL à exécuter. Vous pouvez fournir plusieurs commandes SQL. Pour utiliser un fichier avec les commandes SQL, utilisez **@** comme préfixe au nom du fichier.

### Options

\--outfile=VALUE

Nom du fichier zip dont vous souhaitez produire les résultats de la requête. Le paramètre par défaut est _queryresults.zip_

\--force

Remplace le fichier existant.

\--timeout=VALUE

délai d’attente pour la requête. Spécifiez-le en quelques secondes

\--commit

Valide les modifications apportées par la commande SQL à la base de données. Par défaut, la commande SQL est exécutée en tant que transaction, mais est restaurée à la fin.

**Exemple :** `rmtadmin query <SQLCommand> --outfile=<path and the output file name>`

## rmtadmin register

**Remarque :** Ajouté dans la version 2020.2

Enregistre l’Agent à l’aide d’un fichier bootstrap. Le fichier d’amorçage peut être téléchargé à l’aide de la commande [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file).

Cette commande ne peut être utilisée que sur l’Agent et doit être exécutée sur la machine où vous souhaitez installer l’Agent.

### Synopsis

`rmtadmin register [options][positional parameter] [global option]`

### Paramètre de position

bootstrap

Chemin d’accès du fichier, y compris le nom du fichier bootstrap.

### Options

\--username

Obligatoire. Nom de l’utilisateur admin créé lors de l’installation du Serveur RMT.

\--password

Obligatoire. Mot de passe du compte utilisateur.

\--password-file

Chemin comprenant le nom de fichier qui contient l’information de mot de passe. Le mot de passe peut être inclus dans la ligne de commande ou dans un fichier contenant le mot de passe. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.

\--server-name

Nom du nœud où l’Agent est en cours d’installation. Par défaut, il s’agit du nom de l’ordinateur si aucun nom n’est spécifié.

\--server-description

Description personnalisée du serveur.

**Exemple :** `rmtadmin register <bootstrap file name and path> --server-name=<server name>`

## rmtadmin restart

Redémarre les applications Resource Monitoring Tool. Si la commande est exécutée à partir de la machine sur laquelle le Serveur RMT est installé, elle redémarre l’application Serveur RMT. Lorsqu’elle est exécutée sur un nœud sur lequel l’agent est installé, elle redémarre uniquement l’application de l’Agent sur ce nœud particulier.

Cette commande peut être exécutée à la fois depuis le Serveur RMT et l’Agent.

**Remarque :** Le serveur RMT ne prend pas en charge les redémarrages d’agents à distance. L’option `--agent` fonctionne uniquement localement sur un nœud d’agent. Si vous avez plusieurs agents, vous devez exécuter `rmtadmin restart --agent` (ou `rmtadmin restart`) directement sur chaque machine hôte d’agent.

### Synopsis

`rmtadmin restart [options] [global option]`

### Options

Si aucune option n’est spécifiée, la commande agit comme si `-all` était utilisé :

**Serveur RMT :**

\--all

Redémarre tous les services.

Redémarre le Serveur RMT.

\--mq

Redémarre le service de file d’attente de messages.

\--db

Redémarre le service de base de données.

**Agent :**

\--agent

Redémarre le service Agent en cours d’exécution sur la machine.

**Exemple :** `rmtadmin restart --db`

## rmtadmin rotate-mq-certificate

Fait pivoter le certificat client de la file d’attente des messages de l’agent sur l’ordinateur de l’agent. Exécutez cette commande après avoir exécuté `rmtadmin rotate-mq-certificate` sur l’ordinateur Server.

Cette commande peut être exécutée depuis l’agent RMT.

### Synopsis

`rmtadmin rotate-mq-certificate [options] [positional parameter]`

### Paramètre de position

bootstrap

Chemin d’accès du fichier, y compris le nom du fichier bootstrap.

### Options

\--username

Obligatoire. Nom d’utilisateur du serveur principal.

\--password

Obligatoire. Mot de passe du compte utilisateur du serveur principal.

\--password-file

Chemin comprenant le nom de fichier qui contient l’information de mot de passe du serveur principal. Le mot de passe peut être inclus dans la ligne de commande ou dans un fichier contenant le mot de passe. Si aucun des deux n’est fourni, vous serez invité à saisir un mot de passe.

\--confirm-restart

Confirme le redémarrage du service et contourne l’invite de confirmation.

## rmtadmin rotate-mq-certificates

Fait pivoter les certificats clients et la file d’attente des messages sur l’ordinateur Server.

Cette commande doit être exécutée depuis le serveur RMT.

### Synopsis

`rmtadmin rotate-mq-certificates [options]`

### Options

\--confirm-restart

Confirme le redémarrage du service et contourne l’invite de confirmation.

## rmtadmin servers

**Remarque :** Ajouté dans la version 2021.2

Répertorie tous les nœuds Tableau Server dans tous les environnements ou dans un environnement spécifique.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin servers [positional parameter][global option]`

### Paramètre de position

env

Facultatif. Spécifiez l’identifiant de l’environnement pour obtenir une liste des nœuds Tableau Server enregistrés dans cet environnement. Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment** . Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.

## rmtadmin service-setup

**Remarque :** Ajouté dans la version 2021.4. Utilisé pour installer ou mettre à jour les identifiants de l’utilisateur pour les services de Resource Monitoring Tool, y compris le serveur RMT, l’agent, Rabbit MQ et la base de données PostgreSQL. Ceci est utile pour mettre à jour l’information de service après l’installation.

**Cette commande fonctionne à la fois sur le serveur RMT et l’agent Installé sous Windows.**

### Synopsis

`rmtadmin service-setup [positional parameter][options][global option]`

### Paramètre de position

Il faut spécifier au moins une des valeurs suivantes :

tous

Met à jour tous les services disponibles. Peut être exécuté à la fois sur RMT et Agent. Lorsqu’il est exécuté sur un nœud Tableau Server, met à jour l’agent sur ce nœud.

master

Met à jour le serveur RMT.

agent

Met à jour l’agent. Ne peut être exécuté que sur l’agent (nœud Tableau Server).

db

Met à jour le service de base de données. Ne peut être exécuté que sur le serveur RMT.

mq

Met à jour le service de file d’attente de messages. Ne peut être exécuté que sur le serveur RMT.

### Options

\--confirm

Facultatif. Confirmez que vous souhaitez effectuer des mises à jour. Peut être exécuté à la fois sur RMT et Agent. Lorsqu’il est exécuté sur un nœud Tableau Server, met à jour l’agent sur ce nœud.

\--user-type

Requis pour le serveur RMT et l’agent. Type de compte utilisé pour exécuter le serveur ou l’agent RMT. Les valeurs autorisées sont :

- Compte virtuel (serveur RMT uniquement)
- network-service
- local-system
- local-service
- nom d’utilisateur (nom d’utilisateur du compte d’utilisateur local ou de domaine)

\--username

Spécifie le nom d’utilisateur du compte. Obligatoire si vous utilisez un compte d’utilisateur local ou de domaine.

\--password

Spécifie le mot de passe du compte. Obligatoire si vous utilisez un compte d’utilisateur local ou de domaine.

\--password-file

Facultatif. Chemin d’accès à l’emplacement du fichier, y compris le nom du fichier dans lequel l’information de mot de passe est stockée.

\--append-permissions

Facultatif. Ajoute de nouvelles autorisations. Utilisez ceci si vous ne souhaitez pas écraser les autorisations existantes.

## rmtadmin set

Définit la valeur actuelle d’une clé de configuration spécifiée.

**Cette commande fonctionne à la fois sur le Serveur RMT et l’Agent.**

### Synopsis

`rmtadmin set [positional parameter] [global option]`

### Paramètres de position

key

Clé de configuration dont vous souhaitez modifier la valeur.

valeur

\--master

Nouvelle valeur que vous souhaitez utiliser.

**Exemple :** `rmtadmin set mq:port <port number>` où mq :port est la clé et <port number> est la valeur.

### Clés de configuration prises en charge

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Clé</th><th>Type de données</th><th>S’applique à</th><th>DEFAULT</th><th>Description</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booléen</td><td>Serveur RMT</td><td>FALSE</td><td>En définissant cette option sur VRAI, la création d’un utilisateur avec le mode d’authentification local n’est pas autorisée. Ajouté dans la version&nbsp;2024.2</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booléen</td><td>Serveur RMT</td><td>FALSE</td><td>En définissant cette option sur VRAI, la gestion des utilisateurs à partir de l’interface utilisateur n’est pas autorisée. Ajouté dans la version&nbsp;2024.2</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Entier</td><td>Serveur RMT</td><td>100000</td><td>Nombre maximal de lignes supprimées par lot pendant les opérations de nettoyage PostgreSQL. Augmentez cette valeur pour accélérer le nettoyage de la base de données si votre base de données dispose d’une installation très volumineuse contenant des centaines de milliers ou des millions de lignes obsolètes. Ajouté dans la version&nbsp;2025.3.4.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booléen</td><td>Serveur RMT</td><td>TRUE</td><td>Lorsque la valeur est TRUE (par défaut), la fonctionnalité antiverrouillage de domaine est activée. Ajouté dans la version&nbsp;2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Entier</td><td>Serveur RMT</td><td>600</td><td>Durée pendant laquelle toutes les tentatives de connexion à Tableau Server seront limitées avant une nouvelle tentative de connexion. Ajouté dans la version&nbsp;2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Entier</td><td>Serveur RMT</td><td>3</td><td>Seuil du nombre de tentatives de connexion infructueuses consécutives à Tableau Server avant que l’antiverrouillage de domaine soit activé. Ajouté dans la version&nbsp;2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Chaîne</td><td>Serveur RMT et Agent</td><td>S.O.</td><td>Nom de l’hôte dans le certificat à utiliser lors de la connexion à RabbitMQ via TLS</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booléen</td><td>Serveur RMT et Agent</td><td>FALSE</td><td>Activer/désactiver la connexion TLS à RabbitMQ</td></tr><tr class="even"><td><code>mq:port</code></td><td>Entier</td><td>Serveur RMT et Agent</td><td>5672</td><td>Numéro de port hôte RabbitMQ.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Chaîne</td><td>Serveur RMT</td><td>&nbsp;</td><td>Définir la valeur d’un en-tête de réponse personnalisé précis.<p>Pour plus d’informations, consultez la section <a href="https://help.tableau.com/current/server/fr-ca/rmt-response-headers.htm" class="xref">En-têtes de réponse (RMT) Tableau Resource Monitoring Tool</a>.</p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Chaîne</td><td>Serveur RMT</td><td>&nbsp;</td><td>Définir les valeurs de plusieurs en-têtes de réponse personnalisés.<p>Pour plus d’informations, consultez la section <a href="https://help.tableau.com/current/server/fr-ca/rmt-response-headers.htm" class="xref">En-têtes de réponse (RMT) Tableau Resource Monitoring Tool</a>.</p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booléen</td><td>Agent</td><td>TRUE</td><td>Activer/désactiver l’interface Web de l’Agent.</td></tr></tbody></table>

### Options

\--backup

Crée une sauvegarde du fichier de configuration avant d’apporter des modifications.

Utilisez la commande [get](#heading--get) pour afficher la valeur actuelle de la configuration.

## rmtadmin start

Démarre les services Resource Monitoring Tool. En cas d’exécution sur le Serveur RMT, la commande démarre le Serveur RMT uniquement. Lorsque vous l’exécutez sur un Agent, elle démarre l’Agent sur l’ordinateur d’où vous exécutez la commande.

Cette commande fonctionne à la fois sur le Serveur RMT et l’Agent

### Synopsis

`rmtadmin start [options] [global option]`

### Options

Au moins une option doit être spécifiée :

**Serveur RMT :**

\--all

Démarre les services.

\--master

Démarre le Serveur RMT.

\--mq

Démarre le service de file d’attente de messages.

\--db

Démarre le service de base de données.

**Agent :**

\--agent

Démarre le service Agent en cours d’exécution sur la machine.

**Exemple :** `rmtadmin start --all`

## rmtadmin status

Vérifie l’état de l’application et les services en cours d’utilisation sur l’ordinateur où vous exécutez cette commande. Pour le Serveur RMT, le rapport d’état confirme que le Serveur RMT est connecté à la base de données et à la file d’attente de messages. Pour les Agents, le rapport d’état confirme que l’Agent est connecté au Serveur RMT.

**Cette commande peut être exécutée à la fois sur le Serveur RMT et l’Agent.**

Cette commande renvoie ce qui suit :

- État de l’application (en cours d’exécution ou non)
- État de la licence
- Connexion MQ
- Détails de la file d’attente
- Mémoire utilisée
- Espace disque utilisé
- Version de Tableau Server sur l’ordinateur
- Topologie de processus de Tableau Server qui est stockée dans le fichier de configuration de l’Agent.

À partir de la version 2024.2.0, lorsqu’elle est exécutée sur le serveur RMT, la commande renvoie :

- Avertissement d’utilisation de l’espace disque si les tables de messagerie de la base de données locale utilisent plus d’espace que le seuil d’avertissement (4 Go). Pour plus d’informations, voir [Résoudre les problèmes liés aux avertissements d’utilisation de l’espace disque des tables de messagerie](https://help.tableau.com/current/server/fr-ca/rmt-troubleshoot-messaging-table-disk-usage-warning.htm)

### Synopsis

`rmtadmin status [global option]`

## rmtadmin stop

Arrête les services Resource Monitoring Tool. En cas d’exécution sur le Serveur RMT, la commande arrête uniquement le Serveur RMT. En cas d’exécution sur un ordinateur où l’Agent est installé, la commande arrête uniquement l’Agent sur cet ordinateur.

**Cette commande peut être exécutée à la fois sur le Serveur RMT et l’Agent.**

### Synopsis

`rmtadmin stop [options] [global option]`

### Options

Au moins une option doit être spécifiée :

**Serveur RMT :**

\--all

Arrête tous les services.

\--master

Arrête le Serveur RMT.

\--mq

Arrête le service de file d’attente de messages.

\--db

Arrête le service de base de données.

**Agent :**

\--agent

Arrête le service d’Agent en cours d’exécution sur la machine.

**Exemple :** `rmtadmin stop --db`

## rmtadmin test-env

**Remarque :** Ajouté dans la version 2021.2

Teste les différents points de connexion entre Resource Monitoring Tool et Tableau Server. Cela inclut le test de la connexion au référentiel Tableau Server, des connexions API Tableau Server et des fonctionnalités Advanced Management.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin test-env [positional parameter][global option]`

### Paramètre de position

\--env

Facultatif. L’identifiant de l’environnement que le Resource Monitoring Tool surveille Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment** . Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.

\--force

Facultatif. Utilisez cette option pour mettre à jour la ligne de base immédiatement même si les données disponibles sont insuffisantes. Par défaut, la commande attendra 50 chargements réussis pour calculer la ligne de base

## rmtadmin update-baseline

**Remarque :** Ajouté dans la version 2021.4

Met à jour la ligne de base pour tous les chargements de vue. La ligne de base est le 95e centile de 50 temps de chargement initiaux réussis pour une vue.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin update-baseline [options][global option]`

### Options

env

Obligatoire. Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à **Admin** >**Environments** **\>****Edit Environment** . Sur cette page, dans la section **Environment Details**, vous verrez l’identifiant de l’environnement.

## rmtadmin update-env

**Remarque :** Ajouté dans la version 2021.2

Met à jour les paramètres de l’environnement.

**Cette commande ne fonctionne que sur le Serveur RMT.**

### Synopsis

`rmtadmin update-env [options][global option]`

### Options

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col style="width: 234px;"></colgroup><thead><tr><th>Option</th><th>Obligatoire?</th><th>Description</th></tr></thead><tbody><tr><td>--non-interactive</td><td><p>Non</p><p></p></td><td>Désactive toutes les invites interactives.</td></tr><tr><td>--no-test</td><td><p>Non</p><p></p></td><td>Désactive le test des connexions à l’API et au référentiel.</td></tr><tr><td>--name</td><td>Oui</td><td>Nom de l’environnement.</td></tr><tr><td>--id</td><td>Non</td><td>Identifiant de l’environnement utilisé dans les URL de l’interface Web. <p>Il s’agit de l’identifiant généré par le système. Vous pouvez le trouver en accédant à <b>Admin</b> &gt;<b>Environments</b> <b>&gt;</b><b>Edit Environment</b> . Sur cette page, dans la section <b>Environment Details</b>, vous verrez l’identifiant de l’environnement.</p></td></tr><tr><td>--gateway-url</td><td><p>Non</p><p>&nbsp;</p></td><td><p>URL utilisée pour accéder à la passerelle Tableau Server.</p></td></tr><tr><td>--version</td><td>Non</td><td>Version de Tableau Server que cet environnement surveillera.</td></tr><tr><td>--api-username</td><td>Non</td><td>Nom d’utilisateur du compte utilisé pour se connecter aux API de Tableau Server. Le compte utilisateur doit être un administrateur Tableau Server ayant accès à tous les sites Tableau Server.</td></tr><tr><td>--api-password</td><td>Non</td><td><p>Mot de passe du compte utilisateur de l’API Tableau Server utilisé pour se connecter aux API Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>Non</td><td>Chemin d’accès au fichier contenant le mot de passe du compte utilisateur de l’API Tableau Server.</td></tr><tr><td>--repository-server</td><td>Non</td><td>Il s’agit du nom du serveur pour la base de données PostgreSQL qui est installée avec <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td></tr><tr><td>--repository-port</td><td>Non</td><td>Numéro de port de la base de données du référentiel Tableau Server.</td></tr><tr><td>--repository-username</td><td>Non</td><td><p>Nom d’utilisateur utilisé pour la connexion à la base de données PostgreSQL installée avec le référentiel Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accède directement à la base de données du référentiel Tableau&nbsp;Server pour des raisons de performances. Pour que cela fonctionne, l’accès au référentiel doit être activé, avec un mot de passe défini pour l’utilisateur de la base de données <b>readonly</b>. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server/fr-ca/perf_collect_server_repo.htm#Get" class="xref">Activer l’accès au référentiel Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Non</td><td><p>Mot de passe pour le compte utilisateur utilisé pour se connecter à la base de données PostgreSQL qui est installée avec Tableau&nbsp;Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accède directement à la base de données du référentiel Tableau&nbsp;Server pour des raisons de performances. Pour que cela fonctionne, l’accès au référentiel doit être activé, avec un mot de passe défini pour l’utilisateur de la base de données <b>readonly</b>. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server/fr-ca/perf_collect_server_repo.htm#Get" class="xref">Activer l’accès au référentiel Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Non</td><td>Chemin comprenant le nom de fichier où le mot de passe du compte utilisateur utilisé pour se connecter à la base de données PostgreSQL qui est installée avec Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Non</p></td><td><p>Mode SSL du référentiel Tableau Server&nbsp;:</p><p><b>Préférez</b> SSL ou <b>Exigez</b> SSL pour configurer les connexions SSL au référentiel Tableau.</p><p><b>Désactivez</b> pour ne jamais utiliser SSL lors des connexions au référentiel Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Non</p></td><td>Lors de la configuration de Tableau Server PostgreSQL pour autoriser les connexions directes, Tableau Server crée un certificat et des clés. Vous pouvez choisir soit de fournir l’empreinte digitale pour le certificat généré par Tableau Server, soit de copier le fichier<b> server.crt</b> sur l’ordinateur du Serveur Resource Monitoring Tool. Si vous choisissez de copier le fichier certificat, vous n’avez pas à fournir l’empreinte digitale. Pour plus d’information, consultez <a href="https://help.tableau.com/current/server/fr-ca/ssl_config_direct_cx.htm" class="xref">Configurer Postgres SSL pour autoriser les connexions directes depuis les clients</a>.</td></tr></tbody></table>

**Exemple :** `rmtadmin update-env --name=<new name>`

## rmtadmin users

Affiche la liste des comptes utilisateur Resource Monitoring Tool.

Cette commande ne fonctionne que sur le Serveur RMT.

### Synopsis

`rmtadmin users`

## rmtadmin version

Affiche l’information de version actuelle du Serveur RMT en cas d’exécution sur le Serveur RMT. Affiche l’information de version actuelle de l’Agent installé sur l’ordinateur depuis lequel vous exécutez la commande.

**Cette commande peut être exécutée à la fois sur le Serveur RMT et l’Agent.**

### Synopsis

`rmtadmin version`

## rmtadmin ziplogs

Crée un fichier archive ZIP contenant les fichiers journaux Resource Monitoring Tool.

**Cette commande fonctionne à la fois sur le Serveur RMT et l’Agent, mais inclut uniquement les fichiers journaux de l’application sur laquelle la commande est exécutée.**

### Synopsis

`rmtadmin ziplogs [positional parameter] [option] [global option]`

### Paramètre de position

filename

Nom du fichier zip de sortie. Le nom par défaut est log.zip si aucun nom n’est fourni.

### Option

\--force

Remplace le fichier existant.

**Exemple :** `rmtadmin ziplogs <zip file name> --force`

## Option globale

\--help

Affiche l’aide de la commande.