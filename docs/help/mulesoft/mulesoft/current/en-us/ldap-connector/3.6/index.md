---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ec279b9c988d7633d75c7fb54fe0d3033a2d1a7a881ec6c20e4f48becd46d2a8
title: LDAP Connector 3.6
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ldap-connector/3.6/index.md
canonical_url: https://docs.mulesoft.com/ldap-connector/3.6/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3cd66f4863c4ac0bf1d36f83d454c9ac3e171a0b6d84f9bb3fbb8ddfeef04a83
description: MuleSoft Documentation Site
products:
  - LDAP Connector
release: "3.6"
latest: false
---
---
product: LDAP Connector
version: 3.6
---

# LDAP Connector 3.6

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Lightweight Directory Access Protocol (LDAP) is a public standard that
facilitates maintenance and access to distributed directories (such as network user privilege
information) over an Internet Protocol (IP) network.

LDAP Connector supports both LDAP over SSL and LDAP over TLS.

Many LDAP servers are included in free-use open source projects and packages. The particulars of
installing, running, and configuring LDAP servers fall outside the scope of this document.

For information about compatibility and fixed issues, see the LDAP Connector Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The LDAP Connector’s API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have:

- Credentials to access an OpenLDAP instance that supports LDAP v3

- Anypoint Platform

- Anypoint Studio version 7.0 or later

## Common Use Cases For the Connector

Common use cases for LDAP Connector include:

- Adding user accounts to Active Directory

  You can add business users to Active Directory groups defined on the base distinguished name (DN).

- Retrieving user attributes

  You can retrieve the basic attributes of a business user such as a user’s e-mail or phone number.

## Connection Types

LDAP connector supports three types of connections:

- Basic

  Communications are not encrypted.

  **Note:** If running in an instance configured with mule.security.model=fips140-2, attempting to
  use a Basic connection will result in an LDAP:SECURITY error.

- SSL

  Communications are encrypted using Secure Sockets Layer (SSL).

- TLS

  Communications are encrypted using Transport Layer Security (TLS).

You can use Basic (username and password) authentication for each of these connection types.

For more information about configuring connection types and authentication, see
[Using Studio to Configure LDAP Connector](https://docs.mulesoft.com/ldap-connector/3.6/ldap-connector-use-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [LDAP Connector Reference](https://docs.mulesoft.com/ldap-connector/3.6/ldap-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
