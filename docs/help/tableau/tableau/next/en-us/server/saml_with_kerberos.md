---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af839403abc2ff6710b583fe81b7ce6e021fec96a7871200101b843fc7b4aacb
title: Use SAML SSO with Kerberos Database Delegation
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/saml_with_kerberos.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0f8cfd76c4be05229f342ac1a007c6b7651418409f055c7ab25c8e25be773cb
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Skip to main content](#main-content)

# Use SAML SSO with Kerberos Database Delegation

In a Windows Active Directory (AD) environment, you can enable SAML single sign-on (SSO) to Tableau Server, along with Kerberos database delegation. This provides authorized users direct access to Tableau Server, as well as to the underlying data defined in their published workbooks and data sources.

## Overview of the process

![Conceptual image of authentication to Tableau Server via SAML and access to underlying data via Kerberos](/tableau/next/en-us/server/en-us/Img/saml-auth-kerb-db-delegation.png "Conceptual image of SAML working with Kerberos")

In a typical scenario:

1. One of your Tableau analysts publishes a dashboard to Tableau Server. That dashboard contains a connection to a Hadoop cluster, for example, that is configured to accept Kerberos credentials.
    
    Then the workbook publisher sends a link to colleagues for review.
2. When a colleague clicks the link, Tableau Server authenticates the user through the SAML SSO process. Then it looks at the user’s authorization scheme, and if allowed, uses the Tableau Server keytab to accesses the underlying database on behalf of the user. This populates the dashboard with the Hadoop data that the user is authorized to see.

## Configure Tableau Server for SAML with Kerberos

Using SAML with Kerberos works inherently when you complete the processes to enable each separately:

1. Configure Tableau Server for SAML, as described in [Configure Server-Wide SAML](https://help.tableau.com/v0.0/server/en-us/config_saml.htm).
2. Configure Tableau Server and your underlying databases to accept Kerberos credentials, as described in [Enable Kerberos Delegation](https://help.tableau.com/v0.0/server/en-us/kerberos_delegation.htm) and related articles.