---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b1826a54812540ac36ee621de759fcddbb5126c2795594affbb9985c5907481
title: MarketingCloudConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud/classes/_MarketingCloudConfig.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/_MarketingCloudConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 992d59013c1d5862be412e288b5b5255ae1fd58bec43dd7a2fc78bc45246ebbc
products:
  - Marketing Cloud Engagement
---
# MarketingCloudConfig

**Package:** `com.salesforce.marketingcloud`

**Type:** `data class`

**Extends:** `EngagementModuleConfig`

## Overview

The `MarketingCloudConfig` class is a data configuration class for the Salesforce Marketing Cloud Unified SDK. It contains all configuration parameters needed to initialize and customize the Marketing Cloud SDK functionality.

## Class Declaration

```kotlin
data class MarketingCloudConfig : EngagementModuleConfig
```

## Properties

### Required Configuration

| Property                  | Type     | Description                                         |
| ------------------------- | -------- | --------------------------------------------------- |
| `accessToken`             | `String` | Authentication token for Marketing Cloud API access |
| `applicationId`           | `String` | Unique identifier for the application               |
| `marketingCloudServerUrl` | `String` | The Marketing Cloud server URL endpoint             |

### Optional Configuration

| Property                                    | Type                                         | Description                                                   |
| ------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------- |
| `mid`                                       | `String?`                                    | Marketing Cloud Member ID (nullable)                          |
| `analyticsEnabled`                          | `Boolean`                                    | Enables or disables analytics tracking                        |
| `piAnalyticsEnabled`                        | `Boolean`                                    | Enables or disables Predictive Intelligence analytics         |
| `inboxEnabled`                              | `Boolean`                                    | Enables or disables inbox messaging functionality             |
| `geofencingEnabled`                         | `Boolean`                                    | Enables or disables geofencing features                       |
| `proximityEnabled`                          | `Boolean`                                    | Enables or disables proximity/beacon messaging                |
| `delayRegistrationUntilContactKeyIsSet`     | `Boolean`                                    | Delays device registration until contact key is provided      |
| `markMessageReadOnInboxNotificationOpen`    | `Boolean`                                    | Auto-marks inbox messages as read when notification is opened |
| `useLegacyPiIdentifier`                     | `Boolean`                                    | Uses legacy identifier format for Predictive Intelligence     |
| `urlHandler`                                | `UrlHandler?`                                | Custom handler for URL processing (nullable)                  |
| `proximityNotificationCustomizationOptions` | `ProximityNotificationCustomizationOptions?` | Customization options for proximity notifications (nullable)  |

All properties are annotated with `@JvmField` for Java interoperability.

## Nested Types

### Builder

```kotlin
class Builder
```

Builder pattern implementation for constructing `MarketingCloudConfig` instances.

#### build

```kotlin
fun build(context: Context): MarketingCloudConfig
```

Builds the `MarketingCloudConfig`.

**Parameters:**

- `context` (`Context`) - Android context

**Returns:** `MarketingCloudConfig`

#### setAccessToken

```kotlin
fun setAccessToken(accessToken: String): MarketingCloudConfig.Builder
```

Sets the access token.

**Parameters:**

- `accessToken` (`String`) - The access token

**Returns:** `MarketingCloudConfig.Builder`

#### setAnalyticsEnabled

```kotlin
fun setAnalyticsEnabled(analyticsEnabled: Boolean): MarketingCloudConfig.Builder
```

Enables or disables analytics.

**Parameters:**

- `analyticsEnabled` (`Boolean`) - Whether analytics is enabled

**Returns:** `MarketingCloudConfig.Builder`

#### setApplicationId

```kotlin
fun setApplicationId(applicationId: String): MarketingCloudConfig.Builder
```

Sets the application ID.

**Parameters:**

- `applicationId` (`String`) - The application ID

**Returns:** `MarketingCloudConfig.Builder`

#### setDelayRegistrationUntilContactKeyIsSet

```kotlin
fun setDelayRegistrationUntilContactKeyIsSet(delay: Boolean): MarketingCloudConfig.Builder
```

Sets the behavior of the initial registration for the contact key. Defaults to `false`. Set to `true` to delay the initial registration call until the contact key is set.

**Parameters:**

- `delay` (`Boolean`) - Whether to delay the initial registration until the contact key is set

**Returns:** `MarketingCloudConfig.Builder`

#### setGeofencingEnabled

```kotlin
fun setGeofencingEnabled(geofenceEnabled: Boolean): MarketingCloudConfig.Builder
```

Enables or disables geofencing.

**Parameters:**

- `geofenceEnabled` (`Boolean`) - Whether geofencing is enabled

**Returns:** `MarketingCloudConfig.Builder`

#### setInboxEnabled

```kotlin
fun setInboxEnabled(inboxEnabled: Boolean): MarketingCloudConfig.Builder
```

Enables or disables Inbox.

**Parameters:**

- `inboxEnabled` (`Boolean`) - Whether Inbox is enabled

**Returns:** `MarketingCloudConfig.Builder`

#### setLegacyEncryptionDependencyForciblyRemoved

```kotlin
fun setLegacyEncryptionDependencyForciblyRemoved(force: Boolean): MarketingCloudConfig.Builder
```

**warning:** You can forcibly remove the legacy encryption dependency. However, removing it prevents data migration from SDK versions 8.1.x and earlier, and can result in loss of state or data.

This dependency is safe to remove if:

- Your app's first SDK version was 8.2 or later.
- All your users have moved from versions of your app that use SDK 8.1.x or earlier to a version that uses SDK 8.2 or later.

Defaults to `false`. Set to `true` if you excluded the dependency in your `build.gradle` file. Excluding the dependency is a manual process. This setting only tells the SDK that you omitted the dependency intentionally.

**Parameters:**

- `force` (`Boolean`) - Whether the dependency was intentionally removed

**Returns:** `MarketingCloudConfig.Builder`

#### setMarketingCloudServerUrl

```kotlin
fun setMarketingCloudServerUrl(marketingCloudServerUrl: String): MarketingCloudConfig.Builder
```

Sets the tenant-specific endpoint URL for your app.

**Parameters:**

- `marketingCloudServerUrl` (`String`) - The tenant-specific endpoint URL

**Returns:** `MarketingCloudConfig.Builder`

#### setMarkMessageReadOnInboxNotificationOpen

```kotlin
fun setMarkMessageReadOnInboxNotificationOpen(markRead: Boolean): MarketingCloudConfig.Builder
```

By default, the SDK marks an `InboxMessage` as read when the user taps its notification. To turn off this behavior, set this value to `false`.

**Parameters:**

- `markRead` (`Boolean`) - Whether to mark the message as read when its notification is opened

**Returns:** `MarketingCloudConfig.Builder`

#### setMid

```kotlin
fun setMid(mid: String): MarketingCloudConfig.Builder
```

Sets the MID for your app. Find the MID in your Marketing Cloud account profile.

**Parameters:**

- `mid` (`String`) - The numeric MID from your Marketing Cloud profile

**Returns:** `MarketingCloudConfig.Builder`

#### setPiAnalyticsEnabled

```kotlin
fun setPiAnalyticsEnabled(piAnalyticsEnabled: Boolean): MarketingCloudConfig.Builder
```

Enables or disables Predictive Intelligence (PI) analytics.

**Parameters:**

- `piAnalyticsEnabled` (`Boolean`) - Whether PI analytics is enabled

**Returns:** `MarketingCloudConfig.Builder`

#### setProximityEnabled

```kotlin
fun setProximityEnabled(proximityEnabled: Boolean): MarketingCloudConfig.Builder
```

Enables or disables proximity.

**Parameters:**

- `proximityEnabled` (`Boolean`) - Whether proximity is enabled

**Returns:** `MarketingCloudConfig.Builder`

#### setProximityNotificationOptions

```kotlin
fun setProximityNotificationOptions(options: ProximityNotificationCustomizationOptions): MarketingCloudConfig.Builder
```

Sets the proximity notification customization options.

**Parameters:**

- `options` (`ProximityNotificationCustomizationOptions`) - The customization options

**Returns:** `MarketingCloudConfig.Builder`

#### setUrlHandler

```kotlin
fun setUrlHandler(urlHandler: UrlHandler): MarketingCloudConfig.Builder
```

Sets the `UrlHandler`.

**Parameters:**

- `urlHandler` (`UrlHandler`) - The URL handler

**Returns:** `MarketingCloudConfig.Builder`

#### setUseLegacyPiIdentifier

```kotlin
fun setUseLegacyPiIdentifier(useLegacyPiIdentifier: Boolean): MarketingCloudConfig.Builder
```

By default, the SDK uses `RegistrationManager.getContactKey` as the PI identifier for all PI analytics. A future release of the SDK will eliminate this default behavior such that a value must be explicitly set as the PI identifier. Defaults to `true`. To control the PI identifier value yourself, set to `false`.

**Parameters:**

- `useLegacyPiIdentifier` (`Boolean`) - Whether to use the legacy PI identifier

**Returns:** `MarketingCloudConfig.Builder`

### Companion

```kotlin
object Companion
```

Companion object for static utility methods and constants.

#### builder

```kotlin
@JvmStatic
fun builder(): MarketingCloudConfig.Builder
```

Returns a new `MarketingCloudConfig.Builder`.

**Returns:** `MarketingCloudConfig.Builder`

## Methods

### toBuilder()

```kotlin
fun toBuilder(): MarketingCloudConfig.Builder
```

Converts the current configuration instance back into a Builder for modification.

**Returns:** A new `Builder` instance populated with current configuration values

## Usage

This configuration class is typically instantiated using the Builder pattern:

```kotlin
val config = MarketingCloudConfig.Builder()
    .setAccessToken("your-access-token")
    .setApplicationId("your-app-id")
    .setMarketingCloudServerUrl("https://your-server.com")
    .setAnalyticsEnabled(true)
    .build()
```

The configuration object is then passed to the Marketing Cloud SDK during initialization.
