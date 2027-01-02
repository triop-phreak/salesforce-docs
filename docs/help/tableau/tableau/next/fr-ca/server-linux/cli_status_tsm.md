---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d901370bbb988e909bc604c8e0761a2da67362065580966006a3402e8d785e1
title: tsm status
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/cli_status_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/cli_status_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d45a2a03a0279e517388087314ac9c34bd91e562886a79e4822705a4a41489a
description: Reference for the tsm status command to display the status of Tableau Server services and nodes.
---
[Passer au contenu principal](#main-content)

# tsm status

Vous pouvez utiliser la commande `tsm status` pour afficher l’état de Tableau Server et des services individuels (processus) qui s’exécutent dans le cadre de Tableau Server.

### Synopsis

`tsm status [global options]`

### Options

\-v, --verbose

Facultatif.

Affichez l’état de chaque nœud du groupement Tableau Server.

`tsm status` retournera l’un des quatre états potentiels pour un nœud Tableau Server :

- `RUNNING` : le nœud s’exécute sans états d’erreur pour un quelconque service ou processus.
- `DEGRADED` : le nœud s’exécute avec un ou plusieurs services principaux (tels que le référentiel) dans un état d’erreur. Si vous avez une seule instance du service de messagerie et qu’elle échoue, Tableau Server fonctionnera toujours, mais à l’état « Dégradé », et les messages d’événement risquent d’être perdus. Pour plus d’informations, consultez [Service de messagerie Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-ca/server_process_messaging_service.htm).
- `ERROR` : tous les services ou processus principaux sont dans un état d’erreur sur le nœud.
- `STOPPED` : le nœud est arrêté, sans état d’erreur.

Lors de l’exécution de `tsm status` avec l’option `--verbose`, TSM retourne un état pour chaque service individuel (processus). Les messages d’état possibles incluent :

- `is running` : le service est en cours d’exécution.
- `status is unavailable`  : impossible de déterminer l’état (par exemple quand les services démarrent).
- `is in a degraded state` : le service s’exécute, mais retourne des erreurs. Cet état indique que le service n’a pas réussi à s’installer correctement, n’a pas été configuré ou a échoué d’une manière ou d’une autre.
- `is in an error state` : le service s’exécute, mais retourne des erreurs. Cet état indique que le service n’a pas pu s’installer correctement, ou n’a pas été configuré.
- `is synchronizing` : le processus du stockage de fichiers se synchronise avec une autre instance du stockage de fichiers.
- `is decommissioning`  : le processus du stockage de fichiers est en train d’être désactivé.
- `is running (Active Repository)` : le référentiel actif est en cours d’exécution. Il s’agit de l’état attendu.
- `is running (Passive Repository)` : le référentiel passif est en cours d’exécution. Il s’agit de l’état attendu lorsqu’il y a deux référentiels configurés.
- `is stopped` : le service est arrêté. Cela ne signifie pas qu’un service est dans un état d’erreur ou de problème. Certains services ne s’exécutent qu’en cas de nécessité (le service de maintenance de la base de données, par exemple).

## Options globales

\-h, --help

Facultatif.

Affichez l’aide de la commande.

\-p, --password <password>

Requis, en même temps que `-u` ou `--username` si aucune session n’est active.

Spécifiez le mot de passe de l’utilisateur spécifié dans `-u` ou `--username`.

Si le mot de passe inclut des espaces ou des caractères spéciaux, mettez-le entre guillemets :

`--password 'my password'`

\-s, --serveur https://<hostname>:8850</hostname>

Facultatif.

Utilisez l’adresse spécifiée pour Tableau Services Manager. L’URL doit commencer par `https`, inclure le port 8850 et utiliser le nom de serveur, et non l’adresse IP. Par exemple, `https://<tsm_hostname>:8850`. Si aucun serveur n’est spécifié, `https://<localhost | dnsname>:8850` est présupposé.

\--trust-admin-controller-cert

Facultatif.

Utilisez cet indicateur pour approuver le certificat auto-signé sur le contrôleur TSM. Pour plus d’informations sur les connexions d’approbation de certificat et d’interface en ligne de commande, reportez-vous à la rubrique [Connexion des clients TSM](https://help.tableau.com/v0.0/server-linux/fr-ca/tsm_overview.htm#Connecti).

\-u, --username <user>

Requis si aucune session n’est active, en même temps que `-p` ou `--password`.

Spécifiez un compte utilisateur. Si vous n’incluez pas cette option, la commande s’exécute à l’aide des informations d’identification avec lesquelles vous vous êtes connecté.