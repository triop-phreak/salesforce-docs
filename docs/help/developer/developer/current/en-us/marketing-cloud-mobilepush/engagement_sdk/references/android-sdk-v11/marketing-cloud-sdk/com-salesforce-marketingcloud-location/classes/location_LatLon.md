---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5a3e53dfbd97019b5d817269578579247c25ff72a7f673052278a09f0b3b467
title: LatLon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-location/classes/location_LatLon.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/location_LatLon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4910dce4415098ffb2862ce6056d31138307279e17674e27b758d1e2909adec9
products:
  - Marketing Cloud Engagement
---
# LatLon

**Package:** `com.salesforce.marketingcloud.location`

**Version:** 11.0.0

## Description

A data class representing geographical coordinates that implements `Parcelable` for Android.

```kotlin
data class LatLon : Parcelable
```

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

## Functions

### latitude()

```kotlin
fun latitude(): Double
```

Returns the latitude coordinate.

**Returns:** `Double` - The latitude value

### longitude()

```kotlin
fun longitude(): Double
```

Returns the longitude coordinate.

**Returns:** `Double` - The longitude value
