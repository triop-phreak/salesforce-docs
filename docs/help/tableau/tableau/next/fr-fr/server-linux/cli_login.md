---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51376580929163ad500d807b193836d4213d455964310f3f9cf2e4511d95b01f
title: tsm login
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/cli_login.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d5e1a4113308a58055f1fddee8c68f3e811e08a75e2c2d38a3f5b85bf1dd0f2
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Passer au contenu principal](#main-content)

# tsm login

Utilisez la commande `tsm login` pour vous connecter à Tableau Services Manager depuis un nœud distant.

Si le compte sous lequel vous êtes connecté appartient au groupe agréé TSM, vous n’avez pas besoin de fournir les informations d’identification pour exécuter des commandes lors de l’exécution de l’interface en ligne de commande TSM localement. Pour plus d’informations, consultez [Authentification avec l’interface en ligne de commande tsm](https://help.tableau.com/v0.0/server-linux/fr-fr/tsm.htm#Authenti).

### Synopsis

`tsm login [global options]`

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

Utilisez cet indicateur pour approuver le certificat auto-signé sur le contrôleur TSM. Pour plus d’informations sur les connexions d’approbation de certificat et d’interface en ligne de commande, reportez-vous à la rubrique [Connexion des clients TSM](https://help.tableau.com/v0.0/server-linux/fr-fr/tsm_overview.htm#Connecti).

\-u, --username <user>

Requis si aucune session n’est active, en même temps que `-p` ou `--password`.

Spécifiez un compte utilisateur. Si vous n’incluez pas cette option, la commande s’exécute à l’aide des informations d’identification avec lesquelles vous vous êtes connecté.