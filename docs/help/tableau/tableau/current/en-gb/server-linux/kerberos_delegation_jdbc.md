---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 891e6d872c112eb71b1d9121312a35be0aeb08db45550eefe4d599ecd697c512
title: Enable Kerberos Delegation for JDBC Connectors
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bae1887eee3b37a299b35ba8fe4cfe6dc7bbd41a1e479efcc5e4b94bd4bb1444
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

Both native and JDBC-based connectors use the same configuration on Tableau Server on Linux. See [Enable Kerberos Delegation](https://help.tableau.com/current/server-linux/en-gb/kerberos_delegation.htm).