---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73191897de44cf4431c092f2287b93cd0339500b290d9f1152ac3063018259f1
title: ConfigBuilder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/classes/configbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/configbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cabec1919ab060c889832617d236790231f535b3a0709ddc4f4c3125b59dc3a6
products:
  - Marketing Cloud Engagement
---
# ConfigBuilder

`Class`

Builds the `Config` object that you pass to `SFMCSdk.initializeSdk(_:completion:)`. Call the `set` method for each module that your app uses, and then call `build()`.

## Declaration

```swift
@objc(SFMCSdkConfigBuilder)
public class ConfigBuilder : NSObject

override public init()

@objc
public func setCdp(config: ModuleConfig) -> ConfigBuilder

@objc
public func setEngagement(config: ModuleConfig) -> ConfigBuilder

@objc
public func setPersonalization(config: ModuleConfig) -> ConfigBuilder

@objc
public func setPushFeature(config: ModuleConfig) -> ConfigBuilder

@objc
public func setMAM(config: ModuleConfig) -> ConfigBuilder

@objc
public func setInAppMessagingFeature(config: ModuleConfig) -> ConfigBuilder

@objc
public func build() -> Config
```

## Methods

### `init()`

```swift
override public init()
```

---

### `setCdp(config:)`

Set Cdp Module

```swift
@objc
public func setCdp(config: ModuleConfig) -> ConfigBuilder
```

**Parameters:**

- `config`: CDP configuration.

**Returns:** ConfigBuilder

---

### `setEngagement(config:)`

Set Engagement Module

```swift
@objc
public func setEngagement(config: ModuleConfig) -> ConfigBuilder
```

**Parameters:**

- `config`: Engagement module configuration.

**Returns:** ConfigBuilder

---

### `setPersonalization(config:)`

Set Personalization Module Paramter config: Personalization Configuration

```swift
@objc
public func setPersonalization(config: ModuleConfig) -> ConfigBuilder
```

**Returns:** ConfigBuilder

---

### `setPushFeature(config:)`

Set Push Feature Module

```swift
@objc
public func setPushFeature(config: ModuleConfig) -> ConfigBuilder
```

**Parameters:**

- `config`: Module configuration.

**Returns:** ConfigBuilder

---

### `setMAM(config:)`

Set MobileAppMessaging Module

```swift
@objc
public func setMAM(config: ModuleConfig) -> ConfigBuilder
```

**Parameters:**

- `config`: Module configuration.

**Returns:** ConfigBuilder

---

### `setInAppMessagingFeature(config:)`

Set InAppMessaging Feature Module

```swift
@objc
public func setInAppMessagingFeature(config: ModuleConfig) -> ConfigBuilder
```

**Parameters:**

- `config`: Module configuration.

**Returns:** ConfigBuilder

---

### `build()`

Build SDK configuration

```swift
@objc
public func build() -> Config
```

**Returns:** Config for the SDK

---
