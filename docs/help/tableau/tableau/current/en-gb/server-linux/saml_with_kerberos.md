---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fde14d0b1f66b4de1d14b60d384aaf5b7335b07f644dc058f4579cf1d6b9b43
title: Use SAML SSO with Kerberos Database Delegation
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/saml_with_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0b317bf95eb2adc7d0fcaf77ff149a52512008add1cf661ddcafbb00ba1481d
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Skip to main content](#main-content)

# Use SAML SSO with Kerberos Database Delegation

In a Windows Active Directory (AD) environment, you can enable SAML single sign-on (SSO) to Tableau Server, along with Kerberos database delegation. This provides authorised users direct access to Tableau Server, as well as to the underlying data defined in their published workbooks and data sources.

## Overview of the process

![Conceptual image of authentication to Tableau Server via SAML and access to underlying data via Kerberos](/tableau/current/en-gb/server-linux/en-gb/Img/saml-auth-kerb-db-delegation.png "Conceptual image of SAML working with Kerberos")

In a typical scenario:

1. One of your Tableau analysts publishes a dashboard to Tableau Server. That dashboard contains a connection to a Hadoop cluster, for example, that is configured to accept Kerberos credentials.
    
    Then the workbook publisher sends a link to colleagues for review.
2. When a colleague clicks the link, Tableau Server authenticates the user through the SAML SSO process. Then it looks at the user’s authorisation scheme, and if allowed, uses the Tableau Server keytab to accesses the underlying database on behalf of the user. This populates the dashboard with the Hadoop data that the user is authorised to see.

## Configure Tableau Server for SAML with Kerberos

Using SAML with Kerberos works inherently when you complete the processes to enable each separately:

1. Configure Tableau Server for SAML, as described in [Configure Server-Wide SAML](https://help.tableau.com/current/server-linux/en-gb/config_saml.htm).
2. Configure Tableau Server and your underlying databases to accept Kerberos credentials, as described in [Enable Kerberos Delegation](https://help.tableau.com/current/server-linux/en-gb/kerberos_delegation.htm) and related articles.