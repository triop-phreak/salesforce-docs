---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cda5f2afa827863d9f0d31b454cf7b842df67d96e5e975414ee9b8b3036e077
title: OAuth 2.0 User-Agent Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-useragent-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-useragent-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2c738023dea99e3b460a42bd32e865e70a271f5d9790e3112baf5acadccb0e1
products:
  - Mobile App
---
# OAuth 2.0 User-Agent Flow

**important:** The OAuth 2.0 user-agent flow is deprecated in Mobile SDK 14.0.0 and planned for removal in Mobile SDK 15.0.0. In Mobile SDK, the user-agent flow is selected by setting `useWebServerAuthentication` to `false`. Remove any code that sets `useWebServerAuthentication` to `false` so that your app always uses the [OAuth 2.0 web server flow](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-web-server-flow.md).

With the OAuth 2.0 user-agent flow, users authorize a desktop or mobile app to access data by using an external or embedded browser. Client apps running in a browser using a scripting language such as JavaScript can also use this flow. This flow uses the [OAuth 2.0 implicit grant type](https://tools.ietf.org/html/rfc6749#section-4.2).

In the user-agent flow, the external client app or connected app, which integrates the client app with the Salesforce API, receives the access token as an HTTP redirection. The external client app or connected app requests that the authorization server redirects the user-agent to a web server or to an accessible local resource. The web server can extract the access token from the response and pass it to the external client app or connected app. For security, the token response is provided as a hash tag (#) fragment on the URL. This format prevents the token from being passed to the server or to any other servers in referral headers.

**warning:** Because the access token is encoded into the redirection URL, it can be exposed to the user and other apps on the device.

If you’re using JavaScript to authenticate, call `window.location.replace();` to remove the callback from the browser’s history.

**note:** External client apps or connected apps for these types of clients can protect per-user secrets. But the client secret is accessible and exploitable because client executables reside on the user’s device. For this reason, the user-agent flow doesn’t use the client secret. Authorization is based on the user-agent’s same-origin policy. Also, the user-agent flow doesn’t support out-of-band posts.

![User agent flow](https://developer.salesforce.com/docs/media/remoteaccess_oauth_user_agent_flow.png)

For example, you use Salesforce Mobile SDK to build a mobile app that looks up customer contact information from your Salesforce org. Mobile SDK implements the OAuth 2.0 user-agent flow for your external client app or connected app, integrating the mobile app with your Salesforce API and giving it authorized access to the defined data. The flow follows these steps.

1.  The user opens the mobile app.
2.  The external client app or connected app directs the user to Salesforce to authenticate and authorize the mobile app.
3.  The user approves access for this authorization flow.
4.  The external client app or connected app receives the callback from Salesforce to the redirect URL, which extracts the access and refresh tokens.
5.  The external client app or connected app uses the access token to access data on the user’s behalf.


## User-Agent Flow in Mobile SDK 11.0 and On

**note:** Up until Mobile SDK 10.2, OAuth 2.0 User-Agent Flow is used for web view authentication on both iOS and Android and for advanced authentication on Android. Starting in Mobile SDK 11.0, the default authentication on both platforms uses the [OAuth 2.0 Web Server Flow](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-web-server-flow.md) with Proof Key for Code Exchange (PKCE) for increased security.

**warning:** `useWebServerAuthentication` is deprecated in Mobile SDK 14.0.0 and planned for removal in Mobile SDK 15.0.0. Remove any code that sets `useWebServerAuthentication` to `false` so that your app always uses the [OAuth 2.0 web server flow](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-web-server-flow.md).

If you want to continue using User-Agent Flow for your app in Mobile SDK 11.0 and on, the option can be enabled in the `SalesforceSDKManager`. Before initiating a login, call one of the following methods in your application class’s `init` method.

- Android

  - :

    ```java
    SalesforceSDKManager.getInstance().setUseWebServerAuthentication(false)
    ```

- iOS

  - : Swift

    ```swift
    SalesforceManager.shared.useWebServerAuthentication = false
    ```

    Objective-C

    ```objc
    [SalesforceSDKManager sharedManager].useWebServerAuthentication = NO;
    ```
