---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62b58c6eabaa4cc2e497a0e3f0bd068cc725ccecff0cfce1fa528fb2a459e49e
title: InAppMessagingFeatureConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/in-app-messaging-feature-module/com-salesforce-marketingcloud-inappmessagingfeature-config/classes/inappmessagingfeature-config_InAppMessagingFeatureConfig.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagingfeature-config_InAppMessagingFeatureConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8338b8bdf30549e822bc25e9bc86a5df0b5eebde86784e1f7d2c7c1837d7cffd
products:
  - Marketing Cloud Engagement
---
# InAppMessagingFeatureConfig

**Package:** `com.salesforce.marketingcloud.inappmessagingfeature.config`

**Module:** In App Messaging Feature Module v1.0.0

## Overview

```kotlin
class InAppMessagingFeatureConfig : InAppMessagingFeatureModuleConfig
```

Configuration class for the In App Messaging Feature of the Salesforce Marketing Cloud SDK.

## Usage Examples

### Kotlin DSL

```kotlin
val config = InAppMessagingFeatureConfig {
    eventListener = myEventListener
    urlHandler = myUrlHandler
    typeface = Typeface.DEFAULT_BOLD
    statusBarColor = 0xFFFF8040.toInt()
}
```

### Builder Pattern (Java-friendly)

```kotlin
val config = InAppMessagingFeatureConfig.builder()
    .setEventListener(myEventListener)
    .setUrlHandler(myUrlHandler)
    .setTypeface(Typeface.DEFAULT_BOLD)
    .setStatusBarColor(0xFFFF8040.toInt())
    .build()
```

## Properties

| Property         | Type                                 | Annotations              | Description                                                           |
| ---------------- | ------------------------------------ | ------------------------ | --------------------------------------------------------------------- |
| `eventListener`  | `InAppMessageManager.EventListener?` | `@JvmField`              | Optional event listener for in-app message lifecycle callbacks        |
| `urlHandler`     | `UrlHandler?`                        | `@JvmField`              | Optional URL handler for customizing how URLs in messages are handled |
| `typeface`       | `Typeface?`                          | `@JvmField`              | Optional typeface for in-app message text                             |
| `statusBarColor` | `Int?`                               | `@ColorInt`, `@JvmField` | Optional status bar color for in-app messages                         |

## Methods

### equals

```kotlin
open operator override fun equals(other: Any?): Boolean
```

Standard equality comparison.

### hashCode

```kotlin
open override fun hashCode(): Int
```

Returns hash code for the configuration object.

### toBuilder

```kotlin
fun toBuilder(): InAppMessagingFeatureConfig.Builder
```

Creates a new Builder with the current configuration values.

## Nested Types

### Builder

```kotlin
class Builder
```

Builder class for constructing `InAppMessagingFeatureConfig` instances.

### Companion

```kotlin
object Companion
```

Companion object for the configuration class.

## See Also

- `InAppMessagingFeature`
- `InAppMessageManager.EventListener`
- `UrlHandler`
