---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa8ec124ca0ad3fadbedc1d7d589a9a44513d1864ff731b2c1613af5ecb75fb9
title: tsm stop
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cli_stop_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2393c5d1ebb5b04d4e4da80bd27699bb8d1115fe3e1e241577ffe760f137d08c
description: Reference for the tsm stop command to stop Tableau Server.
---
[Passer au contenu principal](#main-content)

# tsm stop

Vous pouvez utiliser la commande `tsm stop` pour arrêter Tableau Server. Si Tableau Server est déjà arrêté, cette commande ne fait rien.

### Synopsis

`tsm stop [option] [global options]`

### Options

\--ignore-node-status <nodeID>

Facultatif.

Ignorer l’état du nœud ou des nœuds spécifiés pour déterminer si le serveur s’est arrêté. Utile si vous supprimez un mauvais nœud. Utilisez une virgule pour séparer plusieurs nœuds.

Par exemple, si les nœuds 2, 3 et 5 ne répondent pas correctement : `tsm stop --ignore-node-status node2,node3,node5`

**Remarque :** option ajoutée dans la version 2020.1

\--request-timeout <timeout in seconds>

Facultatif.

Attendez la durée spécifiée d’exécution de la commande. La valeur par défaut est 1800 (30 minutes).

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

Utilisez cet indicateur pour approuver le certificat auto-signé sur le contrôleur TSM. Pour plus d’informations sur les connexions d’approbation de certificat et d’interface en ligne de commande, reportez-vous à la rubrique [Connexion des clients TSM](https://help.tableau.com/current/server-linux/fr-ca/tsm_overview.htm#Connecti).

\-u, --username <user>

Requis si aucune session n’est active, en même temps que `-p` ou `--password`.

Spécifiez un compte utilisateur. Si vous n’incluez pas cette option, la commande s’exécute à l’aide des informations d’identification avec lesquelles vous vous êtes connecté.