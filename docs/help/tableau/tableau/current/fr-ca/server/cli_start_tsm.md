---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e38ad61af08944c98b4e4da018254f91d98f7d289323904af1def6c212f1bb21
title: tsm start
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/cli_start_tsm.md
canonical_url: https://help.tableau.com/current/server/fr-ca/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 449bca390ef2a7dce8f274bb89779764ae9caada40695fc21a00c58eaa4a9d83
description: Reference for the tsm start command to start Tableau Server.
---
[Passer au contenu principal](#main-content)

# tsm start

Vous pouvez utiliser la commande `tsm start` pour démarrer Tableau Server. Si le serveur est déjà en cours d’exécution, cette commande ne fait rien.

### Synopsis

`tsm start [option][global options]`

### Option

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

`--password "my password"`

\-s, --serveur https://<hostname>:8850</hostname>

Facultatif.

Utilisez l’adresse spécifiée pour Tableau Services Manager. L’URL doit commencer par `https`, inclure le port 8850 et utiliser le nom de serveur, et non l’adresse IP. Par exemple, `https://<tsm_hostname>:8850`. Si aucun serveur n’est spécifié, `https://<localhost | dnsname>:8850` est présupposé.

\--trust-admin-controller-cert

Facultatif.

Utilisez cet indicateur pour approuver le certificat auto-signé sur le contrôleur TSM. Pour plus d’informations sur les connexions d’approbation de certificat et d’interface en ligne de commande, reportez-vous à la rubrique [Connexion des clients TSM](https://help.tableau.com/current/server/fr-ca/tsm_overview.htm#Connecti).

\-u, --username <user>

Requis si aucune session n’est active, en même temps que `-p` ou `--password`.

Spécifiez un compte utilisateur. Si vous n’incluez pas cette option, la commande s’exécute à l’aide des informations d’identification avec lesquelles vous vous êtes connecté.