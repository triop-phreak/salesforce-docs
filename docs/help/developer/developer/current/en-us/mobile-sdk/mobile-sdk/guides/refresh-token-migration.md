---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caaf32f23074e7cb8045d6301d01ca9f8278e95e33de9280ea5e0cbdad80672b
title: Refresh Token Migration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/refresh-token-migration.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/refresh-token-migration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac8cd728a20bc98452359f47b4363f2b3a874d6a6c6a281083870c920d4807f3
products:
  - Mobile App
---
# Refresh Token Migration

Starting in Mobile SDK 13.2, apps can seamlessly migrate a user's refresh token to a new consumer key or different scopes without requiring the user to log out and log back in.

## Migration Scenarios

Seamless refresh token migration enables apps to adopt different OAuth configurations, including:

- **Token format upgrades** - Migrate from standard opaque tokens to JWT-based access tokens.
- **App type transitions** - Migrate from a connected app to an external client app. See _Salesforce Help_: [Create an External Client App from a Connected App](https://help.salesforce.com/s/articleView?id=sf.external_client_app_migrate_from_connected_app.htm).
- **Scope expansion** - Exchange a refresh token for a new one that includes additional post-login scopes, such as `sfap_api`.

## Migration Behavior Rules

- The migration process exchanges the existing refresh token for a new token using the new OAuth configuration.
- If the new configuration requires additional scopes or uses a different consumer key, the user can see the OAuth approval screen.
- After successful migration, the refresh token and access token are replaced, and the consumer key, redirect URI, and scopes are updated in the user account.
- The user org ID and user ID remain unchanged.
- If migration fails, existing credentials remain unchanged.

## Token Migration APIs for Android

To migrate a user refresh token to a new OAuth configuration on Android, use these methods on `UserAccountManager`.

```kotlin
val currentUser = UserAccountManager.getInstance().currentUser
val newConfig = OAuthConfig(
    consumerKey = "new_consumer_key",
    redirectUri = "new_redirect_uri",
    scopes = listOf("api", "refresh_token", "id", "sfap_api") // Add new scope.
)

UserAccountManager.getInstance().migrateRefreshToken(
    userAccount = currentUser,
    appConfig = newConfig,
    onMigrationSuccess = { migratedUser ->
        Log.d(TAG, "Migration successful for ${migratedUser.username}")
        // User account has been updated with new credentials.
    },
    onMigrationError = { error, errorDesc, exception ->
        Log.e(TAG, "Migration failed: $error - $errorDesc", exception)
        // Handle error; user may need to re-authenticate.
    }
)
```

```java
UserAccount currentUser = UserAccountManager.getInstance().getCurrentUser();
OAuthConfig newConfig = new OAuthConfig(
    "new_consumer_key",
    "new_redirect_uri",
    Arrays.asList("api", "refresh_token", "id", "sfap_api") // Add new scope.
);

UserAccountManagerExtensionKt.migrateRefreshToken(
    UserAccountManager.getInstance(),
    currentUser,
    newConfig,
    migratedUser -> {
        Log.d(TAG, "Migration successful for " + migratedUser.getUsername());
        return null;
    },
    (error, errorDesc, exception) -> {
        Log.e(TAG, "Migration failed: " + error + " - " + errorDesc, exception);
        return null;
    }
);
```

## Token Migration APIs for iOS

To migrate a user refresh token to a new OAuth configuration on iOS, use `migrateRefreshToken` on `UserAccountManager` (Swift) or `SFUserAccountManager` (Objective-C).

```swift
guard let currentUser = UserAccountManager.shared.currentUserAccount else { return }

let newConfigDict: [String: Any] = [
    "remoteAccessConsumerKey": "new_consumer_key",
    "oauthRedirectURI": "new_redirect_uri",
    "oauthScopes": ["api", "refresh_token", "id", "sfap_api"], // Add new scope.
    "shouldAuthenticate": true
]
guard let newConfig = BootConfig(newConfigDict) else { return }

UserAccountManager.shared.migrateRefreshToken(
    for: currentUser,
    newAppConfig: newConfig,
    success: { authInfo, migratedUser in
        print("Migration successful for \(migratedUser.userName ?? "")")
    },
    failure: { authInfo, error in
        print("Migration failed: \(error.localizedDescription)")
    }
)
```

```objective-c
SFUserAccount *currentUser = [SFUserAccountManager sharedInstance].currentUser;
NSDictionary *newConfigDict = @{
    @"remoteAccessConsumerKey": @"new_consumer_key",
    @"oauthRedirectURI": @"new_redirect_uri",
    @"oauthScopes": @[@"api", @"refresh_token", @"id", @"sfap_api"],
    @"shouldAuthenticate": @YES
};
SFSDKAppConfig *newConfig = [[SFSDKAppConfig alloc] initWithDict:newConfigDict];

[[SFUserAccountManager sharedInstance] migrateRefreshTokenFor:currentUser
    newAppConfig:newConfig
    success:^(SFOAuthInfo *authInfo, SFUserAccount *migratedUser) {
        NSLog(@"Migration successful for %@", migratedUser.userName);
    }
    failure:^(SFOAuthInfo *authInfo, NSError *error) {
        NSLog(@"Migration failed: %@", error.localizedDescription);
    }];
```
