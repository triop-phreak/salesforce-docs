---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d324c71b46dbc67733c9067ee35675c297f66c016b494eed20f07c62b0c53d0d
title: SAML
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/saml.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c56ee9077fd274294db68a14fc5e6e78f440e62755478f3b8ae8203e76de81c
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Skip to main content](#main-content)

# SAML

SAML (Security Assertion Markup Language) is an XML standard that allows secure web domains to exchange user authentication and authorization data. You can configure Tableau Server to use an external identity provider (IdP) to authenticate users over SAML 2.0. No user credentials are stored with Tableau, and using SAML enables you to add Tableau to your organization’s single sign-on environment.

You can use SAML server wide, or you can configure sites individually. Here’s an overview of those options:

- **Server-wide SAML authentication**. A single SAML IdP application handles authentication for all Tableau Server users. Use this option if your server has only the Default site, as it is unnecessary to configure site specific SAML in this case. You may also use Server-wide SAML in multisite environments, but users are limited to a single IdP to across all sites.
- **Server-wide local authentication and site-specific SAML authentication**. In a multi-site environment, users who are not enabled for SAML authentication at the site level can sign in using local authentication.
- **Server-wide SAML authentication and site-specific SAML authentication**. In a multi-site environment, all users authenticate through a SAML IdP configured at the site level, and you specify a server-wide default SAML IdP for users that belong to multiple sites.

If you want to use site-specific SAML, you must configure server-wide SAML before you configure individual sites. Server-side SAML does not need to be enabled for site-specific SAML to function, but it must be configured.

User authentication through SAML does not apply to permissions and authorization for Tableau Server content, such as data sources and workbooks. It also does not control access to underlying data that workbooks and data sources connect to.

**Notes:**

- Tableau Server supports both service provider initiated and IdP initiated SAML in browsers and in the Tableau Mobile app. SAML connections from Tableau Desktop must be service provider initiated.
- Identity pools, which is a tool designed to complement and support additional user provisioning and authentication options you might need in your organization, supports OpenID Connect (OIDC) authentication only. For more information, see [Provision and Authenticate Users Using Identity Pools](https://help.tableau.com/v0.0/server-linux/en-us/identity_pools.htm).

## Authentication overview

The following image shows the steps to authenticate a user with single sign-on in a typical service provider initiated flow:

![Single sign-on through SAML](/tableau/next/en-us/server-linux/en-us/Img/saml_about.png)

1. User navigates to the Tableau Server sign-in page or clicks a published workbook URL.
2. Tableau starts the authentication process by redirecting the client to the configured IdP.
3. The IdP requests the user’s username and password from the user. After the user submits valid credentials, the IdP authenticates the user.
4. The IdP returns the successful authentication in the form of a SAML Response to the client. The client passes the SAML Response to Tableau Server.
5. Tableau Serververifies that the username in the SAML Response matches a licensed user stored in the Tableau Server Repository. If a match is verified, then Tableau Serverresponds to the client with the requested content.

## Other articles in this section