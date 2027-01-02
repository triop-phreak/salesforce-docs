---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8c3b359b9f70e1821e67f91b0b26f62bda6bec685100a34446d79a3ec69cc5b
title: "Identity Providers: Architecture, Flow, and Connected App Requirements"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/auth-identity-arch-flow-general.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/auth-identity-arch-flow-general.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3177161094d27e05ba9e8f72267012d2c2ef90990eff54e0c6ac1e89034108d
products:
  - Mobile App
---
# Identity Providers: Architecture, Flow, and Connected App Requirements

All Mobile SDK identity provider setups follow the same flows and architectural outlines, regardless of platform. Salesforce external client apps or connected apps for identity provider components also impose a few special requirements.

**note:** Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. If you must continue creating connected apps, contact Salesforce Support. See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1) for more details.

## High-Level Flow

A user can start the identity provider flow from either an identity provider app or one of its clients. When a user starts the flow by launching an identity provider client app, the first step is to choose a login preference: through either the standard Salesforce login view or an identity provider. The user can also choose identity provider login by directly launching an identity provider app. In this case, the identity provider launches the requested client app to start authentication.

Here’s a high-level diagram of what happens when the flow begins in an identity provider client. The client app doesn’t collect credentials from the user. Instead, it delegates login interaction to the identity provider app.

![High-level identity provider flow.](https://developer.salesforce.com/docs/media/idp_overallflow.png)

1.  At the user’s request, the identity provider client app requests authorization from an identity provider. The identity provider responds by sending an authorization request to a Salesforce authorization endpoint.
2.  Salesforce sends an authorization code back to the identity provider.
3.  Identity provider forwards the authorization code to the identity provider client.
4.  Identity provider client forwards the authorization code to the Salesforce OAuth token endpoint.
5.  Salesforce exchanges the authorization code for access and refresh tokens and returns the tokens to the identity provider client app. Only the client app handles the user’s OAuth tokens.

All the user has to do is click the identity provider button, then select an account. After accepting the standard request for access to Salesforce data, the user can begin working in the client app.

## A Bit More Detail

Here’s more granular information for the authentication flow. In the identity provider client:

1.  If the user has a valid refresh token in the identity provider client app, they’re automatically in––just the usual refresh token exchange occurs.
2.  If the user doesn’t have a valid refresh token, the identity provider client prompts the user to choose either standard Salesforce login or identity provider login.

Mobile SDK ignores a user’s selection of identity provider login and instead displays the standard Salesforce login screen if:

- No identity provider app is configured in the identity provider client app.
- The configured identity provider app is not found.

If authorization succeeds, the client asks Salesforce to refresh the user’s tokens. When Salesforce returns the refresh token, the flow defaults to the standard Mobile SDK post-login flow. Mobile SDK caches the refresh token returned from Salesforce.

## Connected App Requirements

- Create two external client apps or connected apps––one for the identity provider app, one for identity provider client apps.
- Uncheck “Require Consumer Secret” on the external client app or connected app for identity provider client apps.
- Set the OAuth Callback URI to a custom scheme that you devise. The custom URI scheme for an identity provider client app can’t match the scheme for its identity provider app.

**important:** - An identity provider app must enable the web scope on the external client app or connected app and request it in the mobile app. Otherwise, Mobile SDK redirects the user to a login page with an error message. At this point, the flow can’t continue.
- An identity provider and its clients must use different external client apps or connected apps with their own consumerKey and callbackUrl values. Otherwise, the Salesforce service returns an “invalid credentials” error message when the identity provider requests an authorization code. Currently, all Mobile SDK sample apps use the same consumerKey and callbackUrl. If you plan to adopt these apps as identity provider-client pairs, make sure that each app uses its own unique values.
