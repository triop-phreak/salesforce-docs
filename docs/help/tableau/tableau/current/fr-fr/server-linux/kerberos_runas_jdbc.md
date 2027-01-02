---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f08f4c5ecd8cbeefde758f7ee83c2f8ba970ba0e61f712f7258d5852ba9a54e2
title: Activer l’authentification Kerberos Exécuter en tant que pour les connecteurs JDBC
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caa5ccd20e01900f84b74395c37304bdb5bf371a14f8e24e3365ca0eba810aec
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Activer l’authentification Kerberos Exécuter en tant que pour les connecteurs JDBC

Depuis la version 2020.2, Tableau Server prend en charge l’authentification Kerberos pour les connecteurs JDBC.

Vous pouvez configurer Tableau Server de manière à utiliser un compte de service Kerberos pour accéder à une base de données. Dans ce scénario, Tableau Server se connecte à des bases de données avec un compte de service (également appelé « Compte Exécuter en tant que service »). Ce scénario est appelé « Authentification Exécuter en tant que »

Pour utiliser l’authentification Exécuter en tant que sur Tableau Server, vous devez d’abord créer un classeur ou une source de données dans Tableau Desktop qui utilise l’authentification intégrée. Lorsque vous publiez sur Tableau Server, vous obtenez l’accès à l’option d’authentification Exécuter en tant que. Lors de la création d’une source de données avec la création Web, l’authentification Exécuter en tant que est l’opération par défaut si vous sélectionnez l’authentification intégrée.

## Sources de données prises en charge

Tableau prend en charge la délégation JDBC Kerberos avec les sources de données suivantes :

- Oracle
- PostgreSQL

Les connecteurs natifs et ceux basés sur JDBC utilisent la même configuration sur Tableau Server sous Linux. Pour configurer l’authentification Exécuter en tant que, voir [Activer l’accès au compte de service Kerberos](https://help.tableau.com/current/server-linux/fr-fr/kerberos_runas_linux.htm).