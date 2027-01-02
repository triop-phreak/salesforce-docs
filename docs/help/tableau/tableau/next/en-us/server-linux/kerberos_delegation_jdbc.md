---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b041c4fe3483f7726de9367b941bcd6dab09cafb05872dd30dd640af2dc1b2bb
title: Enable Kerberos Delegation for JDBC Connectors
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63866e7d9f961622c0ccdae1da7e02c36cf8f4470d6a9e41aef314d3aa920522
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[Skip to main content](#main-content)

# Enable Kerberos Delegation for JDBC Connectors

As of version 2020.2, Tableau Server supports Kerberos delegation for JDBC connectors.

Kerberos delegation enables Tableau Server to use the Kerberos credentials of the viewer of a workbook or view to execute a query on behalf of the viewer. This is useful in the following situations:

- You need to know who is accessing the data (the viewer's name will appear in the access logs for the data source).
- Your data source has row-level security, where different users have access to different rows.

## Supported data sources

Tableau supports JDBC Kerberos RunAs authentication with the following data sources:

- Oracle
- PostgreSQL

Both native and JDBC-based connectors use the same configuration on Tableau Server on Linux. See [Enable Kerberos Delegation](https://help.tableau.com/v0.0/server-linux/en-us/kerberos_delegation.htm).