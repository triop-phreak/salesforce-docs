---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f2906dfb11ad435ab3d68f0566f6c46ebcd302be225d98f1cec4ebd56ed003e
title: ReviewCatalogEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_ReviewCatalogEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_ReviewCatalogEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c46c641fc85d5adce546123e127d2966015522b38892a0a8472ec39cbb165274
products:
  - Marketing Cloud Engagement
---
# ReviewCatalogEvent

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**SDK Version:** 11.0.0 (SFMC SDK v3.1.0)

**Platform:** androidJvm

## Overview

```kotlin
class ReviewCatalogEvent : CatalogEvent
```

An event class used to capture when a user reviews a catalog object within the Salesforce Marketing Cloud ecosystem.

## Inheritance Hierarchy

```
Event (interface)
    ↳ EngagementEvent (sealed class)
        ↳ CatalogEvent (sealed class)
            ↳ ReviewCatalogEvent (class)
```

## Description

`ReviewCatalogEvent` extends `CatalogEvent` and is specifically designed to track user review interactions with catalog objects. This event is part of the SFMC SDK's comprehensive event tracking system for catalog-related user actions.

## Inherited Properties

### From CatalogEvent

#### catalogObject

```kotlin
val catalogObject: CatalogObject
```

Represents the catalog object associated with this event.

### From EngagementEvent

#### category

```kotlin
open override val category: Event.Category
```

The Event category Name. Category contains list of allowed values.

#### priority

```kotlin
open override val priority: Priority
```

Read-only property indicating the priority of the event.

## Inherited Methods

### From EngagementEvent

#### attributes()

```kotlin
fun attributes(): Map<String, Any>
```

Returns the Event attributes for this event.

**Returns:** `Map<String, Any>` - A map containing event attributes

#### name()

```kotlin
fun name(): String
```

Returns the name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI.

**Returns:** `String` - The event name

## Related Types

### CatalogObject

```kotlin
class CatalogObject @JvmOverloads constructor(
    type: String,
    id: String,
    attributes: Map<String, Any> = mapOf(),
    relatedCatalogObjects: Map<String, List<String>> = mapOf()
)
```

Represents various items that can be tracked (e.g., a product, a blog post).

**Properties:**

- **type** (`String`) - A type name representing the catalog object
- **id** (`String`) - A unique id representing the catalog object
- **attributes** (`Map<String, Any>`) - A map of user-supplied values (default: empty map)
- **relatedCatalogObjects** (`Map<String, List<String>>`) - A map of related catalog objects (default: empty map)

## Related CatalogEvent Classes

The SDK provides several other catalog event types:

- `ViewCatalogEvent` - Capture when a user views a catalog object
- `ViewCatalogDetailEvent` - Capture when a user views the details of a catalog object
- `QuickViewCatalogEvent` - Capture when a user performs a quick view
- `ShareCatalogEvent` - Capture when a user shares a catalog object
- `CommentCatalogEvent` - Capture when a user comments on a catalog object
- `FavoriteCatalogEvent` - Capture when a user marks a catalog object as a favorite

## Event Management

Events are managed through the `EventManager`, which is initialized when `SFMCSdk.configure` is called. The EventManager handles event creation for each module.

## Notes

- This class is part of the sealed `CatalogEvent` hierarchy, providing type safety for catalog-related events
- All catalog events require a `CatalogObject` instance to track the item being interacted with
- Event names should match those configured in the Marketing Cloud UI for proper tracking and analytics
