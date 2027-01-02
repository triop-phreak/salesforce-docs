---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21a36416ec6eb47890420b4151f3f55015df43de0f73f6374373441b175aec35
title: InAppMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/in-app-messaging-models-module/com-salesforce-marketingcloud-inappmessaging-models/classes/inappmessaging-models_InAppMessage.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessaging-models_InAppMessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc7c661b0756ddfc7c6a4ecbfc6a668d810a76c499eb205b0dc28981ae633b82
products:
  - Marketing Cloud Engagement
---
# InAppMessage

## Overview

`InAppMessage` is a data class in the Salesforce Marketing Cloud Unified SDK that represents an in-app message configuration. It implements the Android `Parcelable` interface for efficient serialization.

**Package:** `com.salesforce.marketingcloud.inappmessaging.models`  
**Module:** inappmessagingmodelsmodule  
**Version:** 1.0.0  
**SDK Version:** 11.0

## Class Declaration

```kotlin
data class InAppMessage(
    // constructor parameters listed below
) : Parcelable
```

## Constructor

### Parameters

| Parameter                  | Type                              | Default Value                | Description                                                    |
| -------------------------- | --------------------------------- | ---------------------------- | -------------------------------------------------------------- |
| `id`                       | `String`                          | -                            | Message identifier                                             |
| `priority`                 | `Int`                             | `999`                        | Message priority for display ordering                          |
| `startDateUtc`             | `Date?`                           | `null`                       | Message start date in UTC                                      |
| `endDateUtc`               | `Date?`                           | `null`                       | Message end date in UTC                                        |
| `modifiedDateUtc`          | `Date?`                           | `null`                       | Last modification date in UTC                                  |
| `displayLimit`             | `Int`                             | `1`                          | Maximum number of times the message can be displayed           |
| `displayCount`             | `Int`                             | `0`                          | Current count of how many times the message has been displayed |
| `type`                     | `InAppMessage.Type`               | -                            | Message type (for example, `modal`, `bannerTop`, `full`)       |
| `windowColor`              | `String?`                         | `null`                       | Window background color                                        |
| `displayDuration`          | `Long`                            | `-1`                         | Display duration in milliseconds (-1 for indefinite)           |
| `backgroundColor`          | `String?`                         | -                            | Message background color                                       |
| `cornerRadius`             | `InAppMessage.Size`               | `Size.s`                     | Corner radius size                                             |
| `layoutOrder`              | `InAppMessage.LayoutOrder`        | `LayoutOrder.ImageTitleBody` | Component layout order                                         |
| `media`                    | `InAppMessage.Media?`             | `null`                       | Media configuration (image/video)                              |
| `title`                    | `InAppMessage.TextField?`         | `null`                       | Title text field configuration                                 |
| `body`                     | `InAppMessage.TextField?`         | `null`                       | Body text field configuration                                  |
| `tertiaryText`             | `InAppMessage.TertiaryTextField?` | `null`                       | Tertiary text field with hyperlink support                     |
| `closeButton`              | `InAppMessage.CloseButton?`       | `null`                       | Close button configuration                                     |
| `buttonConfiguration`      | `InAppMessage.ButtonConfig`       | `ButtonConfig.twoUp`         | Button layout configuration                                    |
| `buttons`                  | `List<InAppMessage.Button>?`      | `null`                       | List of action buttons                                         |
| `messageDelaySec`          | `Int`                             | `0`                          | Delay before displaying the message in seconds                 |
| `displaySuppressionAction` | `List<String>?`                   | `null`                       | List of actions that suppress message display                  |
| `shadow`                   | `InAppMessage.Shadow?`            | `null`                       | Shadow effect configuration                                    |
| `additionalMargin`         | `InAppMessage.Margin?`            | `null`                       | Additional margin spacing                                      |
| `animation`                | `InAppMessage.Animation?`         | `null`                       | Animation configuration                                        |
| `border`                   | `InAppMessage.Border?`            | `null`                       | Border configuration                                           |
| `appLimitOverride`         | `Boolean`                         | `false`                      | Override app-level display limits                              |
| `source`                   | `Event.Producer`                  | -                            | Event producer source                                          |

## Properties

All constructor parameters are exposed as public properties with the `@JvmField` annotation, making them directly accessible from both Kotlin and Java code.

## Methods

### Data Class Methods

#### component1() through component28()

```kotlin
fun component1(): String  // id
fun component2(): Int     // priority
// ... through component28
```

Component functions for destructuring the data class.

#### copy()

```kotlin
fun copy(
    id: String = this.id,
    priority: Int = this.priority,
    // ... all other parameters with defaults
): InAppMessage
```

Creates a copy of the instance with optional parameter modifications.

#### equals()

```kotlin
fun equals(other: Any?): Boolean
```

Compares this instance with another object for equality.

#### hashCode()

```kotlin
fun hashCode(): Int
```

Returns a hash code value for the object.

#### toString()

```kotlin
fun toString(): String
```

Returns a string representation of the object.

### Parcelable Methods

#### describeContents()

```kotlin
fun describeContents(): Int
```

Describe the kinds of special objects contained in this Parcelable instance.

#### writeToParcel()

```kotlin
fun writeToParcel(parcel: Parcel, flags: Int): Unit
```

Flatten this object into a Parcel.

### Companion Object

#### CREATOR

```kotlin
companion object {
    val CREATOR: Parcelable.Creator<InAppMessage>
}
```

Used by the Android framework for parceling and unparceling `InAppMessage` instances.

## Nested Types

### Enums

#### Alignment

Defines component alignment options.

**Values:**

- `beginning`
- `center`
- `end`

#### ButtonConfig

Defines button layout configurations.

**Values:**

- `stacked`
- `twoUp`

#### ContentMode

Defines media content scaling modes.

**Values:**

- `fit`
- `fill`

#### LayoutOrder

Defines the order of message components.

**Values:**

- `ImageTitleBody`
- `TitleImageBody`

#### Size

Predefined size values for various styling properties.

**Values:**

- `xs` - Extra small
- `s` - Small
- `m` - Medium
- `l` - Large
- `xl` - Extra large
- `xxl` - Extra extra large

#### TextAlignment

Text alignment options.

**Values:**

- `beginning`
- `center`
- `end`

#### Type

Message type variants.

**Values:**

- `bannerTop`
- `bannerBottom`
- `modal`
- `full`
- `fullImageFill`
- `pushPrimer`

#### Animation.AnimationType

Animation styles for `Animation`.

**Values:**

- `slideTop`
- `slideBottom`
- `slideLeft`
- `slideRight`

#### Button.ActionType

Action types for `Button`.

**Values:**

- `close`
- `url`
- `pushSettings`
- `locationSettings`
- `pushPermission`

#### Font.FontStyle

Font style options for `Font`.

**Values:**

- `regular`
- `bold`
- `italic`

#### Media.ImageSize

Image size options for `Media`.

**Values:**

- `full`
- `e2e`
- `inset`

### Data Classes

#### Animation

Animation settings for the in-app message.

```kotlin
data class Animation(
    val type: AnimationType? = null,  // Animation style
    val duration: Int = 450            // Animation duration in milliseconds
) : Parcelable
```

#### Border

Border styling configuration.

```kotlin
data class Border(
    val width: Size = Size.s,     // Border width
    val color: String? = null     // Border color (hex or named)
) : Parcelable
```

#### Button

Action button configuration.

```kotlin
data class Button(
    val id: String,                                      // Button identifier
    val index: Int = 0,                                  // Button index for ordering
    val text: String,                                    // Button text
    val actionType: ActionType = ActionType.close,       // Action type
    val action: String? = null,                          // Action value/URL
    val backgroundColor: String? = null,                 // Background color
    val cornerRadius: Size = Size.s,                     // Corner radius
    val font: Font? = null,                              // Font configuration
    val border: Border? = null,                          // Border configuration
    val margin: Margin? = null,                          // Margin spacing
    val additionalMargin: Margin? = null,                // Additional margin
    val textAlignment: TextAlignment = TextAlignment.center,  // Text alignment
    val shadow: Shadow? = null                           // Shadow effect
) : Parcelable
```

#### CloseButton

Close button configuration.

```kotlin
data class CloseButton(
    val alignment: Alignment = Alignment.end,      // Button alignment
    val iconColor: String? = null,                 // Icon color
    val backgroundColor: String? = null,           // Background color
    val additionalMargin: Margin? = null          // Additional margin
) : Parcelable
```

#### Font

Font configuration.

```kotlin
data class Font(
    val size: Size = Size.s,          // Font size
    val color: String? = null,        // Font color
    val style: FontStyle? = null,     // Font style (bold, italic, etc.)
    val fontFamily: String? = null    // Font family name
) : Parcelable
```

#### Margin

Spacing configuration for all sides.

```kotlin
data class Margin(
    val top: Size? = null,       // Top margin
    val bottom: Size? = null,    // Bottom margin
    val left: Size? = null,      // Left margin
    val right: Size? = null      // Right margin
) : Parcelable
```

#### Media

Image or video media configuration.

```kotlin
data class Media(
    val url: String,                                  // Media URL
    val altText: String? = null,                      // Accessibility alt text
    val size: ImageSize = ImageSize.e2e,              // Image size
    val cornerRadius: Size = Size.s,                  // Corner radius
    val altMedia: String? = null,                     // Alternative media URL
    val insetSize: Size? = null,                      // Inset size
    val border: Border? = null,                       // Border configuration
    val shadow: Shadow? = null,                       // Shadow effect
    val margin: Margin? = null,                       // Margin spacing
    val additionalMargin: Margin? = null,             // Additional margin
    val aspectRatio: String = DEFAULT_ASPECT_RATIO,   // Aspect ratio
    val contentMode: ContentMode = ContentMode.fill   // Content scaling mode
) : Parcelable
```

The `Media` class has a companion object with two constants.

```kotlin
object Companion {
    const val BANNER_ASPECT_RATIO: String
    const val DEFAULT_ASPECT_RATIO: String
}
```

`BANNER_ASPECT_RATIO` and `DEFAULT_ASPECT_RATIO` are `String` constants. `DEFAULT_ASPECT_RATIO` is the default value of `aspectRatio`.

#### Shadow

Shadow effect configuration.

```kotlin
data class Shadow(
    val length: Size? = null,    // Shadow length/blur radius
    val color: String? = null    // Shadow color
) : Parcelable
```

#### TextField

Basic text field configuration.

```kotlin
data class TextField(
    val text: String,                               // Text content
    val alignment: Alignment = Alignment.center,    // Text alignment
    val font: Font? = null,                         // Font configuration
    val margin: Margin? = null,                     // Margin spacing
    val additionalMargin: Margin? = null           // Additional margin
) : Parcelable
```

#### TertiaryTextField

Text field with hyperlink support, extends TextField functionality.

```kotlin
data class TertiaryTextField(
    val text: String,                               // Text content
    val alignment: Alignment = Alignment.center,    // Text alignment
    val font: Font? = null,                         // Font configuration
    val margin: Margin? = null,                     // Margin spacing
    val additionalMargin: Margin? = null,          // Additional margin
    val hyperlinks: List<String>? = null,          // List of hyperlink URLs
    val linkColor: String? = null                  // Hyperlink color
) : Parcelable
```

## Usage Example

```kotlin
// Create a simple modal in-app message
val message = InAppMessage(
    id = "msg_12345",
    type = InAppMessage.Type.modal,
    backgroundColor = "#FFFFFF",
    title = InAppMessage.TextField(
        text = "Welcome!",
        font = InAppMessage.Font(
            size = InAppMessage.Size.l,
            color = "#000000"
        )
    ),
    body = InAppMessage.TextField(
        text = "Thanks for using our app!",
        font = InAppMessage.Font(
            size = InAppMessage.Size.m,
            color = "#333333"
        )
    ),
    buttons = listOf(
        InAppMessage.Button(
            id = "btn_1",
            text = "Got it!",
            actionType = ActionType.close,
            backgroundColor = "#007AFF"
        )
    ),
    closeButton = InAppMessage.CloseButton(
        alignment = InAppMessage.Alignment.end,
        iconColor = "#666666"
    ),
    source = Event.Producer.SFMC
)
```

## Notes

- All properties use `@JvmField` annotation for direct Java interoperability
- Color values can be specified as hex strings (e.g., "#FFFFFF") or named colors
- Nullable properties allow for flexible configuration
- Default values are provided for most styling properties
- The class implements `Parcelable` for efficient passing between Android components
