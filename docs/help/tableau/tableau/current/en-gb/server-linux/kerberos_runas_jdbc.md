---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a38fc8832f032441f9b10bc62edde5effd9c83cd669fd85d693454d40ecf886
title: Enable Kerberos Run As Authentication for JDBC Connectors
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4d8735878c209a37724a9499f98027f006ec035de78c7de69e93ac786a5a9f0
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[Skip to main content](#main-content)

# Enable Kerberos Run As Authentication for JDBC Connectors

As of version 2020.2, Tableau Server supports Kerberos authentication for JDBC connectors.

You can configure Tableau Server to use a Kerberos service account to access a database. In this scenario, Tableau Server connects to databases with a service account, also referred to as a "Run As service account". This scenario is referred to as "Run As authentication"

To use Run As authentication on Tableau Server you must first create a workbook or datasource in Tableau Desktop that uses integrated authentication. When you publish to Tableau Server you will get the option to use Run As authentication. When creating a datasource with Web Authoring, Run As authentication is the default operation if you select integrated authentication.

## Supported data sources

Tableau supports JDBC Kerberos delegation with the following data sources:

- Oracle
- PostgreSQL

Both native and JDBC-based connectors use the same configuration on Tableau Server on Linux. To configure Run As authentication see [Enable Kerberos Service Account Access](https://help.tableau.com/current/server-linux/en-gb/kerberos_runas_linux.htm).