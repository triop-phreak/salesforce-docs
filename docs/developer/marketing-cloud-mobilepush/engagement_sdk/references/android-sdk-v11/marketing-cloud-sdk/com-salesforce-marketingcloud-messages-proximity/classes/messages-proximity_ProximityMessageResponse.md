---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed590356f6376d73439467bc81908b34f90879b5fc002e1b9b0cc5e5a882258a
title: ProximityMessageResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-messages-proximity/classes/messages-proximity_ProximityMessageResponse.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/messages-proximity_ProximityMessageResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21e4e620bb58ab5e3a691be1805851a70fd02602a3562e8b47aff40e9542990a
products:
  - Marketing Cloud Engagement
---
# ProximityMessageResponse

A class representing a response containing proximity-based messaging data in the Salesforce Marketing Cloud SDK.

**Package:** `com.salesforce.marketingcloud.messages.proximity`

**Inheritance:** Extends `MessageResponse`

**Target Platform:** androidJvm

---

## Overview

`ProximityMessageResponse` is a data class that handles proximity messaging responses. It contains information about beacon regions and refresh parameters for location-based messaging.

---

## Properties

### beacons

```kotlin
@JvmField
val beacons: List<Region>
```

A list of Region objects representing beacon locations for proximity messaging.

### refreshCenter

```kotlin
open override val refreshCenter: LatLon
```

The geographic center point for refresh operations, specified as latitude and longitude coordinates.

### refreshRadius

```kotlin
open override val refreshRadius: Int
```

The radius (in meters) from the refresh center within which refresh operations should occur.

---

## Related Types

- **Parent Class:** `MessageResponse` - Base class for message responses
- **Related Types:**
  - `Region` - Represents a geographic region for beacon monitoring
  - `LatLon` - Represents latitude/longitude coordinates
