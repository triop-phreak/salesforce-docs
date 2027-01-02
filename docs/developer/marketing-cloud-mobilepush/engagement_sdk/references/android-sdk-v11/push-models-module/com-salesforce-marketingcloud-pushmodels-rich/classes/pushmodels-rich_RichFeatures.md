---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e405d3ba76750cbb1192c76d06891890f98824bc90cba30290a900764d971aac
title: RichFeatures
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-rich/classes/pushmodels-rich_RichFeatures.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-rich_RichFeatures.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aab754a5cdece66d384bb54298893242a0d51c9628ed09444beb91fe9d7dcd02
products:
  - Marketing Cloud Engagement
---
# RichFeatures

## Overview

A data class representing rich notification features in the Salesforce Marketing Cloud Push Models Module. This class implements `Parcelable` for Android serialization.

**Package:** `com.salesforce.marketingcloud.pushmodels.rich`

**Module:** Push Models Module v1.0.2

**Version:** 11.0.0

**Platform:** androidJvm

## Class Declaration

```kotlin
data class RichFeatures(
    val largeIcon: String? = null,
    val smallIcon: String? = null,
    val viewTemplate: Template? = null,
    val buttons: RichButtonTemplate? = null
) : Parcelable
```

## Constructors

### Primary Constructor

```kotlin
constructor(
    largeIcon: String? = null,
    smallIcon: String? = null,
    viewTemplate: Template? = null,
    buttons: RichButtonTemplate? = null
)
```

Creates an instance of RichFeatures with optional parameters for customizing rich push notification features.

## Properties

### largeIcon

```kotlin
val largeIcon: String?
```

Optional URL or identifier for the large icon to be displayed in the notification.

### smallIcon

```kotlin
val smallIcon: String?
```

Optional URL or identifier for the small icon to be displayed in the notification.

### viewTemplate

```kotlin
val viewTemplate: Template?
```

Optional template configuration for the notification view layout. References `com.salesforce.marketingcloud.pushmodels.data.Template`.

### buttons

```kotlin
val buttons: RichButtonTemplate?
```

Optional configuration for interactive buttons in the notification. References `com.salesforce.marketingcloud.pushmodels.rich.buttons.RichButtonTemplate`.

## Methods

### toJson

```kotlin
fun toJson(): String?
```

Serializes the RichFeatures instance to a JSON string representation.

**Returns:** A JSON string representation of the object, or null if serialization fails.

## Types

### Companion

```kotlin
object Companion
```

Companion object for the RichFeatures class, likely containing factory methods or constants for creating instances.

#### fromJson

```kotlin
@JvmStatic
fun fromJson(json: String): RichFeatures?
```

Takes a JSON string and returns a `RichFeatures`. The return type is nullable.

**Parameters:**

- `json` - The JSON string

**Returns:** `RichFeatures?`

---

**Source:** https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushmodelsmodule/com.salesforce.marketingcloud.pushmodels.rich/-rich-features/index.html
