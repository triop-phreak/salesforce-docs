---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76559445c50151bd5c50c1e6a66916771b92ff0050d128123493d7b5be1f0e7f
title: OAuth 2.0 Web Server Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-web-server-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-web-server-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce9e668b31483a6b4a730325400b67caa73d76c56352463776010de87f0a502
products:
  - Mobile App
---
# OAuth 2.0 Web Server Flow

Beginning in Mobile SDK 11.0, OAuth 2.0 web server flow is the default authentication flow. Upon upgrading to Mobile SDK 11.0, you do not need to make any changes in your client application. However, make sure the “Require Secret for Web Server Flow” checkbox is deselected in your external client app or connected app.

Prior to Mobile SDK 11.0, an intermediary authorization screen prompts the user to approve or deny the authorization request on each login attempt. With the upgrade to the web server flow in 11.0, this screen is shown only the first time a user authorizes the external client app or connected app (assuming the app is configured to allow the user to self-authorize). This behavior change is unlikely to impact day-to-day use, but it could impact areas such as automated tests, should they be written to anticipate this intermediary screen in the login flow.

For more information on using the web server flow, visit [OAuth 2.0 Web Server Flow for Web App Integration](https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_web_server_flow.htm&type=5).

## Opting Out for User-Agent Flow

**important:** Opting out of the [OAuth 2.0 web server flow](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-web-server-flow.md) is deprecated. The [User-Agent Flow](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-useragent-flow.md) is deprecated in Mobile SDK 14.0.0 and will be removed in Mobile SDK 15.0.0. Remove any code that sets `useWebServerAuthentication` to `false` so that your app always uses the web server flow.

To opt out of your web server flow in Mobile SDK 11.0 and on, you can revert to [User-Agent Flow](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-useragent-flow.md) in the `SalesforceSDKManager`.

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
