---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eebd9c26d49fb8df7bdf89255d20f7cdafc735ea59d2347b9b0e34a7527481e2
title: SFNotificationServiceConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/extension-sdk/classes/sfnotificationserviceconfig.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfnotificationserviceconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b104526b450a591a7066937baa52efbd13cc3e48ff4597bcc0be741502d20eb5
products:
  - Marketing Cloud Engagement
---
# SFNotificationServiceConfig

`Class`

The configuration class for the notification service which provides configuration options for notification service extension, including option for setting logging levels.

## Declaration

```swift
@objc(SFMCNotificationServiceConfig)
public final class SFNotificationServiceConfig : NSObject

@objc
public let logLevel: LogLevel

@objc
public let shouldShowCarouselThumbnail: Bool

@objc
public init(logLevel: LogLevel = .none, shouldShowCarouselThumbnail: Bool = true)
```

## Properties

### `logLevel`

The log level used for notification service extension. The default is `.none` .

```swift
@objc
public let logLevel: LogLevel
```

---

### `shouldShowCarouselThumbnail`

Indicates whether a thumbnail should be displayed for carousel notifications. The default is `true` .

```swift
@objc
public let shouldShowCarouselThumbnail: Bool
```

---

## Initializers

### `init(logLevel:shouldShowCarouselThumbnail:)`

Initializes the notification service configuration with a specified log level and thumbnail generation flag.

```swift
@objc
public init(logLevel: LogLevel = .none, shouldShowCarouselThumbnail: Bool = true)
```

**Parameters:**

- `logLevel`: The desired logging level. Defaults to `.none`.
- `shouldShowCarouselThumbnail`: Flag to display carousel thumbnail. Defaults to `true`.

---
