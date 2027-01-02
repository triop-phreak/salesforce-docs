---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f46eb403d4b675c1e6f29a652b07e5e2a321c3b8301eb03719bf821ae2d261fc
title: Media
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-data/classes/pushmodels-data_Media.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-data_Media.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a286faa0f87011305789a50e0a639c2505858d8f52b23e400121e5d0dbc04849
products:
  - Marketing Cloud Engagement
---
# Media

**Package:** `com.salesforce.marketingcloud.pushmodels.data`

**Module:** Push Models Module v1.0.2

**Platform:** androidJvm

## Overview

```kotlin
data class Media(
    val url: String,
    val altText: Text? = null,
    val style: Style? = null,
    val actions: List<Action>? = listOf()
) : PushView, Parcelable
```

A data class representing media content in push notifications. Implements both `PushView` and Android's `Parcelable` interface.

## Constructors

### Media

```kotlin
constructor(
    url: String,
    altText: Text? = null,
    style: Style? = null,
    actions: List<Action>? = listOf()
)
```

Creates a Media instance with the specified parameters.

## Properties

### url

```kotlin
val url: String
```

The URL of the media resource.

### altText

```kotlin
val altText: Text?
```

Optional alternative text description for the media.

### style

```kotlin
open override val style: Style?
```

Optional styling information for the media display. Overrides `PushView.style`.

### actions

```kotlin
open override val actions: List<Action>?
```

Optional list of actions associated with the media. Overrides `PushView.actions`.

## Functions

### toString

```kotlin
open override fun toString(): String
```

Returns a string representation of the Media object.

## Nested Types

### Companion

```kotlin
object Companion
```

Companion object for the Media class.

#### Companion Functions

##### parseJson

```kotlin
fun parseJson(json: JSONObject): Media
```

Takes a `JSONObject` and returns a `Media`.

**Parameters:**

- `json`: JSONObject - The JSON representation of the media

**Returns:** `Media`

##### toJson

```kotlin
fun toJson(media: Media): JSONObject
```

Takes a `Media` and returns a `JSONObject`.

**Parameters:**

- `media`: Media - The media to convert

**Returns:** `JSONObject`
