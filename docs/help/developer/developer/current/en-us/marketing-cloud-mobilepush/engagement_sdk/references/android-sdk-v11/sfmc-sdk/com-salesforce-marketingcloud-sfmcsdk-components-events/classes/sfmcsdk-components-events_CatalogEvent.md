---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d562b7189a085c28f53b75666bfeb249c5d40362619962c0948579ffe2fe847
title: CatalogEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_CatalogEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_CatalogEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d50ecba522bb4d842517bea2d5c41690ec8dd3907979dcaf950baf6edbee817
products:
  - Marketing Cloud Engagement
---
# CatalogEvent

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**SDK Version:** 11.0.0

**Platform:** androidJvm

---

## Overview

A sealed class representing catalog-related engagement events in the Salesforce Marketing Cloud Unified SDK. This class is used to track user interactions with catalog objects such as products or blog posts.

## Declaration

```kotlin
sealed class CatalogEvent : EngagementEvent
```

## Hierarchy

- **Extends:** `EngagementEvent`

---

## Properties

### catalogObject

```kotlin
val catalogObject: CatalogObject
```

The catalog object associated with this event.

---

## Inheritors

The following classes inherit from `CatalogEvent`:

- **`ViewCatalogEvent`** - Records when a user examines a catalog object
- **`ViewCatalogDetailEvent`** - Records when a user views detailed information about a catalog object
- **`QuickViewCatalogEvent`** - Records when a user performs a quick view of a catalog object
- **`ShareCatalogEvent`** - Records when a user shares a catalog object
- **`ReviewCatalogEvent`** - Records when a user reviews a catalog object
- **`CommentCatalogEvent`** - Records when a user comments on a catalog object
- **`FavoriteCatalogEvent`** - Records when a user favorites a catalog object

---

## Companion Object

```kotlin
object Companion
```

A companion object for the `CatalogEvent` class.

### comment

```kotlin
@JvmStatic
fun comment(catalogObject: CatalogObject): CommentCatalogEvent?
```

Creates a `CommentCatalogEvent` for the specified catalog object.

**Returns:** `CommentCatalogEvent?`

---

### favorite

```kotlin
@JvmStatic
fun favorite(catalogObject: CatalogObject): FavoriteCatalogEvent?
```

Creates a `FavoriteCatalogEvent` for the specified catalog object.

**Returns:** `FavoriteCatalogEvent?`

---

### quickView

```kotlin
@JvmStatic
fun quickView(catalogObject: CatalogObject): QuickViewCatalogEvent?
```

Creates a `QuickViewCatalogEvent` for the specified catalog object.

**Returns:** `QuickViewCatalogEvent?`

---

### review

```kotlin
@JvmStatic
fun review(catalogObject: CatalogObject): ReviewCatalogEvent?
```

Creates a `ReviewCatalogEvent` for the specified catalog object.

**Returns:** `ReviewCatalogEvent?`

---

### share

```kotlin
@JvmStatic
fun share(catalogObject: CatalogObject): ShareCatalogEvent?
```

Creates a `ShareCatalogEvent` for the specified catalog object.

**Returns:** `ShareCatalogEvent?`

---

### view

```kotlin
@JvmStatic
fun view(catalogObject: CatalogObject): ViewCatalogEvent?
```

Creates a `ViewCatalogEvent` for the specified catalog object.

**Returns:** `ViewCatalogEvent?`

---

### viewDetail

```kotlin
@JvmStatic
fun viewDetail(catalogObject: CatalogObject): ViewCatalogDetailEvent?
```

Creates a `ViewCatalogDetailEvent` for the specified catalog object.

**Returns:** `ViewCatalogDetailEvent?`

---

## Related Classes

### CatalogObject

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

A catalog object that represents various items that can be tracked, such as products or blog posts.

#### Constructor

```kotlin
@JvmOverloads
constructor(
    type: String,
    id: String,
    attributes: Map<String, Any> = mapOf(),
    relatedCatalogObjects: Map<String, List<String>> = mapOf()
)
```

##### Parameters

| Parameter               | Type                        | Description                                 | Default   |
| ----------------------- | --------------------------- | ------------------------------------------- | --------- |
| `type`                  | `String`                    | A type name representing the catalog object | Required  |
| `id`                    | `String`                    | A unique id representing the catalog object | Required  |
| `attributes`            | `Map<String, Any>`          | A map of user-supplied values               | `mapOf()` |
| `relatedCatalogObjects` | `Map<String, List<String>>` | A map of related catalog objects            | `mapOf()` |

#### Properties

##### attributes

```kotlin
val attributes: Map<String, Any>
```

A map of user-supplied values.

##### id

```kotlin
val id: String
```

A unique id representing the catalog object.

##### relatedCatalogObjects

```kotlin
val relatedCatalogObjects: Map<String, List<String>>
```

A map of related catalog objects.

##### type

```kotlin
val type: String
```

A type name representing the catalog object.

---

## Usage Example

```kotlin
// Create a catalog object
val catalogObject = CatalogObject(
    type = "product",
    id = "12345",
    attributes = mapOf(
        "name" to "Example Product",
        "price" to 99.99,
        "category" to "Electronics"
    ),
    relatedCatalogObjects = mapOf(
        "similar" to listOf("12346", "12347")
    )
)

// Create a view catalog event
val viewEvent = ViewCatalogEvent(catalogObject)
```
