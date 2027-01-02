---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 773933d75a307d43c7bc6fa73e74aef87a42fb0c5339d084ab39439454bb3b4b
title: Style
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-data/interfaces/pushmodels-data_Style.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-data_Style.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99188cbb7b22b38195a87ebae9f7f28896630f84fd4260e9b3dc9f6cbf58c65e
products:
  - Marketing Cloud Engagement
---
# Style

**Package:** `com.salesforce.marketingcloud.pushmodels.data`  
**Module:** Push Models Module v1.0.2  
**Platform:** androidJvm

## Overview

```kotlin
interface Style : Parcelable
```

An interface for defining text styling in push notifications. Implements Android's `Parcelable` for data transfer.

## Inheritors

- [StyleImpl](#styleimpl)

## Nested Types

### Alignment

```kotlin
enum class Alignment : Enum<Style.Alignment>
```

Enumeration for text alignment options.

**Entries:**

- `B`
- `C`
- `E`

**Functions:**

```kotlin
fun toGravity(): Int
```

**Returns:** `Int`

**Companion:**

```kotlin
object Companion
```

```kotlin
fun fromString(alignment: String?): Style.Alignment?
```

**Parameters:**

- `alignment` - The alignment string

**Returns:** `Style.Alignment?`

### Companion

```kotlin
object Companion
```

Companion object for the Style interface.

**Functions:**

```kotlin
fun fromJson(json: JSONObject): Style.StyleImpl
```

**Parameters:**

- `json` - The JSON representation of the style

**Returns:** `Style.StyleImpl`

```kotlin
fun toJson(style: Style): JSONObject
```

**Parameters:**

- `style` - The style to convert

**Returns:** `JSONObject`

### FontStyle

```kotlin
enum class FontStyle : Enum<Style.FontStyle>
```

Enumeration for font style variations.

**Entries:**

- `R`
- `B`
- `I`

**Companion:**

```kotlin
object Companion
```

```kotlin
fun fromString(fontStyle: String?): Style.FontStyle?
```

**Parameters:**

- `fontStyle` - The font style string

**Returns:** `Style.FontStyle?`

### Size

```kotlin
enum class Size : Enum<Style.Size>
```

Enumeration for font size options.

**Entries:**

- `S`
- `M`
- `L`

**Functions:**

```kotlin
fun toSP(): Float
```

**Returns:** `Float`

**Companion:**

```kotlin
object Companion
```

```kotlin
fun fromString(size: String): Style.Size?
```

**Parameters:**

- `size` - The size string

**Returns:** `Style.Size?`

### StyleImpl

```kotlin
data class StyleImpl(
    val fontColor: String? = null,
    val backgroundColor: String? = null,
    val fontSize: Style.Size? = null,
    val alignment: Style.Alignment? = null,
    val fontStyle: Style.FontStyle? = null,
    var span: Spanned? = null
) : Style
```

Data class implementation of Style interface. Defines text appearance for push notifications with a `span` property containing rendered HTML.

## Properties

### alignment

```kotlin
abstract val alignment: Style.Alignment?
```

Text alignment configuration.

### backgroundColor

```kotlin
abstract val backgroundColor: String?
```

Background color for the styled text.

### fontColor

```kotlin
abstract val fontColor: String?
```

Font color for the text.

### fontSize

```kotlin
abstract val fontSize: Style.Size?
```

Font size specification.

### fontStyle

```kotlin
abstract val fontStyle: Style.FontStyle?
```

Font style configuration.

## Functions

### describeContents

```kotlin
open override fun describeContents(): Int
```

Parcelable implementation method describing contents.

### writeToParcel

```kotlin
open override fun writeToParcel(parcel: Parcel, flags: Int)
```

Parcelable implementation for writing object data to a Parcel.

**Parameters:**

- `parcel` - The Parcel to write to
- `flags` - Additional flags for writing

---

_Part of Salesforce Marketing Cloud Unified SDK 11.0.0_
