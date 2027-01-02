---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f6b52ec59e7211c6e79dacea413f546df1fe8c5681a1e92674d5e14f2a40a85
title: BeaconRegion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-proximity/classes/proximity_BeaconRegion.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/proximity_BeaconRegion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b4ee81b45b5aa946f0a90212f68f8c01c9d46f67f07e44e154bc643d48ae6bf
products:
  - Marketing Cloud Engagement
---
# BeaconRegion

**Package:** `com.salesforce.marketingcloud.proximity`

**Full Class Name:** `com.salesforce.marketingcloud.proximity.BeaconRegion`

## Description

A data class representing a beacon region in the Salesforce Marketing Cloud SDK. This class implements `Parcelable` for Android parcelization support.

## Inheritance

- Implements: `android.os.Parcelable`

## Class Declaration

```kotlin
data class BeaconRegion : Parcelable
```

## Properties

### guid

```kotlin
val guid: String
```

A unique identifier for the beacon region.

### id

```kotlin
val id: String
```

The identifier of the beacon region.

### major

```kotlin
val major: Int
```

The major value of the beacon region.

### minor

```kotlin
val minor: Int
```

The minor value of the beacon region.

## Notes

- This is a data class, which automatically provides `equals()`, `hashCode()`, `toString()`, and `copy()` methods
- Available in Marketing Cloud SDK version 11.0.0.0
- Part of the proximity messaging functionality
- Target platform: androidJvm
