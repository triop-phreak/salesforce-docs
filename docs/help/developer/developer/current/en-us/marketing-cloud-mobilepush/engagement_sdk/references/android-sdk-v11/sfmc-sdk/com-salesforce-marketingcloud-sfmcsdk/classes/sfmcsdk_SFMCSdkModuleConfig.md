---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cbcbcad6a28b028bc308d50c8d8126766ed1c72f5f0b310baebbeb41c443a62
title: SFMCSdkModuleConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk/classes/sfmcsdk_SFMCSdkModuleConfig.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk_SFMCSdkModuleConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b31ca9267d0b7644937ea3241c170d10e8e1bb9a4873e1a42f45a7e3ae670016
products:
  - Marketing Cloud Engagement
---
# SFMCSdkModuleConfig

**Package:** `com.salesforce.marketingcloud.sfmcsdk`

**Platform:** androidJvm

---

## Description

```kotlin
class SFMCSdkModuleConfig
```

A configuration builder class for the Salesforce Marketing Cloud Unified SDK. This class facilitates building all supported configurations for `SFMCSdk`. The SDK is initialized using the configuration provided by this class through `SFMCSdk.configure`.

**Note:** Only module configurations that need to be initialized should be provided.

---

## Properties

### cdpModuleConfig

```kotlin
val cdpModuleConfig: CdpModuleConfig?
```

Configuration for the CDP (Customer Data Platform) module.

### engagementModuleConfig

```kotlin
val engagementModuleConfig: EngagementModuleConfig?
```

Configuration for the Engagement module.

### inAppMessagingFeatureModuleConfig

```kotlin
val inAppMessagingFeatureModuleConfig: InAppMessagingFeatureModuleConfig?
```

Configuration for the In-App Messaging feature module.

### mamModuleConfig

```kotlin
val mamModuleConfig: MamModuleConfig?
```

Configuration for the MAM (Mobile Application Messaging) module.

### personalizationModuleConfig

```kotlin
val personalizationModuleConfig: PersonalizationModuleConfig?
```

Configuration for the Personalization module.

### pushFeatureModuleConfig

```kotlin
val pushFeatureModuleConfig: PushFeatureModuleConfig?
```

Configuration for the Push feature module.

---

## Nested Types

### Builder

```kotlin
class Builder
```

Builder class for creating various configurations supported by `SFMCSdk`. Configurations implementing the Config interface (EngagementModuleConfig, PersonalizationModuleConfig, and CdpModuleConfig) can be set.

#### Constructors

##### Builder()

```kotlin
constructor()
```

Creates a new instance of the Builder.

#### Properties

##### cdpModuleConfig

```kotlin
var cdpModuleConfig: CdpModuleConfig?
```

Configuration for the CDP (Customer Data Platform) module.

##### engagementModuleConfig

```kotlin
var engagementModuleConfig: EngagementModuleConfig?
```

Configuration for the Engagement module.

##### inAppMessagingFeatureModuleConfig

```kotlin
var inAppMessagingFeatureModuleConfig: InAppMessagingFeatureModuleConfig?
```

Configuration for the In-App Messaging feature module.

##### mamModuleConfig

```kotlin
var mamModuleConfig: MamModuleConfig?
```

Configuration for the MAM (Mobile App Messaging) module.

##### personalizationModuleConfig

```kotlin
var personalizationModuleConfig: PersonalizationModuleConfig?
```

Configuration for the Personalization module.

##### pushFeatureModuleConfig

```kotlin
var pushFeatureModuleConfig: PushFeatureModuleConfig?
```

Configuration for the Push feature module.

#### Methods

##### build()

```kotlin
fun build(): SFMCSdkModuleConfig
```

Constructs and returns a `SFMCSdkModuleConfig` instance using the configurations set in this builder. All module configurations provided through the builder are initialized.

**Returns:** A configured `SFMCSdkModuleConfig` object.

### Companion

```kotlin
object Companion
```
