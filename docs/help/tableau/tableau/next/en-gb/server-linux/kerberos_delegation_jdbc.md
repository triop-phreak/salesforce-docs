---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 757ab6a974d8e565a1578e3782dc04c914fef65308f6619fe40239047a0c7d8f
title: Enable Kerberos Delegation for JDBC Connectors
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9d10a45296a24dbe9cf37c38efb6b6a951711e2960e86bb07859e4522d3846b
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

Both native and JDBC-based connectors use the same configuration on Tableau Server on Linux. See [Enable Kerberos Delegation](https://help.tableau.com/v0.0/server-linux/en-gb/kerberos_delegation.htm).