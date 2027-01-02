---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 399e79dd31b2f7698a3a2a012effd7961d3f196d64a43664c643d8fbf6c19a6f
title: Activer l’authentification Kerberos Exécuter en tant que pour les connecteurs JDBC
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 769d959f5de8a19b1b881923b7be7d44f3f4709a64552ca0b810703ace5a9902
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Activer l’authentification Kerberos Exécuter en tant que pour les connecteurs JDBC

Depuis la version 2020.2, Tableau Server prend en charge l’authentification Kerberos pour les connecteurs JDBC.

Vous pouvez configurer Tableau Server de manière à utiliser un compte de service Kerberos pour accéder à une base de données. Dans ce scénario, Tableau Server se connecte à des bases de données avec un compte de service (également appelé « Compte Exécuter en tant que service »). Ce scénario est appelé « Authentification Exécuter en tant que »

Pour utiliser l’authentification « Exécuter en tant que » sur Tableau Server, vous devez d’abord créer un classeur ou une source de données dans Tableau Desktop qui utilise l’authentification intégrée. Lorsque vous publiez sur Tableau Server, vous obtenez l’accès à l’option d’authentification Exécuter en tant que. Lors de la création d’une source de données avec la création Web, l’authentification Exécuter en tant que est l’opération par défaut si vous sélectionnez l’authentification intégrée.

## Sources de données prises en charge

Tableau prend en charge la délégation JDBC avec les sources de données suivantes :

- Oracle
- PostgreSQL

Les connecteurs natifs et ceux basés sur JDBC utilisent la même configuration sur Tableau Server sous Linux. Pour configurer l’authentification Exécuter en tant que, consultez [Activer l’accès au compte de service Kerberos](https://help.tableau.com/current/server-linux/fr-ca/kerberos_runas_linux.htm).