---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d3eab8d5c5a27107955b482c312ecdad4972cff36c2e37adaffb51b6005c6af
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/geofencingservice/reference-lightning-geofencingservice-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-geofencingservice-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f22aa18201cea74db3c8b753fb9e24472d55c93e9e9f7dbd480c9657ee3b32a
products:
  - Salesforce Platform
---
# isAvailable()


Determine whether GeofencingService functionality is available.

## Syntax

```js
import { getGeofencingService } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None.

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_geofencingservice_compatibility.htm) and `false` otherwise.

## Usage

Use this function to disable or hide geofencing-based features on platforms where geofencing isn’t supported. For example:                                                                                                                                                                                                                                                                                                                                                                


```js
handleAddGeofenceClick() {
    const myGeofencingService = getGeofencingService();
    if (myGeofencingService.isAvailable()) {
        // Perform geofencing service requests
    }
    else {
        // GeofencingService isn’t available or consuming app hasn’t implemented it.
        // Handle with message, error, beep, and so on
    }
}
```
