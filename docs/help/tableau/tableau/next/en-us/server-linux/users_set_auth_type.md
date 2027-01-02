---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da7f1a8fd58b70e8efbc1bbed36b4c8c72b7c4996f43208a81c5a00899a2d556
title: Set the User Authentication Type for SAML
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/users_set_auth_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 402d2770b0a3ef8b9652e5b4de1e7a96885df6585cf7e556e386409a4f139cc3
description: Set the authentication method for users on a Tableau Cloud site.
---
[Skip to main content](#main-content)

# Set the User Authentication Type for SAML

On a site that has been configured for site-specific SAML, administrators can specify users’ authentication type. For example, if Tableau Server was configured for site-specific SAML and server-wide SAML, administrators can specify which users authenticate with site-specific SAML and which users authenticate with server-wide SAML.

You can assign authentication method at the time you add users to Tableau Server, as well as any time afterward.

1. When you’re signed in to the Tableau Server site, select **Users**.
2. On the SiteUsers page, select the check boxes next to the users whose authentication type you want to assign or change.
3. On the Actions menu, select Authentication.
    
    ![An actions menu with the option for authentication.](/tableau/next/en-us/server-linux/en-us/Img/users_set_authentication.png)
4. In the Authentication dialog box, select Site SAML or Server Default.

## Notes

- Users that authenticate with site-specific SAML can only belong to one site. If a user needs to belong to multiple sites, set their authentication type to the server default. Depending on how site-specific SAML was configured by the server administrator, the server default is either local authentication or server-wide SAML.
- If you change users’ authentication to site-specific SAML, the next time they sign in, they will be directed to your identity provider’s site to provide their credentials.