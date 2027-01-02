---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f256ca78023ea53a927ea54323978e7838c3df56d4c2a270bb11006b17ff73c5
title: Configurer des paramètres de connexion à des sources de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/fr-ca/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da6a3e4110d1e176f51da6b50ab311a848e1c0d6b4724d63b1d04d5913b2b38d
description: Configure data source connection settings for Windows-authenticated data.
---
[Passer au contenu principal](#main-content)

# Configurer des paramètres de connexion à des sources de données

Pour authentifier automatiquement vos utilisateurs lorsque le classeur auquel ils accèdent se connecte à une source de données en direct authentifiée par Windows, configurez votre connexion de données Tableau avec l’option Utiliser l’authentification Windows sélectionnée :

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Authentification Windows</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">Nom d’utilisateur et mot de passe</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">S’authentifie à l’aide du compte de service Exécuter en tant qu’utilisateur</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">Tous les utilisateurs Tableau Server sont invités à spécifier des informations de base de données.</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/current/server/fr-ca/Img/auth1.png" style="text-align: left;" alt="Une boîte de dialogue avec des champs vides pour se connecter à un serveur Microsoft SQL Server afin de s’authentifier."></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/current/server/fr-ca/Img/auth2.png" style="text-align: left;" alt="Une boîte de dialogue avec un nom d’utilisateur et un mot de passe saisis pour se connecter à un serveur Microsoft SQL Server afin de s’authentifier."></td></tr></tbody></table>

Il est important de comprendre comment le compte Exécuter en tant que service accède aux données pour le compte des utilisateurs de votre entreprise. Dans certains cas, les utilisateurs peuvent accéder par inadvertance à des données pour lesquelles leurs comptes utilisateur ne sont pas explicitement autorisés. Avant d’autoriser les utilisateurs à accéder aux données avec le compte Exécuter en tant service, consultez [Accès aux données avec le compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-ca/runas_access.htm).