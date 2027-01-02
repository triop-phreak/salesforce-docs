---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3d5962d8dfc8aac3b150c5b488826ab393582d09759b4d68217502108729627
title: CarouselItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-rich-carousel/classes/pushmodels-rich-carousel_CarouselFullTemplate.CarouselItem.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-rich-carousel_CarouselFullTemplate.CarouselItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0816baf0a3710b4439e00be7c30f8bc57034f388de5064c6f8539cdecd12fd0
products:
  - Marketing Cloud Engagement
---
# CarouselItem

## Package

`com.salesforce.marketingcloud.pushmodels.rich.carousel`

## Class Declaration

```kotlin
data class CarouselItem(
    val identifier: String,
    val media: Media,
    val title: Text? = null,
    val subTitle: Text? = null,
    val style: Style? = null,
    val actions: List<Action>? = listOf(Action.OpenApp)
) : Parcelable, PushView
```

## Description

A data class representing an individual item within a carousel template for Salesforce Marketing Cloud push notifications. This class implements both `Parcelable` for Android serialization and `PushView` interface.

## Inheritance

- `android.os.Parcelable`
- `com.salesforce.marketingcloud.pushmodels.data.PushView`

## Constructors

### Primary Constructor

```kotlin
constructor(
    identifier: String,
    media: Media,
    title: Text? = null,
    subTitle: Text? = null,
    style: Style? = null,
    actions: List<Action>? = listOf(Action.OpenApp)
)
```

## Properties

### identifier

```kotlin
val identifier: String
```

Unique identifier for the carousel item.

### media

```kotlin
val media: Media
```

Media content associated with this carousel item.

### title

```kotlin
val title: Text?
```

Optional title text for the carousel item. Default is `null`.

### subTitle

```kotlin
val subTitle: Text?
```

Optional subtitle text for the carousel item. Default is `null`.

### style

```kotlin
open override val style: Style?
```

Optional styling configuration for the carousel item. Default is `null`. Overrides the `style` property from `PushView`.

### actions

```kotlin
open override val actions: List<Action>?
```

Optional list of actions for the carousel item. Defaults to `listOf(Action.OpenApp)`. Overrides the `actions` property from `PushView`.

## Methods

### toJson

```kotlin
fun toJson(): JSONObject
```

Converts the carousel item to a JSON object representation.

**Returns:** `JSONObject` - JSON representation of the carousel item.

### toString

```kotlin
open override fun toString(): String
```

Returns a string representation of the carousel item.

**Returns:** `String` - String representation of the object.
