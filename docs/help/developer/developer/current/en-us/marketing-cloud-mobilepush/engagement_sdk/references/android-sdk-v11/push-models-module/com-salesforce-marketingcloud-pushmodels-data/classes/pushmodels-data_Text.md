---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5a917b214360363192d9535c52aa0e2225a2588ed67fd61aea9721798749b67
title: Text
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-data/classes/pushmodels-data_Text.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-data_Text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bd9e72a01f2682b70fcff10c63e682b2998baaa7fba5fff11d33354a43049e5
products:
  - Marketing Cloud Engagement
---
# Text

**Package:** `com.salesforce.marketingcloud.pushmodels.data`

**Module:** Push Models Module v1.0.2

**Platform:** androidJvm

---

## Overview

A data class representing text content in push notifications. Implements `Parcelable` and `PushView` interfaces.

```kotlin
data class Text(
    val text: String,
    val style: Style.StyleImpl? = null,
    val actions: List<Action>? = listOf()
) : Parcelable, PushView
```

---

## Constructors

### Text

```kotlin
constructor(
    text: String,
    style: Style.StyleImpl? = null,
    actions: List<Action>? = listOf()
)
```

Creates a Text instance with the specified content, optional styling, and optional actions.

**Parameters:**

- `text` - The string content to display
- `style` - Optional styling configuration (defaults to null)
- `actions` - Optional list of actions associated with the text (defaults to empty list)

---

## Properties

### text

```kotlin
val text: String
```

The text content to be displayed.

### style

```kotlin
open override val style: Style.StyleImpl?
```

Optional styling configuration for the text appearance.

### actions

```kotlin
open override val actions: List<Action>?
```

Optional list of actions that can be triggered from this text element.

---

## Functions

### toString

```kotlin
open override fun toString(): String
```

Returns a string representation of the Text object.

**Returns:** String representation of this instance

---

## Companion Object

```kotlin
object Companion
```

Companion object for the Text class.

### Companion Functions

#### parseJson

```kotlin
fun parseJson(json: JSONObject): Text
```

Takes a `JSONObject` and returns a `Text`.

**Parameters:**

- `json` - The JSON representation of the text

**Returns:** `Text`

#### toJson

```kotlin
fun toJson(text: Text): JSONObject
```

Takes a `Text` and returns a `JSONObject`.

**Parameters:**

- `text` - The text to convert

**Returns:** `JSONObject`

---

## Inheritance

- `Parcelable` - Android parcelable interface for serialization
- `PushView` - Interface for push notification view elements
