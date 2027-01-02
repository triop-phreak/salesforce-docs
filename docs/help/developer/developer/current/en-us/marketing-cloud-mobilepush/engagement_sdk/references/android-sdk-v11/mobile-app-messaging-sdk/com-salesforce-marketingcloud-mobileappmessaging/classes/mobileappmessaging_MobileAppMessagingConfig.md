---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc6c9b38d8ef3bebfe30aa096c8d82cf15f6a83ab67a5faa1945faa5c86518ba
title: MobileAppMessagingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/mobile-app-messaging-sdk/com-salesforce-marketingcloud-mobileappmessaging/classes/mobileappmessaging_MobileAppMessagingConfig.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mobileappmessaging_MobileAppMessagingConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f044da6b91abe0e1a67585d371846d1dde4e61d01477668f54113490145c0cb0
products:
  - Marketing Cloud Engagement
---
# MobileAppMessagingConfig

**Package:** `com.salesforce.marketingcloud.mobileappmessaging`

**Inheritance:** `MobileAppMessagingConfig` extends `MamModuleConfig`

## Description

A data class that provides configuration for the MobileAppMessaging module in the Salesforce Marketing Cloud Unified SDK.

## Class Declaration

```kotlin
data class MobileAppMessagingConfig : MamModuleConfig
```

## Properties

| Property              | Type      | Description                                      |
| --------------------- | --------- | ------------------------------------------------ |
| `accessToken`         | `String`  | Access token for authentication                  |
| `analyticsEnabled`    | `Boolean` | Flag indicating whether analytics are enabled    |
| `endpointUrl`         | `String`  | The endpoint URL for the messaging service       |
| `moduleApplicationId` | `String`  | Module application identifier (overrides parent) |
| `tenantId`            | `String`  | Tenant identifier                                |

## Nested Types

### Builder

```kotlin
class Builder
```

A builder class for constructing `MobileAppMessagingConfig` instances.

#### build

```kotlin
fun build(): MobileAppMessagingConfig
```

Builds a `MobileAppMessagingConfig` instance.

**Returns:** `MobileAppMessagingConfig`

### Companion

```kotlin
object Companion
```

Companion object for the configuration class.

#### build (Kotlin DSL)

```kotlin
@JvmStatic
inline fun build(block: MobileAppMessagingConfig.Builder.() -> Unit): MobileAppMessagingConfig
```

Builds a config using the Kotlin DSL.

**Parameters:**

- `block` - A lambda with `MobileAppMessagingConfig.Builder` as its receiver.

**Returns:** `MobileAppMessagingConfig`
