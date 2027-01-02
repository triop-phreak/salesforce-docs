---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c3ec3a30f1a64860309f5c15cfdd3f7a143380188d8a7aaa9f86aee73b662ef
title: RichButtonTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-rich-buttons/classes/pushmodels-rich-buttons_RichButtonTemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-rich-buttons_RichButtonTemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f7d39e207a4f1baca59ff3a8eed73c0faa502fc4eb174368b063de6861eefc1
products:
  - Marketing Cloud Engagement
---
# RichButtonTemplate

## Overview

A data class representing a template for displaying rich buttons in push notifications. Part of the Salesforce Marketing Cloud Unified SDK Push Models Module (v1.0.2).

**Package:** `com.salesforce.marketingcloud.pushmodels.rich.buttons`

**Inheritance:** Implements `Template`

## Class Declaration

```kotlin
data class RichButtonTemplate(
    val items: List<RichButtonTemplate.RichButton>,
    val style: Style? = null
) : Template
```

## Description

A carousel template is used to display a list of items in a carousel.

## Constructor

### Primary Constructor

```kotlin
constructor(
    items: List<RichButtonTemplate.RichButton>,
    style: Style? = null
)
```

**Parameters:**

- `items`: List of `RichButton` objects to display
- `style`: Optional styling configuration for the template

## Properties

| Property     | Type                                  | Description                                     |
| ------------ | ------------------------------------- | ----------------------------------------------- |
| `identifier` | `String?`                             | Override from Template, defaults to `null`      |
| `items`      | `List<RichButtonTemplate.RichButton>` | The list of rich buttons to display             |
| `style`      | `Style?`                              | Optional styling configuration                  |
| `type`       | `Template.Type`                       | Override from Template indicating template type |

## Nested Types

### RichButton

```kotlin
data class RichButton(
    val identifier: String,
    val title: Text? = null,
    val icon: String? = null,
    val style: Style? = null,
    val actions: List<Action>? = listOf(Action.OpenApp)
) : Parcelable, PushView
```

**Properties:**

- `identifier`: Unique identifier for the button
- `title`: Optional text content for the button
- `icon`: Optional icon resource string
- `style`: Optional button-specific styling
- `actions`: List of actions to perform; defaults to opening the app

**Methods:**

```kotlin
fun toJson(): JSONObject
```

Converts the `RichButton` to a `JSONObject`.

**Returns:** `JSONObject`

### Companion

```kotlin
object Companion
```

A companion object for the RichButtonTemplate class.

## Methods

### toString

```kotlin
open override fun toString(): String
```

Returns a string representation of the RichButtonTemplate object.

## Related Types

- `Template` - Parent interface
- `Style` - Styling configuration class
- `Action` - Action type for button interactions
- `Text` - Text content class
- `PushView` - Interface for push notification views

---

**Source:** [MarketingCloudSDK-Android JavaDocs](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushmodelsmodule/com.salesforce.marketingcloud.pushmodels.rich.buttons/-rich-button-template/index.html)
