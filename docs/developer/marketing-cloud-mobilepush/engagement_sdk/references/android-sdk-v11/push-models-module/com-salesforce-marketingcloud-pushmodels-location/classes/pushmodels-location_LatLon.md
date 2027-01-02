---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2015ed3997d4e3ce89d6350a1eaa02d7ab6dac1a77ab2adc336d6c988853434f
title: LatLon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-location/classes/pushmodels-location_LatLon.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-location_LatLon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3edbd34740b5188a80e43678195b9d85d150954f865514e06a8be2ff2d5289d0
products:
  - Marketing Cloud Engagement
---
# LatLon

A data class representing geographical coordinates (latitude and longitude).

## Package

```
com.salesforce.marketingcloud.pushmodels.location
```

## Declaration

```kotlin
data class LatLon : Parcelable
```

## Overview

The `LatLon` class is a Kotlin data class that represents geographical coordinates using latitude and longitude values. It implements Android's `Parcelable` interface, allowing instances to be efficiently passed between Android components.

## Module Information

- **SDK**: Salesforce Marketing Cloud Unified SDK
- **Module**: Push Models Module
- **Module Version**: 1.0.2
- **SDK Version**: 11.0.0
- **Platform**: androidJvm

## Properties

### latitude

```kotlin
@JvmField
val latitude: Double
```

The latitude coordinate value.

### longitude

```kotlin
@JvmField
val longitude: Double
```

The longitude coordinate value.

## Methods

### latitude()

```kotlin
fun latitude(): Double
```

Returns the latitude coordinate.

**Returns:** The latitude value as a `Double`.

### longitude()

```kotlin
fun longitude(): Double
```

Returns the longitude coordinate.

**Returns:** The longitude value as a `Double`.

## Nested Types

### Companion

```kotlin
object Companion
```

Companion object for the `LatLon` class. It has one function, `fromJson`.

```kotlin
@JvmStatic
fun fromJson(jsonObject: JSONObject?): LatLon?
```

Creates a `LatLon` object from a `JSONObject`.

**Parameters:**

- `jsonObject`: The JSON object to create the `LatLon` from

**Returns:** `LatLon?`

## Inheritance

- Implements: `android.os.Parcelable`

## Notes

- As a Kotlin data class, `LatLon` automatically provides the following methods:
  - `equals()`
  - `hashCode()`
  - `toString()`
  - `copy()`
- The `@JvmField` annotation exposes the properties as public fields to Java code, enabling direct field access from Java.
- The `Parcelable` implementation allows instances to be passed between Android components (Activities, Fragments, Services) efficiently.
