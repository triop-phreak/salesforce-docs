---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dfc1a7c48c524693e58147dba4246165774fc2c15b3af1f37dff5fa995cae04
title: Activer l’authentification Kerberos pour les connecteurs JDBC
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1acc2dc1cc2328efd999d5979552c49401074236cbb455bcc369f1922c2823a
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Activer l’authentification Kerberos pour les connecteurs JDBC

Depuis la version 2020.2, Tableau Server prend en charge la délégation Kerberos pour les connecteurs JDBC.

La délégation Kerberos permet à Tableau Server d’utiliser les informations d’identification Kerberos de l’observateur qui visualise un classeur ou une vue pour exécuter une requête au nom de l’observateur. Cette option est utile dans les situations suivantes :

- Vous avez besoin de savoir qui accède aux données (le nom de l’utilisateur de type Viewer figurera dans les fichiers journaux d’accès de la source de données).
- La sécurité de votre source de données s’exerce au niveau ligne. Dans ce cas, des utilisateurs différents accèdent à des lignes différentes.

## Sources de données prises en charge

Tableau prend en charge l’authentification JDBC Kerberos RunAs avec les sources de données suivantes :

- Oracle
- PostgreSQL

Les connecteurs natifs et ceux basés sur JDBC utilisent la même configuration sur Tableau Server sous Linux. Consultez [Activer la délégation Kerberos](https://help.tableau.com/v0.0/server-linux/fr-ca/kerberos_delegation.htm).