---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 479e617927e29c9bfc18a78069a4b40f1feaf1d1dd74b76de0979ae9515dcf29
title: CarouselFullTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-rich-carousel/classes/pushmodels-rich-carousel_CarouselFullTemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-rich-carousel_CarouselFullTemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 511c2735af95db018ae7999a2b1f800e11aee3b55fc03d4bfabce698b359e062
products:
  - Marketing Cloud Engagement
---
# CarouselFullTemplate

## Package

`com.salesforce.marketingcloud.pushmodels.rich.carousel`

## Description

`CarouselFullTemplate` is a data class that extends `Template` and is used to display a list of items in a carousel format for push notifications.

## Class Declaration

```kotlin
data class CarouselFullTemplate(
    val items: List<CarouselFullTemplate.CarouselItem>,
    val selectedIndex: Int = DEFAULT_SELECTED_INDEX,
    val style: Style? = null
) : Template
```

## Constructors

### Primary Constructor

```kotlin
CarouselFullTemplate(
    items: List<CarouselFullTemplate.CarouselItem>,
    selectedIndex: Int = DEFAULT_SELECTED_INDEX,
    style: Style? = null
)
```

**Parameters:**

- **items**: `List<CarouselFullTemplate.CarouselItem>` - The list of carousel items to display
- **selectedIndex**: `Int` - The initially selected item index (defaults to `DEFAULT_SELECTED_INDEX`)
- **style**: `Style?` - Optional styling configuration for the carousel (nullable, defaults to null)

## Properties

| Property        | Type                                      | Override | Description                                             |
| --------------- | ----------------------------------------- | -------- | ------------------------------------------------------- |
| `identifier`    | `String?`                                 | Yes      | Optional identifier for the template (defaults to null) |
| `items`         | `List<CarouselFullTemplate.CarouselItem>` | No       | The list of items in the carousel                       |
| `selectedIndex` | `Int`                                     | No       | The index of the currently selected item                |
| `style`         | `Style?`                                  | Yes      | Optional style configuration                            |
| `type`          | `Template.Type`                           | Yes      | The template type identifier                            |

## Methods

### toString()

```kotlin
open override fun toString(): String
```

Returns a string representation of the CarouselFullTemplate object.

## Nested Types

### CarouselItem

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

A data class representing a single item in the carousel.

**Constructor Parameters:**

- **identifier**: `String` - Unique identifier for the carousel item
- **media**: `Media` - Media content to display in the item
- **title**: `Text?` - Optional title text (nullable, defaults to null)
- **subTitle**: `Text?` - Optional subtitle text (nullable, defaults to null)
- **style**: `Style?` - Optional styling for the item (nullable, defaults to null)
- **actions**: `List<Action>?` - Optional list of actions (nullable, defaults to `listOf(Action.OpenApp)`)

**Interfaces:**

- `Parcelable` - Implements Android serialization
- `PushView` - Implements push notification rendering

## Module Information

- **Module**: Push Models Module v1.0.2
- **SDK**: Salesforce Marketing Cloud Unified SDK 11.0.0
- **Target**: androidJvm
