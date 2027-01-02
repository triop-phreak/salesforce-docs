---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc1013b17470e3f6feec5db70730d7be85f7f7971c4ec5777dcbfa521cdcfa5c
title: Enable Kerberos Run As Authentication for JDBC Connectors
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8e4cd4c0d16aba3c3ad44a028c42a867b41e106cfbd666aec7506c3cecfb989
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

Both native and JDBC-based connectors use the same configuration on Tableau Server on Linux. To configure Run As authentication see [Enable Kerberos Service Account Access](https://help.tableau.com/v0.0/server-linux/en-us/kerberos_runas_linux.htm).