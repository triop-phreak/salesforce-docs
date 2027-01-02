---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff231627d2b4737dd81fe11eeefc5a7267a6d88f4d5774ef7dbfff4abeea2f97
title: tsm restart
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed824b83f05c7c41e3a0f9dfaeac058818befaa315a8d20ea4cdd9fdaf9cdd71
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

`--password 'my password'`

\-s, --serveur https://<hostname>:8850</hostname>

Facultatif.

Utilisez l’adresse spécifiée pour Tableau Services Manager. L’URL doit commencer par `https`, inclure le port 8850 et utiliser le nom de serveur, et non l’adresse IP. Par exemple, `https://<tsm_hostname>:8850`. Si aucun serveur n’est spécifié, `https://<localhost | dnsname>:8850` est présupposé.

\--trust-admin-controller-cert

Facultatif.

Utilisez cet indicateur pour approuver le certificat auto-signé sur le contrôleur TSM. Pour plus d’informations sur les connexions d’approbation de certificat et d’interface en ligne de commande, reportez-vous à la rubrique [Connexion des clients TSM](https://help.tableau.com/current/server-linux/fr-fr/tsm_overview.htm#Connecti).

\-u, --username <user>

Requis si aucune session n’est active, en même temps que `-p` ou `--password`.

Spécifiez un compte utilisateur. Si vous n’incluez pas cette option, la commande s’exécute à l’aide des informations d’identification avec lesquelles vous vous êtes connecté.