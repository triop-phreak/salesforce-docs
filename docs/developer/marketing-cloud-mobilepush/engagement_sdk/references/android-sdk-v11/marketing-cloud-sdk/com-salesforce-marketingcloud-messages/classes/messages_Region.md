---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2987233aee5a001e3287de5b1dfdc661a42f442bf6f2cc3dae1ae462e708808
title: Region
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-messages/classes/messages_Region.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/messages_Region.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d21773bd50861af0c8f943cb588392e2fd01072312891322b7a6b3fbf7639e6
products:
  - Marketing Cloud Engagement
---
# Region

## Overview

`Region` is a data class in the Salesforce Marketing Cloud Unified SDK that represents a geographic or proximity-based region for location-based messaging. It implements `Parcelable` for Android serialization and `Comparable<Region>` for sorting capabilities.

**Package:** `com.salesforce.marketingcloud.messages`

**Inheritance:**

- Implements: `Parcelable`, `Comparable<Region>`

## Properties

### center

```kotlin
@JvmField
val center: LatLon
```

The geographic center point of the region.

### description

```kotlin
@JvmField
val description: String?
```

Optional description text for the region.

### id

```kotlin
@JvmField
val id: String
```

Unique identifier for the region.

### major

```kotlin
@JvmField
val major: Int
```

Major value for beacon-based regions.

### messages

```kotlin
@JvmField
val messages: List<Message>
```

Collection of messages associated with this region.

### minor

```kotlin
@JvmField
val minor: Int
```

Minor value for beacon-based regions.

### name

```kotlin
@JvmField
val name: String?
```

Optional display name for the region.

### proximityUuid

```kotlin
@JvmField
val proximityUuid: String?
```

UUID for proximity beacon identification.

### radius

```kotlin
@JvmField
val radius: Int
```

The radius distance (in meters) for geofence regions.

### regionType

```kotlin
@JvmField
val regionType: Int
```

Integer value indicating the type of region (geofence, beacon, etc.).

## Methods

### toJson

```kotlin
fun toJson(): JSONObject
```

Serializes the Region object to a JSON representation.

**Returns:** `JSONObject` containing the region data.

## Nested Types

### Companion

```kotlin
object Companion
```

Companion object for the Region class.

The companion object defines the integer constants that the [`regionType`](#regiontype) property uses.

| Constant                | Value | Region Type        |
| ----------------------- | ----- | ------------------ |
| `REGION_TYPE_FENCE`     | `1`   | Geofence           |
| `REGION_TYPE_PROXIMITY` | `3`   | Proximity (beacon) |
