---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1762f5da0e90f49f637c67d4f82108c1dec8b8f192760c63232f616fb2dd3bc6
title: Defer Login
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/react-native-deferred-login.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/react-native-deferred-login.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dca4f664417d1ba471a971796ab59a6b7a661f9a11271b69fc3f33a84d6ecae
products:
  - Mobile App
---
# Defer Login

Apps built with React Native for Mobile SDK present a Salesforce login screen at startup by default. Sometimes, however, these apps can benefit from deferring authentication until some later point. You can defer login to any logical place in your app.

Deferred login implementation is a two-step process:

1.  In your iOS or Android native container app, you call Mobile SDK native methods to disable authentication at startup.
2.  In your React code, you call a Mobile SDK JavaScript function at the point where you plan to initiate authentication.

Mobile SDK provides a React Native template app specifically to demonstrate deferred login: [ReactNativeDeferredTemplate](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/v14.0.0/ReactNativeDeferredTemplate). To create an app based on this template, use the `forcereact createwithtemplate` command, as follows:

```nolang
$ forcereact createwithtemplate
Enter the target platform(s) separated by commas (ios, android): ios,android
Enter URI of repo containing template application or a Mobile SDK template name: ReactNativeDeferredTemplate
Enter your application name: MyDeferred
...
```

Read on for the implementation details.

## Step1: Disable Login at Startup

**iOS (Objective-C):**

To disable the Salesforce login screen from appearing at startup, open your project’s `bootconfig.plist` file and set `shouldAuthenticate` to `false`.

```nolang
<dict>
    <key>remoteAccessConsumerKey</key>
    <string>3REW9Iu66....</string>
    <key>oauthRedirectURI</key>
    <string>testsfdc:///mobilesdk/detect/oauth/done</string>
    <key>oauthScopes</key>
    <array>
        <string>web</string>
        <string>api</string>
    </array>
    <key>shouldAuthenticate</key>
    <false/>
</dict>
```

**Android (Kotlin):**

By default, the Salesforce login screen appears at startup. To disable this behavior, override the `shouldAuthenticate()` method in your `MainActivity` class (or whichever class subclasses `SalesforceReactActivity`), as follows:

```kotlin
override fun shouldAuthenticate(): Boolean = false
```

**Android (Java):**

```java
@Override
public boolean shouldAuthenticate() {
    return false;
}
```

## Step 2: Initiate Authentication in React (JavaScript)

To initiate the authentication process, call the following `oauth` function:

```javascript
function authenticate(success, fail)
```

This function takes two arguments: a success callback function and a failure callback function. If authentication fails, your failure callback is invoked. If authentication succeeds, your success callback is invoked with a dictionary containing the following keys:

- `accessToken`
- `refreshToken`
- `clientId`
- `userId`
- `orgId`
- `loginUrl`
- `instanceUrl`
- `userAgent`
- `communityId`
- `communityUrl`

> **Note:** In SDK 14.0 and later, which uses React Native's bridgeless architecture, calling `oauth.logout()` no longer automatically restarts the React Native surface. After logout, your app must explicitly call `oauth.authenticate(successCB, errorCB)` to restart the authentication flow and re-initialize the React surface.
