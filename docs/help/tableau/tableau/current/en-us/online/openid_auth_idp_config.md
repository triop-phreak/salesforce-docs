---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c966c084284b45145ad40353062c94aa3d228adaf268110ad701159baf9c813c
title: Configure the Identity Provider for OpenID Connect
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/online/en-us/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a049ad8020aca261900457a6744c65dac45ca31d092de2f7826f16298d54a85
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Skip to main content](#main-content)

# Configure the Identity Provider for OpenID Connect

This topic provides information about configuring an identity provider (IdP) to use OpenID Connect (OIDC) with Tableau Cloud or Tableau Cloud Manager (TCM). This is one step in a multi-step process. The following topics provide information about configuring and using OIDC with Tableau.

1. [OpenID Connect](https://help.tableau.com/current/online/en-us/openid_auth.htm) Overview
2. Configure the Identity Provider for OpenID Connect (you are here)
3. [Configure Tableau Cloud or TCM for OpenID Connect](https://help.tableau.com/current/online/en-us/openid_auth_server_config.htm)

Before you can use OpenID Connect with Tableau Cloud and TCM, you must have an account with an identity provider (IdP) and a project or application with the IdP. When you configure Tableau Cloud and TCM, you will need to be able to provide the following information:

- **Client ID:** This is the identifier that the IdP assigned to your application.
- **Client secret:** This is a token that is used by Tableau to verify the authenticity of the response from the IdP. This value is a secret and should be kept securely.
- **Configuration URL:** This is the URL of the provider configuration discovery document that contains the OpenID provider metadata.

**Note:** Enabling OIDC authentication for TCM requires a separate setup and app integration from Tableau Cloud.

#### Redirect URL

Some IdPs will require a redirect URL for Tableau Cloud site or TCM tenant.

#### Signing algorithm

Tableau Cloud supports RS256 (RSA using SHA-256).