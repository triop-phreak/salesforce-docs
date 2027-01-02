---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0be7982db0a06613bc0f89249b399c4c41fc3ba30881c5d09416790f704a6595
title: tsm logout
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/cli_logout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 308faa53a41daa2d25549c74475f36cb3b8dd07837a5d324460de7e5f8b9e773
description: Reference for the tsm logout command to log out of Tableau Services Manager.
---
[Passer au contenu principal](#main-content)

# tsm logout

Vous pouvez utiliser la commande `tsm logout` pour vous déconnecter de Tableau Services Manager (TSM).

### Synopsis

`tsm logout [global options]`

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