---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f13060b0aa6fcfff0fc31ab43cc47a6f12243e3d96c99799528b6e657b4adaf6
title: Use Tableau Connected Apps for Application Integration
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 017eb5781f1ee34f0958f82ade2c66fd2893950c9ea05af52cc50880c0dcd035
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Skip to main content](#main-content)

# Use Tableau Connected Apps for Application Integration

Beginning with Tableau Server 2022.1, Tableau-connected apps enable a seamless and secure authentication experience by facilitating an explicit trust relationship between your Tableau Server site and external applications where Tableau content is embedded. , Tableau connected apps extended their capabilities to support REST API authorisation. And as of October 2023, REST API authorisation using connected apps is respected by the Tableau Metadata API. As of February 2025, REST API authorisation using connected apps is respected by the Tableau VizQL Data Service.

**Note:** Tableau-connected apps and Salesforce-connected apps are different and offer different functionality. Today, Tableau-connected apps are optimised for embedding Tableau views and metrics in external applications and used to authorise access to the Tableau REST API. (In October 2023, Tableau retired the ability to embed metrics in Tableau Cloud and Tableau Server version 2023.3.).

There are two types of connected apps you can configure: direct trust or OAuth 2.0 trust.

### Direct trust

Using _direct trust_, you can:

- Restrict access to which content can be embedded and where that content can be embedded
- Provide users with the ability to access embedded content using single sign-on (SSO) without having to integrate with an identity provider (IdP)
- Provide users with the ability to authenticate directly from your external application
- Programmatically authorise access to the Tableau REST API and Tableau Metadata API (starting in Tableau Server October 2023) on users' behalf using JSON Web Token (JWT)
- Programmatically authorise access to the Tableau REST API and Tableau VizQL Data Service (starting in Tableau Server February 2025) on users’ behalf using JSON Web Token (JWT)
- Scope Tableau REST API capabilities users or applications can perform
- Enable additional features like:
    - Dynamic group membership using assertions (beginning in Tableau Server 2024.2)
    - User attribute functions (beginning in Tableau Server 2025.1)
    - External tokens for SCIM (beginning in Tableau Server 2025.3)

For more information about this connected app type, see [Configure Connected Apps with Direct Trust](https://help.tableau.com/current/server-linux/en-gb/connected_apps_direct.htm).

### OAuth 2.0 trust

Using _OAuth 2.0 trust_, you can:

- Restrict access to which content can be embedded and where that content can be embedded
- Provide users the ability to access embedded content using single sign-on (SSO) through your identity provider (IdP)
- Provide access using standard OAuth 2.0 standard protocol
- Programmatically authorise access to Tableau REST API and the Metadata API (starting in Tableau Server October 2023) on users' behalf
- Programmatically authorise access to Tableau REST API and the VizQL Data Service (starting in Tableau Server February 2025) on users’ behalf
- Scope Tableau REST API capabilities users or applications can perform
- Enable additional features like:
    - Dynamic group membership using assertions (beginning in Tableau Server 2024.2)
    - User attribute functions (beginning in Tableau Server 2025.1)
    - External tokens for SCIM (beginning in Tableau Server 2025.3)

For more information about this connected app type, see [Configure Connected Apps with OAuth 2.0 Trust](https://help.tableau.com/current/server-linux/en-gb/connected_apps_eas.htm).

## Other articles in this section