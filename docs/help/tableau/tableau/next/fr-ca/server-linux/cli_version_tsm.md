---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb0b1ff1383840e9183d00981d17b45b5ede7f52bf434420bc88b1fe0317ac61
title: tsm version
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/cli_version_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a54f832b2f5cf94f18aad6f46ff99435aa08a378e33e8c3a3e77f68ab6ff5cc5
description: Reference for the tsm version command to get the versions of TSM and Tableau Server.
---
[Passer au contenu principal](#main-content)

# tsm version

Vous pouvez utiliser la commande `tsm version` pour obtenir la version de TSM et Tableau Server.

### Synopsis

`tsm version [global options]`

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