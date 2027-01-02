---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23071e84fd5f4021e70546f114ed4b184e5353f0665c323f93e13be04d9016b7
title: tsm register
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5766085f6ab5babf9db233f39b45a459c6a132f984cdab797fe5f76a5345c5c0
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

Le fichier d’enregistrement contient les champs suivants.

`first_name`

Prénom de la personne qui enregistre Tableau Server.

`last_name`

Nom de famille de la personne qui enregistre Tableau Server.

`phone`

Numéro de téléphone de la personne-ressource pour cet enregistrement.

`email`

Adresse de courriel de la personne-ressource pour cet enregistrement.

`company`

Nom de l’organisation qui enregistre Tableau Server.

`industry`

Secteur d’activité de l’organisation.

`company_employees`

Nombre d’employés au sein de l’organisation.

`department`

Service de la personne qui enregistre Tableau Server au sein de l’organisation.

`title`

Titre du poste de la personne qui enregistre Tableau Server.

`city`

Ville où l’organisation ou la personne qui effectue l’enregistrement est située.

`state`

État ou province où se trouve l’organisation ou la personne qui effectue l’enregistrement.

`zip`

Code postal ou code ZIP où se trouve l’organisation ou la personne qui effectue l’enregistrement.

`country`

Pays où se trouve l’organisation ou la personne qui effectue l’enregistrement.

`opt_in`

Indique si vous souhaitez recevoir des communications marketing de la part de Tableau. La valeur par défaut est `false` pour de nombreux pays. Les lois spécifiques à chaque pays peuvent affecter la valeur par défaut de ce champ. Pour plus d’informations, consultez [Informations de confidentialité](https://www.salesforce.com/ap/company/privacy/) sur le site Web de Salesforce.

`eula`

Confirme que vous acceptez le contrat de licence de l’utilisateur final (CLUF). La valeur par défaut est `accept`. Vous devez accepter le CLUF pour utiliser Tableau Server. En cas de refus, vous ne pourrez pas exécuter Tableau Server.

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