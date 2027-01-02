---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0888d97a167ef29f1f9e14cac51aef2582f69e83caeb047b8af7ca460178fa2
title: Changing IdPs in Tableau Server for OpenID Connect
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e82d424224a489a5c512f8d0eadafd7b8d803a944a8a64dde69eb583c4b1566
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Skip to main content](#main-content)

# Changing IdPs in Tableau Server for OpenID Connect

This topic provides information about changing an identity provider (IdP) if you have configured Tableau Server to use OpenID Connect.

## Change providers

You might decide to change the IdP that Tableau Server is configured to use. To do so, you follow the procedure that you used to configure the first IdP: establish an account, get a customer ID and secret, configure Tableau Server with that information and provide the IdP with the redirect URL for Tableau Server. For more information, see [Configure Tableau Server for OpenID Connect](https://help.tableau.com/v0.0/server-linux/en-gb/openid_auth_server_config.htm).

### Reset user identifiers

However, you also need to perform an additional step: you must clear any user identifiers (`sub` values or claims) that have already been associated with Tableau Server users. The new IdP will have different `sub` values for each user, and you must clear the existing ones so that Tableau Server can store a new `sub` value when the user signs in using the new IdP.

To clear sub values for users, use the `tabcmd reset_openid_sub` command. You can reset (that is, clear) `sub` values for an individual user, as in the following example:

`tabcmd reset_openid_sub --target-username jsmith`

You can also clear the sub value for all users using this command:

`tabcmd reset_openid_sub --all`

**Note:** Clearing user identifiers for members of an [identity pool](https://help.tableau.com/v0.0/server-linux/en-gb/identity_pools.htm) is not supported.