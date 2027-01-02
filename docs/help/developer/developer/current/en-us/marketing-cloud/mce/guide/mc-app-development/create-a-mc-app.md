---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de0cb3a30f9a3b8cac2d1920b290be2e41b491977f133b9c5b09d15428004e91
title: Create an App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/create-a-mc-app.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/create-a-mc-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18fde3778f240ad6caf3417c9ee6fa63405dc39fc69f17093f920c13de0cb6c0
products:
  - Marketing Cloud Engagement
---
# Create an App

**note:** The ability to create legacy packages was deprecated in August 2019. All new packages are enhanced packages.

A Marketing Cloud Engagement app is an externally hosted app that is iframed into the web interface. Apps include custom apps built by your organization or apps installed from AppExchange. You launch an app via the app menu.

For a legacy package, Marketing Cloud Engagement posts a JSON Web Token (JWT) to your externally hosted app so that it can acquire access tokens on behalf of logged-in users. After you know the hosted endpoint for your app, you must register the endpoint in an installed package.

An enhanced package doesn’t use a posted JWT. Instead, your externally hosted app must use a web app or public app OAuth 2.0 integration to acquire an access token. Use that access token to request information about the end user by calling the v2/userinfo REST endpoint.

1. [Create an installed package](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/install-packages.md), or navigate to an existing package.

2. Under Components, click **Add Component**.

3. Select **Marketing Cloud App**.

4. Enter a name and description for your app.

5. (Legacy packages only) Check your SSO Claim Version. The decoded JWT includes a refreshToken only if your package has an API Integration component.

6. Enter your app’s login, redirect, and logout URLs. Point to localhost or test locations first, if needed, and edit these values later. All URLs must be HTTPS (TLS).

   - **Login** – Marketing Cloud Engagement uses this endpoint to iframe your externally hosted app. Your app can show anything here. Your app must set a cookie at login. To retrieve information about the end user, ensure that your externally hosted app immediately kicks off the [OAuth 2.0 authorization code flow](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/integration-app-auth-code.md) and then calls the [v2/userinfo route](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_auth?meta=getUserInfo) after calling your login endpoint. Legacy packages only: Marketing Cloud Engagement posts the JWT here.
   - **Redirect** – (Legacy packages only) A redirect is required as another endpoint that you can use to provide app information. The redirect endpoint is returned in the JWT payload, but Marketing Cloud Engagement doesn’t do anything with it.
   - **Logout** - Marketing Cloud Engagement performs a GET on the logout endpoint from the browser. This logout URL ends the user’s session and unsets the cookie set on login. When the user signs out, the app session also ends.

7. Save the component.

8. Sign out of Marketing Cloud Engagement, and then sign back in to see your app in the AppExchange menu.

For your app to load in an iframe, ensure that your app’s x-frame-options allow the `exacttarget.com` domain.

## Related Items

- [Installed Packages Scope](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/data-access-permissions.md)
- [Upgrade SSO Claim Version](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/upgrade-sso.md)
- [List Your App in AppExchange](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/list-app-appexchange.md)
