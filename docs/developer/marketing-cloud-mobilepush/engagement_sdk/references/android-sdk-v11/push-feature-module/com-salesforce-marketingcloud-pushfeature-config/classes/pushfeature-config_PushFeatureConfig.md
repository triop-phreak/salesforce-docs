---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 327ea0137a60c1ddbe8c645b61ab69c62a7b376387636c2bf29895f32c1398d4
title: PushFeatureConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature-config/classes/pushfeature-config_PushFeatureConfig.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature-config_PushFeatureConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 855e1836e2e00a1d5aa2cdd1ae99fbcb8a62e1eec17fad7c3c2e32a7e046ccac
products:
  - Marketing Cloud Engagement
---
# PushFeatureConfig

## Package

`com.salesforce.marketingcloud.pushfeature.config`

## Overview

A data class that extends `PushFeatureModuleConfig` to configure push notification functionality for the Salesforce Marketing Cloud SDK. It provides settings for Firebase Cloud Messaging integration, notification customization, URL handling, and notification filtering.

## Class Declaration

```kotlin
data class PushFeatureConfig : PushFeatureModuleConfig
```

## Inheritance

- Extends: `PushFeatureModuleConfig`

## Properties

### senderId

```kotlin
@JvmField
val senderId: String?
```

The Firebase Cloud Messaging sender ID for push notifications. This is required for FCM integration.

### notificationCustomizationOptions

```kotlin
@JvmField
val notificationCustomizationOptions: NotificationCustomizationOptions
```

Configuration options for customizing notification appearance and behavior, including icon, sound, LED color, and other visual elements.

### urlHandler

```kotlin
@JvmField
val urlHandler: UrlHandler?
```

Optional handler for processing URLs from push notifications. Implement this interface to customize URL handling behavior.

### shouldShowNotificationListener

```kotlin
@JvmField
val shouldShowNotificationListener: NotificationManager.ShouldShowNotificationListener?
```

Optional listener for filtering or controlling whether notifications should be displayed. Allows dynamic control of notification visibility based on custom logic.

## Methods

### toBuilder()

```kotlin
fun toBuilder(): PushFeatureConfig.Builder
```

Creates a new Builder instance initialized with the current configuration values.

**Returns:** A `Builder` with current configuration values

## Nested Types

### Builder

```kotlin
class PushFeatureConfig.Builder
```

Builder class for constructing `PushFeatureConfig` instances using a fluent API pattern.

#### Builder Methods

##### setSenderId

```kotlin
fun setSenderId(senderId: String?): Builder
```

Sets the Firebase Cloud Messaging sender ID.

**Parameters:**

- `senderId` - The FCM sender ID (typically a 12-digit number)

**Returns:** The Builder instance for method chaining

##### setNotificationCustomizationOptions

```kotlin
fun setNotificationCustomizationOptions(options: NotificationCustomizationOptions): Builder
```

Sets the notification customization options.

**Parameters:**

- `options` - NotificationCustomizationOptions instance with customization settings

**Returns:** The Builder instance for method chaining

##### setUrlHandler

```kotlin
fun setUrlHandler(handler: UrlHandler?): Builder
```

Sets the URL handler for processing notification URLs.

**Parameters:**

- `handler` - UrlHandler implementation or null

**Returns:** The Builder instance for method chaining

##### setShouldShowNotificationListener

```kotlin
fun setShouldShowNotificationListener(listener: NotificationManager.ShouldShowNotificationListener?): Builder
```

Sets the listener for controlling notification visibility.

**Parameters:**

- `listener` - ShouldShowNotificationListener implementation or null

**Returns:** The Builder instance for method chaining

##### build

```kotlin
fun build(): PushFeatureConfig
```

Finalizes the configuration and creates the `PushFeatureConfig` instance.

**Returns:** A new `PushFeatureConfig` instance with the specified configuration

### Companion

```kotlin
object Companion
```

Companion object providing factory methods for creating Builder instances.

#### Companion Methods

##### builder

```kotlin
fun builder(): PushFeatureConfig.Builder
```

Creates a new Builder instance for constructing a `PushFeatureConfig`.

**Returns:** A new `PushFeatureConfig.Builder` instance

## Usage Example

```kotlin
val pushConfig = PushFeatureConfig.builder()
    .setSenderId("123456789012")
    .setNotificationCustomizationOptions(
        NotificationCustomizationOptions.create(R.drawable.ic_notification)
    )
    .setUrlHandler(customUrlHandler)
    .setShouldShowNotificationListener { message ->
        // Return true to show notification, false to suppress
        true
    }
    .build()
```

## Related Types

- **PushFeature** - The main push feature module
- **PushFeatureModuleConfig** - Parent configuration class
- **NotificationCustomizationOptions** - Notification customization settings
- **UrlHandler** - Interface for handling URLs from notifications
- **NotificationManager.ShouldShowNotificationListener** - Interface for notification filtering
