---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e0f82ee9cd00322bc572bba22bf21896070f98885b07f00e690f91a6f7349a1
title: Activer l’authentification Kerberos pour les connecteurs JDBC
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bd727b4c646fb88103591ec6bc86ba17fb1d6cd73109613ba1ddb30c57b5c74
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Activer l’authentification Kerberos pour les connecteurs JDBC

Depuis la version 2020.2, Tableau Server prend en charge la délégation Kerberos pour les connecteurs JDBC.

La délégation Kerberos permet à Tableau Server d’utiliser les informations d’identification Kerberos de l’observateur qui visualise un classeur ou une vue pour exécuter une requête au nom de l’observateur. Cette option est utile dans les situations suivantes :

- Vous avez besoin de savoir qui accède aux données (le nom de l’observateur figurera dans les journaux d’accès de la source de données).
- La sécurité de votre source de données s’exerce au niveau ligne. Dans ce cas, des utilisateurs différents accèdent à des lignes différentes.

## Sources de données prises en charge

Tableau prend en charge l’authentification JDBC Kerberos RunAs avec les sources de données suivantes :

- Oracle
- PostgreSQL

Les connecteurs natifs et ceux basés sur JDBC utilisent la même configuration sur Tableau Server sous Linux. Consultez [Activer la délégation Kerberos](https://help.tableau.com/v0.0/server-linux/fr-fr/kerberos_delegation.htm).