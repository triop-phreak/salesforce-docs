---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84884a27b535d4c198061235976fd81e4232b80b570c3420245db9127c0a795d
title: tsm register
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1da5cdd58481fd3fb2dd7243514ea7617f211789ecba198b32113a80818f4c8
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[Passer au contenu principal](#main-content)

# tsm register

Vous pouvez utiliser la commande `tsm register` pour enregistrer Tableau Server. Cette commande vous permet d’afficher le modèle du fichier d’enregistrement (en utilisant l’option `--template`) ou d’indiquer le chemin d’accès du fichier d’enregistrement terminé (en utilisant l’option `--file`). Vous devez utiliser l’une de ces deux options lorsque vous appelez la commande `tsm register`.

### Synopsis

`tsm register --template | --file <registration-filename> [global options]`

### Options

\--file <nom fichier-enregistrement>

Obligatoire.

Chemin d’accès du fichier contenant les données d’enregistrement.

\--template

Obligatoire.

Affiche le modèle du fichier d’enregistrement.

### Champs d’enregistrement

Le fichier d’enregistrement contient ces champs.

`first_name`

Prénom de la personne qui enregistre Tableau Server.

`last_name`

Nom de la personne qui enregistre Tableau Server.

`phone`

Numéro de téléphone de la personne de contact pour cet enregistrement.

`email`

Adresse e-mail de la personne de contact pour cet enregistrement.

`company`

Nom de l’organisation qui enregistre Tableau Server.

`industry`

Secteur d’activité de l’organisation.

`company_employees`

Nombre d’employés dans l’organisation.

`department`

Service de la personne qui enregistre Tableau Server au sein de l’organisation.

`title`

Fonction de la personne qui enregistre Tableau Server.

`city`

Ville où se trouve l’organisation ou l’individu effectuant l’enregistrement.

`state`

État ou province où se trouve l’organisation ou l’individu effectuant l’enregistrement.

`zip`

Code postal où se trouve l’organisation ou l’individu effectuant l’enregistrement.

`country`

Pays où se trouve l’organisation ou l’individu effectuant l’enregistrement.

`opt_in`

Indique vos préférences pour la réception de communications marketing de la part de Tableau. La valeur par défaut est `false` pour de nombreux pays. Les lois spécifiques à chaque pays peuvent avoir un impact sur la valeur par défaut de ce champ. Pour plus d’informations, consultez les [Informations de confidentialité](https://www.salesforce.com/ap/company/privacy/) sur le site Web de Salesforce.

`eula`

Confirme que vous acceptez le contrat de licence de l’utilisateur final (CLUF). La valeur par défaut est `accept`. Vous devez accepter le CLUF pour utiliser Tableau Server. Si vous ne l’acceptez pas, vous ne pouvez pas exécuter Tableau Server.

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