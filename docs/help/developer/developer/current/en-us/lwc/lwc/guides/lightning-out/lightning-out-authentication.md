---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc50f13006f601f8cb1a8c8febdf1797e88898637efc6aa503358239d45ab160
title: Authentication from Lightning Out (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/lightning-out/lightning-out-authentication.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86317dfa6baab5b88eff32d015169a7447ab5a5d698e0349a8751583b8e2edcf
products:
  - Salesforce Platform
---
# Authentication from Lightning Out (Beta)

**tip:** We recommend using [Lightning Out 2.0](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-intro.md) instead of Lightning Out (beta). Lightning Out 2.0 is a new generally available feature that completely replaces–and isn’t an extension of–Lightning Out (beta), which is still subject to Beta Service Terms. See [How Lightning Out 2.0 Compares to Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-compare.md).

To handle authentication, you must manually provide a Salesforce session ID or an OAuth access token when you initialize a Lightning Out (beta) app.

There are two supported ways to handle authentication for Lightning Out (beta).

- Use a Salesforce session ID. For example, on a Visualforce page, you can obtain the current Visualforce session ID with the expression `{! $Api.Session_ID }`. Sessions initiated with this session ID are intended for use only on Visualforce pages.
- Use an OAuth access token. Follow the same process that's used to authorize client applications that access Salesforce REST API resources. See [Authorization Through Connected Apps and OAuth 2.0](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_oauth_and_connected_apps.htm) in the _REST API Developer Guide_.

**note:** Lightning Out (beta) doesn't support JSON Web Tokens (JWT)-based access tokens. When implementing an OAuth authorization flow, use [opaque access tokens](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_access_tokens.htm&type=5) instead.

## Session Privileges

Lightning Out (beta) has the same privileges as the session from which you obtain the authentication token. If you use a Salesforce session ID, the session has the privileges of the current user. If you use an OAuth access token, the privilege is defined when you create the [connected app](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create.htm&type=5). Usually, Lightning Out (beta) requires you to grant **Full Access** scope to the connected app returning the OAuth access token.

## Session Persistence

A Lightning Out (beta) authenticated session persists access to any `lightning.force.com` domain running in the active browser session. After a user is authenticated, the session credentials are validated across all Salesforce applications running in the active browser session.

To prevent session persistence, Salesforce admins can lock the session to the originating IP address. From Setup, in the Quick Find box, enter `Session Settings`, and then select **Session Settings**. Then select **Lock sessions to the IP address from which they originated**.

**See Also**

- [Use Components in Visualforce Pages](https://developer.salesforce.com/docs/platform/lwc/use/use-visualforce.md)
- [Enable Browser Third-Party Cookies for Lightning Out (beta)](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-third-party-cookies.md)
- [_Salesforce Help_: Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_api_integration.htm&type=5)
