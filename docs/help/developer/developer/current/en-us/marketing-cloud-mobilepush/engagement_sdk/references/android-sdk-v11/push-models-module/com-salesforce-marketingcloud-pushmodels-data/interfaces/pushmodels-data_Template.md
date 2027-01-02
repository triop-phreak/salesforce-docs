---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c002cb7f27d906384f47ca3e6d4a2f1213e8e21f4d428a0533b05712848ec811
title: Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-data/interfaces/pushmodels-data_Template.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-data_Template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9ae80859b55c0de677436cc88402de9bc3a8be00237ccbfe3cd3106eb0ec90a
products:
  - Marketing Cloud Engagement
---
# Template

**Package:** `com.salesforce.marketingcloud.pushmodels.data`

**Module:** Push Models Module v1.0.2

**Version:** 11.0.0

**Platform:** androidJvm

## Overview

Interface that defines templates used to specify the layout of push notifications. It extends `Parcelable` for Android serialization.

## Inheritance

```kotlin
interface Template : Parcelable
```

## Known Inheritors

- `RichButtonTemplate` (com.salesforce.marketingcloud.pushmodels.rich.buttons)
- `CarouselFullTemplate` (com.salesforce.marketingcloud.pushmodels.rich.carousel)

## Properties

### identifier

```kotlin
abstract val identifier: String?
```

Optional string identifier for the template.

---

### style

```kotlin
abstract val style: Style?
```

Optional Style object defining visual presentation.

---

### type

```kotlin
abstract val type: Template.Type
```

Required enum value specifying the template type.

## Nested Types

### Template.Type

```kotlin
enum Type : Parcelable, Enum<Template.Type>
```

Enumeration defining available template types, implements both Parcelable and Enum.

#### Enum Constants

##### RichButtons

Represents a rich buttons template type.

##### CarouselFull

Represents a carousel full template type.

#### Properties

**entries**

```kotlin
val entries: EnumEntries<Template.Type>
```

Provides an immutable list of all enum entries in declaration order.

**value**

```kotlin
val value: String
```

String value associated with the enum constant.

#### Methods

**valueOf(value: String)**

```kotlin
fun valueOf(value: String): Template.Type
```

Returns the enum constant matching the specified name (exact match required, no whitespace).

**Returns:** `Template.Type`

---

**values()**

```kotlin
fun values(): Array<Template.Type>
```

Returns an array of all constants in declaration order.

**Returns:** `Array<Template.Type>`

## Additional Notes

This interface is part of the Salesforce Marketing Cloud Unified SDK for Android and provides the foundation for rich notification layouts. The template system allows developers to create visually rich push notifications with different layouts such as buttons and carousels.
