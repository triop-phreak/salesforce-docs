---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cab826ab61bad5400c4df42a17fa89d1ab2a2a12e62f4f9d40028e68fa3cd5d1
title: Changing IdPs in Tableau Server for OpenID Connect
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d48bbefa9dc3809a4a9feeb29ab068ce66d644f84f14bc14f06216c59ddf624
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Skip to main content](#main-content)

# Changing IdPs in Tableau Server for OpenID Connect

This topic provides information about changing an identity provider (IdP) if you have configured Tableau Server to use OpenID Connect.

## Change providers

You might decide to change the IdP that Tableau Server is configured to use. To do so, you follow the procedure that you used to configure the first IdP: establish an account, get a customer ID and secret, configure Tableau Server with that information and provide the IdP with the redirect URL for Tableau Server. For more information, see [Configure Tableau Server for OpenID Connect](https://help.tableau.com/v0.0/server/en-gb/openid_auth_server_config.htm).

### Reset user identifiers

However, you also need to perform an additional step: you must clear any user identifiers (`sub` values or claims) that have already been associated with Tableau Server users. The new IdP will have different `sub` values for each user, and you must clear the existing ones so that Tableau Server can store a new `sub` value when the user signs in using the new IdP.

To clear sub values for users, use the `tabcmd reset_openid_sub` command. You can reset (that is, clear) `sub` values for an individual user, as in the following example:

`tabcmd reset_openid_sub --target-username jsmith`

You can also clear the sub value for all users using this command:

`tabcmd reset_openid_sub --all`

**Note:** Clearing user identifiers for members of an [identity pool](https://help.tableau.com/v0.0/server/en-gb/identity_pools.htm) is not supported.