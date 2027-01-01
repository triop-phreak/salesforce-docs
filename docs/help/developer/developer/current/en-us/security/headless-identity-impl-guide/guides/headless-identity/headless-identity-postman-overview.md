---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53aeb96434ec915e8287abc3f852898cc601c127b4a74e3433bf5feb2893b45e
title: Use Postman to Work with Headless Identity APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/headless-identity-impl-guide/guides/headless-identity/headless-identity-postman-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2de37f89f19e4c0b034caee95b98dc8f71c6d1f36af1583c9be26b9492386bb
products:
  - Security
---

# Use Postman to Work with Headless Identity APIs

Now that you configured org-wide settings, Experience Cloud settings, and a connected app, you can configure and test out the headless identity flows. To make this process easier, we provide Postman examples that are customized for this example single-page app implementation. Use these examples to walk through the flows for headless registration, headless login, and headless password reset. The collection also contains examples for calling the User Info endpoint and logging out a user.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

**note:** For simplicity, these examples don’t use the OAuth 2.0 Proof Key for Code Exchange (PKCE) extension. For security, we strongly recommend that you always use PKCE when configuring these flows with public clients.

The examples in this collection are divided into four sections, each with examples representing key steps in the flow.

-   Headless Registration Flow—This section contains three examples.

    -   Registration - Initialize—Send a registration request to Headless Registration API.
    -   Registration - Authorize—Send an authorization request to Headless Login API.
    -   Registration - Token Exchange—Send an access token request to the token endpoint.
-   Headless Login via the Authorization Code and Credentials Flow—This section contains two examples.

    -   Username Password Login - Authorize—Send an authorization request to Headless Login API.
    -   Username Password Login - Token Exchange—Send an access token request to the token endpoint.
-   Confirming a successful login by calling the User Info endpoint—This section contains one example. You can use it to confirm the success of headless registration and headless login.

    -   Get User Info—Send a request to the User Info endpoint.
-   Forgot Password Flow—This section contains two examples.

    -   Forgot Password - Initialize—Send the initial password reset request to Headless Forgot Password API.
    -   Forgot Password - Change Password—Finish changing the password. with another request to Headless Forgot Password API.
-   Logging out the user by revoking the access token—This section contains one example. You can use it to revoke the access token you get during headless registration and headless login.

    -   Revoke Token—Send a request to the token revocation endpoint.

-   **[Set Up Your Postman Workspace](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-set-variables.md)**  


    To get started with Postman, fork the public Salesforce Developers collection and set your variables.

-   **[Headless Registration Flow: Send a Registration Request](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-registration.md)**  


    To configure the Headless Registration Flow, start with a request to Headless Registration API. This example walks you through sending a request with Postman.

-   **[Headless Registration Flow: Send an Authorization Request](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-registration-authorize.md)**  


    After you send a registration request to Headless Registration API, initialize the Authorization Code and Credentials Flow to complete the registration and log the user in. For this part of the flow, you call Headless Login API.

-   **[Headless Registration Flow: Send a Token Request](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-registration-token-exchange.md)**  


    After you receive the authorization code from Salesforce, exchange the code for an access token. This example walks you through initializing the code exchange with Postman.

-   **[Headless Login: Send an Authorization Request](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-login-authorize.md)**  


    To configure headless login, set up the Authorization Code and Credentials Flow. This Postman example walks you through the Authorization Code and Credentials Flow with a single-page app.

-   **[Headless Login: Send a Token Request](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-login-token-exchange.md)**  


    After you send the authorization request and get a code, exchange the code for an access token.

-   **[Headless Registration and Headless Login Flows: Get User Info](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-getuserinfo.md)**  


    Both headless registration and headless login are built on the Authorization Code and Credentials Flow, where you exchange an authorization code for an access token. After your app receives the access the token, the next step is processing it and creating the user session. This example walks you through calling the User Info endpoint to confirm that the login was successful and to provide the user information required for your app to create a session. You can use this example for both headless registration and headless login.

-   **[Headless Forgot Password Flow: Send a Password Reset Request](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-forgotpassword-initialize.md)**  


    To initialize the Headless Forgot Password Flow, send a password reset request. This example walks you through sending a request with Postman.

-   **[Headless Forgot Password Flow: Change the User’s Password](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-changepassword.md)**  


    After you receive a one-time password (OTP) from Salesforce, you can change your password with a new request to the forgot password endpoint. This example walks you through changing the password in Postman.

-   **[Headlessly Revoke an Access Token](https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-revoketoken.md)**  


    To log out of your headless app, you can revoke the access token. This example walks you through headlessly revoking a token with Postman.


