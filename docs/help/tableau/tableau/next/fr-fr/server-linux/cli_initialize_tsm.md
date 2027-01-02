---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28b6f306e68babd78a90ba80b6c62e1ff07bacc8895790b5736914642e806611
title: tsm initialize
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/cli_initialize_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/cli_initialize_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a22dec38f559856d6410cb47616cc766452b2fc034a86d10c948b230e17718c
description: Reference for the tsm initialize command to initialize Tableau Server after applying changes.
---
[Passer au contenu principal](#main-content)

# tsm initialize

Vous pouvez utiliser la commande `tsm initialize` pour initialiser Tableau Server.

**Remarque :** vous devez appliquer ou ignorer les modifications avant d’exécuter `tsm initialize` sinon l’initialisation échouera. Appliquez les modifications en attente à l’aide de la commande `[tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/fr-fr/cli_pending-changes.htm#pending-changes-apply)`. Utilisez la commande `[tsm pending-changes discard](https://help.tableau.com/v0.0/server-linux/fr-fr/cli_pending-changes.htm#pending-changes-discard)` pour ignorer les modifications en attente que vous ne souhaitez pas appliquer

### Synopsis

`tsm initialize [options] [global options]`

### Options

\-r,--start-server

Facultatif. Laissez le serveur en activité une fois l’initialisation terminée.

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