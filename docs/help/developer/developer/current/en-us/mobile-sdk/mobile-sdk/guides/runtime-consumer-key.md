---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b076dcf08d6d8d2d01fc907cad9d9e9772a15a696f9ba0b339d4c629f7e0f8a2
title: Runtime Consumer Key
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/runtime-consumer-key.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/runtime-consumer-key.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 707afc822e2314a93b2f2fde466b635a98be60af5f1e42730d050b44e6cb1a0a
products:
  - Mobile App
---
# Runtime Consumer Key

In some scenarios, a single mobile app must support multiple Salesforce orgs, each with its own external client app or connected app configuration. For example, production and sandbox environments can use different consumer keys, redirect URIs, or OAuth scopes.

Historically, Mobile SDK required the consumer key to be defined statically in the boot config file. Starting in Mobile SDK 13.2, you can dynamically provide the correct OAuth configuration at login time based on the server selected by the user.

## Consumer Key Default Behavior

By default, the SDK returns values from your app's boot config file for all login hosts. If you do not customize this behavior, your app uses one external client app or connected app configuration for every server.

If your custom runtime selector returns `null` (Android) or `nil` (iOS), the SDK falls back to the static boot configuration.

## Implement Runtime Consumer Key on Android

To implement a runtime consumer key on Android, set the `appConfigForLoginHost` property on `SalesforceSDKManager`.

`appConfigForLoginHost` accepts a suspended lambda, supporting asynchronous operations. To simplify host comparisons, use the `String.urlHostOrNull()` extension function from `com.salesforce.androidsdk.util`.

```kotlin
import com.salesforce.androidsdk.util.urlHostOrNull

SalesforceSDKManager.getInstance().appConfigForLoginHost = { server ->
    when (server.urlHostOrNull()) {
        "test.salesforce.com" -> OAuthConfig(
            consumerKey = "YOUR_SANDBOX_CONSUMER_KEY",
            redirectUri = "yourapp://sandbox/callback",
            scopes = listOf("api", "refresh_token")
        )
        "login.salesforce.com" -> OAuthConfig(
            consumerKey = "YOUR_PRODUCTION_CONSUMER_KEY",
            redirectUri = "yourapp://prod/callback",
            scopes = listOf("api", "refresh_token", "sfap_api")
        )
        else -> null // Falls back to bootconfig.xml.
    }
}
```

```java
SalesforceSDKManager sdkManager = SalesforceSDKManager.getInstance();
sdkManager.setAppConfigForLoginHost(loginHost -> {
    if (loginHost.contains("test.salesforce.com")) {
        return new OAuthConfig(
            "test_consumer_key",
            "test_redirect_uri",
            Arrays.asList("api", "refresh_token", "id")
        );
    } else {
        BootConfig bootConfig = BootConfig.getBootConfig(getApplicationContext());
        return new OAuthConfig(bootConfig);
    }
});
```

## Implement Runtime Consumer Key on iOS

To implement a runtime consumer key on iOS, set `bootConfigRuntimeSelector` on `SalesforceManager` (Swift) or `appConfigRuntimeSelectorBlock` on `SalesforceSDKManager` (Objective-C).

These properties accept a closure/block that receives the login host and a callback.

### Swift Synchronous Example

```swift
SalesforceManager.shared.bootConfigRuntimeSelector = { loginHost, callback in
    switch loginHost {
    case let host where host.contains("test.salesforce.com"):
        let config = BootConfig([
            "remoteAccessConsumerKey": "YOUR_SANDBOX_CONSUMER_KEY",
            "oauthRedirectURI": "yourapp://sandbox/callback",
            "oauthScopes": ["api", "refresh_token"]
        ])
        callback(config)
    default:
        callback(nil) // Falls back to default boot config.
    }
}
```

### Swift Asynchronous Example

```swift
SalesforceManager.shared.bootConfigRuntimeSelector = { loginHost, callback in
    MyConfigService.fetchOAuthConfig(for: loginHost) { result in
        if let config = result {
            callback(BootConfig([
                "remoteAccessConsumerKey": config.consumerKey,
                "oauthRedirectURI": config.redirectUri,
                "oauthScopes": config.scopes
            ]))
        } else {
            callback(nil)
        }
    }
}
```

### Objective-C Example

```objective-c
[SalesforceSDKManager sharedManager].appConfigRuntimeSelectorBlock =
    ^(NSString *loginHost, void (^callback)(SFSDKAppConfig *)) {

    if ([loginHost containsString:@"test.salesforce.com"]) {
        NSDictionary *configDict = @{
            @"remoteAccessConsumerKey": @"YOUR_SANDBOX_CONSUMER_KEY",
            @"oauthRedirectURI": @"yourapp://sandbox/callback",
            @"oauthScopes": @[@"api", @"refresh_token"]
        };
        callback([[SFSDKAppConfig alloc] initWithDict:configDict]);
    } else {
        callback(nil); // Falls back to default boot config.
    }
};
```
