---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b49f7ecae9a553afeb3f137fc11e2026b8ea738c9b7a71c904f13a86d69005a6
title: EventManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_EventManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_EventManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90ab1d394a7960d37cc6ac64e825922e1bae8cd8ea56bb5e711e3a92409de021
products:
  - Marketing Cloud Engagement
---
# EventManager

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**Platform:** androidJvm

**SDK Version:** 11.0.0

## Description

A class that facilitates event management for each module. Initialized during `SFMCSdk.configure` invocation.

## Declaration

```kotlin
class EventManager
```

## Types

### Companion

```kotlin
object Companion
```

Companion object for EventManager.

#### customEvent

```kotlin
@JvmStatic
@JvmOverloads
fun customEvent(
    name: String,
    attributes: Map<String, Any> = mapOf(),
    producer: Event.Producer = UNIFIED_SDK,
    category: Event.Category = ENGAGEMENT
): Event?
```

Creates an `Event` with the provided properties.

## Methods

### track

```kotlin
fun track(vararg events: Event)
```

Tracks events from a module through `SFMCSdkComponents.eventManager`.

**Parameters:**

- `events: Event` - Variable number of Event objects to track
