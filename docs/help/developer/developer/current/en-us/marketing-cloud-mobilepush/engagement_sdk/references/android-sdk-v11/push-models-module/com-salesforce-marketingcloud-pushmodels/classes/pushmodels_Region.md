---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab4966c61ac3f96c0aacf2049d66c348b8a64c71060b82f1fae993c5cefb45a6
title: Region
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels/classes/pushmodels_Region.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels_Region.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16d19a0271142700647487ef09caaf2529f26dd0ac7b5254fb33a70c3ca2831f
products:
  - Marketing Cloud Engagement
---
# Region

**Package:** `com.salesforce.marketingcloud.pushmodels`

**Module:** Push Models Module v1.0.2

**SDK:** Salesforce Marketing Cloud Unified SDK 11.0.0

## Overview

`Region` is a data class representing a geographic or beacon region in the Salesforce Marketing Cloud SDK. It provides functionality for managing both geofence regions and proximity beacon regions.

## Declaration

```kotlin
data class Region : Parcelable, Comparable<Region>
```

## Inheritance

- Implements `Parcelable` - Enables Android inter-component communication
- Implements `Comparable<Region>` - Allows sorting and comparison operations

## Constructor

As a data class, `Region` has a primary constructor with the following parameters:

```kotlin
Region(
    center: LatLon,
    description: String?,
    id: String,
    major: Int,
    messages: List<Message>,
    minor: Int,
    name: String?,
    proximityUuid: String?,
    radius: Int,
    regionType: Int
)
```

## Properties

All properties are annotated with `@JvmField` for direct field access from Java:

| Property        | Type            | Description                                                      |
| --------------- | --------------- | ---------------------------------------------------------------- |
| `center`        | `LatLon`        | The geographic center coordinates of the region                  |
| `description`   | `String?`       | Optional textual description of the region                       |
| `id`            | `String`        | Unique identifier for the region                                 |
| `major`         | `Int`           | Major value (typically used for beacon regions)                  |
| `messages`      | `List<Message>` | Collection of messages associated with this region               |
| `minor`         | `Int`           | Minor value (typically used for beacon regions)                  |
| `name`          | `String?`       | Optional display name for the region                             |
| `proximityUuid` | `String?`       | Optional UUID for proximity beacons                              |
| `radius`        | `Int`           | The radius of the region (in meters for geofences)               |
| `regionType`    | `Int`           | Numeric type identifier for the region (see Companion constants) |

## Methods

### toJson

```kotlin
fun toJson(): JSONObject
```

Converts the Region object to its JSON representation.

**Returns:** `JSONObject` containing the region data

## Companion Object

The `Region.Companion` object provides constants and factory methods for working with Region instances.

### Constants

#### REGION_TYPE_FENCE

```kotlin
const val REGION_TYPE_FENCE: Int = 1
```

Constant representing a fence-type region (geofence).

#### REGION_TYPE_PROXIMITY

```kotlin
const val REGION_TYPE_PROXIMITY: Int = 3
```

Constant representing a proximity-type region (beacon).

### Factory Methods

#### fromJson

```kotlin
@JvmStatic
fun fromJson(jsonObject: JSONObject?): Region?
```

Creates a Region object from a JSONObject.

**Parameters:**

- `jsonObject` - A nullable `JSONObject` containing region data

**Returns:** A nullable `Region` instance, or `null` if creation fails

**Annotations:** `@JvmStatic` - Makes this function accessible as a static method from Java

## Usage Example

```kotlin
// Creating a geofence region
val geofenceRegion = Region(
    center = LatLon(latitude = 37.7749, longitude = -122.4194),
    description = "San Francisco Office",
    id = "sf-office-001",
    major = 0,
    messages = emptyList(),
    minor = 0,
    name = "SF Office",
    proximityUuid = null,
    radius = 100,
    regionType = Region.REGION_TYPE_FENCE
)

// Creating a beacon region
val beaconRegion = Region(
    center = LatLon(latitude = 37.7749, longitude = -122.4194),
    description = "Store Entrance Beacon",
    id = "beacon-001",
    major = 1,
    messages = emptyList(),
    minor = 2,
    name = "Entrance",
    proximityUuid = "12345678-1234-1234-1234-123456789012",
    radius = 0,
    regionType = Region.REGION_TYPE_PROXIMITY
)

// Converting to JSON
val jsonObject = geofenceRegion.toJson()

// Creating from JSON
val region = Region.fromJson(jsonObject)
```

## Related Classes

- `LatLon` - Represents geographic coordinates (latitude/longitude)
- `Message` - Represents messages associated with a region
