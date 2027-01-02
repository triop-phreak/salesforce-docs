---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2a25701742c6f8090ba4f35d00d23befec78f5cd806d869da1950f30118af55
title: iOS Current Deprecations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/reference-current-deprecations-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-current-deprecations-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f173e32f2d4a460767387d8142e6beed8337a22a919eb0f1883df1d8523330f0
products:
  - Mobile App
---
# iOS Current Deprecations

These lists show currently deprecated Mobile SDK objects and artifacts for iOS, as annotated in the source files. Use this information to prepare for the removal of these artifacts in the release indicated.



## SalesforceSDKManager

Deprecated in 14.0 for removal in 15.0. Setting this flag to `false` selects the OAuth user-agent flow, which is deprecated. The web server flow is used for WebView login going forward. This flag can be removed sooner than 15.0 if the server no longer supports the user-agent flow. Remove any code that sets this flag to `false`.

```swift
public var useWebServerAuthentication: Bool
```

Deprecated in 14.0 for removal in 15.0. Advanced authentication is the default. This flag no longer has a durable purpose.

```swift
public var forceAdvancedAuthentication: Bool
```

## Identity Provider (IDP) Login Flow

Deprecated in 14.0 for removal in 15.0. The IDP / SP login flow has no drop-in replacement. Migrate to advanced authentication. The following public APIs on `SalesforceManager` (`SalesforceSDKManager`) and `UserAccountManager` (`SFUserAccountManager`), along with the identity provider view protocols and view controllers (`SFSDKLoginFlowSelectionView`, `SFSDKUserSelectionView`, `SFSDKUserSelectionNavViewController`, `SFSDKUserSelectionTableViewController`, and `SFSDKUITableViewCell`) and the IDP handling methods on `SFOAuthCoordinator`, are deprecated.

```swift
// SalesforceManager
public var isIdentityProvider: Bool
public var identityProviderURLScheme: String?
public var loginFlowSelectionViewProvider: SFIDPLoginFlowSelectionBlock?
public var idpUserSelectionViewProvider: SFIDPUserSelectionBlock?

// UserAccountManager
public var isIdentityProvider: Bool
public var isIDPEnabled: Bool { get }
public var idpAppURIScheme: String?
public func handleIdentityProviderResponse(from url: URL, with options: [AnyHashable: Any]) -> Bool
```

## SFOAuthSessionRefresher

Deprecated in 14.0 for removal in 15.0. `SFOAuthSessionRefresher` bypasses the centralized token refresh coordinator. Use `UserAccountManager.refresh(credentials:)` instead.

```swift
class SFOAuthSessionRefresher: NSObject
```

## OAuth Error Constants

Deprecated in 14.0. OAuth error string constants in `SFSDKOAuthConstants` are deprecated. Use typed `SFOAuthErrorCode` values.

## TestSetupUtils

Deprecated in 14.0 for removal in 15.0. These instant-auth helpers are incompatible with DPoP.

- `populateUILoginInfoFromConfigFileForClass:`
- `populateAuthCredentialsFromConfigFileForClass:`
- `populateAuthCredentialsFromString:`
- `populateAuthCredentialsFromString:initializeSdk:`
