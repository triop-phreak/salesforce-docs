---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e82693f0d1673fef4b0bdac98945334324909ac67ddb1411a9bba6de87730b6
title: Configure the Login Endpoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-login-endpoint.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-login-endpoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25e35f2cb3aecc5c206be4fb86a4f4f762fb802de225d96c1935b1b143419625
products:
  - Mobile App
---
# Configure the Login Endpoint

Finally, configure the app to use your Experience Cloud site login endpoint. The app’s mobile platform determines how you configure this setting.

## Android

In Android, login hosts are known as server connections. You can see the standard list of server connections in the `res/xml/servers.xml` file of the `SalesforceSDK` project. Mobile SDK uses this file to define production and sandbox servers.You can add your custom servers to the runtime list by creating your own `res/xml/servers.xml` file in your native Android project. The first server listed in your `servers.xml` file is used as the default login server at app startup. The root XML element for `servers.xml` is `<servers>`. This root can contain any number of `<server>` entries. Each `<server>` entry requires two attributes: `name` (an arbitrary human-friendly label) and `url` (the web address of the login server, including the “https://” prefix).

For example:

```nolang
<?xml version="1.0" encoding="utf-8"?>
<servers>
  <server name="XYZ.com Login" url="https://myloginserver.cloudforce.com"/>
</servers>
```


## iOS

Before version 4.1, Mobile SDK apps for iOS defined their custom login URIs in the app’s Settings bundle. In Mobile SDK 4.1 and later, iOS apps lose the Settings bundle. Instead, you can use the `SFDCOAuthLoginHost` property in the app’s `info.plist` file to build in a custom login URI.

Customers can also set their own custom login hosts at runtime in your app. Here’s how:

1.  Start the app without logging in.
2.  In the login screen, tap the Settings, or ”gear,” icon ![Settings icon](https://developer.salesforce.com/docs/platform/media/gear-icon.png) in the top navigation bar.
3.  In the expanded menu, tap "Change Server."

    **note:** In Mobile SDK 13.0, we redesigned the Add Connection screen for better accessibility. The updated screen comes with new localizable strings. If your app supports localization, see our updated list of [Localizable.strings](https://github.com/forcedotcom/SalesforceMobileSDK-iOS/blob/dev/shared/resources/SalesforceSDKResources.bundle/en.lproj/Localizable.strings) and localize the latest additions.

4.  (Optional but recommended) To help identify this configuration in future visits, enter a label.
5.  Enter your custom login host’s URI. Be sure to omit the `https://` prefix. For example, here’s how you enter a typical Experience Cloud site URI:

    ```nolang
    MYDOMAINNAME.my.site.com/fineapps
    ```

