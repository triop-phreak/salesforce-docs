---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c69a41da3fb45a085ee66a4856232df310ac7763b25c8ecab498f8ee59a47350
title: PushFeatureConfigBuilder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/push-feature/classes/pushfeatureconfigbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeatureconfigbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db9518ce8536ab2fface7ce9bafd88cf30522970c7b328f921e00cbbc33521f0
products:
  - Marketing Cloud Engagement
---
# PushFeatureConfigBuilder

`Class`

Builds the `PushFeatureConfig` object for the Push Feature module. Pass the result to `ConfigBuilder.setPushFeature(config:)`.

## Declaration

```swift
@objc(SFPushFeatureConfigBuilder)
public class PushFeatureConfigBuilder : NSObject

@discardableResult
@objc
public func build() -> PushFeatureConfig

@discardableResult
@objc
public func setApplicationControlsBadging(_ enabled: Bool) -> PushFeatureConfigBuilder

@discardableResult
@objc
public func setURLHandlingDelegate(_ delegate: URLHandlingDelegate) -> PushFeatureConfigBuilder
```

## Methods

### `build()`

Creates a PushFeatureConfig containing the current builder configuration settings. This can be passed to the ConfigBuilder method(s)

```swift
@discardableResult
@objc
public func build() -> PushFeatureConfig
```

---

### `setApplicationControlsBadging(_:)`

Sets the configuration value which allows sdk to control application badge count

```swift
@discardableResult
@objc
public func setApplicationControlsBadging(_ enabled: Bool) -> PushFeatureConfigBuilder
```

**Parameters:**

- `enabled`: Enables or disables app badge control.

---

### `setURLHandlingDelegate(_:)`

Set URLHandling delegate to handle URLs in OpenDirect URLs, CloudPage URLs, CloudPage URLs from inbox messages

```swift
@discardableResult
@objc
public func setURLHandlingDelegate(_ delegate: URLHandlingDelegate) -> PushFeatureConfigBuilder
```

**Parameters:**

- `delegate`: The delegate that handles URLs.

---
