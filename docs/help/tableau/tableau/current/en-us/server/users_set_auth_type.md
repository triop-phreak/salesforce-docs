---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ed06f9252108cffc90d04bafc70eefc40ad101617a6ad2b2b7e0749714515f1
title: Set the User Authentication Type for SAML
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server/en-us/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 664b175539c5a82463c3929404fceb7eff3f2daf3b05fd08e39ca8a3700dfa86
description: Set the authentication method for users on a Tableau Cloud site.
---
[Skip to main content](#main-content)

# Set the User Authentication Type for SAML

On a site that has been configured for site-specific SAML, administrators can specify users’ authentication type. For example, if Tableau Server was configured for site-specific SAML and server-wide SAML, administrators can specify which users authenticate with site-specific SAML and which users authenticate with server-wide SAML.

You can assign authentication method at the time you add users to Tableau Server, as well as any time afterward.

1. When you’re signed in to the Tableau Server site, select **Users**.
2. On the SiteUsers page, select the check boxes next to the users whose authentication type you want to assign or change.
3. On the Actions menu, select Authentication.
    
    ![An actions menu with the option for authentication.](/tableau/current/en-us/server/en-us/Img/users_set_authentication.png)
4. In the Authentication dialog box, select Site SAML or Server Default.

## Notes

- Users that authenticate with site-specific SAML can only belong to one site. If a user needs to belong to multiple sites, set their authentication type to the server default. Depending on how site-specific SAML was configured by the server administrator, the server default is either local authentication or server-wide SAML.
- If you change users’ authentication to site-specific SAML, the next time they sign in, they will be directed to your identity provider’s site to provide their credentials.