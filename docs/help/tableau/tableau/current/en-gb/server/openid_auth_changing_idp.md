---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33f0b6385901e2134a998468944d8b7b3af8404e80fbf237f9b1c996de4a514c
title: Changing IdPs in Tableau Server for OpenID Connect
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/current/server/en-gb/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3bb048ad4dc2a1e1ff3c1fd098120e1eb0109f850d88e8b3b8dd2aaec4a77c1
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Skip to main content](#main-content)

# Changing IdPs in Tableau Server for OpenID Connect

This topic provides information about changing an identity provider (IdP) if you have configured Tableau Server to use OpenID Connect.

## Change providers

You might decide to change the IdP that Tableau Server is configured to use. To do so, you follow the procedure that you used to configure the first IdP: establish an account, get a customer ID and secret, configure Tableau Server with that information and provide the IdP with the redirect URL for Tableau Server. For more information, see [Configure Tableau Server for OpenID Connect](https://help.tableau.com/current/server/en-gb/openid_auth_server_config.htm).

### Reset user identifiers

However, you also need to perform an additional step: you must clear any user identifiers (`sub` values or claims) that have already been associated with Tableau Server users. The new IdP will have different `sub` values for each user, and you must clear the existing ones so that Tableau Server can store a new `sub` value when the user signs in using the new IdP.

To clear sub values for users, use the `tabcmd reset_openid_sub` command. You can reset (that is, clear) `sub` values for an individual user, as in the following example:

`tabcmd reset_openid_sub --target-username jsmith`

You can also clear the sub value for all users using this command:

`tabcmd reset_openid_sub --all`

**Note:** Clearing user identifiers for members of an [identity pool](https://help.tableau.com/current/server/en-gb/identity_pools.htm) is not supported.