---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2190a03ae4885c95c944b4964e8b1ff400a6257403a3016acf423e40750c9d49
title: ShareCatalogEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_ShareCatalogEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_ShareCatalogEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d4830b09b57cabfa7148f09bb7182cb3505925987e1936e773503caf2814dc7
products:
  - Marketing Cloud Engagement
---
# ShareCatalogEvent

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**SDK Version:** 11.0.0

**Platform:** androidJvm (Android)

---

## Overview

An event to capture when a user shares a catalog object.

`ShareCatalogEvent` is part of the Salesforce Marketing Cloud Unified SDK for Android and is used to track sharing interactions with catalog items within your application.

---

## Class Declaration

```kotlin
class ShareCatalogEvent : CatalogEvent
```

---

## Inheritance Hierarchy

```
Event (abstract)
  └── EngagementEvent (sealed)
        └── CatalogEvent (sealed)
              └── ShareCatalogEvent
```

---

## Properties

### Inherited from CatalogEvent

#### catalogObject

- **Type:** `CatalogObject`
- **Description:** Represents the catalog item associated with this event

### Inherited from EngagementEvent

#### category

```kotlin
open override var category: Event.Category
```

- **Description:** The Event category Name. Category contains list of allowed values

#### priority

```kotlin
open override val priority: Priority
```

- **Description:** Defines the priority level for the event

---

## Methods

### Inherited from EngagementEvent

#### attributes()

```kotlin
open override fun attributes(): Map<String, Any>
```

- **Returns:** `Map<String, Any>` - The Event attributes for this event
- **Description:** Returns a map containing string keys and any type values representing event attributes

#### name()

```kotlin
open override fun name(): String
```

- **Returns:** `String` - The name for the event
- **Description:** The name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for proper tracking functionality

---

## Related Types

### CatalogObject

Represents various items that can be tracked such as products or blog posts.

**Constructor:**

```kotlin
@JvmOverloads constructor(
    type: String,
    id: String,
    attributes: Map<String, Any> = mapOf(),
    relatedCatalogObjects: Map<String, List<String>> = mapOf()
)
```

**Parameters:**

- `type: String` - A type name representing the catalog object
- `id: String` - A unique id representing the catalog object
- `attributes: Map<String, Any>` - (Optional) A map of user-supplied values. Defaults to empty map
- `relatedCatalogObjects: Map<String, List<String>>` - (Optional) A map of related catalog objects. Defaults to empty map

---

## Usage

`ShareCatalogEvent` is used to track when users share catalog objects in your application. As a subclass of `CatalogEvent`, it requires a `CatalogObject` that identifies what item was shared.

This event integrates with the Salesforce Marketing Cloud's engagement tracking system and should be tracked using the `EventManager` component of the SDK.

---

## Related Classes

Other catalog event types in the same package:

- `ViewCatalogEvent` - Captures when a user views a catalog object
- `ViewCatalogDetailEvent` - Captures when a user views catalog object details
- `QuickViewCatalogEvent` - Captures quick view interactions
- `ReviewCatalogEvent` - Captures when a user reviews a catalog object
- `CommentCatalogEvent` - Captures when a user comments on a catalog object
- `FavoriteCatalogEvent` - Captures when a user favorites a catalog object

---

## Notes

- This is a concrete implementation of `CatalogEvent` specifically for tracking sharing actions
- As part of a sealed class hierarchy, type safety is ensured at compile time
- The `@JvmOverloads` annotation on `CatalogObject` provides Java interoperability with overloaded constructors
- Events must be configured in the Marketing Cloud UI with matching event names for proper tracking
