---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e4f996bbba74d79f187099318b9b2a60c9b73ca5128749233e5dd8ac22acbe7
title: MobileAppMessagingConfigBuilder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/mam-core/classes/mobileappmessagingconfigbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mobileappmessagingconfigbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b77c4d4b1dc6e4274cd6edb00cd0b1c1148fb3a67887f64252d78d72adcebc1
products:
  - Marketing Cloud Engagement
---
# MobileAppMessagingConfigBuilder

`Class`

Builds the `MobileAppMessagingConfig` object for the MAM Core module. Pass the result to `ConfigBuilder.setMAM(config:)`.

## Declaration

```swift
@objc(SFMobileAppMessagingConfigBuilder)
public class MobileAppMessagingConfigBuilder : NSObject

@objc
public init(appId: String)

@discardableResult
@objc
public func build() -> MobileAppMessagingConfig

@discardableResult
@objc
public func setAnalyticsEnabled(_ enabled: Bool) -> MobileAppMessagingConfigBuilder

@discardableResult
@objc
public func setTenantId(_ tenantID: String) -> MobileAppMessagingConfigBuilder

@discardableResult
@objc
public func setAccessToken(_ accessToken: String) -> MobileAppMessagingConfigBuilder

@discardableResult
@objc
public func setMAMUrl(_ baseURL: URL) -> MobileAppMessagingConfigBuilder
```

## Initialization

### `init(appId:)`

Initialize MobileAppMessagingConfigBuilder with appId.

```swift
@objc
public init(appId: String)
```

**Parameters:**

- `appId`: The app ID.

---

## Build Method

### `build()`

Creates a MobileAppMessaging config containing the current builder configuration settings. This can be passed to the ConfigBuilder method(s)

```swift
@discardableResult
@objc
public func build() -> MobileAppMessagingConfig
```

---

## Configuration Methods

### `setAnalyticsEnabled(_:)`

Set preferred configuration to enable or disable analytics for the module.

```swift
@discardableResult
@objc
public func setAnalyticsEnabled(_ enabled: Bool) -> MobileAppMessagingConfigBuilder
```

**Parameters:**

- `enabled`: Set to `true` to enable analytics or `false` to disable it.

**Returns:** MobileAppMessagingConfigBuilder instancetype value

---

### `setTenantId(_:)`

Set Tenant ID.

```swift
@discardableResult
@objc
public func setTenantId(_ tenantID: String) -> MobileAppMessagingConfigBuilder
```

**Parameters:**

- `tenantID`: The tenant ID.

**Returns:** MobileAppMessagingConfigBuilder instancetype value

---

### `setAccessToken(_:)`

Sets Access Token.

```swift
@discardableResult
@objc
public func setAccessToken(_ accessToken: String) -> MobileAppMessagingConfigBuilder
```

**Parameters:**

- `accessToken`: The access token.

**Returns:** MobileAppMessagingConfigBuilder instancetype value

---

### `setMAMUrl(_:)`

Set the tenant specific endpoint url for your application.

```swift
@discardableResult
@objc
public func setMAMUrl(_ baseURL: URL) -> MobileAppMessagingConfigBuilder
```

**Parameters:**

- `baseURL`: The server that the module communicates with.

**Returns:** MobileAppMessagingConfigBuilder instancetype value

---
