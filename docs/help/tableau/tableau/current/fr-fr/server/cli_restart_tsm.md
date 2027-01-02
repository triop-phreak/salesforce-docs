---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a613bba1ba7c47c52e360a033acc94409b3730e21fcca77a1c0bb6aa5c82865c
title: tsm restart
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server/fr-fr/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9df309fee6d821ee31187c155c24894e70951805f83a8983e43dfca0eef3dc9f
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[Passer au contenu principal](#main-content)

# tsm restart

Vous pouvez utiliser la commande `tsm restart` pour redémarrer Tableau Server. La commande arrête le serveur si nécessaire, puis le démarre.

### Synopsis

`tsm restart [global options]`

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

Utilisez cet indicateur pour approuver le certificat auto-signé sur le contrôleur TSM. Pour plus d’informations sur les connexions d’approbation de certificat et d’interface en ligne de commande, reportez-vous à la rubrique [Connexion des clients TSM](https://help.tableau.com/current/server/fr-fr/tsm_overview.htm#Connecti).

\-u, --username <user>

Requis si aucune session n’est active, en même temps que `-p` ou `--password`.

Spécifiez un compte utilisateur. Si vous n’incluez pas cette option, la commande s’exécute à l’aide des informations d’identification avec lesquelles vous vous êtes connecté.