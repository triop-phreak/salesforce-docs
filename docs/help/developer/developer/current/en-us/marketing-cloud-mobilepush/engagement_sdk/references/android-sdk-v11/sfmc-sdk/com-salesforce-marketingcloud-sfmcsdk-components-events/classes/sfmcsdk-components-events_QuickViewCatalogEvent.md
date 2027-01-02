---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64daf7666388ef609ee406a883847301ef023861eb542dc3813e72182381bb9c
title: QuickViewCatalogEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_QuickViewCatalogEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_QuickViewCatalogEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad0ddee9dac709a03da0b1fa5de70f241f529ac8752684ef880a644deb3e1989
products:
  - Marketing Cloud Engagement
---
# QuickViewCatalogEvent

## Overview

An event to capture when a user performs a quick view of a catalog object.

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**Platform:** androidJvm

**SDK Version:** SFMC SDK v3.1.0 (API 11.0.0)

## Class Declaration

```kotlin
class QuickViewCatalogEvent : CatalogEvent
```

## Inheritance Hierarchy

```
Event (abstract)
  └─ EngagementEvent (sealed)
      └─ CatalogEvent (sealed)
          └─ QuickViewCatalogEvent (class)
```

## Description

`QuickViewCatalogEvent` is a concrete implementation of `CatalogEvent` used to track when a user performs a quick view action on a catalog object within your application. This event is part of the Salesforce Marketing Cloud SDK's engagement tracking system for catalog-related user interactions.

## Inherited Properties

From `CatalogEvent`:

### catalogObject

```kotlin
val catalogObject: CatalogObject
```

Represents the catalog object associated with this event.

From `EngagementEvent`:

### category

```kotlin
open override var category: Event.Category
```

The Event category Name. Category contains list of allowed values.

### priority

```kotlin
open override val priority: Priority
```

Defines the priority level for the engagement event.

## Inherited Methods

From `EngagementEvent`:

### name()

```kotlin
open override fun name(): String
```

The name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for any action to result from tracking this event.

**Returns:** The event name as a String.

### attributes()

```kotlin
open override fun attributes(): Map<String, Any>
```

The Event attributes for this event.

**Returns:** A map containing attribute key-value pairs for the event.

## Related Types

### CatalogObject

The `CatalogObject` class represents various items that can be tracked (e.g., a product, a blog post).

**Constructor:**

```kotlin
@JvmOverloads
constructor(
    type: String,
    id: String,
    attributes: Map<String, Any> = mapOf(),
    relatedCatalogObjects: Map<String, List<String>> = mapOf()
)
```

**Parameters:**

- `type`: String - A type name representing the catalog object
- `id`: String - A unique id representing the catalog object
- `attributes`: Map<String, Any> - A map of user-supplied values (optional, defaults to empty map)
- `relatedCatalogObjects`: Map<String, List<String>> - A map of related catalog objects (optional, defaults to empty map)

## Sibling Event Types

Other `CatalogEvent` implementations include:

- `ViewCatalogEvent` - Captures when a user views a catalog object
- `ViewCatalogDetailEvent` - Captures when a user views catalog object details
- `ShareCatalogEvent` - Captures when a user shares a catalog object
- `ReviewCatalogEvent` - Captures when a user reviews a catalog object
- `CommentCatalogEvent` - Captures when a user comments on a catalog object
- `FavoriteCatalogEvent` - Captures when a user favorites a catalog object

## Notes

- As a subclass of the sealed `CatalogEvent` class, `QuickViewCatalogEvent` provides type-safe event tracking
- The event name returned by `name()` must match the Event Name configured in the Marketing Cloud UI for proper event handling

## See Also

- [CatalogEvent](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/-catalog-event/index.html)
- [EngagementEvent](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/-engagement-event/index.html)
- [CatalogObject](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/-catalog-object/index.html)
