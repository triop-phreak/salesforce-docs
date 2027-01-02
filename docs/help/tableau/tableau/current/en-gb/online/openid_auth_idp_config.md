---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fc66ddf16104334f2b45f849d32053de75190432d7fbb0ba345963fa1e30221
title: Configure the Identity Provider for OpenID Connect
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/online/en-gb/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9840925a452a247a78e69d7e976da6c4083f783fef942ce6ea250192932e0287
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Skip to main content](#main-content)

# Configure the Identity Provider for OpenID Connect

This topic provides information about configuring an identity provider (IdP) to use OpenID Connect (OIDC) with Tableau Cloud or Tableau Cloud Manager (TCM). This is one step in a multi-step process. The following topics provide information about configuring and using OIDC with Tableau.

1. [OpenID Connect](https://help.tableau.com/current/online/en-gb/openid_auth.htm) Overview
2. Configure the Identity Provider for OpenID Connect (you are here)
3. [Configure Tableau Cloud or TCM for OpenID Connect](https://help.tableau.com/current/online/en-gb/openid_auth_server_config.htm)

Before you can use OpenID Connect with Tableau Cloud and TCM, you must have an account with an identity provider (IdP) and a project or application with the IdP. When you configure Tableau Cloud and TCM, you will need to be able to provide the following information:

- **Client ID:** This is the identifier that the IdP assigned to your application.
- **Client secret:** This is a token that is used by Tableau to verify the authenticity of the response from the IdP. This value is a secret and should be kept securely.
- **Configuration URL:** This is the URL of the provider configuration discovery document that contains the OpenID provider metadata.

**Note:** Enabling OIDC authentication for TCM requires a separate setup and app integration from Tableau Cloud.

#### Redirect URL

Some IdPs will require a redirect URL for Tableau Cloud site or TCM tenant.

#### Signing algorithm

Tableau Cloud supports RS256 (RSA using SHA-256).