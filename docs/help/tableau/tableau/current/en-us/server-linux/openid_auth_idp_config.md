---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e973ecd289b536d789fc6f241b64fa67b792c4003c2eadf8ec87875bc2cc106
title: Configure the Identity Provider for OpenID Connect
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 533f36ea60ba0d2e5663e711f4706cec2230f02788b7baa4243d2c3e34879341
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Skip to main content](#main-content)

# Configure the Identity Provider for OpenID Connect

This topic provides information about configuring an identity provider (IdP) to use OpenID Connect (OIDC) with Tableau Server. This is one step in a multi-step process. The following topics provide information about configuring and using OIDC with Tableau.

1. [OpenID Connect](https://help.tableau.com/current/server-linux/en-us/openid_auth.htm) Overview
2. Configure the Identity Provider for OpenID Connect (you are here)
3. [Configure Tableau Server for OpenID Connect](https://help.tableau.com/current/server-linux/en-us/openid_auth_server_config.htm)
4. [Signing In to Tableau Server Using OpenID Connect](https://help.tableau.com/current/server-linux/en-us/openid_auth_signing_in.htm)

Before you can use OpenID Connect with Tableau Server, you must have an account with an identity provider (IdP) and a project or application with the IdP. When you configure Tableau Server, you will need to be able to provide the following information:

- **Client ID:** This is the identifier that the IdP assigned to your application.
- **Client secret:** This is a token that is used by Tableau to verify the authenticity of the response from the IdP. This value is a secret and should be kept securely.
- **Configuration URL:** This is the URL of the provider configuration discovery document that contains the OpenID provider metadata.

#### Redirect URL

Some IdPs will require a redirect URL for your Tableau Server.

You can manually construct your URL for the IdP using the following syntax:

`<protocol>://<host>/vizportal/api/web/v1/auth/openIdLogin`

For example, `https://tableau.example.com/vizportal/api/web/v1/auth/openIdLogin`.

#### Signing algorithm

Tableau Cloud supports RS256 (RSA using SHA-256).

#### Example IdP process

The following procedure provides an outline of the steps that you follow with the provider. As an example, the procedure discusses using Google as a provider. However, each provider has a somewhat different flow, so the specifics of the steps (and their order) might vary depending on your provider.

1. Register at the provider's developer site and sign in. For example, for Google, you can go to the Developers Console at this URL: [https://console.developers.google.com](https://console.developers.google.com)
2. Create a new project, application, or relying party account.
3. In the developer dashboard, follow the steps for getting an OAuth 2.0 client ID and client secret. Record these values for later.
    
    **Note:** Keep the client secret in a secure place.
4. On the developer site, find the URL of the endpoint that the IdP uses for OpenID Connect discovery. For example, Google uses the URL [https://accounts.google.com/.well-known/openid-configuration](https://accounts.google.com/.well-known/openid-configuration). Record this URL for later.
    
    Alternatively, if your IdP has provided you with a static discovery document, copy that file to a local directory on the Tableau Server for later.