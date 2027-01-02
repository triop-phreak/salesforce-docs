---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 759f542d6684c8add1491d5ea871c7d5ad89e912b9d1d1dfd1ac78e9c26a64d9
title: OAuth 2.0 Authorization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/canvas-app-oauth-authentication.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-oauth-authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7b2aaca48346cdb52eba4928dbd394a3c26f5c5f1c4e0ad07a9c31b56c9bfa2
products:
  - Salesforce Platform
---

# OAuth 2.0 Authorization

Canvas supports the OAuth 2.0 web server flow and the OAuth 2.0 user-agent flow.

**important:** If your Canvas app URL contains a URL fragment identifier (`#`), then the hash mark (`#`) and all characters that follow are stripped from the URL during the authentication flow. To prevent unexpected behavior, avoid using hash marks (`#`) in a Canvas app URL.

When using OAuth with Canvas, you have two options.

-   Web server flow—To integrate a Canvas app with the Salesforce API, use the OAuth 2.0 web server flow, which implements the [OAuth 2.0 authorization code grant type](https://tools.ietf.org/html/rfc6749#section-4.1). With this flow, the server hosting the web app must be able to protect the connected app’s identity, defined by the client ID and client secret. For more information, see [OAuth 2.0 Web Server Flow for Web App Integration](https://help.salesforce.com/articleView?id=remoteaccess_oauth_web_server_flow.htm) in *Salesforce Help*.
-   User-agent flow—With the OAuth 2.0 user-agent flow, users authorize a Canvas app to access data using an external or embedded browser. This flow uses the [OAuth 2.0 implicit grant type](https://tools.ietf.org/html/rfc6749#section-4.2). For more information, see [OAuth 2.0 User-Agent Flow for Desktop or Mobile App Integration](https://help.salesforce.com/articleView?id=remoteaccess_oauth_user_agent_flow.htm) in *Salesforce Help*.

Regardless of which OAuth flow that you implement, the Canvas app must provide code for initiating the standards-based OAuth flow. OAuth considerations include:

-   Salesforce performs an HTTP GET when invoking the Canvas app URL.
-   With the user agent flow, all authorization is performed in the browser, and no server-side code is needed.

For more information about OAuth, see [Authorize Apps with OAuth](https://help.salesforce.com/articleView?id=remoteaccess_authenticate.htm) in *Salesforce Help*.

## Existing Connected Apps and OAuth

If you have an existing connected app that uses OAuth authorization and you want to expose that app as a Canvas app, you have two options.

-   Edit the existing app, and add the Canvas app information to it. Your app can continue to use the same client ID and secret.
-   Create a new Canvas app, which gets a new client ID and consumer secret. Make sure to update your app with the client ID and secret.

-   **[Canvas App User Flow—OAuth](https://developer.salesforce.com/docs/platform/canvas-framework/guide/user-flow-oauth.md)**  


    If your canvas app uses OAuth authorization, the user experience varies depending on where the canvas app is located in the user interface and how user access is set.

-   **[Initiate OAuth Flow](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-oauth-code-example.md)**  


    Start the authorization process in your Canvas app by using OAuth 2.0. If you store or retrieve data, such as an authentication token, from your Canvas app’s local storage in the callback, use `window.opener.localStorage` instead of `window.localStorage`.


**See Also**  


-   [Authentication](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-authentication.md)
-   [Canvas App User Flow—OAuth](https://developer.salesforce.com/docs/platform/canvas-framework/guide/user-flow-oauth.md)

