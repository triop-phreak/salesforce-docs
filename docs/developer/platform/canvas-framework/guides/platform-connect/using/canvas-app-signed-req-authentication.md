---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f3ae99d917b987579c9e0f5fd09964314bb0a4ff4af7c4270494596638496f8
title: Signed Request Authentication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/canvas-app-signed-req-authentication.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-signed-req-authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6095ab95421eebd35943b25495e62432c59c142184ffc2dd290c8b465efff528
products:
  - Salesforce Platform
---

# Signed Request Authentication

Signed request is the default authorization method for Canvas apps. The signed request authorization flow varies depending on whether the administrator gives users access to the Canvas app or if users can self-authorize. You can verify signed request information with a client secret, then use signed requests to customize the app and make subsequent calls to Salesforce.

**important:** If your Canvas app URL contains a URL fragment identifier (`#`), then the hash mark (`#`) and all characters that follow are stripped from the URL during the authentication flow. To prevent unexpected behavior, avoid using hash marks (`#`) in a Canvas app URL.

|Permitted Users Value|Canvas App Accessibility|When the User Must Approve the Canvas App|
|---------------------|------------------------|-----------------------------------------|
|Admin-approved users are pre-authorized|The app is accessible to users as soon as the administrator installs it in the organization and configures which users can see it. Users don't approve or deny access.|Never|
|All users can self-authorize|The app is accessible to all users, but the user is prompted to approve or deny access to the app.|<ul><li>The first time that the user opens the app</li><li>The administrator revokes the access token</li><li>The administrator sets a time limit on the token and that time limit is exceeded</li></ul>|

## POST or GET Behavior: Admin-Approved Users Are Pre-Authorized

Salesforce performs a POST to the Canvas app with all the authorization information contained in the body of the signed request, including the refresh token.

## POST or GET Behavior: All Users Can Self-Authorize

If the user previously approved the app and access hasn't expired or been revoked, Salesforce performs a POST to the Canvas app with a signed request payload.

If the user hasn't approved the app, or if access has expired or been revoked, Salesforce performs a GET to the Canvas app URL. The Canvas app must handle the GET by accepting the call and looking for the URL parameter `_sfdc_canvas_authvalue`. If the Canvas app receives this parameter value, the Canvas app initiates the approve or deny OAuth flow.

`_sfdc_canvas_authvalue = user_approval_required`

After the OAuth flow is initiated and the user approves the app, the Canvas app calls the `repost()` method with a parameter of _true_ to retrieve the signed request.

## Signed Request Format

The signed request is a string of these elements concatenated.

-   The Canvas app consumer secret encrypted with the HMAC SHA–256 algorithm
-   A period (`.`)
-   The context and authorization token JSON encoded in Base64

The signed request looks similar to this string, although it can be longer: `9Rpl6rE7R2bSNjoSfYdERk8nffmgtKQNhr5U/5eSJPI=.eyJjb250ZXh0Ijp7InVzZXIiOnsibGFuZ3V`...

Signed request considerations:

-   Salesforce performs an HTTP POST or GET when invoking the Canvas app URL, depending on the Permitted Users value and whether the refresh token is returned.
-   Server-side code verifies and decodes the request.
-   After the app is invoked, you can request a signed request on demand by using the SDK.

-   **[Canvas App User Flow—Signed Request](https://developer.salesforce.com/docs/platform/canvas-framework/guide/user-flow-signed-request.md)**  

-   **[Verifying and Decoding a Signed Request](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-unsigning-code-example.md)**  

-   **[Requesting a Signed Request](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-refresh-signed-request.md)**  


    If your canvas app is set to use signed request for authentication, you can request a signed request on demand by using the SDK. Your app can ask Salesforce to resend the signed request that was used when your app was loaded or to send a new signed request. Requesting a signed request is useful when you are refreshing an expired session or getting authentication information after your app has been redirected.


**See Also**  


-   [Authentication](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-authentication.md)
-   [Verifying and Decoding a Signed Request](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-unsigning-code-example.md)
-   [Canvas App User Flow—Signed Request](https://developer.salesforce.com/docs/platform/canvas-framework/guide/user-flow-signed-request.md)
-   [Requesting a Signed Request](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-refresh-signed-request.md)

