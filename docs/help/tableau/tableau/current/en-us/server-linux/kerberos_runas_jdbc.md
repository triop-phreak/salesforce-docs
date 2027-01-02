---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8818182c69f6735c497daa40e71d10a775074112cdd10569dc9aec80a1fe996
title: Enable Kerberos Run As Authentication for JDBC Connectors
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 688158993844d0f8a0981c985f1e3f41b0749faf1b618e215a5883bca98e2fb1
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

Both native and JDBC-based connectors use the same configuration on Tableau Server on Linux. To configure Run As authentication see [Enable Kerberos Service Account Access](https://help.tableau.com/current/server-linux/en-us/kerberos_runas_linux.htm).