---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9824ab66a487c97b0db19313296578df56169e4485ee9517abd20f3473636e7
title: RichButton
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-rich-buttons/classes/pushmodels-rich-buttons_RichButton.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-rich-buttons_RichButton.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 779dfe10cd8bf1f6f4cf03fcd09e2f8bf4659562993b49768132a8393825ba6f
products:
  - Marketing Cloud Engagement
---
# RichButton

**Package:** `com.salesforce.marketingcloud.pushmodels.rich.buttons`

**Module:** Push Models Module v1.0.2

**Hierarchy:** `RichButtonTemplate` > `RichButton`

## Overview

```kotlin
data class RichButton(
    val identifier: String,
    val title: Text? = null,
    val icon: String? = null,
    val style: Style? = null,
    val actions: List<Action>? = listOf(Action.OpenApp)
) : Parcelable, PushView
```

A data class representing a rich button component in the Salesforce Marketing Cloud Unified SDK. This class implements `Parcelable` for Android serialization and `PushView` for view representation.

## Constructors

### RichButton

```kotlin
constructor(
    identifier: String,
    title: Text? = null,
    icon: String? = null,
    style: Style? = null,
    actions: List<Action>? = listOf(Action.OpenApp)
)
```

Creates a new RichButton instance with the specified parameters.

## Properties

### identifier

```kotlin
val identifier: String
```

Unique identifier for the button.

### title

```kotlin
val title: Text?
```

Optional text content for the button.

### icon

```kotlin
val icon: String?
```

Optional icon resource identifier.

### style

```kotlin
open override val style: Style?
```

Optional styling configuration (overrides `PushView`).

### actions

```kotlin
open override val actions: List<Action>?
```

List of actions to execute when the button is pressed. Defaults to `listOf(Action.OpenApp)` (overrides `PushView`).

## Methods

### toJson

```kotlin
fun toJson(): JSONObject
```

Converts the RichButton instance to a JSON object representation.

**Returns:** `JSONObject` containing the serialized button data.

### toString

```kotlin
open override fun toString(): String
```

Returns a string representation of the RichButton instance.

**Returns:** `String` representation of the object.
