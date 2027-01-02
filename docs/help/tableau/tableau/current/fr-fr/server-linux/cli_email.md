---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fd216be1199dc041b7492fd6904ad03fdb4ead5008d99246b7ef59287da1f39
title: tsm email
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/cli_email.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7d7882053a82e9417df66a1f34bcfe634c37c6b5c30cafa3f173274a99b10e5
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[Passer au contenu principal](#main-content)

# tsm email

Utilisez la commande `tsm email` pour afficher et tester votre configuration SMTP.

Pour plus d’informations sur la configuration de SMTP, consultez [Configurer les paramètres SMTP](https://help.tableau.com/current/server-linux/fr-fr/config_smtp.htm).

## tsm email test-smtp-connection

Exécutez cette commande pour tester la connexion STMP. Lors de l’exécution, TSM tente d’établir une connexion avec le serveur SMTP que vous avez configuré pour Tableau Server. TSM renvoie également l’état de la connexion et les détails de la configuration SMTP.

Dans certains cas, la commande retourne un statut faux positif. Par exemple, si votre serveur Postfix SMTP est configuré pour exiger TLS, mais que Tableau Server n’est pas configuré pour TLS, la connexion est établie et TSM signale une connexion réussie. Cependant, dans ce scénario, Postfix rejette le message e-mail après la connexion de TSM.

### Synopsis

`tsm email test-smtp-connection [global options]`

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