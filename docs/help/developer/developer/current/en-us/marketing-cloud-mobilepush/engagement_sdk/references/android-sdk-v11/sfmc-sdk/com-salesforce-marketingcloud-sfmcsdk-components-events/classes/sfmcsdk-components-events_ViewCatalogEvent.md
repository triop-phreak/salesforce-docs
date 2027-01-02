---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42ede9160da4b033558dcf9f085848e1dc92e9981e37defe831ffc6fdb6b5cae
title: ViewCatalogEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_ViewCatalogEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_ViewCatalogEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daf1b89e43dc28bb71ddc1e7c79b04ef0abd639154b1147745a1a1b3d70d2a2e
products:
  - Marketing Cloud Engagement
---
# ViewCatalogEvent

## Package

```
com.salesforce.marketingcloud.sfmcsdk.components.events
```

## Description

An event to capture when a user views a catalog object.

## Class Declaration

```kotlin
class ViewCatalogEvent : CatalogEvent
```

## Platform

- **Target**: androidJvm
- **SDK Version**: SFMC SDK v3.1.0 (Salesforce Marketing Cloud Unified SDK 11.0.0)

## Inheritance Hierarchy

```
Event (interface)
  └── EngagementEvent (sealed class)
        └── CatalogEvent (sealed class)
              └── ViewCatalogEvent (class)
```

## Overview

`ViewCatalogEvent` is a concrete implementation of `CatalogEvent` used to track when a user views a catalog object in your application. This event is part of the engagement tracking system in the Salesforce Marketing Cloud SDK.

## Inherited Properties

### From CatalogEvent

#### catalogObject

```kotlin
val catalogObject: CatalogObject
```

References the catalog item associated with the event.

### From EngagementEvent

#### category

```kotlin
open override var category: Event.Category
```

The Event category Name. Category contains list of allowed values.

#### priority

```kotlin
open override val priority: Priority
```

Defines the priority level for this event.

## Inherited Methods

### From EngagementEvent

#### attributes()

```kotlin
open override fun attributes(): Map<String, Any>
```

The Event attributes for this event.

**Returns**: A map containing string keys and any-type values representing event attributes.

#### name()

```kotlin
open override fun name(): String
```

The name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for any action to result from tracking this event.

**Returns**: String representing the event name.

## Related Classes

### CatalogObject

Represents various items that can be tracked (e.g., a product, a blog post, etc.).

**Constructor**:

```kotlin
class CatalogObject @JvmOverloads constructor(
    val type: String,
    val id: String,
    val attributes: Map<String, Any> = mapOf(),
    val relatedCatalogObjects: Map<String, List<String>> = mapOf()
)
```

**Parameters**:

- `type` (String): A type name representing the catalog object. Required.
- `id` (String): A unique id representing the catalog object. Required.
- `attributes` (Map<String, Any>): A map of user-supplied values. Default: empty map.
- `relatedCatalogObjects` (Map<String, List<String>>): A map of related catalog objects. Default: empty map.

## Sibling Classes

Other catalog event types that extend `CatalogEvent`:

1. **ViewCatalogDetailEvent** - Tracks detailed catalog item views
2. **QuickViewCatalogEvent** - Tracks quick preview interactions
3. **ShareCatalogEvent** - Tracks catalog sharing actions
4. **ReviewCatalogEvent** - Tracks review submissions
5. **CommentCatalogEvent** - Tracks comment interactions
6. **FavoriteCatalogEvent** - Tracks favoriting/bookmarking actions

## Usage Context

This event is part of the engagement tracking system, allowing applications to monitor and report user interactions with catalog items in Marketing Cloud campaigns. Events are tracked using the `EventManager` after SDK initialization via `SFMCSdk.configure`.

## Notes

- The `@JvmOverloads` annotation on `CatalogObject` generates multiple constructor overloads for Java interoperability
- All `CatalogObject` properties are immutable (`val`)
- `ViewCatalogEvent` is a sealed class subtype, meaning it can only be extended within its own module
- The event name used when tracking must match the Event Name configured in the Marketing Cloud UI for any action to trigger
