---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c439b810ad8bb112ad5769c9828351bbd2a066889349b3365b10e9ebf098a117
title: Enable Kerberos Delegation for JDBC Connectors
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f36ee08ea944479752bce59b838407a1b87c6fb983e8158a3ad0feda905be4d4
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

Both native and JDBC-based connectors use the same configuration on Tableau Server on Linux. See [Enable Kerberos Delegation](https://help.tableau.com/current/server-linux/en-us/kerberos_delegation.htm).