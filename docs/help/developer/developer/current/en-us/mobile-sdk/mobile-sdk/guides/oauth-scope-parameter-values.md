---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6d7fd12f1e9d718d1b5f651839e6197457e4a4a53a44bee7a2be58b6552d5ad
title: Scope Parameter Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-scope-parameter-values.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-scope-parameter-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40ce60e4d0a69e9410710ef82c45d627842fede9e28e74cab52e13bfe5fbe42a
products:
  - Mobile App
---
# Scope Parameter Values

OAuth requires scope configuration both on server and on client. The agreement between the two sides defines the scope contract.

- **Server side** - Define scope permissions in an external client app or connected app on the Salesforce server. These settings determine which levels of access client apps, such as Mobile SDK apps, can request. At a minimum, configure your external client app or connected app OAuth settings to match what is specified in your code. For most apps, `refresh_token`, `web`, and `api` are sufficient.
- **Client side** - Specify scope requests in your Mobile SDK app. Client scope requests must be a subset of the external client app or connected app's scope permissions. Starting in Mobile SDK 13.2, apps no longer need to define OAuth scopes in the boot config. When scopes are not specified, users are granted all configured scopes from the external client app or connected app. These default-scope clients rely entirely on server-side configuration to determine access levels. The granted scopes are automatically captured by the SDK, saved with user account credentials, and available to query in application logic.

## Server Side Configuration

You can set the following scope parameter values.

| Value                                                                         | Description                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Perform ANSI SQL queries on Customer Data Platform data** (`cdp_query_api`) | Allows ANSI SQL queries of Data Cloud data on behalf of the user.                                                                                                                                                                                                                                                                                           |
| **Manage Pardot services** (`pardot_api`)                                     | Allows access to Marketing Cloud Account Engagement API services on behalf of the user. Manage the full extent of accessible services in Account Engagement. (Pardot is now Marketing Cloud Account Engagement.)                                                                                                                                            |
| **Manage Customer Data Platform profile data** (`cdp_profile_api`)            | Allows access to Data Cloud REST API data. Use this scope to manage profile records.                                                                                                                                                                                                                                                                        |
| **Access Connect REST API resources** (`chatter_api`)                         | Allows access to Connect REST API resources on behalf of the user.                                                                                                                                                                                                                                                                                          |
| **Manage Customer Data Platform Ingestion API data** (`cdp_ingest_api`)       | Allows access to Data Cloud Ingestion API data. Use this scope to upload and maintain external datasets in Data Cloud. This scope is packaged in a JSON web token (JWT).                                                                                                                                                                                    |
| **Access Analytics REST API Charts Geodata resources** (`eclair_api`)         | Allows access to the Analytics REST API Charts Geodata resource.                                                                                                                                                                                                                                                                                            |
| **Access Analytics REST API resources** (`wave_api`)                          | Allows access to the Analytics REST API resources.                                                                                                                                                                                                                                                                                                          |
| **Manage user data via APIs** (`api`)                                         | Allows access to the current, logged-in user’s account using APIs, such as REST API and Bulk API 2.0. This scope also includes `chatter_api`, which allows access to Connect REST API resources.                                                                                                                                                            |
| **Access custom permissions** (`custom_permissions`)                          | Allows access to the custom permissions in an org associated with an external client app or connected app. This scope also shows whether the current user has each permission enabled.                                                                                                                                                                      |
| **Access the identity URL service** (`id, profile, email, address, phone`)    | Allows access to the identity URL service. You can request `profile`, `email`, `address`, or `phone` individually to get the same result as using `id` because they’re synonymous.                                                                                                                                                                          |
| **Access Lightning applications** (`lightning`)                               | Allows hybrid apps to directly obtain Lightning child sessions through the OAuth 2.0 hybrid app token flow and hybrid app refresh token flow.                                                                                                                                                                                                               |
| **Access content resources** (`content`)                                      | Allows hybrid apps to directly obtain content child sessions through the OAuth 2.0 hybrid app token flow and hybrid app refresh token flow.                                                                                                                                                                                                                 |
| **Access unique user identifiers** (`openid`)                                 | Allows access to the current, logged in user’s unique identifier for OpenID Connect apps.In the OAuth 2.0 user-agent flow and the OAuth 2.0 web server flow, use the `openid` scope. In addition to the access token, this scope enables you to receive a signed ID token that conforms to the [OpenID Connect specifications](http://openid.net/connect/). |
| **Full access** (`full`)                                                      | Allows access to all data accessible by the logged-in user, and encompasses all other scopes.`full` doesn’t return a refresh token. You must explicitly request the `refresh_token` scope to get a refresh token.                                                                                                                                           |
| **Perform requests at any time** (`refresh_token, offline_access`)            | Allows a refresh token to be returned when the requesting client is eligible to receive one. With a refresh token, the app can interact with the user’s data while the user is offline. This token is synonymous with requesting `offline_access`.                                                                                                          |
| **Access Visualforce applications** (`visualforce`)                           | Allows access to customer-created Visualforce pages only. This scope doesn’t allow access to standard Salesforce UIs.To allow hybrid apps to directly obtain Visualforce child sessions, include this scope with the OAuth 2.0 hybrid app token flow or hybrid app refresh token flow.                                                                      |
| **Manage user data via Web browsers** (`web`)                                 | Allows use of the `access_token` on the web. This scope also includes `visualforce`, allowing access to customer-created Visualforce pages.                                                                                                                                                                                                                 |
| **Access chatbot services** (`chatbot_api`)                                   | Allows access to Einstein Bot API services.                                                                                                                                                                                                                                                                                                                 |
| **Access Headless Registration API** (`user_registration_api`)                | Allows access to the API for the Headless Registration Flow. If you set up your flow to require authentication, you must pass in an access token that includes this scope.                                                                                                                                                                                  |
| **Access Headless Forgot Password API** (`forgot_password`)                   | Allows access to the API for the Headless Forgot Password Flow. If you set up your flow to require authentication, you must pass in an access token that includes this scope.                                                                                                                                                                               |
| **Access all Data Cloud API resources** (`cdp_api`)                           | Allows access to all Data Cloud API resources.                                                                                                                                                                                                                                                                                                              |
| **Access the Salesforce API Platform** (`sfap_api`)                           | Allows access to the Salesforce API Platform, including API services accessed from `api.salesforce.com`, such as the Models API. Requires a JWT-based access token.                                                                                                                                                                                         |
| **Access Interaction API resources** (`interaction_api`)                      | Reserved for future use.                                                                                                                                                                                                                                                                                                                                    |

**note:** For Mobile SDK apps, you’re always required to select `refresh_token` in server-side Connected App settings. Even if you select the `full` scope, you still must explicitly select `refresh_token`.

## Client Side Configuration

The following rules govern scope configuration for Mobile SDK apps.

| Scope           | Mobile SDK App Configuration                                                                                          |
| --------------- | --------------------------------------------------------------------------------------------------------------------- |
| `refresh_token` | Implicitly requested by Mobile SDK for your app; no need to include in your app’s list of scopes.                     |
| `api`           | Include if you’re  making any Salesforce REST API calls (applies to most apps).                                       |
| `web`           | Include if your app accesses pages defined in a Salesforce org (for any app that loads Salesforce-based web pages.)   |
| `full`          | Include to request all permissions. (Mobile SDK implicitly requests `refresh_token` for you.)                         |
| `chatter_api`   | Include if your app calls Connect REST APIs.                                                                          |
| `id`            | (Not needed)                                                                                                          |
| `visualforce`   | Use `web` instead.                                                                                                    |
| `sfap_api`      | Include if your app calls SFAP endpoints, such as through the REST wrappers described in REST Wrappers for SFAP APIs. |

## Android APIs for Dynamic Scope Retrieval

Starting in Mobile SDK 13.2, the `UserAccount` class stores and exposes the OAuth scopes granted during authentication.

### Java

```java
import com.salesforce.androidsdk.accounts.UserAccount;
import com.salesforce.androidsdk.accounts.UserAccountManager;
import java.util.List;

// Get the current user's granted scopes.
UserAccount currentUser = UserAccountManager.getInstance().getCurrentUser();
List<String> grantedScopes = currentUser.getScope(); // Returns list of scope strings.

// Example: Check if a specific scope was granted.
if (grantedScopes != null && grantedScopes.contains("sfap_api")) {
    Log.d(TAG, "User has sfap_api scope");
}
```

### Kotlin

```kotlin
import com.salesforce.androidsdk.accounts.UserAccount
import com.salesforce.androidsdk.accounts.UserAccountManager

// Get the current user's granted scopes.
val currentUser = UserAccountManager.getInstance().currentUser
val grantedScopes = currentUser?.scope // Returns List<String>?

// Example: Check if a specific scope was granted.
grantedScopes?.let { scopes ->
    if ("sfap_api" in scopes) {
        Log.d(TAG, "User has sfap_api scope")
    }
}
```

Starting in Mobile SDK 13.2, the `OAuthConfig` class allows scopes to be null.

### Kotlin

```kotlin
import com.salesforce.androidsdk.config.OAuthConfig

// Create config with no scopes (request all available).
val config = OAuthConfig(
    consumerKey = "your_consumer_key",
    redirectUri = "your_redirect_uri",
    scopes = null // Grants all scopes from the external client app or connected app.
)

// Create config with specific scopes.
val configWithScopes = OAuthConfig(
    consumerKey = "your_consumer_key",
    redirectUri = "your_redirect_uri",
    scopes = listOf("api", "refresh_token", "id")
)
```

## iOS APIs for Dynamic Scope Retrieval

Starting in Mobile SDK 13.2, the `SFOAuthCredentials` class exposes granted OAuth scopes.

### Objective-C

```objective-c
#import <SalesforceSDKCore/SFOAuthCredentials.h>
#import <SalesforceSDKCore/SFUserAccountManager.h>

// Get the current user's granted scopes.
SFUserAccount *currentUser = [SFUserAccountManager sharedInstance].currentUser;
NSArray<NSString *> *grantedScopes = currentUser.credentials.scopes;

// Example: Check if a specific scope was granted.
if (grantedScopes && [grantedScopes containsObject:@"sfap_api"]) {
    NSLog(@"User has sfap_api scope");
}
```

### Swift

```swift
import SalesforceSDKCore

// Get the current user's granted scopes.
if let currentUser = UserAccountManager.shared.currentUserAccount {
    let grantedScopes = currentUser.credentials.scopes

    // Example: Check if a specific scope was granted.
    if let scopes = grantedScopes, scopes.contains("sfap_api") {
        print("User has sfap_api scope")
    }
}
```

Starting in Mobile SDK 13.2, `SFSDKAppConfig` (`BootConfig` in Swift) allows scopes to be optional.

### Objective-C

```objective-c
#import <SalesforceSDKCore/SFSDKAppConfig.h>

// Create config with no scopes (request all available).
NSDictionary *configDict = @{
    @"remoteAccessConsumerKey": @"your_consumer_key",
    @"oauthRedirectURI": @"your_redirect_uri",
    @"shouldAuthenticate": @YES
    // No oauthScopes key; requests all available scopes.
};

SFSDKAppConfig *config = [[SFSDKAppConfig alloc] initWithDict:configDict];
```

### Swift

```swift
import SalesforceSDKCore

// Create config with no scopes (request all available).
let configDict: [String: Any] = [
    "remoteAccessConsumerKey": "your_consumer_key",
    "oauthRedirectURI": "your_redirect_uri",
    "shouldAuthenticate": true
    // No oauthScopes key; requests all available scopes.
]

if let config = BootConfig(configDict) {
    // Use config for authentication.
}
```

## AuthFlowTester Examples

To display granted scopes to users, see these examples from the AuthFlowTester sample app.

### Android (Kotlin)

```kotlin
// From AuthFlowTesterActivity.kt
@Composable
fun UserCredentialsView(user: UserAccount?) {
    user?.let { account ->
        // Display granted scopes.
        account.scope?.let { scopes ->
            InfoSection(title = "Granted Scopes") {
                Text(
                    text = scopes.joinToString(separator = ", "),
                    style = MaterialTheme.typography.bodyMedium
                )
            }
        }
    }
}
```

### iOS (Swift)

```swift
// From SessionDetailViewController.swift
struct UserCredentialsView: View {
    var body: some View {
        if let credentials = UserAccountManager.shared.currentUserAccount?.credentials {
            // Display granted scopes.
            if let scopes = credentials.scopes {
                InfoSection(title: "Granted Scopes") {
                    Text(scopes.joined(separator: ", "))
                }
            }
        }
    }
}
```

## See Also

- [REST Wrappers for SFAP APIs](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/sfap-rest-wrappers.md)
- [Create an External Client App](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.md)
