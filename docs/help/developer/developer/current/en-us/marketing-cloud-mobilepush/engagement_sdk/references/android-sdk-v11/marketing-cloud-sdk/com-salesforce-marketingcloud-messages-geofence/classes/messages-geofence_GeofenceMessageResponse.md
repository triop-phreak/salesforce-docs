---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96a2944f94cc28c6c00088870144d0b1999af4e759fb27bf458547611463125a
title: GeofenceMessageResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-messages-geofence/classes/messages-geofence_GeofenceMessageResponse.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/messages-geofence_GeofenceMessageResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b25d633c0e3a3324dd696bd9171e6d18fd682c1ebba60fe5b2f474c169e32f16
products:
  - Marketing Cloud Engagement
---
# GeofenceMessageResponse

**Package:** `com.salesforce.marketingcloud.messages.geofence`

**SDK Version:** 11.0.0

## Class Declaration

```kotlin
class GeofenceMessageResponse : MessageResponse
```

## Description

A response class that extends `MessageResponse` and represents geofence-related message data from the Salesforce Marketing Cloud SDK.

## Properties

### fences

```kotlin
@JvmField
val fences: List<Region>
```

A list of `Region` objects representing the geofence boundaries.

### refreshCenter

```kotlin
open override val refreshCenter: LatLon
```

Inherited from `MessageResponse`. Represents the central location coordinates for refreshing geofence data.

### refreshRadius

```kotlin
open override val refreshRadius: Int
```

Inherited from `MessageResponse`. Defines the radius (in meters) around the refresh center within which geofences should be refreshed.

## Target Platform

- **androidJvm**

## Inheritance Hierarchy

```
MessageResponse
    └── GeofenceMessageResponse
```
